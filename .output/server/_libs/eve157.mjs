import { ChannelRequestIdKey, OtelTraceEnabledKey, ScheduleIdKey, SessionTitleKey, SessionTraceSeedKey } from "./eve13.mjs";
import { isNonEmptyString } from "./eve7.mjs";
import { ConversationContextKey, normalizeConversationContext } from "./eve52.mjs";
import { isSampledTrace, resolveForwardedTraceSeed, shouldCaptureInstrumentationContent } from "./eve23.mjs";
import "./eve153.mjs";
const SEMVER_PREFIX = /^(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/;
function resolveSessionStreamVersion(e) {
	let t = e?.["$eve.stream_version"];
	if (t !== void 0 && t.length > 0) return t;
	let n = e?.["$eve.version"];
	if (n === void 0) return;
	let r = SEMVER_PREFIX.exec(n.trim());
	if (r === null) return;
	let i = Number(r[1]);
	let a = Number(r[2]);
	return i > 0 || a >= 84 ? "27" : void 0;
}
function readChannelKind(e) {
	let t = e["eve.channel"]?.kind;
	return isNonEmptyString(t) ? t : void 0;
}
function isWorkflowTraceContentVisible(e) {
	let t = e[SessionTraceSeedKey.name];
	let n = t === void 0 ? void 0 : resolveForwardedTraceSeed(t);
	if (n !== void 0 && (n.forwardedTracePolicy !== void 0 || readParentSessionId(e) !== void 0)) return recordsAllContent(n.decision);
	let r = normalizeConversationContext(e[ConversationContextKey.name]);
	let i = {
		audience: r?.audience ?? `unknown`,
		environment: r?.environment ?? `production`
	};
	let a = shouldCaptureInstrumentationContent(i);
	return !a || n?.decision === void 0 || !isWorkflowOtelTraceEnabled(e) ? a : recordsAllContent(n.decision);
}
function recordsAllContent(e) {
	return e?.action === `record` && e.recordInputs && e.recordOutputs;
}
function isWorkflowOtelTraceEnabled(e) {
	return e[OtelTraceEnabledKey.name] === !0;
}
function readSessionTraceId(e) {
	let t = e[SessionTraceSeedKey.name];
	if (t === void 0) return;
	let n = resolveForwardedTraceSeed(t);
	if (isSampledTrace(n)) return isNonEmptyString(t.traceId) ? t.traceId : void 0;
}
function readParentLineage(e) {
	let t = e[`eve.parentSession`];
	let n = t?.callId;
	let r = t?.rootSessionId;
	let i = t?.sessionId;
	let a = t?.turn?.id;
	return {
		callId: isNonEmptyString(n) ? n : void 0,
		rootSessionId: isNonEmptyString(r) ? r : void 0,
		sessionId: isNonEmptyString(i) ? i : void 0,
		turnId: isNonEmptyString(a) ? a : void 0
	};
}
function readParentSessionId(e) {
	return readParentLineage(e).sessionId;
}
function readChannelRequestId(e) {
	let t = e[ChannelRequestIdKey.name];
	return isNonEmptyString(t) ? t : void 0;
}
function readScheduleId(e) {
	let t = e[ScheduleIdKey.name];
	return isNonEmptyString(t) ? t : void 0;
}
function readSessionTitle(e) {
	let t = e[SessionTitleKey.name];
	return isNonEmptyString(t) ? t : void 0;
}
function deriveSessionTitle(e) {
	let t = collectMessageText(e);
	if (t === void 0 || t.length === 0) return;
	let n = t.replace(/\s+/gu, ` `).trim();
	if (n.length === 0) return;
	let r = Array.from(n);
	return r.length <= 125 ? n : `${r.slice(0, 124).join(``)}…`;
}
function collectMessageText(e) {
	if (typeof e == `string`) return e;
	if (!Array.isArray(e)) return;
	let t = [];
	for (let n of e) n && typeof n == `object` && n.type === `text` && typeof n.text == `string` && t.push(n.text);
	return t.length > 0 ? t.join(` `) : void 0;
}
function buildSessionAttributes(e) {
	let t = isWorkflowTraceContentVisible(e.serializedContext);
	let n = isWorkflowOtelTraceEnabled(e.serializedContext);
	return {
		"$eve.channel_request_id": readChannelRequestId(e.serializedContext),
		"$eve.schedule": readScheduleId(e.serializedContext),
		"$eve.is_otel_trace_enabled": n,
		"$eve.is_trace_content_visible": t,
		"$eve.trace_id": readSessionTraceId(e.serializedContext),
		["$eve.type"]: `session`,
		"$eve.trigger": readChannelKind(e.serializedContext),
		"$eve.title": readSessionTitle(e.serializedContext)
	};
}
function buildSubagentRootAttributes(e) {
	return {
		"$eve.channel_request_id": readChannelRequestId(e.serializedContext),
		"$eve.is_otel_trace_enabled": isWorkflowOtelTraceEnabled(e.serializedContext),
		"$eve.is_trace_content_visible": isWorkflowTraceContentVisible(e.serializedContext),
		"$eve.trace_id": readSessionTraceId(e.serializedContext),
		["$eve.type"]: `subagent`,
		"$eve.parent": e.parentSessionId,
		"$eve.parent_call": e.parentCallId,
		"$eve.parent_turn": e.parentTurnId,
		["$eve.root"]: e.rootSessionId,
		"$eve.subagent": e.identity.nodeId,
		"$eve.trigger": readChannelKind(e.serializedContext)
	};
}
export { buildSessionAttributes, buildSubagentRootAttributes, deriveSessionTitle, readParentLineage, resolveSessionStreamVersion };
