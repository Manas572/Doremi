import { ContextKey } from "./eve13.mjs";
import { activeTurnIdOf } from "./eve61.mjs";
import { interactionOwner } from "./eve8.mjs";
import { parseEveConnectionCallbackRoutePath } from "./eve48.mjs";
import { CallbackBaseUrlKey } from "./eve51.mjs";
import { authHookToken } from "./eve50.mjs";
import { sameRelayedSignIn, sameSignIn, waitingSignIn } from "./eve55.mjs";
const LOCAL_HTTP_VERCEL_CONNECT_HOSTNAMES = /* @__PURE__ */ new Set([
	`127.0.0.1`,
	`0.0.0.0`,
	`::1`,
	`[::1]`
]);
function resolveAuthorizationCallbackUrl(e) {
	return e.authorization.vercelConnect === void 0 ? e.callbackUrl : vercelConnectCallbackUrl(e.callbackUrl);
}
function vercelConnectCallbackUrl(e) {
	let t;
	try {
		t = new URL(e);
	} catch {
		return e;
	}
	return t.protocol !== `http:` || !LOCAL_HTTP_VERCEL_CONNECT_HOSTNAMES.has(t.hostname) ? e : (t.hostname = `localhost`, t.toString());
}
function stampChallengeDisplayName(e, t) {
	let n = t.displayName ?? e.displayName;
	return n === e.displayName ? e : {
		...e,
		displayName: n
	};
}
function ownCallbacks(e, t) {
	return {
		origin: new URL(vercelConnectCallbackUrl(t)).origin,
		sessionId: e
	};
}
function localSignInCallback(e, t) {
	let n = e.request.signIn?.callbackUrl;
	if (n === void 0 || !URL.canParse(n)) return;
	let r = new URL(n);
	if (r.origin !== t.origin) return;
	let i = parseEveConnectionCallbackRoutePath(r.pathname);
	let a = e.origin?.sessionId ?? t.sessionId;
	return i?.token === authHookToken(a) ? i : void 0;
}
function callsBackFor(e) {
	return (t) => localSignInCallback(t, e) !== void 0;
}
const ResumeSignInKey = new ContextKey(`eve.resumeSignIn`);
function stepCallbacks(e, t) {
	let n = e.get(CallbackBaseUrlKey);
	return n === void 0 ? void 0 : ownCallbacks(t, n);
}
function stepSignInWaiter(e, t) {
	let n = stepCallbacks(e, t);
	if (n === void 0) return;
	let r = callsBackFor(n);
	return (e, t, n) => waitingSignIn(e, t, r, n);
}
async function settleEndingSignIns(e, t, n, r) {
	let i = stepCallbacks(e, t);
	if (i === void 0) return;
	let a = r.flatMap((e) => {
		if (e.type !== `interaction.settled`) return [];
		let { interactionId: t, outcome: r, reason: a } = e.data;
		return r === `accepted` || r === `declined` ? [] : signInsEnded(n, {
			interactionId: t,
			reason: a ?? r
		}, i);
	});
	a.length > 0 && await settleSignIns(e.require(ResumeSignInKey), a);
}
function signInsEnded(e, t, n) {
	return Object.values(e.interactions).flatMap((e) => {
		if (e.status !== `open` || e.request.signIn?.waitsOn !== t.interactionId) return [];
		let r = localSignInCallback(e, n);
		return r === void 0 ? [] : [{
			callback: r,
			params: { error: t.reason }
		}];
	});
}
async function settleSignIns(e, t) {
	await Promise.all(t.map(({ callback: t, params: n }) => e(t.token, {
		kind: `authorization-callback`,
		payloads: [{ authorizationCallback: {
			attemptId: t.attemptId,
			callback: {
				method: `GET`,
				params: n
			},
			connectionName: t.name
		} }]
	})));
}
function signInsAnswered(e, t, n) {
	let r = t.outcome === `declined` ? { error: "access_denied" } : {};
	return Object.values(e.interactions).flatMap((e) => {
		if (e.interactionId === t.interactionId || e.status !== `open` || `responseId` in e.subject || e.request.signIn === void 0 || !sameRelayedSignIn(e.request.signIn, t.signIn)) return [];
		let i = localSignInCallback(e, n);
		return i === void 0 ? [] : [{
			callback: i,
			params: r
		}];
	});
}
function terminalSignInFailure(e, t) {
	let n = activeTurnIdOf(e);
	if (n === void 0) return;
	let r = e.view;
	return Object.values(r.interactions).find((e) => {
		let i = e.request.signIn;
		return i !== void 0 && interactionOwner(r, e).turnId === n && rulesOutReasking(e) && sameSignIn({
			candidateId: `responseId` in e.subject ? e.subject.responseId : void 0,
			grant: i.grant,
			name: i.name,
			principal: i.principal
		}, t);
	});
}
function rulesOutReasking(e) {
	let { outcome: t } = e;
	switch (t) {
		case void 0:
		case `accepted`:
		case `invalid`: return !1;
		case `failed`: return e.response?.retryable === !1;
		case `declined`:
		case `withdrawn`:
		case `interrupted`:
		case `abandoned`:
		case `expired`: return !0;
		default: return t;
	}
}
export { ResumeSignInKey, callsBackFor, localSignInCallback, ownCallbacks, resolveAuthorizationCallbackUrl, settleEndingSignIns, settleSignIns, signInsAnswered, signInsEnded, stampChallengeDisplayName, stepSignInWaiter, terminalSignInFailure };
