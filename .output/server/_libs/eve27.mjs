import { answeredInteractionIds, openInteractions } from "./eve8.mjs";
function askedCall(e, t) {
	if (t.origin !== void 0) return t.origin.call;
	if (!(`callId` in t.subject)) return;
	let n = e.calls[t.subject.callId];
	if (n !== void 0) return n.input === void 0 ? {
		callId: n.callId,
		name: n.capability.name
	} : {
		callId: n.callId,
		input: n.input,
		name: n.capability.name
	};
}
function openRequests(e) {
	return e === void 0 ? [] : openInteractions(e).filter((e) => e.request.kind !== `sign-in`);
}
function openSignIns(e) {
	return e === void 0 ? [] : openInteractions(e, { kind: `sign-in` });
}
function promptQueueHead(e, t = () => !1) {
	let n = answeredInteractionIds(e);
	let r = openRequests(e).filter((e) => !t(e.interactionId) && !n.has(e.interactionId));
	return r.find((e) => e.request.kind === `budget`) ?? r[0];
}
export { askedCall, openRequests, openSignIns, promptQueueHead };
