import { W, instrumentationEventForTraceDecision, withoutInstrumentationContent } from "./eve11.mjs";
import { withChannelAudience } from "./eve12.mjs";
import { SessionTraceSeedKey } from "./eve13.mjs";
import { contextStorage } from "./eve17.mjs";
import { $, dt, jt } from "./eve22.mjs";
import { applyLiveDeliveryAudienceCeiling, isSampledTrace, normalizeChannelAudience, readInstrumentationDecision, resolveForwardedTraceSeed, resolveTracePolicyDecision } from "./eve23.mjs";
import { ConversationContextKey } from "./eve52.mjs";
import { eveTurnIdentity } from "./eve75.mjs";
function createMemoryInstrumentation(e) {
	return { async execute(t, n) {
		let { hooks: r, rootSessionId: i, traceSessionId: a } = e.resolveContext();
		let o = {
			...t,
			rootSessionId: i,
			traceSessionId: a,
			sessionId: e.sessionId
		};
		await r.publish({
			...o,
			type: `memory.operation.started`
		});
		try {
			let t = await e.runInContext({
				...o,
				type: `memory.operation`
			}, n);
			return await r.publish({
				outcome: `completed`,
				...o,
				outputRecords: t.outputRecords,
				recordCount: t.recordCount,
				type: `memory.operation.settled`
			}), t.value;
		} catch (e) {
			throw await r.publish({
				outcome: `failed`,
				...o,
				error: e,
				type: `memory.operation.settled`
			}), e;
		}
	} };
}
async function instrumentMemoryOperation(e, t, n) {
	return e === void 0 ? (await n()).value : await e.execute(typeof t == `function` ? t() : t, n);
}
function createEveCapturePolicy(e) {
	return {
		async projectEvent(t) {
			let n = await e.stateStore.get(`session`, `scope` in t ? t.scope.sessionId : t.sessionId);
			let r = audienceForEvent(t, n?.channelAudience);
			let i = `traceSeed` in t ? t.traceSeed : void 0;
			let a = contextStorage.getStore()?.get(SessionTraceSeedKey);
			let o = resolveForwardedTraceSeed(a);
			let s = resolveForwardedTraceSeed(i, o?.forwardedTracePolicy);
			let decisionForTrace = (t) => t === void 0 ? void 0 : resolveTracePolicyDecision(isSampledTrace(t), {
				audience: r,
				environment: e.environment
			});
			let c = s?.decision ?? o?.decision ?? readInstrumentationDecision(n?.decision) ?? decisionForTrace(i) ?? decisionForTrace(a) ?? decisionForTrace(n?.context);
			if (c === void 0) return withoutInstrumentationContent(t);
			let l = s === void 0 || !(`traceSeed` in t) || t.traceSeed === void 0 ? t : {
				...t,
				traceSeed: {
					...t.traceSeed,
					decision: s.decision,
					traceFlags: s.traceFlags
				}
			};
			return instrumentationEventForTraceDecision(l, applyLiveDeliveryAudienceCeiling(c.action === `drop` ? c : {
				...c,
				recordInputs: e.recordInputs && c.recordInputs,
				recordOutputs: e.recordOutputs && c.recordOutputs
			}, r, s?.forwardedTracePolicy ?? o?.forwardedTracePolicy, e.environment), {
				audience: r,
				environment: e.environment
			}, { applyAudienceCeiling: !1 });
		},
		async forOperation(t) {
			let n = await e.stateStore.get(`session`, t.sessionId);
			let r = contextStorage.getStore();
			let i = resolveForwardedTraceSeed(r?.get(SessionTraceSeedKey));
			let a = i?.decision ?? n?.decision;
			let o = a === void 0 ? void 0 : applyLiveDeliveryAudienceCeiling(a, normalizeChannelAudience(t.channelAudience ?? r?.get(ConversationContextKey)?.audience ?? n?.channelAudience), i?.forwardedTracePolicy, e.environment);
			return {
				recordInputs: e.recordInputs && o?.action === `record` && o.recordInputs,
				recordOutputs: e.recordOutputs && o?.action === `record` && o.recordOutputs
			};
		}
	};
}
function audienceForEvent(e, t) {
	return `delivery` in e ? normalizeChannelAudience(e.delivery?.channelAudience) : `scope` in e && e.scope.channelAudience !== void 0 ? normalizeChannelAudience(e.scope.channelAudience) : e.type === `session.started` ? normalizeChannelAudience(e.channelAudience) : normalizeChannelAudience(t);
}
function recordMemoryToolStore(e, t) {
	W()?.memory?.store({
		storeId: e,
		slot: t
	});
}
function createAgentMemoryInstrumentation(e) {
	let t = createEveCapturePolicy({
		stateStore: e.stateStore,
		environment: e.environment,
		recordInputs: e.recordInputs === !0,
		recordOutputs: e.recordOutputs === !0
	});
	return { async runInContext(n, r) {
		let i = await e.stateStore.get(`session`, n.sessionId);
		let a = n.turnId === void 0 ? void 0 : await e.stateStore.get(`turn`, JSON.stringify([n.sessionId, n.turnId]));
		let o = W();
		let s = o?.reference ?? a?.context ?? i?.context;
		if (s === void 0) return await r();
		let c = o === void 0 ? withChannelAudience($.setSpan(dt, $.wrapSpanContext(s)), i?.channelAudience) : jt.active();
		let l = {
			emit: !!(s.traceFlags & 1),
			...await t.forOperation({ sessionId: n.sessionId })
		};
		let u = {
			identity: eveTurnIdentity({
				...n,
				turnId: n.turnId ?? ``
			}),
			parent: s,
			context: c,
			capture: l,
			phase: n.phase,
			slot: n.slot,
			storeId: n.storeId,
			describe(e) {
				let t = e;
				return {
					recordCount: t.recordCount,
					records: t.outputRecords
				};
			}
		};
		let d = e.tracing.memory;
		return n.operationName === `search_memory` ? await d.search(u, r) : await d.write(u, r);
	} };
}
export { createAgentMemoryInstrumentation, createEveCapturePolicy, createMemoryInstrumentation, instrumentMemoryOperation, recordMemoryToolStore };
