import { advanceProjection, checkStreamLineIfRegistered, checksSessionEvents, commitOf, saveProjection, storedProjection } from "./eve54.mjs";
import { contextStorage } from "./eve17.mjs";
import { cascade } from "./eve67.mjs";
import { linesOf } from "./eve72.mjs";
function eventsOf(e) {
	return Array.isArray(e) ? e : [e];
}
function checkFoldedLine(e, t, n) {
	checksSessionEvents() && `facts` in t && checkStreamLineIfRegistered(e, t, n);
}
const liveProjections = /* @__PURE__ */ new WeakMap();
const appliedSessions = /* @__PURE__ */ new WeakMap();
function enterSessionProjection(e, t) {
	liveProjections.set(e, { projection: storedProjection(t) });
}
function enterSessionProjectionAt(e, t) {
	liveProjections.set(e, { projection: t ?? storedProjection(void 0) });
}
function ensureSessionProjection(e, t) {
	liveProjections.has(e) || enterSessionProjection(e, t);
}
function liveProjection(e = contextStorage.getStore()) {
	return e === void 0 ? void 0 : liveProjections.get(e)?.projection;
}
function currentProjection(e = contextStorage.getStore()) {
	let t = e === void 0 ? void 0 : liveProjections.get(e);
	if (t === void 0) throw Error(`Session lifecycle requires an initialized projection.`);
	return t.projection;
}
function projectionFor(e, t) {
	return liveProjections.get(e)?.projection ?? storedProjection(t);
}
function nextLinePosition(e) {
	return currentProjection(e).view.position;
}
function recordPublishedLine(e, t, n, r) {
	let i = liveProjections.get(e);
	if (i === void 0) throw Error(`Session publication requires an initialized projection.`);
	i.projection = advanceProjection(i.projection, t, n, r);
}
function enteredView(e) {
	return liveProjections.get(e)?.projection.view;
}
function currentView(e = contextStorage.getStore()) {
	return currentProjection(e).view;
}
function recordAppliedSession(e, t) {
	appliedSessions.set(e, t);
}
function appliedSession(e) {
	return appliedSessions.get(e);
}
function saveSessionProjection(e, t) {
	return saveProjection(e, currentProjection(t));
}
function stepProjection(e, t) {
	return ensureSessionProjection(e, t), {
		read: () => currentProjection(e),
		record: (t) => foldPublication(e, t)
	};
}
function foldPublication(e, t) {
	let n = liveProjections.get(e);
	if (n === void 0) throw Error(`Session lifecycle requires an initialized projection.`);
	let r = cascade(n.projection.view, eventsOf(t));
	return n.projection = foldCascadedEvents(n.projection, r, (/* @__PURE__ */ new Date()).toISOString()), Array.isArray(t) ? commitOf(r) : t;
}
function foldPublishedEvents(e, t, n) {
	return foldCascadedEvents(e, cascade(e.view, t), n);
}
function foldCascadedEvents(e, t, n) {
	let r = e;
	for (let e of linesOf(t, n)) {
		let t = r.view.position;
		checkFoldedLine(r.view, e, t);
		let n = `facts` in e ? e.facts : [e.progress];
		r = advanceProjection(r, e, t, n);
	}
	return r;
}
export { appliedSession, checkFoldedLine, currentProjection, currentView, ensureSessionProjection, enterSessionProjection, enterSessionProjectionAt, enteredView, eventsOf, foldPublication, foldPublishedEvents, liveProjection, nextLinePosition, projectionFor, recordAppliedSession, recordPublishedLine, saveSessionProjection, stepProjection };
