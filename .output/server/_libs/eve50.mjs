import { contextStorage, loadContext } from "./eve17.mjs";
import { ContextKey, SessionIdKey } from "./eve13.mjs";
import { sessionCommandHookToken, sessionInboxHookToken } from "./eve15.mjs";
import { createEveConnectionCallbackRoutePath } from "./eve48.mjs";
import { joinEveRoutePath } from "./eve49.mjs";
import { CallbackBaseUrlKey, PendingAuthorizationResultKey } from "./eve51.mjs";
function normalizePublicRoutePrefix(e) {
	let t = e?.trim();
	if (t === void 0 || t.length === 0) return;
	let n = (t.startsWith(`/`) ? t : `/${t}`).replace(/\/+$/, ``);
	return n.length === 0 ? void 0 : n;
}
function resolveVercelProductionCallbackBaseUrl() {
	return process.env.VERCEL_ENV === `production` && process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null;
}
function resolveWorkflowCallbackBaseUrl(e) {
	let t = process.env.WORKFLOW_LOCAL_BASE_URL?.trim() || void 0;
	let n = (resolveVercelProductionCallbackBaseUrl() ?? t ?? e).replace(/\/$/, ``);
	let r = normalizePublicRoutePrefix(process.env["EVE_PUBLIC_ROUTE_PREFIX"]);
	return r === void 0 ? n : `${n}${r}`;
}
function createBrowserCallbackUrl(e, t) {
	let n = new URL(t, `http://eve.local`);
	let r = new URL(e);
	return r.pathname = joinEveRoutePath(r.pathname, n.pathname), r.search = n.search, r.toString();
}
function createWorkflowCallbackUrl(e, t) {
	return createBrowserCallbackUrl(e, t);
}
const ENCODING = `0123456789ABCDEFGHJKMNPQRSTVWXYZ`;
const TIME_MAX = 2 ** 48 - 1;
function createUlidFactory() {
	let e = -1;
	let t = /* @__PURE__ */ new Uint8Array(10);
	return function() {
		let n = Date.now();
		if (!Number.isInteger(n) || n < 0 || n > TIME_MAX) throw Error(`Cannot mint a ULID: timestamp must be an integer from 0 to ${TIME_MAX}.`);
		if (n > e) e = n, randomFill(t);
		else if (!incrementRandom(t)) {
			if (e === TIME_MAX) throw Error(`Cannot mint a ULID: random component overflowed at the maximum timestamp.`);
			e += 1, randomFill(t);
		}
		return `${encodeTime(e)}${encodeRandom(t)}`;
	};
}
const createUlid = createUlidFactory();
function randomFill(e) {
	let t = globalThis.crypto;
	if (typeof t?.getRandomValues != `function`) throw Error(`Cannot mint a ULID: globalThis.crypto.getRandomValues is unavailable.`);
	t.getRandomValues(e);
}
function encodeTime(e) {
	let t = e;
	let n = ``;
	for (let e = 0; e < 10; e += 1) n = ENCODING[t % 32] + n, t = Math.floor(t / 32);
	return n;
}
function encodeRandom(e) {
	let t = 0;
	let n = 0;
	let r = ``;
	for (let i of e) {
		for (t = t << 8 | i, n += 8; n >= 5;) n -= 5, r += ENCODING[t >>> n & 31];
		t &= (1 << n) - 1;
	}
	return r;
}
function incrementRandom(e) {
	for (let t = e.length - 1; t >= 0; --t) {
		let n = e[t] ?? 0;
		if (n < 255) return e[t] = n + 1, e.fill(0, t + 1), !0;
	}
	return !1;
}
function hasPendingAuthorizationResult(e, t) {
	let n = contextStorage.getStore()?.get(PendingAuthorizationResultKey);
	return n === void 0 || n.length === 0 ? !1 : n.some((n) => n.name === e && (t === void 0 || n.instanceId === void 0 || n.instanceId === t));
}
function consumeAuthorizationResult(e, t) {
	let n = loadContext();
	let r = n.get(PendingAuthorizationResultKey);
	if (!r || r.length === 0) return;
	let i = r.findIndex((n) => n.name === e && n.instanceId === t);
	if (i === -1 && t !== void 0 && r.some((t) => t.name === e && t.instanceId !== void 0)) throw Error(`Authorization for "${e}" cannot complete because its resolved connection changed while sign-in was pending. Start sign-in again.`);
	if (i === -1) return;
	let a = r[i];
	let o = r.filter((e, t) => t !== i);
	return n.delete(PendingAuthorizationResultKey), o.length > 0 && n.set(PendingAuthorizationResultKey, o), a;
}
function getHookUrl(e, t) {
	let n = loadContext();
	let r = n.get(SessionIdKey);
	let i = n.get(CallbackBaseUrlKey);
	let a = n.get(AuthorizationHookKey) ?? (r ? authHookToken(r) : void 0);
	if (a && i) return createBrowserCallbackUrl(i, createEveConnectionCallbackRoutePath(e, t, a));
}
function createAuthorizationAttempt(e) {
	let t = createUlid();
	let n = getHookUrl(e, t);
	return n === void 0 ? void 0 : {
		attemptId: t,
		hookUrl: n
	};
}
function authHookToken(e) {
	return sessionInboxHookToken(sessionCommandHookToken(e));
}
const AuthorizationHookKey = new ContextKey(`eve.authorizationHook`);
export { AuthorizationHookKey, authHookToken, consumeAuthorizationResult, createAuthorizationAttempt, createUlid, createWorkflowCallbackUrl, getHookUrl, hasPendingAuthorizationResult, normalizePublicRoutePrefix, resolveWorkflowCallbackBaseUrl };
