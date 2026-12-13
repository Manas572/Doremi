import { eveGlobal } from "./eve6.mjs";
import "./eve15.mjs";
const keyRegistry = eveGlobal(`eve.context-key-registry`, () => /* @__PURE__ */ new Map());
var ContextKey = class {
	name;
	codec;
	constructor(e, t = {}) {
		this.name = e, this.codec = t.codec;
		let n = keyRegistry.get(e);
		if (n !== void 0 && n.codec === void 0 != (this.codec === void 0)) throw Error(`ContextKey name collision: "${e}" is already registered ${n.codec ? `with` : `without`} a codec, but a key ${this.codec ? `with` : `without`} a codec is being registered under the same name. This silently breaks context serialization — use a distinct name.`);
		keyRegistry.set(e, this);
	}
};
function resolveKey(e) {
	return keyRegistry.get(e);
}
const AuthKey = new ContextKey(`eve.auth`);
const ToolStubsKey = new ContextKey("eve.toolStubs");
const InitiatorAuthKey = new ContextKey(`eve.initiatorAuth`);
const SteeredByKey = new ContextKey(`eve.steeredBy`);
const SessionIdKey = new ContextKey(`eve.sessionId`);
const ConversationIdKey = new ContextKey(`eve.conversationId`);
const SessionInboxKey = new ContextKey("eve.sessionInbox");
const ContinuationTokenKey = new ContextKey(`eve.continuationToken`);
const ContinuationHookTokensKey = new ContextKey(`eve.continuationHookTokens`);
const ChannelRequestIdKey = new ContextKey(`eve.channelRequestId`);
const LocalDevRequestKey = new ContextKey(`eve.internal.localDevRequest`);
const OccurrenceIdKey = new ContextKey(`eve.scheduleOccurrenceId`);
const ScheduleIdKey = new ContextKey(`eve.scheduleId`);
const ScheduleInstanceKey = new ContextKey(`eve.scheduleInstance`);
const SessionTitleKey = new ContextKey(`eve.sessionTitle`);
const ChannelDeliveryKey = new ContextKey(`eve.channelDelivery`);
const TurnDeliveryIdsKey = new ContextKey(`eve.turnDeliveryIds`);
const HistoryStateKey = new ContextKey(`eve.historyState`);
const DisabledProviderToolsKey = new ContextKey(`eve.disabledProviderTools`);
const ModelMaxOutputTokensKey = new ContextKey(`eve.modelMaxOutputTokens`);
const ChannelInstrumentationKey = new ContextKey(`eve.channelInstrumentation`);
const ParentSessionKey = new ContextKey(`eve.parentSession`);
const SessionPredecessorKey = new ContextKey(`eve.sessionPredecessor`);
const TraceRootKey = new ContextKey(`eve.traceRoot`);
const ParentTraceContextKey = new ContextKey(`eve.parentTraceContext`);
const SessionTraceSeedKey = new ContextKey(`eve.sessionTraceSeed`);
const OtelTraceEnabledKey = new ContextKey(`eve.otelTraceEnabled`);
const CapabilitiesKey = new ContextKey(`eve.capabilities`);
const SessionCallbackKey = new ContextKey("eve.sessionCallback");
const EarlierRemoteCallerKey = new ContextKey("eve.earlierRemoteCaller");
const SessionKey = new ContextKey(`eve.session`);
const SandboxKey = new ContextKey(`eve.sandbox`);
const SandboxTerminalCleanupKey = new ContextKey(`eve.internal.sandboxTerminalCleanup`);
const HandleEventKey = new ContextKey(`eve.internal.handleEvent`);
const ToolChannelKey = new ContextKey(`eve.internal.toolChannel`);
const DynamicSubagentAgentConfigKey = new ContextKey(`eve.dynamicSubagentAgentConfig`);
const AgentSessionRuntimeOverridesKey = new ContextKey(`eve.agentSessionRuntimeOverrides`);
const DynamicSkillSandboxKey = new ContextKey(`eve.dynamicSkillSandbox`);
const PendingDataPublicationsKey = new ContextKey(`eve.pendingDataPublications`);
const ConnectionRegistryKey = new ContextKey(`eve.connectionRegistry`);
export { AgentSessionRuntimeOverridesKey, AuthKey, CapabilitiesKey, ChannelDeliveryKey, ChannelInstrumentationKey, ChannelRequestIdKey, ConnectionRegistryKey, ContextKey, ContinuationHookTokensKey, ContinuationTokenKey, ConversationIdKey, DisabledProviderToolsKey, DynamicSkillSandboxKey, DynamicSubagentAgentConfigKey, EarlierRemoteCallerKey, HandleEventKey, HistoryStateKey, InitiatorAuthKey, LocalDevRequestKey, ModelMaxOutputTokensKey, OccurrenceIdKey, OtelTraceEnabledKey, ParentSessionKey, ParentTraceContextKey, PendingDataPublicationsKey, SandboxKey, SandboxTerminalCleanupKey, ScheduleIdKey, ScheduleInstanceKey, SessionCallbackKey, SessionIdKey, SessionInboxKey, SessionKey, SessionPredecessorKey, SessionTitleKey, SessionTraceSeedKey, SteeredByKey, ToolChannelKey, ToolStubsKey, TraceRootKey, TurnDeliveryIdsKey, resolveKey };
