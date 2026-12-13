function v26InteractionRequest(e) {
	let t = e.kind === `tool-approval` ? `approval` : e.kind === `session-limit` ? `budget` : `question`;
	let n = Array.isArray(e.options) ? e.options.flatMap((e) => isRecord(e) && typeof e.id == `string` && typeof e.label == `string` ? [{
		id: e.id,
		label: e.label,
		description: str(e.description),
		style: e.style === `primary` || e.style === `danger` || e.style === "default" ? e.style : void 0
	}] : []) : void 0;
	let r = e.display;
	return {
		allowFreeform: typeof e.allowFreeform == `boolean` ? e.allowFreeform : void 0,
		display: r === `confirmation` || r === `select` || r === `text` ? r : void 0,
		kind: t,
		options: n,
		prompt: str(e.prompt) ?? ``
	};
}
function v26InteractionOutcome(e) {
	switch (e) {
		case `answered`:
		case `approved`: return `accepted`;
		case `denied`: return `declined`;
		case `invalid`: return `invalid`;
		default: return `withdrawn`;
	}
}
function v26SignInRequest(e) {
	let t = isRecord(e.authorization) ? e.authorization : {};
	let n = str(e.name) ?? `sign-in`;
	let r = str(t.url);
	return {
		kind: `sign-in`,
		link: r === void 0 ? void 0 : { url: r },
		prompt: str(e.description) ?? `Sign in to ${n}.`,
		signIn: {
			callbackUrl: str(e.webhookUrl),
			displayName: str(t.displayName),
			expiresAt: str(t.expiresAt),
			grant: str(e.grant),
			instructions: str(t.instructions),
			name: n,
			principal: isRecord(e.principal) && typeof e.principal.type == `string` ? {
				id: str(e.principal.id),
				issuer: str(e.principal.issuer),
				type: e.principal.type
			} : void 0,
			url: r,
			userCode: str(t.userCode)
		}
	};
}
function v26SignInOutcome(e) {
	return e === `authorized` ? `accepted` : e === `declined` ? `declined` : e === `timed-out` ? `expired` : `failed`;
}
function str(e) {
	return typeof e == `string` ? e : void 0;
}
function isRecord(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
const CALLBACK_PROTOCOL_QUERY = `eveRemoteProtocol`;
function callbackUrlForProtocol(e, t) {
	let n = new URL(e);
	return n.searchParams.set(CALLBACK_PROTOCOL_QUERY, String(t)), n.toString();
}
function readCallbackProtocol(e) {
	let t = URL.parse(e)?.searchParams.get(CALLBACK_PROTOCOL_QUERY);
	if (t != null && /^[1-9]\d*$/.test(t)) return Number(t);
}
function servesRemoteAgentCaller(e) {
	return Number.isSafeInteger(e) && e >= 2 && e <= 3;
}
function formatEarlierRemoteChildStreamError(e) {
	return `Remote agent "${e.name}" speaks eve remote agent protocol ${String(e.childVersion)}, so this deployment can't follow its stream. Its result still arrives. Upgrade both deployments to the same eve release to follow it.`;
}
function readRemoteAgentProtocolVersion(e) {
	return typeof e == `number` ? e : 1;
}
function formatRemoteAgentProtocolMismatch(e) {
	return `Remote agent "${e.name}" speaks eve remote agent protocol ${String(e.receiverVersion)}, but this deployment speaks protocol 3. Upgrade both deployments to the same eve release.`;
}
export { callbackUrlForProtocol, formatEarlierRemoteChildStreamError, formatRemoteAgentProtocolMismatch, readCallbackProtocol, readRemoteAgentProtocolVersion, servesRemoteAgentCaller, v26InteractionOutcome, v26InteractionRequest, v26SignInOutcome, v26SignInRequest };
