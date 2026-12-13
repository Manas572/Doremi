import { attachClientContext, readClientContext } from "./eve20.mjs";
import { SessionNotActiveError, deserializeUrlFilePart, getKnownByteLength, hasInternalRefScheme, isSerializedUrlFilePart, serializeUrlFilePart } from "./eve25.mjs";
import { emptySessionView, foldReceivedEvent } from "./eve14.mjs";
import { displayTitle } from "./eve26.mjs";
import { activeTurn, answeredInteractionIds, callTurn, interactionOwner, openInteractions, openWork, ownerOf, runTurn, subjectTurn } from "./eve8.mjs";
import { askedCall } from "./eve27.mjs";
import { isObject } from "./eve7.mjs";
import { parseJsonObject, parseJsonValue } from "./eve24.mjs";
import { decodeSandboxRef, isSandboxRefUrl } from "./eve30.mjs";
import { Fc } from "./eve31.mjs";
import { conforming } from "./eve32.mjs";
import { AuthKey, ContinuationHookTokensKey, ContinuationTokenKey, InitiatorAuthKey, SessionIdKey, SteeredByKey } from "./eve13.mjs";
import { validateCustomDataPayload } from "./eve33.mjs";
function conversation(e) {
	let t = e.selection;
	let n = t === void 0 ? e.session.latestTurnId : t?.turnId;
	let r = [];
	let i = /* @__PURE__ */ new Set();
	let a = n;
	for (; a != null && !i.has(a);) {
		i.add(a);
		let t = e.turns[a];
		if (t === void 0) break;
		r.push(t), a = t.follows;
	}
	return r.reverse();
}
function reply(e, t) {
	return (e.turns[t]?.reply ?? []).flatMap((t) => {
		let n = e.parts[t];
		return n === void 0 || n.runId !== void 0 && e.runs[n.runId]?.outcome === `abandoned` ? [] : [n];
	});
}
function interactionBatches(e, t = {}) {
	let n = /* @__PURE__ */ new Map();
	let r = Object.values(e.interactions).sort((e, t) => e.introducedAt - t.introducedAt);
	for (let e of r) {
		if (e.request.kind === `sign-in` && t.signIns !== !0) continue;
		let r = n.get(e.introducedAt);
		r === void 0 ? n.set(e.introducedAt, [e]) : r.push(e);
	}
	return [...n.values()];
}
function failure(e, t) {
	let n = t === void 0 ? void 0 : e.turns[t];
	if (n?.outcome === `failed`) return n.error ?? {
		code: `TURN_FAILED`,
		message: `The turn failed.`
	};
	if (e.session.outcome === `failed`) return e.session.error ?? {
		code: `SESSION_FAILED`,
		message: `The session failed.`
	};
}
function callOutputSource(e, t) {
	let n = /* @__PURE__ */ new Set();
	let r = e.calls[t];
	for (; r !== void 0 && !n.has(r.callId);) {
		if (n.add(r.callId), r.outcome !== `completed` || r.outputOf === void 0) return r;
		r = e.calls[r.outputOf.callId];
	}
}
function isWorking(e, t) {
	return e.session.status === `ended` || e.tasks[t]?.status !== `running` ? !1 : Object.values(e.calls).some((n) => n.status !== `settled` && callTask(e, n) === t);
}
function tasks(e, t = {}) {
	return Object.values(e.tasks).filter((n) => {
		switch (t.status) {
			case void 0: return !0;
			case `ended`: return n.status === `ended`;
			case `working`: return isWorking(e, n.taskId);
			case `idle`: return n.status === `running` && !isWorking(e, n.taskId);
		}
	});
}
function queue(e) {
	return e.session.status === `ended` ? [] : Object.values(e.deliveries).filter((e) => e.status === `admitted`).sort((e, t) => e.introducedAt - t.introducedAt);
}
function idle(e) {
	if (e.session.status === `ended`) return !0;
	let t = activeTurn(e);
	return t !== void 0 && waiting(e, t.turnId)?.on !== `interaction` || Object.values(e.changes).some((e) => e.status === `running`) || queue(e).length > 0 ? !1 : !Object.keys(e.tasks).some((t) => isWorking(e, t));
}
function waiting(e, t) {
	if (e.session.status === `ended`) return;
	let n = e.turns[t];
	if (n === void 0 || n.status === `settled`) return;
	let r = openWork(e, { turnId: t });
	if (r.runs.length > 0 || r.changes.length > 0) return { on: `session` };
	let i = new Set(openInteractions(e).flatMap((e) => `responseId` in e.subject ? [e.subject.responseId] : []));
	let responseTurn = (t) => {
		let n = ownerOf(e, {
			family: `response`,
			id: t.responseId
		}, `turn`);
		if (n !== void 0) return n;
		let r = e.deliveries[t.deliveryId]?.turnId;
		if (r !== void 0) return r;
		let i = e.interactions[t.interactionId];
		return i === void 0 ? void 0 : subjectTurn(e, i);
	};
	if (Object.values(e.responses).some((n) => n.status === `submitted` && e.interactions[n.interactionId]?.status === `open` && !i.has(n.responseId) && responseTurn(n) === t)) return { on: `session` };
	let a = Math.max(-1, ...Object.values(e.runs).filter((n) => runTurn(e, n.runId) === t).map((e) => e.introducedAt), ...Object.values(e.interactions).filter((n) => interactionOwner(e, n).turnId === t || subjectTurn(e, n) === t).map((e) => e.introducedAt), ...Object.values(e.responses).filter((n) => n.status !== `submitted` && e.deliveries[n.deliveryId]?.turnId === t).map((e) => e.introducedAt));
	if (Object.values(e.deliveries).some((e) => e.status === `consumed` && e.turnId === t && (e.consumedAt ?? -1) > a)) return { on: `session` };
	let o = Object.values(e.interactions);
	let about = (e) => new Set(o.flatMap((t) => e(t) ? [...`callId` in t.subject ? [t.subject.callId] : [], ...t.origin?.call === void 0 ? [] : [t.origin.call.callId]] : []));
	let s = about((e) => e.status === `open`);
	for (let t of s) {
		let n = e.calls[t]?.owner;
		for (; n !== void 0 && `callId` in n && !s.has(n.callId);) s.add(n.callId), n = e.calls[n.callId]?.owner;
	}
	let c = about((e) => e.status === `settled` && e.outcome === `accepted`);
	let l = Object.values(e.calls).filter((n) => n.status !== `settled` && callTurn(e, n) === t);
	let u = l.filter((e) => e.status === `running`);
	let d = answeredInteractionIds(e);
	if (!o.some((e) => e.status === `open` && e.request.kind === `sign-in` && `turnId` in e.subject && e.subject.turnId === t && !d.has(e.interactionId)) && u.some((e) => e.taskId === void 0 && e.capability.name !== `eve__task_wait` && !s.has(e.callId))) return { on: `session` };
	let f = l.filter((e) => e.status === `requested` && !s.has(e.callId));
	if (f.some((e) => c.has(e.callId)) || f.some((e) => e.capability.kind === `control` && e.capability.name === `eve__task_cancel`) || f.length > 0 && u.length === 0) return { on: `session` };
	let p = openInteractions(e).filter((n) => !d.has(n.interactionId) && !heardBack(e, n) && !(`callId` in n.subject && e.calls[n.subject.callId]?.status === `settled`) && (interactionOwner(e, n).turnId === t || subjectTurn(e, n) === t));
	if (p.length > 0) return {
		interactions: p,
		on: `interaction`
	};
	if (u.length > 0) {
		let t = new Set(u.flatMap((e) => e.taskId ?? []));
		if (u.some((e) => e.capability.name === `eve__task_wait`)) for (let n of tasks(e, { status: `working` })) t.add(n.taskId);
		return {
			on: `work`,
			calls: u,
			tasks: [...t].flatMap((t) => e.tasks[t] ?? [])
		};
	}
	return { on: `session` };
}
function heardBack(e, t) {
	let n = t.request.signIn?.waitsOn;
	return n !== void 0 && e.interactions[n]?.status === `settled`;
}
function ownApproval(e, t) {
	let n;
	for (let r of Object.values(e.interactions)) r.request.kind === `approval` && r.origin === void 0 && `callId` in r.subject && r.subject.callId === t && (n = r);
	return n;
}
function callState(e, t) {
	let n = e.calls[t];
	if (n === void 0) return;
	if (n.status === `settled`) switch (n.outcome) {
		case `completed`:
		case `failed`:
		case `rejected`: return n.outcome;
		case `interrupted`:
		case `abandoned`: return `cancelled`;
		default: return `failed`;
	}
	let r = answeredInteractionIds(e);
	let i = openInteractions(e, { about: { callId: t } }).filter((e) => !r.has(e.interactionId));
	if (i.length > 0) {
		let n = ownApproval(e, t);
		return i.some((e) => e === n) ? `approval` : `blocked`;
	}
	return n.status === `requested` ? `requested` : `running`;
}
function callLabel(e, t) {
	return e.label ?? (e.status === `settled` ? void 0 : t?.label) ?? e.capability.label ?? displayTitle(e.capability.name);
}
function showsActivity(e) {
	return e.kind !== `control` && e.hidden !== !0;
}
function activity(e, t = {}) {
	let n = t.turnId === void 0 ? activeTurn(e) : e.turns[t.turnId];
	if (Object.values(e.changes).some((e) => e.status === `running` && e.kind === `compaction` && (n === void 0 || e.turnId === void 0 || e.turnId === n.turnId))) return { kind: `compacting` };
	if (n === void 0 || n.status === `settled`) return { kind: `idle` };
	let r = waiting(e, n.turnId);
	if (r?.on === `interaction`) return {
		interactions: r.interactions,
		kind: `waiting-on-interaction`
	};
	if (r?.on === `work`) {
		let t = r.tasks.filter((t) => {
			let n = e.calls[t.startedBy.callId];
			return n === void 0 || showsActivity(n.capability);
		});
		if (t.length > 0) return {
			kind: `waiting-on-tasks`,
			tasks: t
		};
		let n = r.calls.filter((e) => showsActivity(e.capability));
		return n.length === 0 && r.calls.length > 0 ? { kind: `thinking` } : {
			kind: `calling`,
			names: n.map((e) => callLabel(e))
		};
	}
	let i = Object.values(e.calls).filter((t) => t.status === `running` && showsActivity(t.capability) && callTask(e, t) === void 0 && callTurn(e, t) === n.turnId);
	return i.length > 0 ? {
		kind: `calling`,
		names: i.map((e) => callLabel(e))
	} : { kind: `thinking` };
}
function callTask(e, t) {
	return ownerOf(e, {
		family: `call`,
		id: t.callId
	}, `task`);
}
function partTurn(e, t) {
	return t.runId === void 0 ? t.turnId : runTurn(e, t.runId);
}
function turnStepAt(e, t, n = 1 / 0) {
	let r = 0;
	for (let i of Object.values(e.runs)) i.step === void 0 || i.introducedAt > n || `turnId` in i.owner && i.owner.turnId === t && (r = Math.max(r, i.step));
	return r;
}
function interactionPlace(e, t) {
	let n = interactionOwner(e, t);
	let r = n.turnId ?? e.session.latestTurnId ?? `turn_0`;
	let i = {
		stepIndex: turnStepAt(e, r, t.introducedAt),
		turnId: r
	};
	let a = n.taskId ?? (`taskId` in t.subject ? t.subject.taskId : void 0);
	return a !== void 0 && (i.taskId = a), i;
}
function interaction(e, t) {
	let n = e.interactions[t];
	if (n === void 0) return;
	let r = n.request;
	if (n.request.signIn !== void 0) {
		let { callbackUrl: e, ...t } = n.request.signIn;
		r = {
			...n.request,
			signIn: t
		};
	}
	let i = {
		...interactionPlace(e, n),
		interactionId: t,
		request: r,
		status: n.status
	};
	let a = askedCall(e, n);
	a !== void 0 && (i.call = a), n.outcome !== void 0 && (i.outcome = n.outcome), n.reason !== void 0 && (i.reason = n.reason);
	let o = decidingAnswer(n);
	if (n.status === `open`) for (let n of Object.values(e.responses)) n.interactionId === t && n.status !== `settled` && n.value !== void 0 && (o = {
		...n.value,
		interactionId: t
	});
	return o !== void 0 && (i.answer = o), i;
}
function decidingAnswer(e) {
	let t = e.response;
	if (t === void 0) return;
	let n = { interactionId: e.interactionId };
	return typeof t.optionId == `string` && (n.optionId = t.optionId), typeof t.text == `string` && (n.text = t.text), n.optionId === void 0 && n.text === void 0 ? void 0 : n;
}
function responderOf(e, t) {
	let n = e.responses[t];
	return n === void 0 ? void 0 : e.deliveries[n.deliveryId]?.principal;
}
function signInEnding(e) {
	switch (e) {
		case `accepted`: return `connected`;
		case `declined`:
		case `invalid`: return `declined`;
		case `failed`: return `failed`;
		case `expired`: return `timed out`;
		default: return `cancelled`;
	}
}
function deliveryStatus(e, t, n) {
	switch (e) {
		case void 0: return n === `failed` ? `failed` : `working`;
		case `awaiting-input`: return `awaiting-input`;
		case `failed`:
		case `refused`: return `failed`;
		case `ignored`:
		case `applied`: return `completed`;
		case `handled`: return t === `cancelled` ? `cancelled` : t === `failed` ? `failed` : `completed`;
		default: return `failed`;
	}
}
function turnSummary(e) {
	let t = new ResponseSegment({ deliveryId: e });
	let n;
	let r;
	let i = !1;
	let a = /* @__PURE__ */ new Map();
	let o = /* @__PURE__ */ new Map();
	let s = /* @__PURE__ */ new Map();
	let c = /* @__PURE__ */ new Map();
	let l;
	let u = /* @__PURE__ */ new Map();
	let d;
	let f;
	let p;
	let m;
	function observe(h) {
		h.type === `session.ended` && (i = !0), h.type === `delivery.consumed` && h.data.deliveryId === e && (r = h.data.turnId), h.type === `delivery.settled` && h.data.deliveryId === e && (n = h.data), h.type === `turn.settled` && a.set(h.data.turnId, h.data.outcome), t.observe(h) && (d = t.boundary);
		let g = failureOf(h);
		if (f = g ?? f, g !== void 0 && (h.type === `turn.settled` && c.set(h.data.turnId, g), h.type === `session.ended` && (l = g)), h.type === `content.completed` && (u.set(h.data.partId, {
			kind: h.data.kind,
			value: h.data.value
		}), h.data.kind === `result` && (m = h.data.value, h.scope?.turnId !== void 0 && s.set(h.scope.turnId, m))), h.type === `turn.settled`) {
			let e = (h.data.reply ?? []).flatMap((e) => {
				let t = u.get(e);
				return t?.kind === `text` && typeof t.value == `string` ? [t.value] : [];
			});
			p = e.length === 0 ? void 0 : e.join(`
`), o.set(h.data.turnId, p);
			for (let e of h.data.reply ?? []) {
				let t = u.get(e);
				t?.kind === `result` && s.set(h.data.turnId, t.value);
			}
		}
	}
	function summarize() {
		let u = n?.turnId ?? r;
		let h = e === void 0 ? summarizeBoundaryStatus(d, f) : deliveryStatus(n?.outcome, a.get(u ?? ``), l === void 0 ? void 0 : `failed`);
		if (e !== void 0) {
			let e = n?.outcome === `handled` || n?.outcome === `awaiting-input`;
			p = e && u !== void 0 ? o.get(u) : void 0, m = e && u !== void 0 ? s.get(u) : void 0, f = h === `failed` ? c.get(u ?? ``) ?? l : void 0, h === `failed` && f === void 0 && (f = {
				code: n?.outcome === `refused` ? `DELIVERY_REFUSED` : `DELIVERY_FAILED`,
				message: n?.reason ?? (n?.outcome === `refused` ? `The delivery was refused.` : `The delivery failed.`)
			});
		}
		return {
			boundary: d,
			failure: f,
			interactions: t.interactions,
			message: p,
			result: m,
			sessionEnded: i,
			status: h,
			outcome: n?.outcome
		};
	}
	return {
		observe,
		result: summarize
	};
}
function summarizeBoundaryStatus(e, t) {
	return t === void 0 ? e?.type === `turn.settled` || e?.type === `session.ended` ? e.data.outcome : e?.type === `turn.paused` ? `awaiting-input` : `working` : `failed`;
}
function failureOf(e) {
	if (e.type === `turn.settled` && e.data.outcome === `failed`) return e.data.error ?? {
		code: `TURN_FAILED`,
		message: `The turn failed.`
	};
	if (e.type === `session.ended` && e.data.outcome === `failed`) return e.data.error ?? {
		code: `SESSION_FAILED`,
		message: `The session failed.`
	};
}
function endsTurn(e) {
	return e.type === `turn.settled` || e.type === `session.ended` || e.type === `turn.paused` && e.data.awaiting.some((e) => `interactionId` in e);
}
var ResponseSegment = class {
	#e = emptySessionView();
	#t;
	#n;
	constructor(e = {}) {
		this.#t = e.deliveryId;
	}
	get interactions() {
		return openInteractions(this.#e).flatMap((e) => interaction(this.#e, e.interactionId) ?? []);
	}
	get boundary() {
		return this.#n;
	}
	observe(e) {
		foldReceivedEvent(this.#e, e), (this.#t === void 0 ? endsTurn(e) : e.type === `session.ended` || e.type === `delivery.settled` && e.data.deliveryId === this.#t) && (this.#n = e);
		let t = `meta` in e ? e.meta : void 0;
		let n = typeof t == `object` && t && `endOfLine` in t ? t.endOfLine : void 0;
		return this.#n !== void 0 && n !== !1;
	}
};
function throwIfAborted(e) {
	if (e === void 0) return;
	let t = e.throwIfAborted;
	if (typeof t == `function`) {
		t.call(e);
		return;
	}
	if (!e.aborted) return;
	if (e.reason !== void 0) throw e.reason;
	let n = Error(`The operation was aborted.`);
	throw n.name = `AbortError`, n;
}
const sendReceipts = /* @__PURE__ */ new WeakMap();
var StreamDelivery = class {
	sessionId;
	deliveryId;
	inbox;
	#e;
	#t;
	constructor(e) {
		this.sessionId = e.sessionId, this.inbox = e.inbox, this.deliveryId = e.deliveryId, e.receipt !== void 0 && sendReceipts.set(this, e.receipt), this.#e = e.createStream;
	}
	async *stream(e) {
		throwIfAborted(e?.signal);
		for await (let t of this.#e(e)) throwIfAborted(e?.signal), yield t;
		throwIfAborted(e?.signal);
	}
	async result(e) {
		if (throwIfAborted(e?.signal), this.#t !== void 0) return this.#t;
		let t = turnSummary(this.deliveryId);
		for await (let n of this.stream(e)) t.observe(n);
		let n = t.result();
		if (n.status === `working` || n.outcome === void 0) throw Error(`The stream ended before the accepted delivery settled.`);
		let r = {
			data: n.result,
			deliveryId: this.deliveryId,
			interactions: n.interactions,
			outcome: n.outcome,
			reply: n.message,
			sessionEnded: n.sessionEnded,
			sessionId: this.sessionId
		};
		let i = n.status === `failed` ? {
			...r,
			status: `failed`,
			error: n.failure ?? {
				code: `DELIVERY_FAILED`,
				message: `The delivery failed.`
			}
		} : {
			...r,
			status: n.status
		};
		return this.#t = i, i;
	}
};
async function* deliveryEvents(e, t, n, r) {
	let i = new ResponseSegment({ deliveryId: t });
	let a = !1;
	let o = [];
	for await (let n of e) {
		if (!a) {
			if (n.type === `session.ended`) throw Error(`The session ended before admitting the accepted delivery.`);
			if (o[0]?.meta.position.line !== n.meta.position.line) {
				for (let e of o) r?.(e);
				o = [];
			}
			if (o.push(n), n.type !== `delivery.admitted` || n.data.deliveryId !== t) continue;
			a = !0;
		}
		let e = o.length > 0 ? o : [n];
		o = [];
		for (let t of e) {
			let e = i.observe(t);
			if (yield t, e) return;
		}
	}
	if (!n?.aborted) throw Error(`The stream ended before the accepted delivery settled.`);
}
function commandDelivery(e, t, n, r = {}) {
	if (t.status !== `accepted` && t.status !== `reset`) throw new SessionNotActiveError();
	let i = t.status === `reset` ? t.previousSessionId : t.sessionId;
	return new StreamDelivery({
		inbox: `inbox` in t ? t.inbox : void 0,
		sessionId: i,
		deliveryId: n,
		createStream: async function* (t) {
			yield* deliveryEvents(await e.getEventStream(i, {
				...r,
				signal: t?.signal
			}), n, t?.signal);
		}
	});
}
function createChannelDeliveryMetadata(e) {
	let t = {
		channelKind: e.channelKind,
		channelName: e.channelName,
		deliveryId: crypto.randomUUID()
	};
	return e.acceptedDeploymentId !== void 0 && (t.acceptedDeploymentId = e.acceptedDeploymentId), e.requestId !== void 0 && (t.requestId = e.requestId), e.requestTraceContext !== void 0 && (t.requestTraceContext = e.requestTraceContext), t;
}
function validateDeliveryIdempotencyKey(e) {
	if (e !== void 0 && (typeof e != `string` || e.length === 0 || e.length > 256)) throw Error(`idempotencyKey must be a nonempty string of at most 256 characters.`);
}
async function deliveryIdForIdempotencyKey(e) {
	let t = new Uint8Array(await crypto.subtle.digest(`SHA-256`, new TextEncoder().encode(`eve:delivery:${e}`)));
	t[6] = t[6] & 15 | 128, t[8] = t[8] & 63 | 128;
	let n = Array.from(t.subarray(0, 16), (e) => e.toString(16).padStart(2, `0`)).join(``);
	return `${n.slice(0, 8)}-${n.slice(8, 12)}-${n.slice(12, 16)}-${n.slice(16, 20)}-${n.slice(20, 32)}`;
}
function describeFilePart(e, t, n) {
	if (isSandboxRefUrl(e)) {
		let t = decodeSandboxRef(e);
		return buildFilePart({
			filename: basenameOf(n ?? t.path),
			mediaType: t.mediaType,
			size: t.size
		});
	}
	if (isTaggedFileData(e)) switch (e.type) {
		case `data`: return buildFilePart({
			filename: n,
			mediaType: t,
			size: byteLengthOf(e.data)
		});
		case `reference`:
		case `text`: return buildFilePart({
			filename: n,
			mediaType: t
		});
		case `url`: return buildFilePart({
			filename: n,
			mediaType: t,
			url: clientUrl(e.url)
		});
	}
	let r = byteLengthOf(e);
	return buildFilePart(r === void 0 ? {
		filename: n,
		mediaType: t,
		url: clientUrl(e)
	} : {
		filename: n,
		mediaType: t,
		size: r
	});
}
function buildFilePart(e) {
	let t = { mediaType: e.mediaType };
	return e.filename !== void 0 && (t.filename = e.filename), e.size !== void 0 && (t.size = e.size), e.url === void 0 ? t.unavailable = !0 : t.url = e.url, t;
}
function isTaggedFileData(e) {
	if (typeof e != `object` || !e) return !1;
	let t = e.type;
	return t === `data` || t === `reference` || t === `text` || t === `url`;
}
function byteLengthOf(e) {
	return getKnownByteLength(e) ?? void 0;
}
function clientUrl(e) {
	if (isSerializedUrlFilePart(e)) try {
		return httpUrl(deserializeUrlFilePart(e));
	} catch {
		return;
	}
	if (e instanceof URL) return httpUrl(e);
	if (!(typeof e != `string` || hasInternalRefScheme(e) || e.startsWith(`data:`))) try {
		return httpUrl(new URL(e));
	} catch {
		return;
	}
}
function httpUrl(e) {
	return e.protocol === `http:` || e.protocol === `https:` ? e.href : void 0;
}
function basenameOf(e) {
	let t = e.replaceAll(`\\`, `/`);
	let n = t.slice(t.lastIndexOf(`/`) + 1);
	return n.length > 0 ? n : e;
}
function checkJsonBounds(e, t = {}) {
	let n = t.maxBytes ?? 1 / 0;
	let r = t.maxDepth ?? 1 / 0;
	let i = t.maxNodes ?? 1 / 0;
	let a = [{
		depth: 0,
		value: e
	}];
	let o = 1;
	let s = 0;
	for (; a.length > 0;) {
		let e = a.pop();
		if (e.depth > r) return `complexity`;
		if (typeof e.value == `string`) {
			if (n < 1 / 0 && (s += Buffer.byteLength(e.value, `utf8`)) > n) return `size`;
		} else if (Array.isArray(e.value)) {
			if (o + e.value.length > i) return `complexity`;
			o += e.value.length;
			for (let t of e.value) a.push({
				depth: e.depth + 1,
				value: t
			});
		} else if (e.value !== null && typeof e.value == `object`) {
			let t = e.value;
			for (let r of Object.keys(t)) {
				if (r === `__proto__`) return `prototype`;
				if (++o > i) return `complexity`;
				if (n < 1 / 0 && (s += Buffer.byteLength(r, `utf8`)) > n) return `size`;
				a.push({
					depth: e.depth + 1,
					value: t[r]
				});
			}
		}
	}
}
var InvalidSessionHistoryError = class extends Error {
	name = `InvalidSessionHistoryError`;
};
const HISTORY_FIELDS = [
	`id`,
	`role`,
	`text`,
	`parts`
];
const TEXT_PART_FIELDS = [`type`, `text`];
const FILE_PART_FIELDS = [
	`type`,
	`mediaType`,
	`filename`,
	`data`
];
const TOOL_PART_FIELDS = [
	`type`,
	`name`,
	`input`,
	`output`,
	`error`
];
const HISTORY_TOOL_NAME_PATTERN = /^[a-zA-Z0-9_-]{1,64}$/u;
function validateSessionHistory(e) {
	if (e === void 0) return;
	if (!Array.isArray(e)) throw new InvalidSessionHistoryError(`history must be an array of messages.`);
	let t = /* @__PURE__ */ new Set();
	return e.map((e, n) => {
		let r = `history[${n}]`;
		if (!isObject(e)) throw new InvalidSessionHistoryError(`${r} must be an object.`);
		rejectUnknownFields(e, r, HISTORY_FIELDS);
		let { id: i, parts: a, role: o, text: s } = e;
		if (o !== `user` && o !== `assistant`) throw new InvalidSessionHistoryError(`${r}.role must be "user" or "assistant".`);
		let c = validateId(i, t, r);
		if (s === void 0 == (a === void 0)) throw new InvalidSessionHistoryError(`${r} must have exactly one of text or parts.`);
		let l = c === void 0 ? {} : { id: c };
		if (s !== void 0) {
			if (typeof s != `string` || s.trim().length === 0) throw new InvalidSessionHistoryError(`${r}.text must be a non-empty string.`);
			return {
				...l,
				role: o,
				text: s
			};
		}
		return o === `user` ? {
			...l,
			parts: validateParts(a, `user`, `${r}.parts`),
			role: o
		} : {
			...l,
			parts: validateParts(a, `assistant`, `${r}.parts`),
			role: o
		};
	});
}
function toImportedHistoryMessages(e) {
	return e.map((e) => {
		let t = e.id === void 0 ? { role: e.role } : {
			id: e.id,
			role: e.role
		};
		if (e.text !== void 0) return {
			...t,
			text: e.text
		};
		let n = e.parts.flatMap((e) => e.type === `text` ? [e.text] : []).join(`
`);
		let r = e.parts.map((e) => e.type === `file` ? {
			type: `file`,
			...describeFilePart(e.data, e.mediaType, e.filename)
		} : e);
		return {
			...t,
			parts: r,
			text: n
		};
	});
}
function validateId(e, t, n) {
	if (e !== void 0) {
		if (typeof e != `string` || e.length === 0) throw new InvalidSessionHistoryError(`${n}.id must be a non-empty string.`);
		if (t.has(e)) throw new InvalidSessionHistoryError(`${n}.id "${e}" is not unique.`);
		return t.add(e), e;
	}
}
function validateParts(e, t, n) {
	if (!Array.isArray(e) || e.length === 0) throw new InvalidSessionHistoryError(`${n} must be a non-empty array.`);
	return e.map((e, r) => {
		let i = `${n}[${r}]`;
		if (!isObject(e)) throw new InvalidSessionHistoryError(`${i} must be an object.`);
		if (e.type === `text`) return validateTextPart(e, i);
		if (e.type === `file`) {
			if (t === `assistant`) throw new InvalidSessionHistoryError(`${i} with type "file" is only accepted on a user message.`);
			return validateFilePart(e, i);
		}
		if (e.type === `tool`) {
			if (t === `user`) throw new InvalidSessionHistoryError(`${i} with type "tool" is only accepted on an assistant message.`);
			return validateToolPart(e, i);
		}
		throw new InvalidSessionHistoryError(t === `user` ? `${i}.type must be "text" or "file".` : `${i}.type must be "text" or "tool".`);
	});
}
function validateTextPart(e, t) {
	if (rejectUnknownFields(e, t, TEXT_PART_FIELDS), typeof e.text != `string` || e.text.trim().length === 0) throw new InvalidSessionHistoryError(`${t}.text must be a non-empty string.`);
	return {
		text: e.text,
		type: `text`
	};
}
function validateFilePart(e, t) {
	rejectUnknownFields(e, t, FILE_PART_FIELDS);
	let { data: n, filename: r, mediaType: i } = e;
	if (typeof i != `string` || i.trim().length === 0) throw new InvalidSessionHistoryError(`${t}.mediaType must be a non-empty string.`);
	if (r !== void 0 && (typeof r != `string` || r.trim().length === 0)) throw new InvalidSessionHistoryError(`${t}.filename must be a non-empty string.`);
	let a = validateFileData(n, `${t}.data`);
	return r === void 0 ? {
		data: a,
		mediaType: i,
		type: `file`
	} : {
		data: a,
		filename: r,
		mediaType: i,
		type: `file`
	};
}
function validateFileData(e, t) {
	if (typeof e == `string`) {
		let n = e.trim();
		if (n.length === 0) throw new InvalidSessionHistoryError(`${t} must be a non-empty string.`);
		if (hasInternalRefScheme(n)) throw new InvalidSessionHistoryError(`${t} must not use a framework-internal ref scheme.`);
		if (getKnownByteLength(n) === 0) throw new InvalidSessionHistoryError(`${t} must be non-empty.`);
		return n;
	}
	if (e instanceof URL) {
		if (hasInternalRefScheme(e.href)) throw new InvalidSessionHistoryError(`${t} must not use a framework-internal ref scheme.`);
		if (getKnownByteLength(e) === 0) throw new InvalidSessionHistoryError(`${t} must be non-empty.`);
		return e;
	}
	if (e instanceof Uint8Array || e instanceof ArrayBuffer) {
		if (e.byteLength === 0) throw new InvalidSessionHistoryError(`${t} must be non-empty.`);
		return e;
	}
	throw new InvalidSessionHistoryError(`${t} must be a non-empty string, URL, Uint8Array, or ArrayBuffer.`);
}
function validateToolPart(e, t) {
	rejectUnknownFields(e, t, TOOL_PART_FIELDS);
	let { error: n, input: r, name: i, output: a } = e;
	if (typeof i != `string` || !HISTORY_TOOL_NAME_PATTERN.test(i)) throw new InvalidSessionHistoryError(`${t}.name must be 1 to 64 ASCII letters, digits, underscores, or dashes.`);
	if (a === void 0 == (n === void 0)) throw new InvalidSessionHistoryError(`${t} must have exactly one of output or error.`);
	let o = r === void 0 ? void 0 : parseHistoryJson(r, `object`, `${t}.input`);
	let s = o === void 0 ? {
		name: i,
		type: `tool`
	} : {
		input: o,
		name: i,
		type: `tool`
	};
	if (n === void 0) return {
		...s,
		output: parseHistoryJson(a, `value`, `${t}.output`)
	};
	if (typeof n != `string` || n.trim().length === 0) throw new InvalidSessionHistoryError(`${t}.error must be a non-empty string.`);
	return {
		...s,
		error: n
	};
}
function parseHistoryJson(e, t, n) {
	let r;
	try {
		r = t === `object` ? parseJsonObject(e) : parseJsonValue(e);
	} catch {
		throw new InvalidSessionHistoryError(`${n} must be a JSON ${t}.`);
	}
	if (checkJsonBounds(r) === `prototype`) throw new InvalidSessionHistoryError(`${n} cannot contain prototype keys.`);
	return r;
}
function rejectUnknownFields(e, t, n) {
	let r = Object.keys(e).filter((t) => !n.includes(t) && e[t] !== void 0);
	if (r.length === 0) return;
	let i = r.slice(0, 8).sort().map((e) => JSON.stringify(e.length > 128 ? `${e.slice(0, 128)}…` : e));
	let a = r.length > 8 ? ` (and more)` : ``;
	throw new InvalidSessionHistoryError(`${t} has unknown field${r.length === 1 ? `` : `s`} ${i.join(`, `)}${a}. Accepted fields: ${n.join(`, `)}.`);
}
function normalizeSendInput(e) {
	return isMessageContent(e) ? { message: e } : e;
}
function isMessageContent(e) {
	return typeof e == `string` || Array.isArray(e);
}
function serializeFilePartsInMessage(e) {
	if (e === void 0 || typeof e == `string`) return e;
	let t = !1;
	let n = e.map((e) => {
		if (e.type !== `file`) return e;
		if (e.data instanceof URL) return t = !0, {
			...e,
			data: e.data.protocol === `data:` ? e.data.href : serializeUrlFilePart(e.data)
		};
		if (e.data instanceof Uint8Array || e.data instanceof ArrayBuffer) {
			t = !0;
			let n = Buffer.from(new Uint8Array(e.data)).toString(`base64`);
			return {
				...e,
				data: `data:${e.mediaType};base64,${n}`
			};
		}
		return e;
	});
	return t ? n : e;
}
function prepareSessionHistory(e) {
	let t = validateSessionHistory(e);
	return t === void 0 || t.length === 0 ? t : t.map((e) => e.role === `user` && e.parts !== void 0 ? {
		...e,
		parts: serializeFilePartsInMessage(e.parts)
	} : e);
}
function storedTurnPolicy(e) {
	return typeof e == `string` ? { turnPolicy: e } : e.mode !== `steer` || e.principal === void 0 || e.principal === `match` ? { turnPolicy: e.mode } : {
		turnPolicy: `steer`,
		principalPolicy: e.principal
	};
}
function controlCommand(e, t) {
	let n = crypto.randomUUID();
	return t?.auth === void 0 ? {
		...e,
		deliveryId: n
	} : {
		...e,
		auth: t.auth,
		deliveryId: n
	};
}
const answerSchema = conforming()(Fc.object({
	interactionId: Fc.string(),
	optionId: Fc.string().optional(),
	text: Fc.string().optional()
}).strict());
function parseAnswer(e) {
	return answerSchema.parse(e);
}
function parseAnswers(e) {
	return answerSchema.array().parse(e).map((e) => e);
}
function isAnswer(e) {
	return Fc.validate(answerSchema, e);
}
function toChannelLocalContinuationToken(e) {
	let t = e.indexOf(`:`);
	return t < 0 ? e : e.slice(t + 1);
}
function internalSession(e) {
	return e;
}
const SESSION_SEND_OPTION_KEYS = Object.keys({
	auth: !0,
	context: !0,
	history: !0,
	idempotencyKey: !0,
	outputSchema: !0,
	title: !0,
	turnPolicy: !0
});
function toSessionSendOptions(e) {
	validateDeliveryIdempotencyKey(e.idempotencyKey);
	let t = {};
	for (let n of SESSION_SEND_OPTION_KEYS) e[n] !== void 0 && (t[n] = e[n]);
	return t;
}
function createSession(e, t, n = {}) {
	return {
		id: e,
		async send(r, i) {
			validateDeliveryIdempotencyKey(i.idempotencyKey);
			let a = createDelivery(n, i.deliveryId);
			let o = sessionCallbackToTurnCaller(i.callback);
			let s = prepareSessionHistory(i.history);
			let c = attachClientContext({ message: serializeFilePartsInMessage(r) }, readClientContext(i));
			i.context !== void 0 && (c.context = i.context), s !== void 0 && (c.history = s), i.outputSchema !== void 0 && (c.outputSchema = i.outputSchema);
			let l = {
				idempotencyKey: i.idempotencyKey,
				auth: i.auth,
				delivery: a,
				kind: `send`,
				payload: c,
				requestId: n.requestId,
				...storedTurnPolicy(i.turnPolicy ?? n.turnPolicy ?? "steer"),
				title: i.title
			};
			return commandDelivery(t, await t.dispatchSession({
				command: o === void 0 ? l : {
					...l,
					caller: o
				},
				sessionId: e,
				inbox: i.inbox
			}), a.deliveryId);
		},
		async reply(r, i) {
			if (validateDeliveryIdempotencyKey(i.idempotencyKey), typeof r != `string` || r.trim().length === 0) throw Error(`reply() requires nonempty text.`);
			let a = createDelivery(n);
			return commandDelivery(t, await t.dispatchSession({
				command: {
					idempotencyKey: i.idempotencyKey,
					auth: i.auth,
					delivery: a,
					kind: `send`,
					payload: { message: r },
					reply: !0,
					requestId: n.requestId,
					turnPolicy: `queue`
				},
				sessionId: e
			}), a.deliveryId);
		},
		async respond(r, i) {
			if (validateDeliveryIdempotencyKey(i.idempotencyKey), r.length === 0) throw Error(`respond() requires at least one answer.`);
			let a = parseAnswers(r);
			let o = sessionCallbackToTurnCaller(i.callback);
			let s = createDelivery(n, i.deliveryId);
			let c = attachClientContext({ answers: a }, readClientContext(i));
			i.context !== void 0 && (c.context = i.context), i.outputSchema !== void 0 && (c.outputSchema = i.outputSchema);
			let l = {
				idempotencyKey: i.idempotencyKey,
				auth: i.auth,
				delivery: s,
				kind: `send`,
				payload: c,
				requestId: n.requestId
			};
			return commandDelivery(t, await t.dispatchSession({
				command: o === void 0 ? l : {
					...l,
					caller: o
				},
				sessionId: e,
				inbox: i.inbox
			}), s.deliveryId);
		},
		async cancel(n) {
			let r = controlCommand({
				kind: `cancel`,
				turnId: n?.turnId
			}, n);
			return commandDelivery(t, await t.dispatchSession({
				command: r,
				sessionId: e
			}), r.deliveryId);
		},
		async prewarm() {
			return await t.dispatchSession({
				command: {
					kind: `prewarm`,
					targetDeploymentId: n.acceptedDeploymentId
				},
				sessionId: e
			});
		},
		async compact(n) {
			let r = controlCommand({ kind: `compact` }, n);
			return commandDelivery(t, await t.dispatchSession({
				command: r,
				sessionId: e
			}), r.deliveryId);
		},
		async clear(n) {
			let r = controlCommand({ kind: `clear` }, n);
			return commandDelivery(t, await t.dispatchSession({
				command: r,
				sessionId: e
			}), r.deliveryId);
		},
		async end(n) {
			let r = controlCommand({
				kind: `reset`,
				reason: n?.reason
			}, n);
			return commandDelivery(t, await t.dispatchSession({
				command: r,
				sessionId: e
			}), r.deliveryId, { follow: !1 });
		},
		emitData(n, r, i) {
			return emitSessionData(t, e, n, r, i);
		},
		stream(n) {
			return { [Symbol.asyncIterator]() {
				let r;
				return {
					async next() {
						r ??= t.getEventStream(e, n).then((e) => e.getReader());
						let i = await (await r).read();
						return i.done ? {
							done: !0,
							value: void 0
						} : i;
					},
					async return() {
						return await (await r?.catch(() => void 0))?.cancel(), {
							done: !0,
							value: void 0
						};
					}
				};
			} };
		},
		async getLineStream(n) {
			return t.getLineStream(e, n);
		},
		async getStreamTailIndex() {
			return t.getStreamTailIndex(e);
		},
		...t.getStreamTailInfo !== void 0 && { getStreamTailInfo: () => t.getStreamTailInfo(e) },
		async getStreamVersion() {
			return await t.getStreamVersion?.(e);
		},
		async hasRunnableOwner() {
			return await t.hasRunnableOwner?.(e) ?? !0;
		},
		async getChildBinding(n) {
			return await t.readChildBinding?.(e, n);
		}
	};
}
function createAttachSessionFn(e, t = {}) {
	return (n) => createSession(n, e, t);
}
function createDelivery(e, t) {
	let n = createChannelDeliveryMetadata({
		channelKind: `http`,
		channelName: `http`,
		...e
	});
	return t === void 0 ? n : {
		...n,
		deliveryId: t
	};
}
function buildChannelContext(e) {
	return {
		session: {
			get id() {
				return e.get(SessionIdKey) ?? ``;
			},
			get auth() {
				let t = e.get(SteeredByKey);
				return {
					current: e.get(AuthKey) ?? null,
					initiator: e.get(InitiatorAuthKey) ?? null,
					...t !== void 0 && t.length > 0 && { steeredBy: t }
				};
			}
		},
		get continuation() {
			let t = e.get(ContinuationTokenKey);
			if (t !== void 0 && t.length !== 0) return {
				token: toChannelLocalContinuationToken(t),
				alias(n) {
					if (n.length === 0) throw Error(`A session alias requires a nonempty token.`);
					let r = namespaceContinuationToken(t, n);
					t !== r && (e.set(ContinuationHookTokensKey, (e) => {
						let n = e ?? [t];
						return n.includes(r) ? n : [...n, r];
					}), e.set(ContinuationTokenKey, r));
				}
			};
		}
	};
}
function namespaceContinuationToken(e, t) {
	let n = e.indexOf(`:`);
	if (n <= 0) throw Error(`Cannot set session continuation token without an existing namespaced continuation token. Start the session with a placeholder continuationToken.`);
	return `${e.slice(0, n + 1)}${t}`;
}
function sessionCallbackToTurnCaller(e) {
	return e === void 0 ? void 0 : {
		callId: e.callId,
		replyTo: {
			kind: `callback`,
			token: e.token,
			url: e.url
		},
		subagentName: e.subagentName
	};
}
async function emitSessionData(e, t, n, r, i) {
	let a = validateCustomDataPayload(n, r, i);
	if ((await e.dispatchSession({
		command: {
			kind: `emit-data`,
			data: a
		},
		sessionId: t
	})).status !== `accepted`) throw new SessionNotActiveError();
}
export { activity, buildChannelContext, callLabel, callOutputSource, callState, callTask, checkJsonBounds, commandDelivery, controlCommand, conversation, createAttachSessionFn, createChannelDeliveryMetadata, createSession, decidingAnswer, deliveryIdForIdempotencyKey, describeFilePart, failure, idle, interaction, interactionBatches, internalSession, isAnswer, isWorking, normalizeSendInput, parseAnswer, parseAnswers, partTurn, prepareSessionHistory, queue, reply, responderOf, serializeFilePartsInMessage, sessionCallbackToTurnCaller, showsActivity, signInEnding, storedTurnPolicy, tasks, toImportedHistoryMessages, toSessionSendOptions, validateDeliveryIdempotencyKey, waiting };
