import { isObject } from "./eve7.mjs";
import { isStoredLine } from "./eve33.mjs";
import { eventsOfLine } from "./eve72.mjs";
import { createRemoteAgentRouteUrl, createSessionStreamResponse, findRemoteAgentBinding, proxyStreamResponse, v26ChildStarted } from "./eve151.mjs";
import { internalSession } from "./eve28.mjs";
import { createEveDescendantStreamRoutePath, createEveSessionStreamRoutePath } from "./eve48.mjs";
import { waitWithSignal } from "./eve148.mjs";
import { isRunExpired } from "./eve130.mjs";
function localObservationKey(e) {
	return JSON.stringify([`local`, e]);
}
async function descendantStreamResponse(e) {
	let t = new URL(e.request.url);
	let n = t.searchParams.get(`children`);
	let r;
	try {
		if (n === null || n.length > 4096) throw Error();
		let e = parseDescendantPath(JSON.parse(n));
		if (e === void 0) throw Error();
		r = e;
	} catch {
		return Response.json({
			error: `Invalid descendant path.`,
			ok: !1
		}, { status: 400 });
	}
	let i = new AbortController();
	let a = setTimeout(() => i.abort(new DOMException(`Reader resolution timed out.`, `AbortError`)), 1e4);
	let o = AbortSignal.any([e.request.signal, i.signal]);
	let s = e.root;
	let c = /* @__PURE__ */ new Set([s.id]);
	try {
		for (let [n, i] of r.entries()) {
			let a = i.sessionId;
			let l = await recordedChild(s, i, o);
			if (l === void 0) return unavailable();
			let u = r.slice(n + 1);
			if (l.stream === createEveSessionStreamRoutePath(a)) {
				if (c.has(a)) return unavailable(`cycle`, 422);
				if (c.add(a), s = e.attachSession(a), u.length !== 0) continue;
				let t = await resolvedResponse(createSessionStreamResponse(e.request, s), o);
				return t.headers.set("x-eve-observation-key", localObservationKey(a)), t;
			}
			let d = await waitWithSignal(findRemoteAgentBinding({
				parent: internalSession(s),
				callId: l.callId ?? ``,
				childSessionId: a,
				childStreamPath: l.stream
			}), o);
			if (d === void 0 || d.earlierProtocol !== void 0 || e.resolveHeaders === void 0) return unavailable(`unsupported`, 422);
			let f = await waitWithSignal(e.resolveHeaders(d), o);
			let p = u.length === 0 ? createEveSessionStreamRoutePath(a) : createEveDescendantStreamRoutePath(a);
			let m = new URL(createRemoteAgentRouteUrl(d.url, p));
			for (let e of [
				`startIndex`,
				`includeTailIndex`,
				`follow`
			]) {
				let n = t.searchParams.get(e);
				n !== null && m.searchParams.set(e, n);
			}
			u.length !== 0 && m.searchParams.set(`children`, JSON.stringify(u));
			let h = await resolvedResponse(fetch(m, {
				cache: `no-store`,
				headers: f,
				redirect: `manual`,
				signal: o
			}), o);
			if (h.status >= 300 && h.status < 400) return h.body?.cancel().catch(() => {}), unavailable(`unsupported`, 422);
			let g = proxyStreamResponse(h);
			if (g.ok) {
				let e = u.length === 0 ? localObservationKey(a) : h.headers.get("x-eve-observation-key");
				if (e === null || e.length > 8192) return h.body?.cancel().catch(() => {}), unavailable(`unsupported`, 422);
				g.headers.set("x-eve-observation-key", JSON.stringify([
					`remote`,
					s.id,
					a,
					e
				]));
			}
			return g;
		}
	} catch (e) {
		return isRunExpired(e) ? unavailable(`session_expired`, 410) : unavailable();
	} finally {
		clearTimeout(a);
	}
	return unavailable();
}
function parseDescendantPath(e) {
	if (!Array.isArray(e) || e.length === 0 || e.length > 8) return;
	let t = e;
	let n = [];
	for (let e of t) {
		if (!isObject(e) || typeof e.sessionId != `string` || e.sessionId.length === 0 || e.sessionId.length > 256 || typeof e.position != `number` || !Number.isSafeInteger(e.position) || e.position < 0) return;
		n.push({
			sessionId: e.sessionId,
			position: e.position
		});
	}
	return n;
}
async function resolvedResponse(e, t) {
	return e.then((e) => {
		t.aborted && e.body?.cancel().catch(() => {});
	}, () => {}), await waitWithSignal(e, t);
}
function unavailable(e = `descendant_unavailable`, t = 404) {
	return Response.json({
		ok: !1,
		code: e,
		error: `Descendant history is unavailable.`
	}, { status: t });
}
async function recordedChild(e, t, n) {
	n.throwIfAborted();
	let r = (await waitWithSignal(internalSession(e).getLineStream({
		follow: !1,
		startIndex: t.position
	}), n)).getReader();
	try {
		let e = await waitWithSignal(r.read(), n);
		if (e.done) return;
		let i = e.value;
		if (!isStoredLine(i)) {
			let e = v26ChildStarted(i);
			return e?.sessionId === t.sessionId ? e : void 0;
		}
		for (let e of eventsOfLine(i, t.position, ``)) if (e.type === `child.opened` && e.data.sessionId === t.sessionId) return {
			...`callId` in e.data.owner && { callId: e.data.owner.callId },
			stream: e.data.stream
		};
		return;
	} finally {
		r.cancel().catch(() => {});
	}
}
export { descendantStreamResponse, unavailable };
