import { resolveConversationId } from "./eve69.mjs";
import { q } from "./eve11.mjs";
function checkpointContent(e) {
	if (e !== void 0) try {
		return JSON.parse(e);
	} catch {
		return;
	}
}
function eveTurnIdentity(e) {
	return {
		conversationId: resolveConversationId(e.rootSessionId ?? e.sessionId),
		runId: e.sessionId,
		turnId: e.turnId
	};
}
function createEveTracing(e) {
	return q({
		telemetry: e.telemetry,
		checkpointer: {
			get: (t) => e.stateStore.get(`checkpoint`, t),
			set: (t, n) => e.stateStore.set(`checkpoint`, t, n),
			delete: (t) => e.stateStore.delete(`checkpoint`, t)
		}
	});
}
export { checkpointContent, createEveTracing, eveTurnIdentity };
