function clearSandboxRunning(e) {
	return e?.running === void 0 ? e : { session: e.session };
}
function markSandboxRunning(e, t) {
	return t === void 0 ? e : {
		...e,
		sandboxState: {
			session: e.sandboxState?.session ?? null,
			running: { idleTimeoutMs: t }
		}
	};
}
function isRetiredSandboxSessionState(e) {
	return e.providerName === void 0 || e.providerName === `microsandbox`;
}
const adopters = /* @__PURE__ */ new WeakMap();
function withAdoptedSandboxSessionStates(e, t) {
	return adopters.set(e, t), e;
}
function resolvePersistedSandboxSessionState(e, t) {
	if (e == null || isRetiredSandboxSessionState(e)) return null;
	if (t === void 0 || e.providerName === t.providerName) return e;
	let n = adopters.get(t.implementation)?.(e);
	return n === void 0 ? e : {
		...e,
		providerName: t.providerName,
		state: n,
		stateProtocolVersion: t.stateProtocolVersion
	};
}
const recordedSandboxProviderLookups = /* @__PURE__ */ new WeakMap();
function withRecordedSandboxProvider(e, t, n) {
	return recordedSandboxProviderLookups.set(e, {
		lookup: t,
		stopsIdle: n
	}), e;
}
async function resolveRecordedSandboxProvider(e, t, n) {
	let r = recordedSandboxProviderLookups.get(e.implementation);
	return r === void 0 ? {
		implementation: e.implementation,
		state: t
	} : await r.lookup(t, await n());
}
function recordedSandboxStopsIdle(e, t) {
	if (t == null) return !0;
	let n = recordedSandboxProviderLookups.get(e.implementation);
	return n === void 0 ? e.implementation.onSessionIdle !== void 0 : n.stopsIdle(t.state);
}
var ToolSessionSandboxUnsupportedError = class extends Error {
	constructor(e) {
		super(`Sandbox provider "${e}" cannot keep a sandbox between invokeTool calls, so a call with a key cannot open one. Call without a key for a sandbox that lasts one call, or use Vercel Sandbox, just-bash, or a custom provider that sets \`toolSessions: true\`.`), this.name = `ToolSessionSandboxUnsupportedError`;
	}
};
export { ToolSessionSandboxUnsupportedError, clearSandboxRunning, isRetiredSandboxSessionState, markSandboxRunning, recordedSandboxStopsIdle, resolvePersistedSandboxSessionState, resolveRecordedSandboxProvider, withAdoptedSandboxSessionStates, withRecordedSandboxProvider };
