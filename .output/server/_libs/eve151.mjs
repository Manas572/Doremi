import { isLocalDevelopmentServer } from "./eve2.mjs";
import { FACT_CATALOG, emptySessionView, foldLine } from "./eve14.mjs";
import { createLogger, logError } from "./eve18.mjs";
import { parseJsonObject, parseJsonValue } from "./eve24.mjs";
import { EveError, SessionNotActiveError, SessionStrandedError, hasInternalRefScheme } from "./eve25.mjs";
import { checkJsonBounds, internalSession, isAnswer, storedTurnPolicy } from "./eve28.mjs";
import { Fc } from "./eve31.mjs";
import { HEARTBEAT_RECORD, LEASE_ENDED_RECORD, STREAM_ENDED_RECORD, isStoredLine } from "./eve33.mjs";
import { B } from "./eve41.mjs";
import { createEveCallbackRoutePath } from "./eve48.mjs";
import { joinEveRoutePath, normalizePublicEveRoutePath } from "./eve49.mjs";
import { collectUploadPolicyViolations, formatUploadPolicyViolation } from "./eve56.mjs";
import { isBlockedDestinationHost } from "./eve58.mjs";
import "./eve66.mjs";
import { cascade } from "./eve67.mjs";
import "./eve72.mjs";
import { isRunExpired, isRunMissing } from "./eve130.mjs";
import "./eve145.mjs";
import { traceContext } from "./eve149.mjs";
import { readRemoteAgentProtocolVersion, servesRemoteAgentCaller, v26InteractionOutcome, v26InteractionRequest, v26SignInOutcome, v26SignInRequest } from "./eve150.mjs";
import "./eve153.mjs";
import { workflowEntryReference } from "./eve154.mjs";
function isV26Line(e) {
	return typeof e == `object` && !!e && !Array.isArray(e) && typeof e.type == `string` && !isStoredLine(e);
}
function createV26HistoryReader() {
	let e = emptySessionView();
	let t = new Translator(e);
	return { read(n, r) {
		if (isStoredLine(n)) {
			let i = n;
			return `facts` in i && t.noteIntroduced(i.facts), foldLine(e, i, r, { retention: `operational` }), i;
		}
		if (!isV26Line(n)) return;
		let i = n;
		let a = isRecord(i.data) ? i.data : {};
		let o = isRecord(i.meta) ? i.meta : {};
		let s = typeof o.at == `string` ? o.at : (/* @__PURE__ */ new Date(0)).toISOString();
		let c = Array.isArray(o.deliveryIds) ? o.deliveryIds.filter((e) => typeof e == `string`) : [];
		let l = t.factsOf(i.type, a, {
			deliveryIds: c,
			position: r
		});
		if (l.length === 0) return;
		let u = JSON.parse(JSON.stringify(l));
		let d = cascade(e, u);
		let f = {
			at: s,
			facts: d
		};
		return t.noteIntroduced(d), foldLine(e, f, r, { retention: `operational` }), f;
	} };
}
function v26LineStream(e, t) {
	let n = createV26HistoryReader();
	let r = 0;
	return e.pipeThrough(new TransformStream({ transform(e, i) {
		let a = r;
		r += 1;
		let o = n.read(e, a);
		a < t || i.enqueue(o ?? {
			$eve: `position`,
			next: a + 1
		});
	} }));
}
var Translator = class {
	turnId;
	follows = null;
	runs = /* @__PURE__ */ new Map();
	partCounts = /* @__PURE__ */ new Map();
	reply;
	taskCalls = /* @__PURE__ */ new Set();
	approvals = /* @__PURE__ */ new Map();
	interactionCalls = /* @__PURE__ */ new Map();
	children = /* @__PURE__ */ new Map();
	compaction;
	pendingHistory;
	startingDelivery;
	introduced = /* @__PURE__ */ new Set();
	view;
	constructor(e) {
		this.view = e;
	}
	noteIntroduced(e) {
		for (let t of e) {
			let e = FACT_CATALOG[t.type];
			if (e?.role !== `introduces`) continue;
			let n = t.data[e.idField];
			typeof n == `string` && this.introduced.add(`${e.family}:${n}`);
		}
	}
	isIntroduced(e, t) {
		return this.introduced.has(`${e}:${t}`);
	}
	factsOf(e, t, n) {
		let r = `v26_${String(n.position)}`;
		switch (e) {
			case `session.started`: return [{
				data: sessionStarted(t),
				type: `session.started`
			}];
			case `turn.started`: return this.startTurn(str(t.turnId), n, t);
			case `history.imported`: return this.pendingHistory = Array.isArray(t.messages) ? t.messages.flatMap((e) => isRecord(e) && (e.role === `user` || e.role === `assistant`) && typeof e.text == `string` ? [{
				id: str(e.id),
				role: e.role,
				text: e.text
			}] : []) : void 0, [];
			case `message.received`: return this.received(t, n, r);
			case `step.started`: return this.stepStarted(t, r);
			case `reasoning.completed`: return this.content(t, `reasoning`, `narration`, str(t.reasoning), r);
			case `message.completed`: return this.content(t, `text`, t.finishReason === `tool-calls` ? `narration` : `reply`, str(t.message), r);
			case `result.completed`: return this.content(t, `result`, `reply`, json(t.result), r);
			case `step.completed`: return this.stepSettled(t, `completed`);
			case `step.failed`: return this.stepSettled(t, `failed`);
			case `actions.requested`: return this.actionsRequested(t);
			case `action.result`: return this.actionResult(t);
			case `task.started`: return this.taskStarted(t);
			case `task.settled`: return this.taskSettled(t);
			case `agent.started`: return this.agentStarted(t);
			case `input.requested`: return this.inputRequested(t);
			case `turn.waiting`: return this.turnWaiting(t);
			case `input.resolved`: return this.inputResolved(t, n, r);
			case `authorization.required`: return this.authorizationRequired(t, r);
			case `authorization.completed`: return this.authorizationCompleted(t);
			case `turn.completed`: return this.endTurn(str(t.turnId), { outcome: `completed` });
			case `turn.cancelled`: return this.endTurn(str(t.turnId), { outcome: `cancelled` });
			case `turn.failed`: return this.endTurn(str(t.turnId), {
				error: errorOf(t),
				outcome: `failed`
			});
			case `context.cleared`: return this.follows = null, [{
				data: {
					changeId: r,
					kind: `clear`
				},
				type: `context.started`
			}, {
				data: {
					changeId: r,
					kind: `clear`,
					outcome: `completed`,
					selects: null
				},
				type: `context.settled`
			}];
			case `compaction.requested`: return this.compactionRequested(t, r);
			case `compaction.completed`: return this.compactionSettled(`completed`);
			case `session.waiting`: return this.compaction === void 0 ? [] : this.compactionSettled(`failed`);
			case `session.completed`: return [{
				data: { outcome: `completed` },
				type: `session.ended`
			}];
			case `session.failed`: return sessionFailed(t, r);
			default: return [];
		}
	}
	startTurn(e, t, n = {}) {
		if (e === void 0 || this.isIntroduced(`turn`, e)) return [];
		let r = [];
		let i = this.unadmitted(t, `v26_${String(t.position)}`);
		return r.push(...this.admit(i)), r.push({
			data: {
				cause: { deliveryId: i },
				follows: this.follows,
				trace: traceContext.safeParse(n.trace).data,
				turnId: e
			},
			type: `turn.started`
		}), this.turnId = e, this.follows = e, this.reply = void 0, this.startingDelivery = i, r;
	}
	received(e, t, n) {
		let r = str(e.turnId);
		if (r === void 0) return [];
		let i = this.isIntroduced(`turn`, r) ? [] : this.startTurn(r, t);
		let a = this.startingDelivery !== void 0 && this.view.deliveries[this.startingDelivery]?.status === `admitted` ? this.startingDelivery : this.unadmitted(t, n);
		this.startingDelivery = void 0, i.some((e) => e.type === `delivery.admitted` && e.data.deliveryId === a) || i.push(...this.admit(a));
		let o = this.pendingHistory;
		return this.pendingHistory = void 0, i.push({
			data: {
				deliveryId: a,
				history: o !== void 0 && o.length > 0 ? o : void 0,
				parts: userParts(e),
				turnId: r
			},
			type: `delivery.consumed`
		}), i;
	}
	unadmitted(e, t) {
		return e.deliveryIds.find((e) => !this.isIntroduced(`delivery`, e) || this.view.deliveries[e]?.status === `admitted`) ?? t;
	}
	admit(e) {
		return this.isIntroduced(`delivery`, e) ? [] : [{
			data: { deliveryId: e },
			type: `delivery.admitted`
		}];
	}
	runOf(e) {
		let t = str(e.turnId);
		if (t !== void 0 && typeof e.stepIndex == `number`) return this.runs.get(`${t}:${String(e.stepIndex)}`);
	}
	stepStarted(e, t) {
		let n = str(e.turnId);
		if (n === void 0 || this.view.turns[n]?.status !== `running` || typeof e.stepIndex != `number`) return [];
		let r = `${n}:${String(e.stepIndex)}`;
		if (this.runs.has(r)) return [];
		let i = t;
		return this.runs.set(r, i), [{
			data: {
				owner: { turnId: n },
				runId: i
			},
			type: `model.requested`
		}, {
			data: {
				attempt: 0,
				modelId: str(e.modelId) ?? `unknown`,
				runId: i
			},
			type: `model.started`
		}];
	}
	content(e, t, n, r, i) {
		if (r === void 0) return [];
		let a = this.runOf(e) === void 0 ? this.stepStarted(e, i) : [];
		let o = this.runOf(e);
		if (o === void 0 || !(this.isOpenRun(o) || a.length > 0)) return [];
		let s = this.partCounts.get(o) ?? 0;
		this.partCounts.set(o, s + 1);
		let c = `${o}.${String(s)}`;
		return n === `reply` && (this.reply?.runId !== o && (this.reply = {
			parts: [],
			runId: o
		}), this.reply.parts.push(c)), [...a, {
			data: {
				kind: t,
				partId: c,
				phase: n,
				runId: o,
				value: r
			},
			type: `content.completed`
		}];
	}
	stepSettled(e, t) {
		let n = this.runOf(e);
		if (n === void 0 || !this.isOpenRun(n)) return [];
		let r = [{
			data: {
				error: t === `failed` ? errorOf(e) : void 0,
				finishReason: typeof e.finishReason == `string` ? e.finishReason : void 0,
				outcome: t,
				runId: n
			},
			type: `model.settled`
		}];
		let i = isRecord(e.usage) ? e.usage : void 0;
		return i !== void 0 && r.push({
			data: {
				kind: `model`,
				owner: { runId: n },
				usage: {
					cacheReadTokens: num(i.cacheReadTokens),
					cacheWriteTokens: num(i.cacheWriteTokens),
					costUsd: typeof i.costUsd == `number` ? i.costUsd : void 0,
					inputTokens: num(i.inputTokens),
					outputTokens: num(i.outputTokens)
				}
			},
			type: `usage.recorded`
		}), r;
	}
	isOpenRun(e) {
		let t = this.view.runs[e]?.status;
		return t !== void 0 && t !== `settled`;
	}
	actionsRequested(e) {
		let t = this.runOf(e);
		if (t === void 0 || !Array.isArray(e.actions)) return [];
		let n = isRecord(e.presentation) ? e.presentation : {};
		return e.actions.flatMap((e) => {
			if (!isRecord(e)) return [];
			let r = str(e.callId);
			return r === void 0 || this.isIntroduced(`call`, r) ? [] : [{
				data: {
					callId: r,
					capability: capabilityOf(e, str((isRecord(n[r]) ? n[r] : {}).label)),
					input: e.input === void 0 ? void 0 : e.input,
					owner: { runId: t }
				},
				type: `call.requested`
			}];
		});
	}
	startCall(e, t) {
		if (this.view.calls[e]?.status !== `requested`) return [];
		let n = this.approvals.get(e);
		return [{
			data: {
				callId: e,
				clearedBy: n === void 0 ? void 0 : { interactionId: n },
				taskId: t
			},
			type: `call.started`
		}];
	}
	actionResult(e) {
		let t = isRecord(e.result) ? e.result : {};
		let n = str(t.callId);
		let r = n === void 0 ? void 0 : this.view.calls[n];
		if (n === void 0 || r === void 0 || r.status === `settled` || this.taskCalls.has(n)) return [];
		let i = isRecord(e.error) ? errorOf(e.error) : void 0;
		if (e.status === `rejected`) {
			let e = this.approvals.get(n);
			return [{
				data: {
					callId: n,
					cause: e === void 0 ? void 0 : { interactionId: e },
					error: i,
					outcome: `rejected`,
					output: t.output === void 0 ? void 0 : t.output
				},
				type: `call.settled`
			}];
		}
		let a = e.status === `failed` ? `failed` : `completed`;
		return [...this.startCall(n), {
			data: {
				callId: n,
				error: a === `failed` && i !== void 0 ? i : void 0,
				outcome: a,
				output: t.output === void 0 ? void 0 : t.output
			},
			type: `call.settled`
		}];
	}
	taskStarted(e) {
		let t = str(e.taskId);
		let n = str(e.callId);
		if (t === void 0 || n === void 0 || this.view.calls[n] === void 0) return [];
		this.taskCalls.add(n);
		let r = [];
		return this.isIntroduced(`task`, t) || r.push({
			data: {
				kind: str(e.kind) ?? `tool`,
				name: str(e.name) ?? this.view.calls[n].capability.name,
				startedBy: { callId: n },
				taskId: t
			},
			type: `task.started`
		}), r.push(...this.startCall(n, t)), r;
	}
	taskSettled(e) {
		let t = str(e.callId);
		let n = t === void 0 ? void 0 : this.view.calls[t];
		if (t === void 0 || n === void 0 || n.status === `settled`) return [];
		let r = this.startCall(t, str(e.taskId));
		let i = e.status;
		let a = i === `completed` ? `completed` : i === `failed` ? `failed` : `interrupted`;
		let o = isRecord(e.cancel) ? str(e.cancel.reason) : void 0;
		return r.push({
			data: {
				callId: t,
				error: isRecord(e.error) && typeof e.error.message == `string` ? {
					code: `task_failed`,
					message: e.error.message
				} : void 0,
				outcome: a,
				output: e.output === void 0 ? void 0 : e.output,
				reason: o === void 0 ? void 0 : o.replaceAll(`_`, `-`)
			},
			type: `call.settled`
		}), r;
	}
	agentStarted(e) {
		let t = childStarted(e);
		let n = t === void 0 ? void 0 : this.view.calls[t.callId];
		if (t === void 0 || n === void 0) return [];
		let { callId: r, name: i, sessionId: a, stream: o } = t;
		this.children.set(`call:${r}`, a);
		let s = str(e.taskId);
		return s !== void 0 && this.children.set(`task:${s}`, a), this.isIntroduced(`child`, a) ? [] : [{
			data: {
				name: i ?? n.capability.name,
				owner: { callId: r },
				sessionId: a,
				stream: o
			},
			type: `child.opened`
		}];
	}
	inputRequested(e) {
		if (!Array.isArray(e.requests)) return [];
		let t = str(e.callId);
		let n = str(e.taskId);
		let r = str(e.turnId);
		return e.requests.flatMap((e) => {
			if (!isRecord(e)) return [];
			let i = str(e.requestId);
			if (i === void 0 || this.isIntroduced(`interaction`, i)) return [];
			let a = isRecord(e.action) ? e.action : {};
			let o = t ?? str(a.callId);
			let s = o !== void 0 && this.view.calls[o] !== void 0 ? { callId: o } : n !== void 0 && this.view.tasks[n] !== void 0 ? { taskId: n } : r === void 0 ? void 0 : { turnId: r };
			if (s === void 0) return [];
			let c = this.originOf(i, a, t, n);
			return o !== void 0 && e.kind === `tool-approval` && c === void 0 && this.interactionCalls.set(i, o), [{
				data: {
					interactionId: i,
					origin: c,
					request: v26InteractionRequest(e),
					subject: s
				},
				type: `interaction.opened`
			}];
		});
	}
	originOf(e, t, n, r) {
		let i = str(t.callId);
		let a = n ?? (r === void 0 ? void 0 : this.view.tasks[r]?.startedBy.callId);
		if (i === void 0 || a === void 0 || i === a) return;
		let o = r ?? this.view.calls[a]?.taskId;
		let s = this.children.get(`call:${a}`) ?? (o === void 0 ? void 0 : this.children.get(`task:${o}`));
		if (s !== void 0) return {
			call: {
				callId: i,
				input: t.input === void 0 ? void 0 : t.input,
				name: str(t.toolName) ?? str(t.name) ?? `tool`
			},
			interactionId: e,
			sessionId: s
		};
	}
	turnWaiting(e) {
		let t = str(e.turnId);
		if (e.on !== `input` || t === void 0) return [];
		let n = Object.values(this.view.interactions).filter((e) => e.status === `open`).map((e) => ({ interactionId: e.interactionId }));
		if (n.length === 0 || this.view.turns[t]?.status !== `running`) return [];
		let r = [{
			data: {
				awaiting: n,
				turnId: t
			},
			type: `turn.paused`
		}];
		for (let e of Object.values(this.view.deliveries)) e.status === `consumed` && e.turnId === t && r.push({
			data: {
				deliveryId: e.deliveryId,
				outcome: `awaiting-input`,
				turnId: t
			},
			type: `delivery.settled`
		});
		return r;
	}
	inputResolved(e, t, n) {
		if (!Array.isArray(e.resolutions)) return [];
		let r = str(e.turnId) ?? this.turnId;
		let i = this.unadmitted(t, `${n}_answers`);
		let a = [...this.admit(i)];
		let o = !1;
		return e.resolutions.forEach((e, t) => {
			if (!isRecord(e)) return;
			let n = str(e.requestId);
			if (n === void 0 || this.view.interactions[n]?.status !== `open`) return;
			let r = isRecord(e.response) ? e.response : {};
			let s = {};
			typeof r.optionId == `string` && (s.optionId = r.optionId), typeof r.text == `string` && (s.text = r.text);
			let c = v26InteractionOutcome(e.outcome);
			let l = `response_${i}_${String(t)}`;
			o = !0, a.push({
				data: {
					deliveryId: i,
					interactionId: n,
					responseId: l,
					value: s
				},
				type: `response.submitted`
			}, {
				data: { responseId: l },
				type: `response.admitted`
			}, {
				data: {
					outcome: `applied`,
					responseId: l
				},
				type: `response.settled`
			}, {
				data: {
					cause: { responseId: l },
					interactionId: n,
					outcome: c,
					response: Object.keys(s).length === 0 ? void 0 : s
				},
				type: `interaction.settled`
			});
			let u = this.interactionCalls.get(n);
			u !== void 0 && this.approvals.set(u, n);
		}), o ? (r !== void 0 && this.view.turns[r]?.status === `running` && a.push({
			data: {
				deliveryId: i,
				parts: [],
				turnId: r
			},
			type: `delivery.consumed`
		}), a) : [];
	}
	authorizationRequired(e, t) {
		let n = str(e.attemptId) ?? t;
		if (this.isIntroduced(`interaction`, n)) return [];
		let r = str(e.taskId);
		let i = str(e.turnId);
		let a = r !== void 0 && this.view.tasks[r] !== void 0 ? { taskId: r } : i === void 0 ? void 0 : { turnId: i };
		if (a === void 0) return [];
		let o = v26SignInRequest(e);
		let s = str(e.principalId);
		return [{
			data: {
				audience: s === void 0 ? void 0 : { principalIds: [s] },
				interactionId: n,
				request: o,
				subject: a
			},
			type: `interaction.opened`
		}];
	}
	authorizationCompleted(e) {
		let t = str(e.attemptId);
		return t === void 0 || this.view.interactions[t]?.status !== `open` ? [] : [{
			data: {
				interactionId: t,
				outcome: v26SignInOutcome(e.outcome),
				reason: str(e.reason)
			},
			type: `interaction.settled`
		}];
	}
	endTurn(e, t) {
		if (e === void 0 || this.view.turns[e]?.status !== `running`) return [];
		let n = t.outcome === `completed` ? this.reply?.parts : void 0;
		return this.turnId = void 0, this.reply = void 0, [{
			data: {
				error: t.error === void 0 ? void 0 : t.error,
				outcome: t.outcome,
				reply: n === void 0 || n.length === 0 ? void 0 : n,
				turnId: e
			},
			type: `turn.settled`
		}];
	}
	compactionRequested(e, t) {
		if (this.compaction !== void 0) return [];
		this.compaction = t;
		let n = str(e.turnId);
		let r = n !== void 0 && this.view.turns[n]?.status === `running`;
		let i = typeof e.usageInputTokens == `number` ? e.usageInputTokens : void 0;
		return [{
			data: {
				changeId: t,
				kind: `compaction`,
				trigger: i === void 0 ? void 0 : { inputTokens: i },
				turnId: r ? n : void 0
			},
			type: `context.started`
		}];
	}
	compactionSettled(e) {
		let t = this.compaction;
		return this.compaction = void 0, t === void 0 || this.view.changes[t]?.status !== `running` ? [] : [{
			data: {
				changeId: t,
				error: e === `failed` ? {
					code: `COMPACTION_FAILED`,
					message: `The compaction did not complete.`
				} : void 0,
				kind: `compaction`,
				outcome: e
			},
			type: `context.settled`
		}];
	}
};
function v26ChildStarted(e) {
	if (!isV26Line(e)) return;
	let t = e;
	if (t.type === `agent.started` && isRecord(t.data)) return childStarted(t.data);
}
function childStarted(e) {
	let t = str(e.sessionId);
	let n = str(e.callId);
	if (t !== void 0 && n !== void 0) return {
		callId: n,
		name: str(e.name),
		sessionId: t,
		stream: str(e.streamPath) ?? `/eve/v1/session/${t}/stream`
	};
}
function sessionStarted(e) {
	let t = isRecord(e.invocation) ? e.invocation : void 0;
	let n = str(t?.parentSessionId);
	let r = str(t?.parentCallId);
	let i = isRecord(e.predecessor) ? str(e.predecessor.sessionId) : void 0;
	return {
		parent: n !== void 0 && r !== void 0 ? {
			callId: r,
			sessionId: n
		} : void 0,
		predecessor: i === void 0 ? void 0 : { sessionId: i },
		runtime: isRecord(e.runtime) && typeof e.runtime.agentId == `string` ? e.runtime : void 0,
		trace: traceContext.safeParse(e.trace).data
	};
}
function sessionFailed(e, t) {
	let n = errorOf(e);
	let r = isRecord(e.details) ? e.details : {};
	return n.code !== `session_stranded` || typeof r.trigger != `string` ? [{
		data: {
			error: n,
			outcome: `failed`
		},
		type: `session.ended`
	}] : r.trigger === `reset` ? [{
		data: {
			deliveryId: t,
			source: { control: `reset` }
		},
		type: `delivery.admitted`
	}, {
		data: {
			cause: { deliveryId: t },
			error: n,
			outcome: `failed`
		},
		type: `session.ended`
	}] : [{
		data: {
			cause: { policy: `stranded-${r.trigger}` },
			error: n,
			outcome: `failed`
		},
		type: `session.ended`
	}];
}
function capabilityOf(e, t) {
	let n = t === void 0 ? {} : { label: t };
	switch (e.kind) {
		case `subagent-call`: return {
			kind: `agent`,
			name: str(e.name) ?? str(e.subagentName) ?? `agent`,
			...n
		};
		case `remote-agent-call`: return {
			kind: `agent`,
			name: str(e.name) ?? str(e.remoteAgentName) ?? `agent`,
			remote: !0,
			...n
		};
		case `load-skill`: return {
			kind: `skill`,
			name: str(e.name) ?? `skill`,
			...n
		};
		default: {
			let t = str(e.toolName) ?? str(e.name) ?? `tool`;
			return {
				kind: t.startsWith(`eve__task_`) ? `control` : `tool`,
				name: t,
				...n
			};
		}
	}
}
function userParts(e) {
	return Array.isArray(e.parts) ? e.parts.flatMap((e) => {
		if (!isRecord(e)) return [];
		if (e.type === `text` && typeof e.text == `string`) return [{
			kind: `text`,
			text: e.text
		}];
		if (e.type === `file` && typeof e.mediaType == `string`) {
			let t = str(e.url);
			return [{
				filename: str(e.filename),
				kind: `file`,
				mediaType: e.mediaType,
				size: typeof e.size == `number` ? e.size : void 0,
				unavailable: t === void 0 || void 0,
				url: t
			}];
		}
		return [];
	}) : typeof e.message == `string` ? [{
		kind: `text`,
		text: e.message
	}] : [];
}
function errorOf(e) {
	return {
		code: str(e.code) ?? `unknown`,
		message: str(e.message) ?? `Unknown error.`,
		name: str(e.name)
	};
}
function str(e) {
	return typeof e == `string` ? e : void 0;
}
function num(e) {
	return typeof e == `number` && Number.isFinite(e) ? e : 0;
}
function json(e) {
	return e === void 0 ? void 0 : e;
}
function isRecord(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
var HttpError = class extends EveError {
	static errorName = `HttpError`;
	status;
	#e;
	constructor(e, t = {}) {
		if (super(t.code ?? `request_rejected`, t.message ?? `The request was rejected.`), !Number.isInteger(e) || e < 400 || e > 599) throw RangeError(`HttpError status must be an integer from 400 to 599, got ${e}.`);
		this.status = e, this.#e = new Headers(t.headers), this.#e.set(`cache-control`, `no-store`);
	}
	get response() {
		return Response.json({
			code: this.code,
			error: this.message,
			ok: !1
		}, {
			headers: new Headers(this.#e),
			status: this.status
		});
	}
};
function defaultEveAuth(e) {
	return e.eve.caller;
}
const log = createLogger(`eve.channel`);
const EVE_CHANNEL_AUTH = Symbol.for(`eve.channel.eveAuth`);
function setEveChannelAuth(e, t) {
	Object.defineProperty(e, EVE_CHANNEL_AUTH, {
		configurable: !0,
		enumerable: !1,
		value: t
	});
}
function healthResponse() {
	return Response.json({
		ok: !0,
		status: `ready`,
		workflowId: workflowEntryReference.workflowId
	});
}
function sessionCommandErrorResponse(e) {
	if (SessionNotActiveError.is(e)) return Response.json({
		ok: !1,
		code: e.code,
		error: e.retryable ? `The session is not ready to accept messages yet.` : `The session is no longer active.`
	}, {
		headers: { "cache-control": `no-store` },
		status: 409
	});
	if (!SessionStrandedError.is(e)) return;
	let t = {
		code: `session_stranded`,
		error: `This session is no longer available.`,
		ok: !1
	};
	return e.owner.eveVersion !== void 0 && (t.eveVersion = e.owner.eveVersion), Response.json(t, {
		headers: { "cache-control": `no-store` },
		status: 409
	});
}
function deliveryResponse(e) {
	return Response.json({
		ok: !0,
		sessionId: e.sessionId,
		deliveryId: e.deliveryId,
		inbox: e.inbox
	}, {
		headers: {
			"cache-control": `no-store`,
			["x-eve-session-id"]: e.sessionId
		},
		status: 202
	});
}
async function findRemoteAgentBinding(e) {
	let t = await e.parent.getChildBinding?.(e.childSessionId);
	if (t === void 0 || t.callId !== e.callId || t.streamPath !== e.childStreamPath) return;
	let n = {
		name: t.name,
		url: t.url
	};
	return t.resolverId !== void 0 && (n.resolverId = t.resolverId), t.dynamicBinding !== void 0 && (n.dynamicBinding = t.dynamicBinding), t.earlierProtocol !== void 0 && (n.earlierProtocol = t.earlierProtocol), n;
}
async function resolveOnMessage(e) {
	let t = e.config.onMessage ?? defaultOnMessage;
	let n;
	try {
		let r = {
			caller: e.auth,
			clientContext: e.clientContext,
			request: e.request,
			...e.turnPolicy !== void 0 && { turnPolicy: e.turnPolicy }
		};
		if (n = await t({ eve: e.sessionId === void 0 ? e.invocation === void 0 ? r : {
			...r,
			invocation: e.invocation
		} : {
			...r,
			sessionId: e.sessionId
		} }, e.message), n == null) throw TypeError(`eveChannel onMessage must return an auth result.`);
	} catch (t) {
		if (HttpError.is(t)) return t.response;
		let n = logError(log, `onMessage handler failed`, t, { sessionId: e.sessionId });
		return Response.json({
			error: `onMessage handler failed.`,
			errorId: n,
			ok: !1
		}, { status: 500 });
	}
	return {
		auth: n.auth,
		clientContext: resolveTurnClientContext(n.clientContext, e.clientContext),
		context: n.context,
		history: n.history,
		title: n.title,
		turnPolicy: n.turnPolicy
	};
}
function resolveTurnClientContext(e, t) {
	let n = e === void 0 ? toContextEntries(t).map((e) => `Client context:
${e}`) : toContextEntries(e);
	return n.length === 0 ? void 0 : n;
}
function toContextEntries(e) {
	return e === void 0 || e === `` ? [] : typeof e == `string` ? [e] : Array.isArray(e) ? e : [JSON.stringify(e)];
}
function defaultOnMessage(e) {
	return { auth: defaultEveAuth(e) };
}
function parseTurnPolicyField(e) {
	if (e !== void 0) return e === `queue` || e === `steer` ? e : Response.json({
		error: `Expected 'turnPolicy' to be either 'queue' or 'steer'.`,
		ok: !1
	}, { status: 400 });
}
function turnPolicyForRequest(e, t) {
	return e !== `steer` || t === void 0 ? e : storedTurnPolicy(t).turnPolicy === `steer` ? t : e;
}
const schema = { $ref: `#` };
const schemaList = {
	type: `array`,
	minItems: 1,
	items: schema
};
const propertyName = {
	type: `string`,
	not: { enum: Object.getOwnPropertyNames(Object.prototype) }
};
const schemaMap = {
	type: `object`,
	propertyNames: propertyName,
	additionalProperties: schema
};
const strings = {
	type: `array`,
	uniqueItems: !0,
	items: propertyName
};
const nonnegativeInteger = {
	type: `integer`,
	minimum: 0
};
const jsonType = { enum: [
	`array`,
	`boolean`,
	`integer`,
	`null`,
	`number`,
	`object`,
	`string`
] };
const constraintSchema = new B({ anyOf: [{ type: `boolean` }, {
	type: `object`,
	additionalProperties: !1,
	properties: {
		type: { anyOf: [jsonType, {
			type: `array`,
			minItems: 1,
			uniqueItems: !0,
			items: jsonType
		}] },
		const: { type: [
			`string`,
			`number`,
			`boolean`,
			`null`
		] },
		enum: {
			type: `array`,
			minItems: 1,
			uniqueItems: !0,
			items: { type: [
				`string`,
				`number`,
				`boolean`,
				`null`
			] }
		},
		title: { type: `string` },
		description: { type: `string` },
		default: !0,
		minimum: { type: `number` },
		maximum: { type: `number` },
		exclusiveMinimum: { type: `number` },
		exclusiveMaximum: { type: `number` },
		minLength: nonnegativeInteger,
		maxLength: nonnegativeInteger,
		pattern: {
			type: `string`,
			format: `regex`
		},
		minItems: nonnegativeInteger,
		maxItems: nonnegativeInteger,
		items: schema,
		prefixItems: schemaList,
		contains: schema,
		minProperties: nonnegativeInteger,
		maxProperties: nonnegativeInteger,
		properties: schemaMap,
		propertyNames: schema,
		required: strings,
		additionalProperties: schema,
		allOf: schemaList,
		anyOf: schemaList,
		oneOf: schemaList,
		not: schema,
		if: schema,
		then: schema,
		else: schema
	}
}] }, `2020-12`);
function validateStubConstraint(e, t, n) {
	let r = constraintSchema.validate(e);
	if (!r.valid) {
		let e = r.errors.at(-1);
		let i = e.keyword === `false` ? `Unsupported JSON Schema keyword.` : e.error;
		throw Error(`Invalid matcher "${n}" in tool stub "${t}" at ${e.instanceLocation}: ${i}`);
	}
}
function createStubValidator(e) {
	return new B(structuredClone(e), `2020-12`);
}
const ruleSchema = Fc.strictObject({
	id: Fc.string().min(1),
	tool: Fc.string().min(1),
	match: Fc.record(Fc.string(), Fc.union([Fc.boolean(), Fc.record(Fc.string(), Fc.json())])).optional()
});
const outcomeSchema = Fc.union([Fc.strictObject({ response: Fc.json() }), Fc.strictObject({ throw: Fc.strictObject({
	message: Fc.string(),
	name: Fc.string().min(1).optional()
}) })]);
const toolStubsSchema = Fc.array(Fc.union([ruleSchema.extend({ outcome: outcomeSchema }), ruleSchema.extend({ outcomes: Fc.tuple([outcomeSchema]).rest(outcomeSchema) })])).max(100);
function parseToolStubs(e) {
	boundStubConfiguration(e);
	let t = toolStubsSchema.parse(parseJsonValue(e));
	let n = /* @__PURE__ */ new Set();
	for (let e of t) {
		if (n.has(e.id)) throw Error(`Duplicate tool stub id "${e.id}".`);
		if (n.add(e.id), [
			"eve__search",
			"eve__tool",
			"eve__skill"
		].includes(e.tool.split(`/`).at(-1))) throw Error(`Cannot stub eve__search, eve__tool, or eve__skill. Stub the tool an eve__tool call reaches, such as linear__list_issues.`);
		for (let [t, n] of Object.entries(e.match ?? {})) {
			validateStubConstraint(n, e.id, t);
			try {
				createStubValidator(n);
			} catch (n) {
				throw Error(`Could not create matcher "${t}" in tool stub "${e.id}".`, { cause: n });
			}
		}
	}
	return t;
}
function boundStubConfiguration(e) {
	let t = checkJsonBounds(e, {
		maxBytes: 1e6,
		maxDepth: 32,
		maxNodes: 2e4
	});
	if (t === `prototype`) throw Error(`Tool stubs cannot contain prototype keys.`);
	if (t !== void 0) throw Error(`Tool stubs exceed the size or nesting limit.`);
}
const sessionCallbackSchema = Fc.object({
	callId: Fc.string().min(1),
	subagentName: Fc.string().min(1),
	token: Fc.string().min(1),
	url: Fc.string().min(1)
}).strict().superRefine((e, t) => {
	let n;
	try {
		n = new URL(e.url);
	} catch {
		t.addIssue({
			code: `custom`,
			message: `Callback url must be absolute.`,
			path: [`url`]
		});
		return;
	}
	readCallbackUrlToken(n) !== e.token && t.addIssue({
		code: `custom`,
		message: `Callback url token must match callback token.`,
		path: [`url`]
	}), n.protocol !== `http:` && n.protocol !== `https:` && t.addIssue({
		code: `custom`,
		message: `Callback url must use http or https.`,
		path: [`url`]
	}), isBlockedDestinationHost(n.hostname, { allowLoopback: isLocalDevelopmentServer() }) && t.addIssue({
		code: `custom`,
		message: `Callback url host must not be a loopback, private, link-local, or reserved address. Loopback is allowed only on local development servers.`,
		path: [`url`]
	});
});
function parseSessionCallback(e) {
	let t = sessionCallbackSchema.safeParse(e);
	return t.success ? {
		callback: t.data,
		ok: !0
	} : {
		cause: t.error,
		message: formatSessionCallbackParseError(t.error),
		ok: !1
	};
}
function readCallbackUrlToken(e) {
	let t = createEveCallbackRoutePath(``);
	let n = normalizePublicEveRoutePath(e.pathname);
	let r = n.lastIndexOf(t);
	if (r === -1) return null;
	let i = n.slice(r + t.length);
	if (i.length === 0 || i.includes(`/`)) return null;
	try {
		return decodeURIComponent(i);
	} catch {
		return null;
	}
}
function formatSessionCallbackParseError(e) {
	return `Invalid callback metadata: ${e.issues.map((e) => `${e.path.length === 0 ? `callback` : `callback.${e.path.join(`.`)}`}: ${e.message}`).join(`; `)}`;
}
function validateMessageFreeCreate(e) {
	if (e.hasMessageField && e.message === void 0) return Response.json({
		error: `Expected 'message' to be non-empty when provided.`,
		ok: !1
	}, { status: 400 });
	if (e.message === void 0 && (e.hasClientContext || e.callback !== void 0 || e.outputSchema !== void 0)) return Response.json({
		error: `Creating a session without a message does not accept 'clientContext', 'callback', or 'outputSchema'.`,
		ok: !1
	}, { status: 400 });
}
const SESSION_VERSION_CHECK_TIMEOUT_MS = 5e3;
function rejectUnknownFields(e, t) {
	let n = [];
	for (let r in e) if (Object.hasOwn(e, r) && !t.includes(r) && (n.push(r.length > 128 ? `${r.slice(0, 128)}…` : r), n.length === 9)) break;
	if (n.length === 0) return;
	let r = n.slice(0, 8).sort().map((e) => `'${JSON.stringify(e).slice(1, -1).replaceAll(`'`, `\\'`)}'`);
	let i = n.length > 8 ? ` (additional unknown fields omitted)` : ``;
	return Response.json({
		ok: !1,
		error: `Unknown field${n.length === 1 ? `` : `s`} ${r.join(`, `)}${i}. Accepted fields: ${t.length === 0 ? `(none)` : t.join(`, `)}.`
	}, { status: 400 });
}
async function deriveOperationContinuationToken(e) {
	let t = JSON.stringify([
		`eve:create-session:v1`,
		e.auth.authenticator,
		e.auth.issuer ?? null,
		e.auth.principalType,
		e.auth.principalId,
		e.operationId
	]);
	let n = await crypto.subtle.digest(`SHA-256`, new TextEncoder().encode(t));
	return `eve:op:${Array.from(new Uint8Array(n), (e) => e.toString(16).padStart(2, `0`)).join(``).slice(0, 32)}`;
}
function parseCreateBody(e) {
	let t = e.callback === void 0 ? void 0 : parseProtocolVersionField(e.protocolVersion);
	if (t instanceof Response) return t;
	let n = [
		`message`,
		`clientContext`,
		`outputSchema`,
		`operationId`,
		`callback`,
		`protocolVersion`,
		`capabilities`,
		`stubs`,
		`forwardedPrincipal`
	];
	e.callback !== void 0 && n.push(`activityObserver`);
	let r = rejectUnknownFields(e, n);
	if (r !== void 0) return r;
	let i = e;
	let a = parseMessageField(i.message);
	if (a instanceof Response) return a;
	let o = parseClientContextField(i.clientContext);
	if (o instanceof Response) return o;
	let s = parseCallbackField(i.callback);
	if (s instanceof Response) return s;
	let c = parseCapabilitiesField(i.capabilities);
	if (c instanceof Response) return c;
	let l = parseOutputSchemaField(i.outputSchema);
	if (l instanceof Response) return l;
	let u = validateMessageFreeCreate({
		callback: s,
		hasClientContext: i.clientContext !== void 0,
		hasMessageField: `message` in i,
		message: a,
		outputSchema: l
	});
	if (u !== void 0) return u;
	let d = i.operationId;
	if (d !== void 0 && (typeof d != `string` || !d)) return Response.json({
		error: `Expected 'operationId' to be a non-empty string.`,
		ok: !1
	}, { status: 400 });
	let f = {
		callback: s,
		capabilities: c,
		context: o,
		outputSchema: l
	};
	if (i.stubs !== void 0) try {
		f.stubs = parseToolStubs(i.stubs);
	} catch (e) {
		return Response.json({
			ok: !1,
			error: e instanceof Error ? e.message : `Invalid tool stubs.`
		}, { status: 400 });
	}
	return a !== void 0 && (f.message = a), typeof d == `string` && (f.operationId = d), t !== void 0 && (f.protocolVersion = t), f;
}
function parseSessionMessageBody(e) {
	let t = [
		`inbox`,
		`message`,
		`answers`,
		`clientContext`,
		`outputSchema`,
		`turnPolicy`,
		`callback`,
		`forwardedPrincipal`,
		`idempotencyKey`
	];
	e.callback !== void 0 && t.push(`activityObserver`);
	let n = rejectUnknownFields(e, t);
	if (n !== void 0) return n;
	let r = e;
	let i = parseIdempotencyKeyField(r.idempotencyKey);
	if (i instanceof Response) return i;
	let a = parseMessageField(r.message);
	if (a instanceof Response) return a;
	let o = parseCallbackField(r.callback);
	if (o instanceof Response) return o;
	let s = parseAnswers(r.answers);
	if (s instanceof Response) return s;
	let c = parseClientContextField(r.clientContext);
	if (c instanceof Response) return c;
	let l = parseOutputSchemaField(r.outputSchema);
	if (l instanceof Response) return l;
	let u = parseTurnPolicyField(r.turnPolicy);
	return u instanceof Response ? u : a === void 0 && s === void 0 ? Response.json({
		error: `Expected a non-empty 'message' or a non-empty 'answers' array.`,
		ok: !1
	}, { status: 400 }) : a !== void 0 && s !== void 0 ? Response.json({
		error: `'message' and 'answers' are mutually exclusive.`,
		ok: !1
	}, { status: 400 }) : {
		inbox: typeof r.inbox == `string` ? r.inbox : void 0,
		callback: o,
		message: a,
		answers: s,
		context: c,
		outputSchema: l,
		turnPolicy: u,
		...i !== void 0 && { idempotencyKey: i }
	};
}
function parseIdempotencyKeyField(e) {
	if (e !== void 0) return typeof e != `string` || e.length === 0 || e.length > 256 ? Response.json({
		error: `Expected 'idempotencyKey' to be a nonempty string of at most ${String(256)} characters.`,
		ok: !1
	}, { status: 400 }) : e;
}
async function parseCancelTurnBody(e) {
	let t = await parseOptionalJsonRequest(e);
	if (t instanceof Response) return t;
	let n = rejectUnknownFields(t, [`turnId`]);
	if (n !== void 0) return n;
	let r = t.turnId;
	return r != null && (typeof r != `string` || r.length === 0) ? Response.json({
		error: `Expected 'turnId' to be a non-empty string or null.`,
		ok: !1
	}, { status: 400 }) : r === null || typeof r == `string` ? { turnId: r } : {};
}
async function parseResetBody(e) {
	let t = await parseOptionalJsonRequest(e);
	if (t instanceof Response) return t;
	let n = rejectUnknownFields(t, [`reason`]);
	if (n !== void 0) return n;
	let r = t.reason;
	return r !== void 0 && (typeof r != `string` || r.length === 0) ? Response.json({
		error: `Expected 'reason' to be a non-empty string.`,
		ok: !1
	}, { status: 400 }) : r === void 0 ? {} : { reason: r };
}
async function parseSessionControlBody(e) {
	let t = await parseOptionalJsonRequest(e);
	return t instanceof Response ? t : rejectUnknownFields(t, []) ?? t;
}
async function parseOptionalJsonRequest(e) {
	let t;
	try {
		t = await e.text();
	} catch {
		return Response.json({
			error: `Unreadable request body.`,
			ok: !1
		}, { status: 400 });
	}
	if (t.trim().length === 0) return {};
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		return Response.json({
			error: `Invalid JSON body.`,
			ok: !1
		}, { status: 400 });
	}
	return typeof n != `object` || !n || Array.isArray(n) ? Response.json({
		error: `Expected a JSON object.`,
		ok: !1
	}, { status: 400 }) : n;
}
function requireSessionId(e) {
	return e.sessionId || Response.json({
		error: `Missing session id.`,
		ok: !1
	}, { status: 400 });
}
async function createSessionStreamResponse(e, t) {
	let n = parseStartIndex(e);
	if (n instanceof Response) return n;
	let r = parseFollow(e);
	let i = !r || parseIncludeTailIndex(e);
	let a = i || n !== void 0 && n < 0;
	let o = n === void 0 || n >= 0;
	let s = o ? n ?? 0 : void 0;
	let c = !r && o && s === 0 && a;
	try {
		let l = a ? readStreamTailInfo(t) : void 0;
		let u = l?.then((e) => e.tailIndex);
		let d = l?.then((e) => e.streamVersion);
		l?.catch(() => {}), u?.catch(() => {}), d?.catch(() => {});
		let f = o ? internalSession(t).getLineStream({
			follow: r,
			startIndex: s,
			...u !== void 0 && { tailIndex: u }
		}) : void 0;
		f?.catch(() => {});
		let p = c ? void 0 : startedOnEarlierEve(t, r && (n ?? 0) > 0, d);
		p?.catch(() => {});
		let m;
		let h;
		let g;
		let _;
		try {
			if (l !== void 0) {
				let e = await l;
				m = e.tailIndex, h = e.streamVersion;
			}
			if (c) {
				if (currentSessions.has(t.id)) g = !1;
				else if (h === "27") rememberCurrentSession(t.id), g = !1;
				else if (m !== void 0 && m < 0) g = !1;
				else {
					let n = await peekFirstLine(await f, e.signal);
					_ = prependLine(n, n.reader), n.done ? g = !1 : isV26Line(n.value) ? g = !0 : (rememberCurrentSession(t.id), g = !1);
				}
			} else g = await p;
		} catch (e) {
			throw _ === void 0 ? f?.then((e) => e.cancel()).catch(() => {}) : _.cancel().catch(() => {}), e;
		}
		let v = f === void 0 ? Math.max(0, (m ?? -1) + 1 + (n ?? 0)) : n ?? 0;
		let y = i && m !== void 0 ? Math.max(0, m - v + 1) : void 0;
		if (g) {
			if (_ !== void 0) _ = v26LineStream(_, v);
			else {
				f?.then((e) => e.cancel()).catch(() => {});
				let e = r && await internalSession(t).hasRunnableOwner();
				r && !e && (y = void 0), _ = v26LineStream(await internalSession(t).getLineStream({
					follow: e,
					startIndex: 0,
					...u !== void 0 && !e && { tailIndex: u }
				}), v);
			}
		} else _ === void 0 && (_ = await (f ?? internalSession(t).getLineStream({
			follow: r,
			startIndex: v,
			...u !== void 0 && { tailIndex: u }
		})));
		let b = new Headers({
			"cache-control": `no-store, no-transform`,
			"content-type": "application/x-ndjson; charset=utf-8",
			"x-accel-buffering": `no`,
			["x-eve-session-id"]: t.id,
			["x-eve-stream-format"]: "ndjson",
			["x-eve-stream-version"]: "27"
		});
		return i && m !== void 0 && b.set("x-eve-stream-tail-index", String(m)), new Response(serializeLines(_, e.signal, y), { headers: b });
	} catch (e) {
		let t = sessionCommandErrorResponse(e);
		if (t !== void 0) return t;
		if (isRunExpired(e)) return Response.json({
			code: `session_expired`,
			error: `Session history is no longer available.`,
			ok: !1
		}, {
			headers: { "cache-control": `no-store` },
			status: 410
		});
		let n = isRunMissing(e);
		return Response.json({
			error: n ? `Session not found.` : `Session stream unavailable.`,
			ok: !1
		}, { status: n ? 404 : 503 });
	}
}
const currentSessions = /* @__PURE__ */ new Set();
function rememberCurrentSession(e) {
	if (!currentSessions.has(e)) {
		if (currentSessions.size >= 1e4) {
			let e = currentSessions.values().next();
			e.done !== !0 && currentSessions.delete(e.value);
		}
		currentSessions.add(e);
	}
}
async function readStreamTailInfo(e) {
	let t = internalSession(e);
	if (t.getStreamTailInfo !== void 0) return await t.getStreamTailInfo();
	if (currentSessions.has(e.id) || t.getStreamVersion === void 0) return { tailIndex: await t.getStreamTailIndex() };
	let [n, r] = await Promise.all([t.getStreamTailIndex(), readStoredStreamVersion(e)]);
	return {
		streamVersion: r,
		tailIndex: n
	};
}
async function peekFirstLine(e, t) {
	if (t?.aborted) throw e.cancel().catch(() => {}), Error(`Session stream read was aborted.`);
	let n = e.getReader();
	let r;
	let i = n.read();
	i.catch(() => {});
	let onAbort;
	let a = new Promise((e, n) => {
		onAbort = () => n(Error(`Session stream read was aborted.`)), t?.addEventListener(`abort`, onAbort, { once: !0 }), r = setTimeout(() => n(Error(`Timed out reading the session's first line.`)), SESSION_VERSION_CHECK_TIMEOUT_MS);
	});
	try {
		let e = await Promise.race([a, i]);
		return {
			done: e.done,
			reader: n,
			value: e.value
		};
	} catch (e) {
		throw n.cancel().catch(() => {}), e;
	} finally {
		clearTimeout(r), onAbort !== void 0 && t?.removeEventListener(`abort`, onAbort);
	}
}
function prependLine(e, t) {
	let n = e.done;
	return new ReadableStream({
		async pull(r) {
			if (!n) {
				n = !0, r.enqueue(e.value);
				return;
			}
			if (e.done) {
				r.close();
				return;
			}
			let i = await t.read();
			i.done ? r.close() : r.enqueue(i.value);
		},
		async cancel(e) {
			await t.cancel(e).catch(() => {});
		}
	});
}
async function readStoredStreamVersion(e) {
	let t = internalSession(e).getStreamVersion;
	if (t !== void 0) try {
		return await t();
	} catch (e) {
		if (isRunMissing(e) || isRunExpired(e)) throw e;
		return;
	}
}
async function startedOnEarlierEve(e, t, n) {
	if (currentSessions.has(e.id)) return !1;
	if ((n === void 0 ? await readStoredStreamVersion(e) : await n) === "27") return rememberCurrentSession(e.id), !1;
	let r;
	let i;
	let a = !1;
	let o = (async () => {
		let open = (t) => internalSession(e).getLineStream({
			follow: t,
			startIndex: 0
		});
		if (i = (await (t ? open(!0).catch((e) => {
			if (a || isRunMissing(e) || isRunExpired(e)) throw e;
			return open(!1);
		}) : open(!1))).getReader(), a) return i.cancel().catch(() => {}), !1;
		let { done: n, value: r } = await i.read();
		return n ? !1 : isV26Line(r) ? !0 : (rememberCurrentSession(e.id), !1);
	})();
	o.catch(() => {});
	let s = new Promise((e, t) => {
		r = setTimeout(() => t(Error(`Timed out reading the session's first line.`)), SESSION_VERSION_CHECK_TIMEOUT_MS);
	});
	try {
		return await Promise.race([o, s]);
	} finally {
		a = !0, clearTimeout(r), i?.cancel().catch(() => {});
	}
}
function parseOutputSchemaField(e) {
	if (e !== void 0) try {
		return parseJsonObject(e);
	} catch {
		return Response.json({
			error: `Expected 'outputSchema' to be a JSON-serializable object.`,
			ok: !1
		}, { status: 400 });
	}
}
function parseCallbackField(e) {
	if (e === void 0) return;
	let t = parseSessionCallback(e);
	return t.ok ? t.callback : Response.json({
		error: t.message,
		ok: !1
	}, { status: 400 });
}
function parseProtocolVersionField(e) {
	if (e !== void 0 && typeof e != `number`) return Response.json({
		error: `Expected 'protocolVersion' to be a number.`,
		ok: !1
	}, { status: 400 });
	let t = readRemoteAgentProtocolVersion(e);
	return servesRemoteAgentCaller(t) ? t : Response.json({
		code: "REMOTE_AGENT_PROTOCOL_MISMATCH",
		error: `This deployment speaks eve remote agent protocol ${String(3)}, but the caller speaks protocol ${String(t)}. Upgrade both deployments to the same eve release.`,
		ok: !1,
		protocolVersion: 3
	}, { status: 409 });
}
function parseCapabilitiesField(e) {
	if (e === void 0) return;
	if (typeof e != `object` || !e || Array.isArray(e)) return Response.json({
		error: `Expected 'capabilities' to be an object.`,
		ok: !1
	}, { status: 400 });
	let t = Object.keys(e);
	let n = Reflect.get(e, `requestInput`);
	return t.some((e) => e !== `requestInput`) || n !== void 0 && typeof n != `boolean` ? Response.json({
		error: `Expected 'capabilities.requestInput' to be a boolean when provided.`,
		ok: !1
	}, { status: 400 }) : n === void 0 ? {} : { requestInput: n };
}
function parseMessageField(e) {
	if (e === void 0) return;
	if (typeof e == `string`) return e.length > 0 ? e : void 0;
	if (!Array.isArray(e)) return Response.json({
		error: `Expected 'message' to be a string or an array of text/file parts.`,
		ok: !1
	}, { status: 400 });
	if (e.length === 0) return;
	if (e.length > 64) return Response.json({
		ok: !1,
		error: `Expected at most 64 message parts. Combine text or reduce attachments.`
	}, { status: 400 });
	let t = [];
	for (let n of e) {
		let e = parseMessagePart(n);
		if (e instanceof Response) return e;
		t.push(e);
	}
	return t;
}
function parseMessagePart(e) {
	if (typeof e != `object` || !e) return Response.json({
		error: `Expected each message part to be an object.`,
		ok: !1
	}, { status: 400 });
	let t = e;
	if (t.type === `text`) return typeof t.text != `string` || t.text.length === 0 ? Response.json({
		error: `Text parts require a non-empty 'text' string.`,
		ok: !1
	}, { status: 400 }) : {
		type: `text`,
		text: t.text
	};
	if (t.type === `file`) {
		if (typeof t.mediaType != `string` || t.mediaType.length === 0) return Response.json({
			error: `File parts require a non-empty 'mediaType' string.`,
			ok: !1
		}, { status: 400 });
		if (typeof t.data != `string`) return Response.json({
			error: `File parts require a 'data' string (base64, data URL, or URL).`,
			ok: !1
		}, { status: 400 });
		if (hasInternalRefScheme(t.data)) return Response.json({
			error: `File part 'data' must not use a framework-internal ref scheme.`,
			ok: !1
		}, { status: 400 });
		let e = {
			type: `file`,
			mediaType: t.mediaType,
			data: t.data
		};
		return typeof t.filename == `string` && t.filename.length > 0 ? {
			...e,
			filename: t.filename
		} : e;
	}
	return Response.json({
		error: `Unsupported message part type "${String(t.type)}". Use 'text' or 'file'.`,
		ok: !1
	}, { status: 400 });
}
function checkUploadPolicy(e, t) {
	if (!e.message) return null;
	let n = collectUploadPolicyViolations(e.message, t);
	if (n.length === 0) return null;
	let [r] = n;
	if (!r) return null;
	let i = r.kind === `too-large` ? 413 : 415;
	return Response.json({
		error: formatUploadPolicyViolation(r),
		ok: !1,
		violations: n.map((e) => e.kind === `too-large` ? {
			byteLength: e.byteLength,
			filename: e.filename,
			kind: e.kind,
			limit: e.limit,
			mediaType: e.mediaType
		} : {
			allowedMediaTypes: e.allowedMediaTypes,
			filename: e.filename,
			kind: e.kind,
			mediaType: e.mediaType
		})
	}, { status: i });
}
function parseAnswers(e) {
	if (e === void 0) return;
	if (!Array.isArray(e) || e.length === 0) return Response.json({
		error: `Expected 'answers' to be a non-empty array.`,
		ok: !1
	}, { status: 400 });
	let t = e.filter(isAnswer);
	return t.length === e.length ? t : Response.json({
		error: `Expected every 'answers' entry to match the HITL response schema.`,
		ok: !1
	}, { status: 400 });
}
function parseClientContextField(e) {
	if (e !== void 0) {
		if (typeof e == `string`) return e.length > 0 ? e : void 0;
		if (Array.isArray(e)) return e.length === 0 ? void 0 : e.every((e) => typeof e == `string` && e.length > 0) ? e : Response.json({
			error: `Expected 'clientContext' array entries to be non-empty strings.`,
			ok: !1
		}, { status: 400 });
		if (typeof e != `object` || !e) return Response.json({
			error: `Expected 'clientContext' to be a string, string array, or JSON object.`,
			ok: !1
		}, { status: 400 });
		try {
			return parseJsonObject(e);
		} catch {
			return Response.json({
				error: `Expected 'clientContext' to be a JSON-serializable object.`,
				ok: !1
			}, { status: 400 });
		}
	}
}
function parseIncludeTailIndex(e) {
	let t = new URL(e.url).searchParams.get(`includeTailIndex`);
	return t === `1` || t === `true`;
}
function parseFollow(e) {
	let t = new URL(e.url).searchParams.get(`follow`);
	return t !== `0` && t !== `false`;
}
function parseStartIndex(e) {
	let t = new URL(e.url).searchParams.get(`startIndex`);
	if (t === null) return;
	let n = Number(t);
	return !/^-?\d+$/.test(t) || !Number.isSafeInteger(n) ? Response.json({
		error: `Expected startIndex to be an integer.`,
		ok: !1
	}, { status: 400 }) : n;
}
function serializeLines(e, t, n) {
	let r = new TextEncoder();
	let record = (e) => r.encode(`${JSON.stringify(e)}\n`);
	let i = 0;
	let a;
	let o;
	let clearTimers = () => {
		clearTimeout(a), clearTimeout(o), a = void 0, o = void 0;
	};
	let scheduleHeartbeat = (e) => {
		clearTimeout(a), a = setTimeout(() => {
			try {
				e.enqueue(record(HEARTBEAT_RECORD)), scheduleHeartbeat(e);
			} catch {
				clearTimers();
			}
		}, 1e4);
	};
	let s = new TransformStream({
		start(e) {
			e.enqueue(record(HEARTBEAT_RECORD)), n === 0 ? e.terminate() : (scheduleHeartbeat(e), o = setTimeout(() => {
				clearTimers();
				try {
					e.enqueue(record(LEASE_ENDED_RECORD)), e.terminate();
				} catch {}
			}, 6e4));
		},
		transform(e, t) {
			t.enqueue(record(e)), i += 1, i === n ? (clearTimers(), t.terminate()) : scheduleHeartbeat(t);
		},
		flush(e) {
			clearTimers(), e.enqueue(record(STREAM_ENDED_RECORD));
		}
	});
	return e.pipeTo(s.writable, { signal: t }).catch(() => {}).finally(clearTimers), s.readable;
}
function proxyStreamResponse(e) {
	let t = [
		`x-accel-buffering`,
		"x-eve-session-id",
		"x-eve-stream-format",
		"x-eve-stream-tail-index",
		"x-eve-stream-version"
	];
	let n = new Headers([...e.headers].filter(([e]) => t.includes(e)));
	let r = e.ok ? "application/x-ndjson; charset=utf-8" : `application/json`;
	return n.set(`content-type`, r), n.set(`x-content-type-options`, `nosniff`), n.set(`cache-control`, `no-store`), e.headers.get(`content-type`)?.split(`;`)[0]?.trim().toLowerCase() !== r.split(`;`)[0] || !e.ok && e.status < 400 ? (e.body?.cancel().catch(() => {}), n.set(`content-type`, `application/json`), Response.json({
		ok: !1,
		code: `invalid_stream_response`,
		error: `Remote session stream returned an unexpected response type.`
	}, {
		status: e.status >= 400 ? e.status : 502,
		headers: n
	})) : new Response(e.body, {
		headers: n,
		status: e.status,
		statusText: e.statusText
	});
}
function createRemoteAgentRouteUrl(e, t) {
	let n = new URL(t, `http://eve.local`);
	let r = new URL(e);
	return r.pathname = joinEveRoutePath(r.pathname, n.pathname), r.search = n.search, r.hash = n.hash, r.toString();
}
export { HttpError, checkUploadPolicy, createRemoteAgentRouteUrl, createSessionStreamResponse, createStubValidator, createV26HistoryReader, deliveryResponse, deriveOperationContinuationToken, findRemoteAgentBinding, healthResponse, isV26Line, parseCancelTurnBody, parseCreateBody, parseIncludeTailIndex, parseOptionalJsonRequest, parseResetBody, parseSessionCallback, parseSessionControlBody, parseSessionMessageBody, parseStartIndex, proxyStreamResponse, rememberCurrentSession, requireSessionId, resolveOnMessage, resolveTurnClientContext, sessionCommandErrorResponse, setEveChannelAuth, turnPolicyForRequest, v26ChildStarted };
