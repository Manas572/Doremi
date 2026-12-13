const SIGN_IN_DECLINED = `access_denied`;
function withSignIns(e, t) {
	let n = resolveActiveAuthorizationChallenges(t);
	let r = supersededChallenges(e, n);
	return [...e.filter((e) => !r.includes(e)), ...n];
}
function resolveActiveAuthorizationChallenges(e) {
	return e.filter((t, n) => !e.slice(n + 1).some((e) => sameSignIn(t, e)));
}
function supersededChallenges(e, t) {
	return e.filter((e) => t.some((t) => sameSignIn(e, t)));
}
function sameSignIn(e, t) {
	let n = e.grant !== void 0 && e.grant === t.grant && e.candidateId === t.candidateId;
	return (e.name === t.name || n) && samePrincipal(e.principal, t.principal);
}
function samePrincipal(e, t) {
	return e === void 0 || t === void 0 ? e === t : e.type === t.type && e.id === t.id && e.issuer === t.issuer;
}
function signInAttemptKey(e) {
	return e.attemptId ?? e.candidateId ?? e.name;
}
function callbackOrigin(e) {
	if (e !== void 0 && URL.canParse(e)) return new URL(e).origin;
}
function sameRelayedSignIn(e, t) {
	return e.grant !== void 0 && e.grant === t.grant && samePrincipal(e.principal, t.principal) && callbackOrigin(e.callbackUrl) !== void 0 && callbackOrigin(e.callbackUrl) === callbackOrigin(t.callbackUrl);
}
function waitingSignIn(e, t, n, r = /* @__PURE__ */ new Set()) {
	let i = t.request.signIn;
	if (i === void 0 || i.waitsOn !== void 0 || `responseId` in t.subject || n === void 0 || !n(t)) return t;
	let a = Object.values(e.interactions).find((e) => e.status === `open` && !r.has(e.interactionId) && !(`responseId` in e.subject) && e.request.signIn !== void 0 && e.request.signIn.waitsOn === void 0 && sameRelayedSignIn(e.request.signIn, i));
	return a === void 0 ? t : {
		...t,
		request: {
			...t.request,
			signIn: {
				...i,
				waitsOn: a.interactionId
			}
		}
	};
}
export { SIGN_IN_DECLINED, resolveActiveAuthorizationChallenges, samePrincipal, sameRelayedSignIn, sameSignIn, signInAttemptKey, supersededChallenges, waitingSignIn, withSignIns };
