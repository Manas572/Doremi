import { v26InteractionOutcome, v26InteractionRequest, v26SignInOutcome, v26SignInRequest } from "./eve150.mjs";
import { Fc } from "./eve31.mjs";
import { relayEvent } from "./eve38.mjs";
import { parseJsonObject, parseJsonValue } from "./eve24.mjs";
const jsonValueSchema = Fc.unknown().transform((e, t) => {
	try {
		return parseJsonValue(e);
	} catch (e) {
		return t.addIssue({
			code: `custom`,
			message: formatJsonParseError(e, `Expected a JSON-serializable value.`)
		}), Fc.NEVER;
	}
});
const jsonObjectSchema = Fc.unknown().transform((e, t) => {
	try {
		return parseJsonObject(e);
	} catch (e) {
		return t.addIssue({
			code: `custom`,
			message: formatJsonParseError(e, `Expected a JSON-serializable object.`)
		}), Fc.NEVER;
	}
});
function formatJsonParseError(e, t) {
	return e instanceof Error ? e.message : t;
}
const PROTOCOL_TWO_INPUT_CALLBACK_KINDS = /* @__PURE__ */ new Set([`subagent-input-request`, `subagent-authorization-event`]);
const position = {
	sequence: Fc.number(),
	stepIndex: Fc.number(),
	turnId: Fc.string()
};
const v26RequestSchema = Fc.object({
	action: Fc.object({
		callId: Fc.string().min(1),
		input: jsonObjectSchema,
		kind: Fc.literal(`tool-call`),
		toolName: Fc.string().min(1)
	}),
	allowFreeform: Fc.boolean().optional(),
	display: Fc.string().optional(),
	kind: Fc.enum([
		`question`,
		`session-limit`,
		`tool-approval`
	]),
	options: Fc.array(Fc.object({
		description: Fc.string().optional(),
		id: Fc.string(),
		label: Fc.string(),
		style: Fc.string().optional()
	})).optional(),
	prompt: Fc.string(),
	requestId: Fc.string().min(1)
});
const v26ResponseSchema = Fc.object({
	optionId: Fc.string().optional(),
	requestId: Fc.string(),
	text: Fc.string().optional()
});
const inputRequestCallbackSchema = Fc.object({
	callId: Fc.string().min(1),
	childContinuationToken: Fc.string().min(1),
	childSessionId: Fc.string().min(1),
	childSessionInbox: Fc.object({ sessionId: Fc.string().min(1) }).strict().optional(),
	inputSource: Fc.string().min(1).optional(),
	remote: Fc.object({
		forwardPrincipal: Fc.boolean().optional(),
		name: Fc.string().min(1),
		resolverId: Fc.string().min(1).optional(),
		sessionId: Fc.string().min(1),
		url: Fc.string().url()
	}).strict().optional(),
	kind: Fc.literal(`subagent-input-request`),
	subagentName: Fc.string().min(1),
	event: Fc.object({
		...position,
		requests: Fc.array(v26RequestSchema).min(1),
		taskId: Fc.string().optional()
	})
});
const signInFields = {
	...position,
	attemptId: Fc.string().min(1).optional(),
	name: Fc.string(),
	principalId: Fc.string().optional(),
	taskId: Fc.string().optional()
};
const authorizationCallbackSchema = Fc.object({
	callId: Fc.string().min(1),
	childSessionId: Fc.string().min(1),
	kind: Fc.literal(`subagent-authorization-event`),
	subagentName: Fc.string().min(1),
	event: Fc.discriminatedUnion(`type`, [
		Fc.object({
			type: Fc.literal(`approval.candidate`),
			data: Fc.object({
				...position,
				candidateId: Fc.string(),
				outcome: Fc.enum([
					`pending`,
					`rejected`,
					`failed`,
					`timed-out`,
					`stale`
				]),
				reason: Fc.string().optional(),
				requestId: Fc.string().min(1),
				responderPrincipalId: Fc.string()
			}).passthrough()
		}),
		Fc.object({
			type: Fc.literal(`approval.settled`),
			data: Fc.object({
				...position,
				outcome: Fc.enum([`approved`, `cancelled`]),
				requestId: Fc.string().min(1),
				responderPrincipalId: Fc.string()
			}).passthrough()
		}),
		Fc.object({
			type: Fc.literal(`input.resolved`),
			data: Fc.object({
				...position,
				resolutions: Fc.array(Fc.object({
					kind: Fc.enum([
						`question`,
						`session-limit`,
						`tool-approval`
					]),
					outcome: Fc.enum([
						`answered`,
						`approved`,
						`cancelled`,
						`denied`,
						`ignored`,
						`invalid`
					]),
					requestId: Fc.string().min(1),
					response: v26ResponseSchema.optional()
				}).passthrough())
			}).passthrough()
		}),
		Fc.object({
			type: Fc.literal(`authorization.required`),
			data: Fc.object({
				...signInFields,
				description: Fc.string(),
				webhookUrl: Fc.string().optional()
			}).passthrough()
		}),
		Fc.object({
			type: Fc.literal(`authorization.completed`),
			data: Fc.object({
				...signInFields,
				outcome: Fc.enum([
					`authorized`,
					`declined`,
					`failed`,
					`timed-out`
				])
			}).passthrough()
		})
	])
});
function protocolTwoAnswersSettledOnForward(e) {
	return e.answers.filter(({ interactionId: t }) => !e.decidedHere?.has(t) && e.kindOf(t) !== `approval`);
}
function parseProtocolTwoInputCallback(e) {
	let t = inputRequestCallbackSchema.safeParse(e);
	if (t.success) return t.data;
	let n = authorizationCallbackSchema.safeParse(e);
	return n.success ? n.data : void 0;
}
function readProtocolTwoInputCallback(e) {
	let t = inputRequestCallbackSchema.safeParse(e);
	if (t.success) {
		let { data: e } = t;
		return {
			callId: e.callId,
			childSessionId: e.childSessionId,
			events: e.event.requests.map((t) => {
				let n = {
					interactionId: t.requestId,
					sessionId: e.childSessionId
				};
				return relayEvent(`interaction.opened`, {
					interactionId: t.requestId,
					origin: t.kind === `session-limit` ? n : {
						...n,
						call: {
							callId: t.action.callId,
							input: t.action.input,
							name: t.action.toolName
						}
					},
					request: v26InteractionRequest(t),
					subject: { turnId: e.event.turnId }
				});
			}),
			kind: `subagent-interaction`,
			route: {
				childContinuationToken: e.childContinuationToken,
				...e.childSessionInbox !== void 0 && { childSessionInbox: e.childSessionInbox },
				...e.inputSource !== void 0 && { inputSource: e.inputSource }
			},
			subagentName: e.subagentName
		};
	}
	let n = authorizationCallbackSchema.safeParse(e);
	if (!n.success) return;
	let { data: r } = n;
	return {
		callId: r.callId,
		childSessionId: r.childSessionId,
		events: authorizationEvents(r.childSessionId, r.event),
		kind: `subagent-interaction`,
		subagentName: r.subagentName
	};
}
function authorizationEvents(e, t) {
	switch (t.type) {
		case `approval.candidate`: {
			let { outcome: e, reason: n, requestId: r } = t.data;
			return e === `pending` ? [relayEvent(`response.admitted`, { interactionId: r })] : [relayEvent(`response.settled`, {
				interactionId: r,
				outcome: CANDIDATE_OUTCOMES[e],
				...n !== void 0 && { reason: n }
			})];
		}
		case `approval.settled`: return [];
		case `input.resolved`: return t.data.resolutions.map((e) => {
			let t = {};
			return e.response?.optionId !== void 0 && (t.optionId = e.response.optionId), e.response?.text !== void 0 && (t.text = e.response.text), relayEvent(`interaction.settled`, {
				interactionId: e.requestId,
				outcome: v26InteractionOutcome(e.outcome),
				...Object.keys(t).length > 0 && { response: t }
			});
		});
		case `authorization.required`: {
			let n = t.data.principalId;
			let r = signInId(e, t.data);
			return [relayEvent(`interaction.opened`, {
				...n !== void 0 && { audience: { principalIds: [n] } },
				interactionId: r,
				origin: {
					interactionId: r,
					sessionId: e
				},
				request: v26SignInRequest(t.data),
				subject: { turnId: t.data.turnId }
			})];
		}
		case `authorization.completed`: return [relayEvent(`interaction.settled`, {
			interactionId: signInId(e, t.data),
			outcome: v26SignInOutcome(t.data.outcome)
		})];
	}
}
const CANDIDATE_OUTCOMES = {
	failed: `failed`,
	rejected: `refused`,
	stale: `withdrawn`,
	"timed-out": `expired`
};
function signInId(e, t) {
	return t.attemptId ?? `signin_${e}_${encodeURIComponent(t.name)}_${t.principalId ?? ``}`;
}
export { PROTOCOL_TWO_INPUT_CALLBACK_KINDS, jsonValueSchema, parseProtocolTwoInputCallback, protocolTwoAnswersSettledOnForward, readProtocolTwoInputCallback };
