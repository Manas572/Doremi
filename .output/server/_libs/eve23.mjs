const CHANNEL_AUDIENCES = [
	`public`,
	`private`,
	`unknown`
];
function normalizeChannelAudience(e) {
	return typeof e == `string` && CHANNEL_AUDIENCES.includes(e) ? e : `unknown`;
}
const DROP_INSTRUMENTATION = { action: `drop` };
const FAIL_CLOSED_FORWARDED_TRACE_ASSERTION = {
	ceiling: {
		recordInputs: !1,
		recordOutputs: !1
	},
	originAudience: `unknown`
};
function isSampledTrace(e) {
	return !!(e.traceFlags & 1);
}
function shouldCaptureInstrumentationContent(e) {
	return e.audience === `public` || e.environment === `development`;
}
function readInstrumentationDecision(e) {
	if (e === void 0) return;
	if (typeof e != `object` || !e || Array.isArray(e)) return DROP_INSTRUMENTATION;
	let t = e;
	return t.action === `drop` ? DROP_INSTRUMENTATION : t.action === `record` && typeof t.recordInputs == `boolean` && typeof t.recordOutputs == `boolean` ? {
		action: `record`,
		recordInputs: t.recordInputs,
		recordOutputs: t.recordOutputs,
		...t.explicitContentAudience !== void 0 && CHANNEL_AUDIENCES.includes(t.explicitContentAudience) ? { explicitContentAudience: t.explicitContentAudience } : void 0
	} : DROP_INSTRUMENTATION;
}
function intersectInstrumentationDecisions(e, t) {
	if (e.action === `drop` || t.action === `drop`) return DROP_INSTRUMENTATION;
	let n = e.explicitContentAudience === void 0 ? t.explicitContentAudience : t.explicitContentAudience === void 0 || e.explicitContentAudience === t.explicitContentAudience ? e.explicitContentAudience : void 0;
	return {
		action: `record`,
		recordInputs: e.recordInputs && t.recordInputs,
		recordOutputs: e.recordOutputs && t.recordOutputs,
		...n === void 0 ? void 0 : { explicitContentAudience: n }
	};
}
function applyAudienceCeiling(e, t) {
	return e.action === `drop` || e.explicitContentAudience === t.audience || shouldCaptureInstrumentationContent(t) ? e : {
		action: `record`,
		recordInputs: !1,
		recordOutputs: !1
	};
}
function resolveTracePolicy(e, t, n) {
	try {
		let n = e?.(t);
		return resolveTracePolicyDecision(n ?? !0, t);
	} catch (e) {
		try {
			n?.(e);
		} catch {}
		return DROP_INSTRUMENTATION;
	}
}
function resolveTracePolicyDecision(e, t) {
	if (e === !1) return DROP_INSTRUMENTATION;
	if (e === !0) {
		let e = shouldCaptureInstrumentationContent(t);
		return {
			action: `record`,
			recordInputs: e,
			recordOutputs: e
		};
	}
	return e.emit ? {
		action: `record`,
		recordInputs: e.recordInputs,
		recordOutputs: e.recordOutputs,
		...e.recordInputs || e.recordOutputs ? { explicitContentAudience: t.audience } : void 0
	} : DROP_INSTRUMENTATION;
}
function decisionToTraceContentCeiling(e) {
	let t = readInstrumentationDecision(e);
	return t?.action === `record` ? {
		recordInputs: t.recordInputs,
		recordOutputs: t.recordOutputs
	} : void 0;
}
function traceContentCeilingToDecision(e) {
	return {
		action: `record`,
		...e
	};
}
function formatTraceContentCeiling(e) {
	return `i${e.recordInputs ? `1` : `0`}o${e.recordOutputs ? `1` : `0`}`;
}
function defaultContentCapture(e, t) {
	let n = shouldCaptureInstrumentationContent(e);
	return {
		recordInputs: n && t?.recordInputs !== !1,
		recordOutputs: n && t?.recordOutputs !== !1
	};
}
function applyLiveDeliveryAudienceCeiling(e, t, n, r) {
	return n !== void 0 && (t === `unknown` || t === n.originAudience) ? e : applyAudienceCeiling(e, {
		audience: t,
		environment: r
	});
}
function readForwardedTraceAssertion(e) {
	if (e === void 0) return;
	if (typeof e != `object` || !e || Array.isArray(e)) return FAIL_CLOSED_FORWARDED_TRACE_ASSERTION;
	let t = e;
	let n = t.ceiling;
	return typeof n != `object` || !n || typeof n.recordInputs != `boolean` || typeof n.recordOutputs != `boolean` || t.originAudience !== `public` && t.originAudience !== `private` && t.originAudience !== `unknown` ? FAIL_CLOSED_FORWARDED_TRACE_ASSERTION : {
		ceiling: {
			recordInputs: n.recordInputs,
			recordOutputs: n.recordOutputs
		},
		originAudience: t.originAudience
	};
}
function resolveForwardedTraceSeed(e, t) {
	if (e === void 0) return;
	let n = readForwardedTraceAssertion(Object.prototype.hasOwnProperty.call(e, `forwardedTracePolicy`) ? e.forwardedTracePolicy : t);
	let r = readInstrumentationDecision(e.decision);
	if (n !== void 0) {
		let e = traceContentCeilingToDecision(n.ceiling);
		r = r === void 0 ? DROP_INSTRUMENTATION : intersectInstrumentationDecisions(r, e);
	}
	return {
		decision: r,
		forwardedTracePolicy: n,
		traceFlags: r?.action === `drop` ? e.traceFlags & -2 : e.traceFlags
	};
}
export { FAIL_CLOSED_FORWARDED_TRACE_ASSERTION, applyAudienceCeiling, applyLiveDeliveryAudienceCeiling, decisionToTraceContentCeiling, defaultContentCapture, formatTraceContentCeiling, intersectInstrumentationDecisions, isSampledTrace, normalizeChannelAudience, readForwardedTraceAssertion, readInstrumentationDecision, resolveForwardedTraceSeed, resolveTracePolicy, resolveTracePolicyDecision, shouldCaptureInstrumentationContent, traceContentCeilingToDecision };
