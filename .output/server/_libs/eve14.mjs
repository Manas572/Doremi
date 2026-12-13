import { isObject, isOpen, parentOf, refOf, tableOf, turnOf } from "./eve8.mjs";
const TERMINAL_OUTCOMES = {
	"call.settled": [
		`completed`,
		`failed`,
		`rejected`,
		`interrupted`,
		`abandoned`
	],
	"context.settled": [
		`completed`,
		`failed`,
		`cancelled`,
		`interrupted`
	],
	"delivery.settled": [
		`handled`,
		`awaiting-input`,
		`applied`,
		`ignored`,
		`refused`,
		`failed`
	],
	"interaction.settled": [
		`accepted`,
		`declined`,
		`invalid`,
		`failed`,
		`withdrawn`,
		`interrupted`,
		`abandoned`,
		`expired`
	],
	"model.settled": [
		`completed`,
		`failed`,
		`interrupted`,
		`abandoned`
	],
	"response.settled": [
		`applied`,
		`refused`,
		`failed`,
		`withdrawn`,
		`abandoned`,
		`expired`
	],
	"session.ended": [`completed`, `failed`],
	"task.ended": [
		`completed`,
		`failed`,
		`cancelled`
	],
	"turn.settled": [
		`completed`,
		`failed`,
		`cancelled`
	]
};
const FACT_CATALOG = {
	"call.requested": {
		family: `call`,
		idField: `callId`,
		role: `introduces`
	},
	"call.settled": {
		family: `call`,
		idField: `callId`,
		role: `terminal`
	},
	"call.started": {
		family: `call`,
		idField: `callId`,
		role: `updates`
	},
	"child.opened": {
		family: `child`,
		idField: `sessionId`,
		role: `introduces`
	},
	"child.sent": {
		family: `child`,
		idField: `sessionId`,
		role: `record`
	},
	"content.completed": {
		family: `content`,
		idField: `partId`,
		role: `complete`
	},
	"context.settled": {
		family: `context`,
		idField: `changeId`,
		role: `terminal`
	},
	"context.started": {
		family: `context`,
		idField: `changeId`,
		role: `introduces`
	},
	"data.emitted": {
		family: `data`,
		idField: ``,
		role: `record`
	},
	"delivery.admitted": {
		family: `delivery`,
		idField: `deliveryId`,
		role: `introduces`
	},
	"delivery.consumed": {
		family: `delivery`,
		idField: `deliveryId`,
		role: `updates`
	},
	"delivery.settled": {
		family: `delivery`,
		idField: `deliveryId`,
		role: `terminal`
	},
	"interaction.opened": {
		family: `interaction`,
		idField: `interactionId`,
		role: `introduces`
	},
	"interaction.settled": {
		family: `interaction`,
		idField: `interactionId`,
		role: `terminal`
	},
	"model.requested": {
		family: `model`,
		idField: `runId`,
		role: `introduces`
	},
	"model.retried": {
		family: `model`,
		idField: `runId`,
		role: `updates`
	},
	"model.settled": {
		family: `model`,
		idField: `runId`,
		role: `terminal`
	},
	"model.started": {
		family: `model`,
		idField: `runId`,
		role: `updates`
	},
	"response.admitted": {
		family: `response`,
		idField: `responseId`,
		role: `updates`
	},
	"response.settled": {
		family: `response`,
		idField: `responseId`,
		role: `terminal`
	},
	"response.submitted": {
		family: `response`,
		idField: `responseId`,
		role: `introduces`
	},
	"session.ended": {
		family: `session`,
		idField: ``,
		role: `terminal`
	},
	"session.started": {
		family: `session`,
		idField: ``,
		role: `introduces`
	},
	"task.ended": {
		family: `task`,
		idField: `taskId`,
		role: `terminal`
	},
	"task.started": {
		family: `task`,
		idField: `taskId`,
		role: `introduces`
	},
	"turn.paused": {
		family: `turn`,
		idField: `turnId`,
		role: `updates`
	},
	"turn.settled": {
		family: `turn`,
		idField: `turnId`,
		role: `terminal`
	},
	"turn.started": {
		family: `turn`,
		idField: `turnId`,
		role: `introduces`
	},
	"usage.recorded": {
		family: `usage`,
		idField: ``,
		role: `record`
	}
};
const PROGRESS_CATALOG = {
	"call.input": {
		family: `call`,
		idField: `callId`
	},
	"call.progress": {
		family: `call`,
		idField: `callId`
	},
	"content.delta": {
		family: `content`,
		idField: `partId`
	}
};
function isFactType(e) {
	return typeof e == `string` && Object.hasOwn(FACT_CATALOG, e);
}
function isProgressType(e) {
	return typeof e == `string` && Object.hasOwn(PROGRESS_CATALOG, e);
}
function isTerminalType(e) {
	return typeof e == `string` && Object.hasOwn(TERMINAL_OUTCOMES, e);
}
function isKnownOutcome(e, t) {
	return typeof t == `string` && TERMINAL_OUTCOMES[e].includes(t);
}
function contentPhase(e) {
	return e === `reply` ? `reply` : `narration`;
}
const ZERO = {
	cacheReadTokens: 0,
	cacheWriteTokens: 0,
	inputTokens: 0,
	outputTokens: 0
};
function dictionary(e) {
	return Object.assign(Object.create(null), e);
}
function emptySessionView() {
	return {
		calls: dictionary(),
		changes: dictionary(),
		children: dictionary(),
		data: [],
		deliveries: dictionary(),
		interactions: dictionary(),
		parts: dictionary(),
		position: 0,
		responses: dictionary(),
		runs: dictionary(),
		session: {
			status: `new`,
			turnCount: 0
		},
		tasks: dictionary(),
		turns: dictionary(),
		usage: {
			byKind: dictionary(),
			total: ZERO
		}
	};
}
function emptyPreviews() {
	return {
		calls: dictionary(),
		parts: dictionary()
	};
}
function foldLine(e, t, n, r = {}) {
	let i = e;
	if (n < i.position) return;
	r.retention === `operational` && prune(i, r.keep), i.position = n + 1;
	let a = r.previews;
	if (`progress` in t) a !== void 0 && foldProgress(i, a, t.progress);
	else if (Array.isArray(t.facts)) for (let e of t.facts) foldFact(i, a, e, {
		at: t.at,
		position: n
	});
}
function copyView(e) {
	return {
		...e,
		calls: dictionary(e.calls),
		changes: dictionary(e.changes),
		children: dictionary(e.children),
		data: [...e.data ?? []],
		deliveries: dictionary(e.deliveries),
		interactions: dictionary(e.interactions),
		parts: dictionary(e.parts),
		responses: dictionary(e.responses),
		runs: dictionary(e.runs),
		tasks: dictionary(e.tasks),
		turns: dictionary(e.turns)
	};
}
function foldReceivedEvent(e, t, n) {
	let r = e;
	let i = t.meta?.position?.line ?? r.position;
	let a = isProgressType(t.type) && i === r.position - 1 && (t.meta?.position?.index ?? 0) > 0;
	if (i < r.position && !a) return;
	let o = n;
	isFactType(t.type) ? foldFact(r, o, t, {
		at: t.meta?.at ?? ``,
		position: i
	}) : o !== void 0 && isProgressType(t.type) && foldProgress(r, o, t), t.meta?.endOfLine !== !1 && (r.position = i + 1);
}
function foldFact(e, t, n, r) {
	if (typeof n != `object` || !n) return;
	let i = n;
	if (!isFactType(i.type) || i.data === null || typeof i.data != `object` || e.session.status === `ended` || (i.type === `model.requested` || i.type === `call.requested` || i.type === `child.opened`) && !isObject(i.data.owner)) return;
	let a = {
		introducedAt: r.position,
		startedAt: r.at
	};
	if (foldLifecycle(e, i, a, r)) foldSpecifics(e, t, i, r);
	else switch (i.type) {
		case `session.started`: {
			if (e.session.status !== `new`) return;
			let { parent: t, runtime: n } = i.data;
			e.session = {
				...e.session,
				parent: t,
				runtime: n,
				startedAt: r.at,
				status: `open`
			};
			return;
		}
		case `session.ended`: {
			let { cause: t, error: n, outcome: a } = i.data;
			if (typeof a != `string`) return;
			e.session = {
				...e.session,
				cause: t,
				closedAt: r.position,
				endedAt: r.at,
				error: n,
				outcome: a,
				status: `ended`
			};
			return;
		}
		case `child.sent`: {
			let { callId: t, childDeliveryId: n, sessionId: r } = i.data;
			let a = e.children[r];
			if (a === void 0 || a.deliveries?.some((e) => e.deliveryId === n)) return;
			e.children[r] = {
				...a,
				deliveries: [...a.deliveries ?? [], {
					callId: t,
					deliveryId: n
				}]
			};
			return;
		}
		case `data.emitted`: {
			let { id: t, kind: n, value: o } = i.data;
			if (typeof n != `string` || n.length === 0) return;
			let s = i.scope;
			let c = e.data ?? [];
			let l = t === void 0 ? -1 : c.findIndex((e) => e.kind === n && e.id === t && e.turnId === s?.turnId);
			let u = l === -1 ? void 0 : c[l];
			let d = {
				introducedAt: u?.introducedAt ?? a.introducedAt,
				startedAt: u?.startedAt ?? a.startedAt,
				...t !== void 0 && { id: t },
				kind: n,
				...s?.turnId !== void 0 && { turnId: s.turnId },
				...s?.taskId !== void 0 && { taskId: s.taskId },
				...s?.runId !== void 0 && { runId: s.runId },
				...s?.changeId !== void 0 && { changeId: s.changeId },
				updatedAt: r.position,
				updatedAtTime: r.at,
				value: o
			};
			let f = [...c];
			l === -1 ? f.push(d) : f[l] = d, e.data = f;
			return;
		}
		case `usage.recorded`: {
			let { kind: t, owner: n, usage: r } = i.data;
			if (typeof r != `object` || !r || (e.usage = addToTotals(e.usage, t, r), !isObject(n))) return;
			if (`runId` in n) {
				let t = e.runs[n.runId];
				t !== void 0 && (e.runs[t.runId] = {
					...t,
					usage: addUsage(t.usage, r)
				});
			} else if (`callId` in n) {
				let t = e.calls[n.callId];
				t !== void 0 && (e.calls[t.callId] = {
					...t,
					usage: addUsage(t.usage, r)
				});
			}
			return;
		}
	}
}
const LIFECYCLE = {
	"call.requested": {
		status: `requested`,
		table: `calls`
	},
	"call.settled": {
		status: `settled`,
		table: `calls`
	},
	"call.started": {
		from: `requested`,
		status: `running`,
		table: `calls`
	},
	"child.opened": { table: `children` },
	"content.completed": { table: `parts` },
	"context.settled": {
		status: `settled`,
		table: `changes`
	},
	"context.started": {
		status: `running`,
		table: `changes`
	},
	"delivery.admitted": {
		status: `admitted`,
		table: `deliveries`
	},
	"delivery.consumed": {
		from: `admitted`,
		omit: [`history`],
		status: `consumed`,
		table: `deliveries`
	},
	"delivery.settled": {
		status: `settled`,
		table: `deliveries`
	},
	"interaction.opened": {
		status: `open`,
		table: `interactions`
	},
	"interaction.settled": {
		status: `settled`,
		table: `interactions`
	},
	"model.requested": {
		status: `requested`,
		table: `runs`
	},
	"model.settled": {
		status: `settled`,
		table: `runs`
	},
	"model.started": {
		status: `running`,
		table: `runs`
	},
	"response.admitted": {
		from: `submitted`,
		status: `admitted`,
		table: `responses`
	},
	"response.settled": {
		status: `settled`,
		table: `responses`
	},
	"response.submitted": {
		status: `submitted`,
		table: `responses`
	},
	"task.ended": {
		status: `ended`,
		table: `tasks`
	},
	"task.started": {
		status: `running`,
		table: `tasks`
	},
	"turn.settled": {
		rename: { cause: `endedBy` },
		status: `settled`,
		table: `turns`
	},
	"turn.started": {
		omit: [`trace`],
		status: `running`,
		table: `turns`
	}
};
const FOLD_FIELDS = /* @__PURE__ */ new Set([
	`introducedAt`,
	`startedAt`,
	`closedAt`,
	`endedAt`,
	`consumedAt`,
	`step`,
	`runs`,
	`status`
]);
function foldLifecycle(e, t, n, r) {
	let i = LIFECYCLE[t.type];
	if (i === void 0) return !1;
	let { idField: a, role: o } = FACT_CATALOG[t.type];
	let s = Object.fromEntries(Object.entries(t.data).flatMap(([e, t]) => i.omit?.includes(e) === !0 || FOLD_FIELDS.has(e) ? [] : [[i.rename?.[e] ?? e, t]]));
	let c = s[a];
	if (typeof c != `string`) return !1;
	let l = e[i.table];
	let u = l[c];
	let d = i.status === void 0 ? {} : { status: i.status };
	let closed = (e) => e.status === `settled` || e.status === `ended`;
	switch (o) {
		case `introduces`:
		case `complete`: return u === void 0 && (l[c] = {
			...n,
			...s,
			...d
		}, !0);
		case `updates`: return u === void 0 || (i.from === void 0 ? closed(u) : u.status !== i.from) ? !1 : (l[c] = {
			...u,
			...s,
			...d
		}, !0);
		case `terminal`: return u === void 0 || closed(u) || typeof s.outcome != `string` ? !1 : (l[c] = {
			...u,
			...s,
			closedAt: r.position,
			endedAt: r.at,
			...d
		}, !0);
		default: return !1;
	}
}
function foldSpecifics(e, t, n, r) {
	switch (n.type) {
		case `delivery.consumed`: {
			let t = e.deliveries[n.data.deliveryId];
			e.deliveries[t.deliveryId] = {
				...t,
				consumedAt: r.position
			};
			return;
		}
		case `turn.started`:
			e.session = {
				...e.session,
				latestTurnId: n.data.turnId,
				turnCount: e.session.turnCount + 1
			}, delete e.selection;
			return;
		case `model.requested`: {
			let { owner: t, runId: r } = n.data;
			let i = `turnId` in t ? e.turns[t.turnId] : void 0;
			if (i === void 0) return;
			let a = i.runs ?? 0;
			e.turns[i.turnId] = {
				...i,
				runs: a + 1
			}, e.runs[r] = {
				...e.runs[r],
				step: a
			};
			return;
		}
		case `model.settled`: {
			let { outcome: r, runId: i } = n.data;
			if (t !== void 0 && dropRunPreviews(e, t, i), r !== `abandoned`) return;
			let a = e.runs[i]?.owner;
			let o = a !== void 0 && `turnId` in a ? e.turns[a.turnId] : void 0;
			if (o === void 0 || o.status === `settled`) return;
			if (o.reply?.some((t) => e.parts[t]?.runId === i)) {
				let { reply: t, ...n } = o;
				e.turns[o.turnId] = n;
			}
			return;
		}
		case `call.requested`:
		case `call.settled`:
			t !== void 0 && delete t.calls[n.data.callId];
			return;
		case `content.completed`: {
			let { partId: r, phase: i, runId: a } = n.data;
			t !== void 0 && delete t.parts[r];
			let o = a === void 0 ? void 0 : e.runs[a]?.owner;
			let s = a === void 0 ? n.scope?.turnId : o !== void 0 && `turnId` in o ? o.turnId : void 0;
			a === void 0 && s !== void 0 && (e.parts[r] = {
				...e.parts[r],
				turnId: s
			});
			let c = s === void 0 ? void 0 : e.turns[s];
			if (i === `reply` && c !== void 0 && c.status !== `settled`) {
				let t = (c.reply ?? []).filter((t) => {
					let n = e.parts[t];
					return n !== void 0 && n.runId === a;
				});
				e.turns[c.turnId] = {
					...c,
					reply: [...t, r]
				};
			}
			return;
		}
		case `task.started`: {
			let t = n.data.startedBy.callId;
			let r = e.calls[t];
			r !== void 0 && r.status === `running` && r.taskId === void 0 && (e.calls[t] = {
				...r,
				taskId: n.data.taskId
			});
			return;
		}
		case `context.settled`: {
			let { outcome: t, selects: r } = n.data;
			t === `completed` && `selects` in n.data && r !== void 0 && (e.selection = r);
			return;
		}
	}
}
function foldProgress(e, t, n) {
	if (typeof n != `object` || !n) return;
	let r = n;
	if (isProgressType(r.type) && r.data !== null && typeof r.data == `object` && e.session.status !== `ended`) switch (r.type) {
		case `content.delta`: {
			let { delta: n, kind: i, partId: a } = r.data;
			if (e.parts[a] !== void 0 || typeof n != `string`) return;
			let o = t.parts[a];
			if (o !== void 0) t.parts[a] = {
				...o,
				text: o.text + n
			};
			else if (i !== void 0) {
				let o = r.scope?.runId;
				if (o !== void 0 && e.runs[o]?.status === `settled`) return;
				t.parts[a] = {
					kind: i,
					partId: a,
					runId: o,
					text: n
				};
			}
			return;
		}
		case `call.input`: {
			let { callId: n, delta: i, kind: a, name: o } = r.data;
			if (e.calls[n] !== void 0 || typeof i != `string`) return;
			let s = t.calls[n];
			if (s !== void 0) t.calls[n] = {
				...s,
				input: s.input + i
			};
			else if (o !== void 0) {
				let s = r.scope?.runId;
				if (s !== void 0 && e.runs[s]?.status === `settled`) return;
				let c = {
					callId: n,
					input: i,
					name: o,
					runId: s
				};
				t.calls[n] = a === void 0 ? c : {
					...c,
					kind: a
				};
			}
			return;
		}
		case `call.progress`: {
			let { callId: n, output: i, label: a } = r.data;
			let o = e.calls[n];
			if (o === void 0 || o.status === `settled`) return;
			let s = t.calls[n];
			t.calls[n] = {
				callId: n,
				input: s?.input ?? ``,
				name: o.capability.name,
				output: i,
				runId: `runId` in o.owner ? o.owner.runId : void 0,
				...a !== void 0 && { label: a }
			};
			return;
		}
	}
}
function dropRunPreviews(e, t, n) {
	for (let [e, r] of Object.entries(t.parts)) r.runId === n && delete t.parts[e];
	for (let [r, i] of Object.entries(t.calls)) i.runId === n && e.calls[r] === void 0 && delete t.calls[r];
}
function prune(e, t) {
	let n = /* @__PURE__ */ new Set();
	let pinPath = (t) => {
		let r = t === void 0 ? [] : [t];
		for (; r.length > 0;) {
			let t = r.pop();
			let i = `${tableOf(t.family)}:${t.id}`;
			if (n.has(i)) continue;
			n.add(i);
			let a = parentOf(e, t);
			a !== void 0 && r.push(a);
			let o = t.family === `call` ? refOf(e.calls[t.id]?.owner) : void 0;
			o !== void 0 && r.push(o);
		}
	};
	for (let t of [
		`call`,
		`run`,
		`change`,
		`interaction`,
		`delivery`
	]) for (let n of Object.keys(e[tableOf(t)])) isOpen(e, {
		family: t,
		id: n
	}) && pinPath({
		family: t,
		id: n
	});
	for (let t of Object.values(e.responses)) t.status !== `settled` && (pinPath({
		family: `response`,
		id: t.responseId
	}), pinPath({
		family: `delivery`,
		id: t.deliveryId
	}));
	let r = liveTurns(e);
	let i = e.session.latestTurnId;
	for (let t of (i === void 0 ? void 0 : e.turns[i]?.reply) ?? []) n.add(`parts:${t}`);
	let retained = (i, a) => {
		if (n.has(`${tableOf(i)}:${a}`) || t?.(tableOf(i), a) === !0) return !0;
		let o = i === `part` ? void 0 : i === `delivery` ? e.deliveries[a]?.turnId : turnOf(e, {
			family: i,
			id: a
		});
		return o !== void 0 && r.has(o);
	};
	let dropWhere = (e, t, n) => {
		for (let [r, i] of Object.entries(t)) n(i) && !retained(e, r) && delete t[r];
	};
	dropWhere(`delivery`, e.deliveries, (e) => e.status === `settled`), dropWhere(`turn`, e.turns, (e) => e.status === `settled`), dropWhere(`run`, e.runs, (e) => e.status === `settled`), dropWhere(`part`, e.parts, () => !0), dropWhere(`call`, e.calls, (e) => e.status === `settled`), dropWhere(`task`, e.tasks, (e) => e.status === `ended`), dropWhere(`interaction`, e.interactions, (e) => e.status === `settled`), dropWhere(`response`, e.responses, (e) => e.status === `settled`), dropWhere(`change`, e.changes, (e) => e.status === `settled`);
	for (let [t, n] of Object.entries(e.children)) (`callId` in n.owner ? e.calls[n.owner.callId] : e.tasks[n.owner.taskId]) === void 0 ? delete e.children[t] : n.deliveries !== void 0 && (e.children[t] = {
		...n,
		deliveries: void 0
	});
	for (let t of Object.values(e.calls)) t.status === `settled` && !n.has(`calls:${t.callId}`) && withholdLarge(e, t);
	let a = e.data ?? [];
	if (a.length > 0) {
		let t = a.filter((e) => e.kind.length + (e.id?.length ?? 0) + (JSON.stringify(e.value)?.length ?? 0) > MAX_KEPT_VALUE_LENGTH ? !1 : e.turnId === void 0 ? e.id !== void 0 : r.has(e.turnId));
		let n = t.filter((e) => e.turnId === void 0);
		let i = t.filter((e) => e.turnId !== void 0);
		let retainLatest = (e) => e.length <= MAX_KEPT_DATA_ROWS ? new Set(e) : new Set([...e].sort((e, t) => e.updatedAt - t.updatedAt).slice(-MAX_KEPT_DATA_ROWS));
		if (n.length > MAX_KEPT_DATA_ROWS || i.length > MAX_KEPT_DATA_ROWS) {
			let r = retainLatest(n);
			let a = retainLatest(i);
			e.data = t.filter((e) => e.turnId === void 0 ? r.has(e) : a.has(e));
		} else e.data = t;
	}
}
function liveTurns(e) {
	let t = /* @__PURE__ */ new Set();
	e.session.latestTurnId !== void 0 && t.add(e.session.latestTurnId);
	for (let n of Object.values(e.calls)) {
		if (n.status === `settled`) continue;
		let r = turnOf(e, {
			family: `call`,
			id: n.callId
		});
		r !== void 0 && t.add(r);
	}
	return t;
}
const MAX_KEPT_VALUE_LENGTH = 16384;
const MAX_KEPT_DATA_ROWS = 64;
function withholdLarge(e, t) {
	let size = (e) => e === void 0 ? 0 : JSON.stringify(e)?.length ?? 0;
	let n = size(t.input);
	let r = size(t.output);
	if (n <= MAX_KEPT_VALUE_LENGTH && r <= MAX_KEPT_VALUE_LENGTH) return;
	let { input: i, output: a, ...o } = t;
	let s = { ...o };
	n <= MAX_KEPT_VALUE_LENGTH ? s.input = i : s.inputRef = {
		size: n,
		mediaType: `application/json`
	}, r <= MAX_KEPT_VALUE_LENGTH ? a !== void 0 && (s.output = a) : s.outputRef = {
		size: r,
		mediaType: `application/json`
	}, e.calls[t.callId] = s;
}
function addUsage(e, t) {
	if (e === void 0) return t;
	let n = {
		cacheReadTokens: e.cacheReadTokens + t.cacheReadTokens,
		cacheWriteTokens: e.cacheWriteTokens + t.cacheWriteTokens,
		inputTokens: e.inputTokens + t.inputTokens,
		outputTokens: e.outputTokens + t.outputTokens
	};
	return (e.costUsd !== void 0 || t.costUsd !== void 0) && (n.costUsd = (e.costUsd ?? 0) + (t.costUsd ?? 0)), n;
}
function addToTotals(e, t, n) {
	return {
		byKind: dictionary({
			...e.byKind,
			[t]: addUsage(e.byKind[t], n)
		}),
		total: addUsage(e.total, n)
	};
}
export { FACT_CATALOG, contentPhase, copyView, emptyPreviews, emptySessionView, foldLine, foldReceivedEvent, isFactType, isKnownOutcome, isProgressType, isTerminalType };
