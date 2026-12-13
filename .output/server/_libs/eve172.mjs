import { resumeRunnableHook } from "./eve156.mjs";
import { Fc } from "./eve31.mjs";
import { PROTOCOL_TWO_INPUT_CALLBACK_KINDS, jsonValueSchema as jsonValueSchema$1, parseProtocolTwoInputCallback, readProtocolTwoInputCallback } from "./eve170.mjs";
import { deliverToHostedHook } from "./eve131.mjs";
import { readCallbackProtocol } from "./eve150.mjs";
import { isRemoteReplyHookToken } from "./eve158.mjs";
import { known } from "./eve32.mjs";
import { interactionSchemas } from "./eve171.mjs";
const tokenUsageWithCostSchema = Fc.object({
	cacheReadTokens: Fc.number().int().nonnegative(),
	cacheWriteTokens: Fc.number().int().nonnegative(),
	inputTokens: Fc.number().int().nonnegative(),
	outputTokens: Fc.number().int().nonnegative()
}).extend({ costUsd: Fc.number().finite().nonnegative().optional() });
const jsonValueSchema = Fc.lazy(() => Fc.union([
	Fc.null(),
	Fc.boolean(),
	Fc.number(),
	Fc.string(),
	Fc.array(jsonValueSchema),
	Fc.record(Fc.string(), jsonValueSchema)
]));
const agentTurnResultSchema = Fc.discriminatedUnion(`kind`, [
	Fc.strictObject({
		kind: Fc.literal(`succeeded`),
		output: jsonValueSchema
	}),
	Fc.strictObject({
		error: jsonValueSchema,
		kind: Fc.literal(`failed`)
	}),
	Fc.strictObject({ kind: Fc.literal(`cancelled`) })
]);
const agentTurnOutcomeWithCostSchema = Fc.discriminatedUnion(`kind`, [Fc.strictObject({
	kind: Fc.literal(`parked`),
	result: agentTurnResultSchema,
	usageDelta: tokenUsageWithCostSchema
}), Fc.strictObject({
	kind: Fc.literal(`terminal`),
	result: agentTurnResultSchema,
	usageDelta: tokenUsageWithCostSchema
})]);
const sessionInteractionCallbackSchema = Fc.object({
	callId: Fc.string().min(1),
	childSessionId: Fc.string().min(1),
	kind: Fc.literal(`subagent-interaction`),
	subagentName: Fc.string().min(1),
	route: Fc.object({
		childContinuationToken: Fc.string().min(1),
		childSessionInbox: Fc.object({ sessionId: Fc.string().min(1) }).strict().optional(),
		inputSource: Fc.string().min(1).optional(),
		remote: Fc.object({
			name: Fc.string().min(1),
			url: Fc.string().url(),
			forwardPrincipal: Fc.boolean().optional(),
			sessionId: Fc.string().min(1),
			resolverId: Fc.string().min(1).optional()
		}).strict().optional()
	}).optional(),
	events: Fc.array(Fc.discriminatedUnion(`type`, [
		interactionSchemas[`interaction.opened`],
		interactionSchemas[`interaction.settled`],
		Fc.object({
			type: Fc.literal(`response.admitted`),
			data: Fc.object({
				deliveryId: Fc.string().optional(),
				interactionId: Fc.string()
			})
		}),
		Fc.object({
			type: Fc.literal(`response.settled`),
			data: Fc.object({
				deliveryId: Fc.string().optional(),
				interactionId: Fc.string(),
				outcome: known(),
				reason: Fc.string().optional()
			})
		})
	]))
});
const sessionResultCallbackSchema = Fc.discriminatedUnion(`kind`, [Fc.object({
	callId: Fc.string().min(1),
	kind: Fc.literal(`turn.completed`),
	outcome: agentTurnOutcomeWithCostSchema,
	output: jsonValueSchema$1.optional(),
	subagentName: Fc.string().min(1)
}), Fc.object({
	callId: Fc.string().min(1),
	error: jsonValueSchema$1,
	kind: Fc.literal(`turn.failed`),
	outcome: agentTurnOutcomeWithCostSchema,
	subagentName: Fc.string().min(1)
})]);
async function handleSessionCallbackRequest(e, t) {
	let n = t.params.token;
	if (typeof n != `string` || n.length === 0) return Response.json({
		error: `Missing callback token.`,
		ok: !1
	}, { status: 400 });
	if (!isRemoteReplyHookToken(n)) return callbackNotPending();
	let r;
	try {
		r = await e.json();
	} catch {
		return Response.json({
			error: `Invalid JSON body.`,
			ok: !1
		}, { status: 400 });
	}
	let i = readInteractionCallback(r, readCallbackProtocol(e.url));
	if (i === null) return Response.json({
		error: `Invalid session input callback.`,
		ok: !1
	}, { status: 400 });
	if (isEmptyRelay(i)) return Response.json({ ok: !0 }, { status: 202 });
	let a = i === void 0 ? projectSessionCallbackResult(r) : void 0;
	if (a instanceof Response) return a;
	try {
		let e = i ?? {
			kind: `runtime-action-result`,
			results: [a]
		};
		await deliverToHostedHook(n, e) || await resumeRunnableHook(n, e);
	} catch {
		return callbackNotPending();
	}
	return Response.json({ ok: !0 }, { status: 202 });
}
function callbackNotPending() {
	return Response.json({
		code: "CALLBACK_NOT_PENDING",
		error: "Session callback not pending.",
		ok: !1
	}, { status: 404 });
}
function readInteractionCallback(e, t) {
	let n = callbackKind(e);
	if (n === `subagent-interaction`) {
		let t = sessionInteractionCallbackSchema.safeParse(e);
		return t.success ? t.data : null;
	}
	if (PROTOCOL_TWO_INPUT_CALLBACK_KINDS.has(n)) {
		if (t === 2) return readProtocolTwoInputCallback(e) ?? null;
		if (t === void 0) return parseProtocolTwoInputCallback(e) ?? null;
	}
}
function isEmptyRelay(e) {
	if (e == null || Reflect.get(e, `kind`) !== `subagent-interaction`) return !1;
	let t = Reflect.get(e, `events`);
	return Array.isArray(t) && t.length === 0;
}
function callbackKind(e) {
	if (typeof e == `object` && e) return Reflect.get(e, `kind`);
}
function projectSessionCallbackResult(e) {
	if (typeof e != `object` || !e) return Response.json({
		error: `Expected a JSON object.`,
		ok: !1
	}, { status: 400 });
	let t = callbackKind(e);
	if (t !== `turn.completed` && t !== `turn.failed`) return Response.json({
		error: `Unsupported callback kind.`,
		ok: !1
	}, { status: 400 });
	let n = sessionResultCallbackSchema.safeParse(e);
	if (!n.success) return Response.json({
		error: `Invalid session result callback.`,
		ok: !1
	}, { status: 400 });
	let r = n.data;
	return r.kind === `turn.completed` ? {
		callId: r.callId,
		kind: `subagent-result`,
		origin: `child`,
		outcome: r.outcome,
		output: r.output ?? ``,
		subagentName: r.subagentName,
		usage: r.outcome.usageDelta
	} : {
		callId: r.callId,
		isError: !0,
		kind: `subagent-result`,
		origin: `child`,
		outcome: r.outcome,
		output: r.error,
		subagentName: r.subagentName
	};
}
export { handleSessionCallbackRequest };
