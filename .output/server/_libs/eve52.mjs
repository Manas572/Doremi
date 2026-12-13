import { isNonEmptyString } from "./eve7.mjs";
import { ContextKey } from "./eve13.mjs";
import { normalizeChannelAudience } from "./eve23.mjs";
const FRAMEWORK_CHANNEL_KINDS = /* @__PURE__ */ new Set([
	`http`,
	`schedule`,
	`subagent`
]);
function isInstrumentationChannelKind(e) {
	return e.startsWith(`channel:`) || FRAMEWORK_CHANNEL_KINDS.has(e);
}
function normalizeInstrumentationChannelKind(e) {
	return e !== void 0 && isInstrumentationChannelKind(e) ? e : `unknown`;
}
const CONVERSATION_SPACE_TYPES = [`direct`, `shared`];
function readSpaceId(e) {
	if (typeof e != `string`) return;
	let t = e.trim();
	if (!(t.length === 0 || t.length > 512 || /[\u0000-\u001f\u007f]/u.test(t))) return t;
}
function normalizeConversationSpace(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return;
	let t = e;
	let n = readSpaceId(t.id);
	let r = t.type;
	if (n === void 0 || typeof r != `string` || !CONVERSATION_SPACE_TYPES.includes(r)) return;
	let i = readSpaceId(t.workspaceId);
	let a = t.visibility === `public` || t.visibility === `private` ? t.visibility : void 0;
	return {
		id: n,
		type: r,
		...a !== void 0 && { visibility: a },
		...i !== void 0 && { workspaceId: i }
	};
}
const UNKNOWN_CONVERSATION_CONTEXT = {
	audience: `unknown`,
	channel: { kind: `unknown` },
	environment: `production`,
	principalType: `anonymous`
};
function resolveConversationContext(e, t, n = {}) {
	return e === void 0 ? {
		...UNKNOWN_CONVERSATION_CONTEXT,
		audience: t.forwardedTracePolicy?.originAudience ?? `unknown`,
		channel: { kind: normalizeInstrumentationChannelKind(t.channelKind) },
		environment: t.environment,
		principalType: t.principalType ?? `anonymous`
	} : !n.forwardedOverridesStored || t.forwardedTracePolicy === void 0 ? e : {
		...e,
		audience: t.forwardedTracePolicy.originAudience
	};
}
const ConversationContextKey = new ContextKey(`eve.conversation`, { codec: {
	serialize: (e) => e,
	deserialize: (e) => {
		if (typeof e != `object` || !e || Array.isArray(e)) return UNKNOWN_CONVERSATION_CONTEXT;
		let t = normalizeConversationContext(e);
		return t === void 0 ? UNKNOWN_CONVERSATION_CONTEXT : t;
	}
} });
function normalizeConversationContext(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return;
	let t = e;
	let n = normalizeConversationChannel(t.channel);
	let r = t.environment;
	let i = t.principalType;
	if (n === void 0 || r !== `development` && r !== `preview` && r !== `production` || !isNonEmptyString(i)) return;
	let a = normalizeConversationSpace(t.space);
	return {
		audience: normalizeChannelAudience(t.audience),
		channel: n,
		environment: r,
		principalType: i,
		...a !== void 0 && { space: a }
	};
}
function normalizeConversationChannel(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return;
	let t = e;
	return {
		kind: normalizeInstrumentationChannelKind(typeof t.kind == `string` ? t.kind : void 0),
		name: isNonEmptyString(t.name) ? t.name : void 0
	};
}
export { ConversationContextKey, isInstrumentationChannelKind, normalizeConversationContext, normalizeConversationSpace, normalizeInstrumentationChannelKind, resolveConversationContext };
