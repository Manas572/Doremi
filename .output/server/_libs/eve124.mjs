import { attachClientContext, readClientContext } from "./eve20.mjs";
import { attachInputText, readInputText } from "./eve21.mjs";
import { defaultDeliverResult } from "./eve11.mjs";
import "./eve25.mjs";
import { emptyPreviews } from "./eve14.mjs";
import { mergeUploadPolicy } from "./eve56.mjs";
import { buildCallbackContext } from "./eve53.mjs";
import { currentView } from "./eve73.mjs";
import { createLogger } from "./eve18.mjs";
const KEY = Symbol.for(`eve.session-view-registry.v1`);
const snapshots = globalThis[KEY] ??= /* @__PURE__ */ new WeakMap();
const immutableRows = /* @__PURE__ */ new WeakMap();
function immutable(e) {
	if (typeof e != `object` || !e) return e;
	let t = immutableRows.get(e);
	if (t !== void 0) return t;
	let n = structuredClone(e);
	let r = [n];
	let i = /* @__PURE__ */ new Set();
	for (; r.length > 0;) {
		let e = r.pop();
		if (!i.has(e)) {
			i.add(e);
			for (let t of Object.values(e)) typeof t == `object` && t && r.push(t);
			Object.freeze(e);
		}
	}
	return immutableRows.set(e, n), immutableRows.set(n, n), n;
}
function table(e) {
	return Object.freeze(Object.fromEntries(Object.entries(e).map(([e, t]) => [e, immutable(t)])));
}
function snapshotOf(e, t = emptyPreviews(), n = []) {
	let r = Object.freeze({});
	return snapshots.set(r, {
		tables: Object.freeze({
			position: e.position,
			session: immutable(e.session),
			calls: table(e.calls),
			changes: table(e.changes),
			children: table(e.children),
			data: immutable(e.data ?? []),
			deliveries: table(e.deliveries),
			interactions: table(e.interactions),
			parts: table(e.parts),
			responses: table(e.responses),
			runs: table(e.runs),
			tasks: table(e.tasks),
			turns: table(e.turns),
			usage: immutable(e.usage),
			selection: immutable(e.selection)
		}),
		previews: Object.freeze({
			calls: table(t.calls),
			parts: table(t.parts)
		}),
		pending: immutable(n)
	}), r;
}
function snapshotState(e) {
	let t = snapshots.get(e);
	if (t === void 0) throw TypeError(`Invalid SessionView. Use emptySessionView() or a snapshot supplied by eve.`);
	return t;
}
function sessionTables(e) {
	return snapshotState(e).tables;
}
function GET(e, t) {
	return {
		transport: `http`,
		method: `GET`,
		path: e,
		handler: t
	};
}
function HEAD(e, t) {
	return {
		transport: `http`,
		method: `HEAD`,
		path: e,
		handler: t
	};
}
function POST(e, t) {
	return {
		transport: `http`,
		method: `POST`,
		path: e,
		handler: t
	};
}
function PUT(e, t) {
	return {
		transport: `http`,
		method: `PUT`,
		path: e,
		handler: t
	};
}
function PATCH(e, t) {
	return {
		transport: `http`,
		method: `PATCH`,
		path: e,
		handler: t
	};
}
function DELETE(e, t) {
	return {
		transport: `http`,
		method: `DELETE`,
		path: e,
		handler: t
	};
}
function isHttpRouteDefinition(e) {
	return e.transport !== `websocket`;
}
function isWebSocketRouteDefinition(e) {
	return e.transport === `websocket`;
}
const REPLACED = {
	"action.input.appended": "`call.input`",
	"agent.started": "`child.opened`, which names the call whose run opened the child session",
	"approval.candidate": "`response.submitted` and `response.settled` (`refused`, `failed`, `expired`, `withdrawn`); the responder is the principal of the response's delivery",
	"approval.settled": "`interaction.settled` with `outcome: \"accepted\"` or `\"declined\"`; `cause.responseId` names the deciding response",
	"authorization.completed": "`interaction.settled` for the sign-in interaction",
	"authorization.required": "`interaction.opened` with `request.kind: \"sign-in\"`",
	"input.requested": "`interaction.opened`, one per request; one commit's requests are one batch",
	"input.resolved": "`interaction.settled`, one per request",
	"action.partial": "`call.progress`",
	"action.result": "`call.settled`, the only place a call's output appears",
	"actions.requested": "`call.requested`, one per call",
	"compaction.completed": "`context.settled` with `kind: \"compaction\"`",
	"compaction.requested": "`context.started` with `kind: \"compaction\"`",
	"context.cleared": "`context.settled` with `kind: \"clear\"`",
	"message.appended": "`content.delta` with `kind: \"text\"`",
	"message.completed": "`content.completed`; `phase: \"reply\"` marks the reply, instead of `finishReason`",
	"message.received": "`delivery.consumed`",
	"reasoning.appended": "`content.delta` with `kind: \"reasoning\"`",
	"reasoning.completed": "`content.completed` with `kind: \"reasoning\"`",
	"result.completed": "`content.completed` with `kind: \"result\"`",
	"session.completed": "`session.ended` with `outcome: \"completed\"`",
	"session.failed": "`session.ended` with `outcome: \"failed\"`",
	"session.waiting": "`delivery.settled` (a message's response is done) or `turn.settled`, and `idle(ctx.view)` from `eve/events` (nothing is running)",
	"step.completed": "`model.settled`",
	"step.failed": "`model.settled` with `outcome: \"failed\"`",
	"step.started": "`model.started`, or `model.requested` before the model is chosen",
	"task.settled": "`call.settled` for each call the task served",
	"turn.cancelled": "`turn.settled` with `outcome: \"cancelled\"`",
	"turn.completed": "`turn.settled` with `outcome: \"completed\"`",
	"turn.failed": "`turn.settled` with `outcome: \"failed\"`",
	"turn.waiting": "`turn.paused`",
	"turn.resumed": "the turn's next `model.requested` or `delivery.consumed`; `waiting(ctx.view, turnId)` from `eve/events` reads what an open turn waits on"
};
function removedEventKeyMessage(e) {
	let t = REPLACED[e];
	return t === void 0 ? void 0 : `"${e}" was removed in session stream version 27. Key on ${t}.`;
}
const authoringEventTypes = `session.started,session.ended,delivery.admitted,delivery.consumed,delivery.settled,turn.started,turn.paused,turn.settled,model.requested,model.started,model.retried,model.settled,content.delta,content.completed,call.input,call.requested,call.started,call.progress,call.settled,usage.recorded,context.started,context.settled,interaction.opened,interaction.settled,response.submitted,response.admitted,response.settled,child.opened,task.ended,task.started`.split(`,`);
const log = createLogger(`channel.background-work`);
function createBackgroundWork(e = {}) {
	let t = [];
	let n = !1;
	return {
		waitUntilFor: (r) => (i) => {
			let a = {
				eventType: r,
				settled: !1
			};
			let o = Promise.resolve(i).then(() => {
				a.settled = !0;
			}, (t) => {
				a.settled = !0, log.error(`a channel event handler's waitUntil work failed`, {
					...e,
					eventType: r,
					error: t
				});
			});
			n ? log.warn(`a channel event handler called waitUntil after its step ended; eve won't wait for it`, {
				...e,
				eventType: r
			}) : t.push({
				work: a,
				done: o
			});
		},
		async settle(n = 3e4) {
			if (t.length === 0) return !1;
			let r;
			let i = new Promise((e) => {
				r = setTimeout(() => e(`expired`), n);
			});
			try {
				for (; t.length > 0;) {
					let r = t;
					if (t = [], await Promise.race([Promise.all(r.map(({ done: e }) => e)), i]) !== `expired`) continue;
					let a = [...r, ...t].filter(({ work: e }) => !e.settled);
					t = [], log.warn(`channel event handlers' waitUntil work didn't settle in time; the step goes on without it`, {
						...e,
						eventTypes: [...new Set(a.map(({ work: e }) => e.eventType))],
						timeoutMs: n
					});
					break;
				}
			} finally {
				clearTimeout(r);
			}
			return !0;
		},
		close() {
			n = !0;
		}
	};
}
function normalizeChannelCors(e) {
	if (e === void 0 || e === !1) return;
	if (e === !0) return {};
	if (typeof e != `object` || !e || Array.isArray(e)) throw Error(`Expected channel cors to be a boolean or a serializable CORS options object.`);
	assertSupportedCorsKeys(e);
	let t = {};
	if (e.origin !== void 0 && (t.origin = normalizeOrigin(e.origin)), e.methods !== void 0 && (t.methods = normalizeWildcardOrStringList(e.methods, `methods`)), e.allowHeaders !== void 0 && (t.allowHeaders = normalizeWildcardOrStringList(e.allowHeaders, `allowHeaders`)), e.exposeHeaders !== void 0 && (t.exposeHeaders = normalizeWildcardOrStringList(e.exposeHeaders, `exposeHeaders`)), e.credentials !== void 0) {
		if (typeof e.credentials != `boolean`) throw Error(`Expected channel cors.credentials to be a boolean.`);
		t.credentials = e.credentials;
	}
	return e.maxAge !== void 0 && (t.maxAge = normalizeMaxAge(e.maxAge)), e.preflight !== void 0 && (t.preflight = normalizePreflight(e.preflight)), t;
}
const SUPPORTED_CORS_KEYS = /* @__PURE__ */ new Set([
	`origin`,
	`methods`,
	`allowHeaders`,
	`exposeHeaders`,
	`credentials`,
	`maxAge`,
	`preflight`
]);
const RENAMED_CORS_KEYS = {
	allowedHeaders: `allowHeaders`,
	exposedHeaders: `exposeHeaders`,
	preflightStatus: `preflight.statusCode`
};
function assertSupportedCorsKeys(e) {
	for (let t of Object.keys(e)) {
		if (SUPPORTED_CORS_KEYS.has(t)) continue;
		let e = Object.hasOwn(RENAMED_CORS_KEYS, t) ? RENAMED_CORS_KEYS[t] : void 0;
		throw Error(e === void 0 ? `Unknown channel cors option "${t}". Supported options: ${[...SUPPORTED_CORS_KEYS].join(`, `)}.` : `The channel cors option "${t}" is no longer supported. Use "${e}".`);
	}
}
function normalizeOrigin(e) {
	if (e === `*` || e === `null`) return e;
	if (typeof e == `string` && e.length > 0) return [e];
	if (!Array.isArray(e)) throw Error(`Expected channel cors.origin to be a non-empty origin string or an array of origins.`);
	return e.map((e) => {
		if (typeof e != `string` || e.length === 0) throw Error(`Expected channel cors.origin entries to be non-empty strings.`);
		return e;
	});
}
function normalizeWildcardOrStringList(e, t) {
	if (e === `*`) return e;
	if (!Array.isArray(e)) throw Error(`Expected channel cors.${t} to be "*" or an array of strings.`);
	return e.map((e) => {
		if (typeof e != `string` || e.length === 0) throw Error(`Expected channel cors.${t} entries to be non-empty strings.`);
		return e;
	});
}
function normalizeMaxAge(e) {
	if (e === !1) return !1;
	if (typeof e == `number`) {
		if (!Number.isFinite(e) || e < 0) throw Error(`Expected channel cors.maxAge to be a non-negative finite number.`);
		return String(e);
	}
	if (typeof e == `string` && e.length > 0) return e;
	throw Error(`Expected channel cors.maxAge to be false, a string, or a number.`);
}
function normalizePreflight(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) throw Error(`Expected channel cors.preflight to be an object.`);
	let t = e.statusCode;
	if (t === void 0) return {};
	if (!Number.isInteger(t) || t < 100 || t > 599) throw Error(`Expected channel cors.preflight.statusCode to be an HTTP status code.`);
	return { statusCode: t };
}
const DISABLED_ROUTE = Symbol.for(`eve.disabled-route`);
function isDisabledRouteSentinel(e) {
	return typeof e == `object` && !!e && Reflect.get(e, DISABLED_ROUTE) === !0;
}
function defineChannel(e) {
	let t = buildAdapter(e);
	let n = normalizeChannelCors(e.cors);
	let r = e.experimental?.subscriptions;
	if (r !== void 0 && typeof r.catalog != `function` && !Array.isArray(r.catalog)) throw Error("experimental.subscriptions requires `catalog`, a list of the events the channel emits or a function that returns it.");
	return {
		__kind: "eve:channel",
		routes: e.routes,
		adapter: t,
		cors: n,
		receive: e.receive,
		turnPolicy: e.turnPolicy,
		onEvent: e.experimental?.subscriptions?.onEvent,
		onSubscribe: e.experimental?.subscriptions?.onSubscribe,
		catalog: e.experimental?.subscriptions?.catalog
	};
}
const eventTypes = [...authoringEventTypes, `committed`];
function buildAdapter(e) {
	let t = e.state != null;
	let n = e.context != null;
	let r = e.fetchFile !== void 0;
	let i = e.metadata;
	let a = i !== void 0;
	let o = e.audience;
	let s = e.space;
	let c = e.uploadPolicy === void 0 ? void 0 : mergeUploadPolicy(e.uploadPolicy);
	let l = t || n || a || c !== void 0 || e.deliver !== void 0;
	let u = {};
	let d = !1;
	let f = e.events;
	for (let e of Object.keys(f ?? {})) {
		let t = removedEventKeyMessage(e);
		if (t !== void 0) throw Error(`A channel handles ${t}`);
	}
	for (let e of eventTypes) {
		let t = f?.[e];
		t && (d = !0, u[e] = (e, n) => {
			let { session: r, continuation: i, position: a, scope: o, view: s, waitUntil: c, ...l } = n;
			let u = {
				...l,
				get continuation() {
					return n.continuation;
				}
			};
			let d = createBackgroundWork();
			let f = {
				...buildCallbackContext(),
				channel: u,
				position: a ?? {
					index: 0,
					line: 0
				},
				view: snapshotOf(s ?? currentView()),
				waitUntil: c ?? d.waitUntilFor(e.type)
			};
			let p = t(e, f);
			return c === void 0 ? (async () => {
				try {
					await p;
				} finally {
					await d.settle(), d.close();
				}
			})() : p;
		});
	}
	let p = {};
	o !== void 0 && (p.audience = o), s !== void 0 && (p.space = s);
	let m = o !== void 0 || s !== void 0;
	return !l && !d && !r ? {
		kind: "http",
		...m && { instrumentation: p }
	} : {
		kind: `defineChannel`,
		state: t ? { ...e.state } : {},
		fetchFile: e.fetchFile,
		uploadPolicy: c,
		instrumentation: i === void 0 && !m ? void 0 : {
			...p,
			...i !== void 0 && { metadata(e) {
				let { audience: t, ...n } = i(e);
				return n;
			} }
		},
		createAdapterContext(t) {
			let r = t.state;
			let i = {
				session: t.session,
				get continuation() {
					return t.continuation;
				}
			};
			return {
				...n ? e.context(r, i) : {},
				state: r,
				ctx: t.ctx,
				session: i.session,
				get continuation() {
					return i.continuation;
				}
			};
		},
		async deliver(t, n) {
			let r = readInputText(t);
			let i = await e.deliver?.(r === void 0 ? t : {
				...t,
				answerText: r
			}, n);
			let a = defaultDeliverResult(i ?? t);
			if (a !== void 0) return attachClientContext(attachInputText(a, i?.answerText ?? r), readClientContext(t));
		},
		...u
	};
}
export { DELETE, GET, HEAD, PATCH, POST, PUT, createBackgroundWork, defineChannel, isDisabledRouteSentinel, isHttpRouteDefinition, isWebSocketRouteDefinition, removedEventKeyMessage, sessionTables, snapshotOf, snapshotState };
