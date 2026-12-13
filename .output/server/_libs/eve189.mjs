import { SessionAgentKey, formatLanguageModelGatewayId, readInstrumentationSessionContext, withChannelAudience } from "./eve12.mjs";
import { ContextContainer, contextStorage } from "./eve17.mjs";
import { applyLiveDeliveryAudienceCeiling, defaultContentCapture } from "./eve23.mjs";
import { SessionIdKey, SessionKey } from "./eve13.mjs";
import { jt } from "./eve22.mjs";
import { re } from "./eve19.mjs";
import { dist_exports } from "./ai.mjs";
import { aiSdkCapture, ensureAiSdkWarningLogger, gatewayCostAttributes, getRegisteredTelemetryIntegrations, readGatewayCostData, resolveTraceRootSessionId } from "./eve68.mjs";
import { localGatewayDecisionModel, recordUsage } from "./eve123.mjs";
import { withOperationTraceContext } from "./eve76.mjs";
import { R, getInstrumentationRuntime, readSessionTraceDecision, resolveInstrumentationTraceDecision } from "./eve11.mjs";
import { eveTurnIdentity } from "./eve75.mjs";
import { SESSION_STATE_KEYS, activeTurnId, storedProjection } from "./eve54.mjs";
import { addTokenUsage, sameTokenUsage, usageOf, usageSince } from "./eve37.mjs";
function resolveDecisionModel(e) {
	if (typeof e != `string`) return e;
	let t = localGatewayDecisionModel(e);
	if (t !== void 0) return t;
	let n = Reflect.get(globalThis, `AI_SDK_DEFAULT_PROVIDER`) ?? Reflect.get(dist_exports, `gateway`);
	let r = n == null ? void 0 : Reflect.get(n, `decisionModel`) ?? Reflect.get(n, `evaluationModel`);
	if (typeof r != `function`) return e;
	try {
		return r.call(n, e) ?? e;
	} catch {
		return e;
	}
}
function resolveAiSdkDecide() {
	let e = Reflect.get(dist_exports, `decide`) ?? Reflect.get(dist_exports, `experimental_decide`);
	if (typeof e != `function`) throw Error(`decide requires an installed "ai" package that exports decide or experimental_decide. Install a version of "ai" supported by eve, such as ai@^7.0.137.`);
	return e;
}
function decideWithMetadata({ model: e = "typesafe-ai/jev", state: t, questions: n, maxRetries: r, signal: i, providerOptions: a }, o) {
	let s = resolveAiSdkDecide();
	if (ensureAiSdkWarningLogger(), typeof e != `string` && typeof Reflect.get(e, `doDecide`) != `function` && typeof Reflect.get(e, `doEvaluate`) != `function`) throw TypeError(`decide requires a provider decision model implementation, not just its identity.`);
	return s({
		model: typeof e == `string` ? localGatewayDecisionModel(e) ?? e : e,
		state: t,
		questions: n,
		maxRetries: r,
		abortSignal: i,
		providerOptions: a,
		...o
	});
}
function decisionResults(e, t) {
	return Object.entries(e).flatMap(([e, n], r) => {
		let i = {
			question_index: r,
			question_name: e
		};
		if (`refused` in t) return t.refused.includes(e) ? [{
			...i,
			type: `refusal`
		}] : [];
		let a = t.answers[e];
		if (a?.type === `refusal`) return [{
			...i,
			type: `refusal`
		}];
		if (a?.type !== n.type) return [];
		if (n.type === `boolean` && typeof a.probability == `number`) return [{
			...i,
			type: `predicate`,
			probability: a.probability
		}];
		if (n.type === `choice` && typeof a.choice == `string`) {
			let e = {
				...i,
				type: `choice`,
				value: a.choice
			};
			let t = a.probabilities?.[a.choice];
			return typeof t == `number` && (e.probability = t), [e];
		}
		if (n.type === `score` && typeof a.score == `number`) {
			let e = n.criteria;
			return e.length < 2 || !e.every((e) => typeof e == `string`) ? [] : [{
				...i,
				type: `score`,
				value: a.score,
				levels: [...e]
			}];
		}
		return [];
	});
}
async function decideWithTracing(e, t) {
	let n = getInstrumentationRuntime();
	if (n === void 0) return decideWithMetadata(e);
	let r = contextStorage.getStore() ?? new ContextContainer();
	let i = readInstrumentationSessionContext(r);
	let a = r.get(SessionAgentKey)?.name ?? `eve`;
	let o = i.forwardedTracePolicy?.ceiling;
	let s = n.hooks.forTrace?.({
		agentName: a,
		...i.conversation
	}, { ceiling: o }) ?? n.hooks;
	let c = n.otelSettings;
	let l = n.decision;
	if (c === void 0 || l === void 0) return decideWithMetadata(e, { telemetry: aiSdkCapture(defaultContentCapture(i.conversation, o), s) });
	let u = r.get(SessionIdKey);
	let d = r.get(SessionKey)?.turn.id;
	let f = u === void 0 || d === void 0 ? void 0 : await n.readTurnTraceContext?.(u, d);
	let p = resolveInstrumentationTraceDecision(c, a, i.conversation, i.traceSeed, u === void 0 ? void 0 : readSessionTraceDecision(r, u));
	let m = p === void 0 ? void 0 : applyLiveDeliveryAudienceCeiling(p, i.audience, i.forwardedTracePolicy, i.conversation.environment);
	let h = R();
	let g = m?.action === `record`;
	let _ = {
		emit: g && h?.emit !== !1,
		recordInputs: g && m.recordInputs && h?.recordInputs !== !1,
		recordOutputs: g && m.recordOutputs && h?.recordOutputs !== !1
	};
	let v = withChannelAudience(jt.active(), i.audience);
	u !== void 0 && (v = withOperationTraceContext(v, {
		sessionId: u,
		rootSessionId: i.parent?.rootSessionId,
		traceSessionId: resolveTraceRootSessionId(r, u)
	}));
	let y = resolveDecisionModel(e.model ?? "typesafe-ai/jev");
	let b = await l({
		modelId: typeof y == `string` ? y : y.modelId,
		provider: typeof y == `string` ? void 0 : y.provider,
		purpose: t,
		identity: u === void 0 || d === void 0 ? void 0 : eveTurnIdentity({
			sessionId: u,
			rootSessionId: i.parent?.rootSessionId,
			turnId: d
		}),
		agentName: c.functionId ?? a,
		capture: _,
		parent: f ?? i.traceSeed,
		context: v
	});
	let x = {
		integrations: [...getRegisteredTelemetryIntegrations({ excludeEveOtelIntegration: !0 })],
		...aiSdkCapture(b.capture, s)
	};
	try {
		let t = await b.run(() => decideWithMetadata({
			...e,
			model: y
		}, { telemetry: x }));
		return b.attributes({
			"gen_ai.response.id": t.response.id,
			"gen_ai.response.model": t.response.modelId,
			...gatewayCostAttributes(readGatewayCostData(t.providerMetadata) ?? {})
		}), await b.complete({
			output: decisionResults(e.questions, { answers: t.answers }),
			usage: {
				inputTokens: t.usage.inputTokens,
				outputTokens: t.usage.outputTokens
			}
		}), t;
	} catch (t) {
		throw await b.complete(re.isInstance(t) ? { output: decisionResults(e.questions, { refused: t.questionIds }) } : {
			failed: !0,
			errorCode: `decision_error`
		}), t;
	}
}
const REPORTED_SESSION_USAGE_STATE_KEY = SESSION_STATE_KEYS.reportedSessionUsage;
const NO_USAGE = {
	cacheReadTokens: 0,
	cacheWriteTokens: 0,
	inputTokens: 0,
	outputTokens: 0
};
function sessionUsage(e) {
	return storedProjection(e.state).view.usage.total;
}
function turnUsage(e, t) {
	let n = NO_USAGE;
	for (let r of Object.values(e.runs)) {
		if (r.usage === void 0) continue;
		let { owner: i } = r;
		(`turnId` in i ? i.turnId : e.changes[i.changeId]?.turnId) === t && (n = addTokenUsage(n, r.usage));
	}
	return n;
}
function takeSessionUsageDelta(e) {
	let t = sessionUsage(e);
	return {
		delta: usageSince(t, reportedUsage(e.state)),
		session: withReported(e, t)
	};
}
function markUsageReported(e, t) {
	return withReported(e, addTokenUsage(reportedUsage(e.state), t));
}
function withModelUsage(e, t) {
	return {
		...e,
		usage: {
			byKind: { model: t },
			total: t
		}
	};
}
function reportedUsage(e) {
	return e?.[REPORTED_SESSION_USAGE_STATE_KEY] ?? NO_USAGE;
}
function withReported(e, t) {
	return {
		...e,
		state: {
			...e.state,
			[REPORTED_SESSION_USAGE_STATE_KEY]: t
		}
	};
}
function gatewayModelId(e) {
	try {
		return formatLanguageModelGatewayId(e);
	} catch {
		return;
	}
}
function extractTokenUsageDelta(e) {
	let { usage: t } = e;
	if (t !== void 0 || e.costUsd !== void 0) return {
		cacheReadTokens: t?.inputTokenDetails?.cacheReadTokens,
		cacheWriteTokens: t?.inputTokenDetails?.cacheWriteTokens,
		costUsd: e.costUsd,
		inputTokens: t?.inputTokens,
		outputTokens: t?.outputTokens
	};
}
function runUsageOf(e) {
	let { usage: t } = e;
	if (t !== void 0 || e.costUsd !== void 0) return usageOf({
		cacheReadTokens: t?.inputTokenDetails?.cacheReadTokens,
		cacheWriteTokens: t?.inputTokenDetails?.cacheWriteTokens,
		costUsd: e.costUsd,
		inputTokens: t?.inputTokens,
		outputTokens: t?.outputTokens
	});
}
function extractGatewayCostUsd(e) {
	let t = readGatewayMetadata(e)?.cost;
	if (typeof t == `number` && Number.isFinite(t)) return t;
	if (typeof t == `string`) {
		let e = Number(t);
		return Number.isFinite(e) ? e : void 0;
	}
}
function readGatewayGenerationId(e) {
	let t = readGatewayMetadata(e)?.generationId;
	return typeof t == `string` && t.length > 0 ? t : void 0;
}
function readGatewayMetadata(e) {
	let t = e?.gateway;
	return t && typeof t == `object` && !Array.isArray(t) ? t : void 0;
}
function modelUsageRecorder(e, t) {
	let { setAttributes: n } = e;
	if (n === void 0) return async () => {};
	let r = activeTurnId(e.position());
	let i = turnUsage(e.view().projection.view, r);
	let a = gatewayModelId(t);
	return async (t) => {
		let o = turnUsage(e.view().projection.view, r);
		let s = t.pendingUsage === void 0 ? o : addTokenUsage(o, t.pendingUsage);
		t.ifChanged && sameTokenUsage(s, i) || await n({
			"$eve.model": a,
			"$eve.input_tokens": s.inputTokens,
			"$eve.output_tokens": s.outputTokens,
			"$eve.cache_read_tokens": s.cacheReadTokens,
			"$eve.cache_write_tokens": s.cacheWriteTokens,
			"$eve.cost_usd": s.costUsd,
			"$eve.tool_count": t.tools
		});
	};
}
async function decideFor(e, t) {
	let n = await decideWithTracing(t, e);
	return await recordUsage({
		costUsd: extractGatewayCostUsd(n.providerMetadata),
		inputTokens: n.usage.inputTokens,
		outputTokens: n.usage.outputTokens
	}, { kind: `decision` }), {
		answers: n.answers,
		usage: {
			inputTokens: n.usage.inputTokens,
			outputTokens: n.usage.outputTokens,
			totalTokens: n.usage.totalTokens
		}
	};
}
export { NO_USAGE, decideFor, extractGatewayCostUsd, extractTokenUsageDelta, gatewayModelId, markUsageReported, modelUsageRecorder, readGatewayGenerationId, runUsageOf, sessionUsage, takeSessionUsageDelta, withModelUsage };
