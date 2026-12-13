import { loadContext } from "./eve17.mjs";
import { readSessionSchedule } from "./eve11.mjs";
import { ConversationContextKey } from "./eve52.mjs";
import { SandboxKey, SessionKey } from "./eve13.mjs";
import { resolvedCoreHost } from "./eve18.mjs";
function buildCallbackContext() {
	let e = loadContext();
	let t = e.require(SessionKey);
	let n = e.get(ConversationContextKey);
	return {
		session: {
			id: t.sessionId,
			auth: t.auth,
			turn: t.turn,
			parent: t.parent,
			schedule: readSessionSchedule(e),
			predecessor: t.predecessor
		},
		...n !== void 0 && { conversation: n },
		getSandbox: sandboxOf(e)
	};
}
function sandboxOf(e) {
	return ((t) => {
		let n = e.get(SandboxKey);
		if (n === void 0) throw Error(`eve sandbox runtime access is unavailable in the current async context. Call ctx.getSandbox() only from authored runtime functions such as tools, hooks, dynamic values, and channel events.`);
		if (t !== void 0 && n.environment !== t) throw Error(`The requested sandbox environment is not active for the current session.`);
		return n.get().then((e) => {
			if (e === null) throw Error(`The sandbox is not available in the current authored runtime context.`);
			return withRuntimeSandboxLifecycle(e, async (e) => {
				if (n.delete === void 0) throw Error(`The active sandbox runtime does not support deletion.`);
				await n.delete(e);
			}, async () => await n.stop());
		});
	});
}
function withRuntimeSandboxLifecycle(e, t, n) {
	let r = new Proxy(Object.create(null), {
		get(r, i) {
			if (i === `delete`) return t;
			if (i === `stop`) return n;
			let a = Reflect.get(e, i, e);
			return typeof a == `function` ? a.bind(e) : a;
		},
		getOwnPropertyDescriptor(t, n) {
			if (n === `delete` || n === `stop`) return {
				configurable: !0,
				enumerable: !0,
				writable: !1
			};
			let r = Reflect.getOwnPropertyDescriptor(e, n);
			return r === void 0 ? void 0 : {
				...r,
				configurable: !0
			};
		},
		has(t, n) {
			return n === `delete` || n === `stop` || Reflect.has(e, n);
		},
		ownKeys() {
			return [.../* @__PURE__ */ new Set([
				...Reflect.ownKeys(e),
				`delete`,
				`stop`
			])];
		}
	});
	let i = resolvedCoreHost().attachments.forwardSessionFastPaths;
	return i === void 0 ? r : i(e, r);
}
export { buildCallbackContext, sandboxOf, withRuntimeSandboxLifecycle };
