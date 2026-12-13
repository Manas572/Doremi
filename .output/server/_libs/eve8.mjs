function isObject(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
const TABLES = {
	call: `calls`,
	change: `changes`,
	child: `children`,
	delivery: `deliveries`,
	interaction: `interactions`,
	part: `parts`,
	response: `responses`,
	run: `runs`,
	task: `tasks`,
	turn: `turns`
};
const CLOSABLE = [
	`interaction`,
	`response`,
	`call`,
	`run`,
	`task`,
	`change`,
	`delivery`,
	`turn`
];
function tableOf(e) {
	return TABLES[e];
}
function rowOf(e, t, n) {
	return e[TABLES[t]][n];
}
function refOf(e) {
	if (isObject(e)) {
		if (`turnId` in e) return {
			family: `turn`,
			id: e.turnId
		};
		if (`runId` in e) return {
			family: `run`,
			id: e.runId
		};
		if (`changeId` in e) return {
			family: `change`,
			id: e.changeId
		};
		if (`callId` in e) return {
			family: `call`,
			id: e.callId
		};
		if (`taskId` in e) return {
			family: `task`,
			id: e.taskId
		};
		if (`responseId` in e) return {
			family: `response`,
			id: e.responseId
		};
		if (`interactionId` in e) return {
			family: `interaction`,
			id: e.interactionId
		};
	}
}
function parentOf(e, t) {
	switch (t.family) {
		case `run`: return refOf(rowOf(e, `run`, t.id)?.owner);
		case `change`: {
			let n = rowOf(e, `change`, t.id)?.turnId;
			return n === void 0 ? void 0 : {
				family: `turn`,
				id: n
			};
		}
		case `call`: {
			let n = rowOf(e, `call`, t.id);
			if (n === void 0) return;
			if (n.taskId !== void 0) return {
				family: `task`,
				id: n.taskId
			};
			let r = refOf(n.owner);
			if (r?.family !== `run`) return r;
			let i = rowOf(e, `run`, r.id);
			return i?.status === `settled` && i.outcome === `completed` ? refOf(i.owner) : r;
		}
		case `interaction`: return refOf(rowOf(e, `interaction`, t.id)?.subject);
		case `response`: {
			let n = rowOf(e, `response`, t.id)?.interactionId;
			return n === void 0 ? void 0 : {
				family: `interaction`,
				id: n
			};
		}
		case `delivery`: {
			let n = rowOf(e, `delivery`, t.id);
			return n?.status === `consumed` && n.turnId !== void 0 ? {
				family: `turn`,
				id: n.turnId
			} : void 0;
		}
		case `child`: return refOf(rowOf(e, `child`, t.id)?.owner);
		case `part`: {
			let n = rowOf(e, `part`, t.id);
			return n?.runId === void 0 ? n?.turnId === void 0 ? void 0 : {
				family: `turn`,
				id: n.turnId
			} : {
				family: `run`,
				id: n.runId
			};
		}
		case `turn`:
		case `task`: return;
	}
}
function ancestors(e, t) {
	let n = [];
	let r = /* @__PURE__ */ new Set([`${t.family}:${t.id}`]);
	let i = parentOf(e, t);
	for (; i !== void 0 && !r.has(`${i.family}:${i.id}`);) r.add(`${i.family}:${i.id}`), n.push(i), i = parentOf(e, i);
	return n;
}
function ownerOf(e, t, n) {
	return t.family === n ? t.id : ancestors(e, t).find((e) => e.family === n)?.id;
}
function isOpen(e, t) {
	let n = rowOf(e, t.family, t.id);
	return n?.status !== void 0 && n.status !== `settled` && n.status !== `ended`;
}
function openUnder(e, t) {
	let n = [];
	for (let r of CLOSABLE) for (let [i, a] of Object.entries(e[TABLES[r]])) {
		let o = {
			family: r,
			id: i
		};
		if (!isOpen(e, o)) continue;
		let s = ancestors(e, o);
		(t === `session` || s.some((e) => e.family === t.family && e.id === t.id)) && n.push({
			at: a.introducedAt,
			depth: s.length,
			ref: o
		});
	}
	return n.sort((e, t) => t.depth - e.depth || t.at - e.at).map((e) => e.ref);
}
function scopeOf(e, t) {
	let n = {};
	for (let r of [t, ...ancestors(e, t)]) r.family === `turn` ? n.turnId ??= r.id : r.family === `task` ? n.taskId ??= r.id : r.family === `run` ? n.runId ??= r.id : r.family === `change` && (n.changeId ??= r.id);
	let r = t.family === `call` ? refOf(rowOf(e, `call`, t.id)?.owner) : void 0;
	return r !== void 0 && (r.family === `run` && (n.runId ??= r.id), n.turnId ??= ownerOf(e, r, `turn`), n.turnId === void 0 && delete n.turnId), n;
}
function turnOf(e, t) {
	let n = scopeOf(e, t);
	if (n.turnId !== void 0 || n.taskId === void 0) return n.turnId;
	let r = rowOf(e, `task`, n.taskId)?.startedBy.callId;
	return r === void 0 ? void 0 : scopeOf(e, {
		family: `call`,
		id: r
	}).turnId;
}
function activeTurn(e) {
	if (e.session.status === `ended`) return;
	let t = e.session.latestTurnId;
	let n = t === void 0 ? void 0 : e.turns[t];
	return n !== void 0 && n.status !== `settled` ? n : void 0;
}
function openInteractions(e, t = {}) {
	return e.session.status === `ended` ? [] : Object.values(e.interactions).filter((n) => {
		if (n.status !== `open` || t.kind !== void 0 && n.request.kind !== t.kind) return !1;
		let r = t.about;
		if (r === void 0) return !0;
		if (`callId` in r) {
			let t = e.calls[r.callId];
			return `callId` in n.subject && n.subject.callId === r.callId || n.origin?.call?.callId === r.callId || t?.taskId !== void 0 && interactionOwner(e, n).taskId === t.taskId;
		}
		return `taskId` in r ? interactionOwner(e, n).taskId === r.taskId : `turnId` in r ? interactionOwner(e, n).turnId === r.turnId : sameSubject(n.subject, r);
	}).sort((e, t) => e.introducedAt - t.introducedAt);
}
function answeredInteractionIds(e) {
	return new Set(Object.values(e.responses).filter((e) => e.status === `admitted`).map((e) => e.interactionId));
}
function callRun(e, t) {
	let n = callOwnerRoot(e, t);
	return n !== void 0 && `runId` in n ? n.runId : void 0;
}
function callOwnerRoot(e, t) {
	let n = /* @__PURE__ */ new Set();
	let r = t;
	for (; r !== void 0 && !n.has(r.callId);) {
		if (n.add(r.callId), !(`callId` in r.owner)) return r.owner;
		r = e.calls[r.owner.callId];
	}
}
function callTurn(e, t) {
	let n = callOwnerRoot(e, t);
	if (n !== void 0) {
		if (`turnId` in n) return n.turnId;
		if (`runId` in n) return e.runs[n.runId] === void 0 ? void 0 : runTurn(e, n.runId);
	}
}
function runTurn(e, t) {
	return ownerOf(e, {
		family: `run`,
		id: t
	}, `turn`);
}
function interactionOwner(e, t) {
	let n = {
		family: `interaction`,
		id: t.interactionId
	};
	let r = {};
	for (let t of [
		`turn`,
		`task`,
		`run`,
		`change`
	]) {
		let i = ownerOf(e, n, t);
		i !== void 0 && (r[`${t}Id`] = i);
	}
	return r;
}
function openWork(e, t) {
	if (e.session.status === `ended`) return {
		calls: [],
		changes: [],
		deliveries: [],
		interactions: [],
		responses: [],
		runs: [],
		tasks: []
	};
	let n = `session` in t ? `session` : refOf(t);
	let r = openUnder(e, n);
	n !== `session` && n.family !== `turn` && isOpen(e, n) && r.push(n);
	let rows = (t) => r.flatMap((n) => {
		let r = n.family === t ? rowOf(e, t, n.id) : void 0;
		return r === void 0 ? [] : [r];
	});
	let i = new Set(n !== `session` && n.family === `turn` ? Object.values(e.responses).flatMap((t) => {
		let r = ownerOf(e, {
			family: `response`,
			id: t.responseId
		}, `turn`);
		let i = e.interactions[t.interactionId];
		return r === n.id || i !== void 0 && subjectTurn(e, i) === n.id ? [t.deliveryId] : [];
	}) : []);
	let a = [...rows(`delivery`), ...Object.values(e.deliveries).filter((e) => e.status === `admitted` && i.has(e.deliveryId))];
	return {
		calls: rows(`call`),
		changes: rows(`change`),
		deliveries: a,
		interactions: rows(`interaction`),
		responses: rows(`response`),
		runs: rows(`run`),
		tasks: rows(`task`)
	};
}
function subjectTurn(e, t) {
	let { subject: n } = t;
	if (`turnId` in n) return n.turnId;
	if (`callId` in n) {
		let t = e.calls[n.callId];
		return t === void 0 ? void 0 : callTurn(e, t);
	}
}
function sameSubject(e, t) {
	let [n, r] = Object.entries(e)[0] ?? [];
	let [i, a] = Object.entries(t)[0] ?? [];
	return n === i && r === a;
}
export { activeTurn, answeredInteractionIds, callRun, callTurn, interactionOwner, isObject, isOpen, openInteractions, openUnder, openWork, ownerOf, parentOf, refOf, rowOf, runTurn, scopeOf, subjectTurn, tableOf, turnOf };
