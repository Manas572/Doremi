import { Fc } from "./eve31.mjs";
import { HTTP_ADAPTER, getAdapterKind, isCompiledChannel, readSessionSchedule, seedChannelState } from "./eve11.mjs";
import { ContextContainer, contextStorage } from "./eve17.mjs";
import { createErrorId, createLogger, formatError, logError } from "./eve18.mjs";
import { commandDelivery, controlCommand, createChannelDeliveryMetadata, createSession, interactionBatches, normalizeSendInput, parseAnswers, prepareSessionHistory, serializeFilePartsInMessage, sessionCallbackToTurnCaller, storedTurnPolicy, toSessionSendOptions, validateDeliveryIdempotencyKey } from "./eve28.mjs";
import { attachInputText, readInputText } from "./eve21.mjs";
import { isReservedSessionCommandToken } from "./eve15.mjs";
import { SessionNotActiveError, SessionStrandedError, describeStrandedSession } from "./eve25.mjs";
import { AuthKey, ContinuationTokenKey, OccurrenceIdKey, ScheduleIdKey, ScheduleInstanceKey, SessionIdKey, SessionInboxKey } from "./eve13.mjs";
import "./eve36.mjs";
import { f } from "./eve35.mjs";
import { relayEvent } from "./eve38.mjs";
import { askedCall } from "./eve27.mjs";
import { serializeInputSchema, serializeOutputSchema } from "./eve39.mjs";
import { SUBAGENT_TOOL_INPUT_SCHEMA } from "./eve42.mjs";
import { createResolvedRuntimeTurnAgent } from "./eve43.mjs";
import { join, resolve } from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { AsyncLocalStorage } from "node:async_hooks";
import { readFile } from "node:fs/promises";
function scheduleDisplayName(e) {
	return e.replace(/--[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/u, ``);
}
function projectScheduleRecord(e) {
	return {
		...e,
		displayName: scheduleDisplayName(e.name)
	};
}
const SCHEDULE_APP_AUTH = {
	attributes: {},
	authenticator: `app`,
	principalId: `eve:app`,
	principalType: `runtime`
};
const startsNewAddress = Symbol(`eve.channel.startsNewAddress`);
function createChannelAddress(e) {
	let t = e.metadata ?? {};
	let n = `${e.channelName}:${e.continuationToken}`;
	if (isReservedSessionCommandToken(n)) throw Error(`Channel address "${n}" uses eve's reserved session namespace.`);
	return {
		continuationToken: e.continuationToken,
		async deliver(r, i) {
			validateDeliveryIdempotencyKey(i.idempotencyKey);
			let a = createChannelDeliveryMetadata({
				channelKind: `channel:${e.channelName}`,
				channelName: e.channelName,
				...t
			});
			let o = withValidatedHistory(normalizeSendInput(r));
			let s = sessionCallbackToTurnCaller(i.callback);
			let c = contextStorage.getStore();
			let l = c === void 0 ? void 0 : readSessionSchedule(c);
			let u = {
				...l !== void 0 && { schedule: l },
				idempotencyKey: i.idempotencyKey,
				auth: i.auth,
				delivery: a,
				kind: `send`,
				payload: {
					...o,
					message: serializeFilePartsInMessage(o.message)
				},
				requestId: t.requestId,
				...o.message === void 0 ? { turnPolicy: void 0 } : storedTurnPolicy(i.turnPolicy ?? e.turnPolicy ?? "steer")
			};
			let d = s === void 0 ? u : {
				...u,
				caller: s
			};
			let f = i.state;
			let p = {
				...e.adapter,
				state: seedChannelState(e.adapter.state, f)
			};
			let m = {
				idempotencyKey: i.idempotencyKey,
				adapter: p,
				auth: i.auth,
				capabilities: { requestInput: !0 },
				callback: i.callback,
				channelName: e.channelName,
				continuationConflictCommand: d,
				continuationToken: n,
				delivery: a,
				initiatorAuth: i.initiatorAuth,
				input: attachInputText({
					context: o.context,
					history: o.history,
					message: serializeFilePartsInMessage(o.message) ?? ``,
					outputSchema: o.outputSchema,
					state: o.state
				}, readInputText(o)),
				requestId: t.requestId,
				title: i.title
			};
			let h = o.answers !== void 0 && o.answers.length > 0;
			let g = i[startsNewAddress] === !0 && !h ? void 0 : await e.runtime.dispatchContinuation({
				command: d,
				continuationToken: n,
				successor: m
			});
			if (g?.status === `accepted`) return commandDelivery(e.runtime, g, a.deliveryId);
			if (h) throw new SessionNotActiveError();
			let _ = await e.runtime.createSession(m);
			return commandDelivery(e.runtime, {
				status: `accepted`,
				sessionId: _.sessionId
			}, a.deliveryId);
		},
		async create(r) {
			let i = prepareSessionHistory(r.history);
			let toSession = (n) => createSession(n, e.runtime, {
				...t,
				turnPolicy: e.turnPolicy
			});
			let a;
			try {
				a = await e.runtime.resolveContinuation(n, { runnable: !0 });
			} catch (e) {
				throw SessionStrandedError.is(e) ? new SessionStrandedError(e.owner, describeStrandedSession(e.owner, `Call end() on the address, then create() again to start a session from your history.`)) : e;
			}
			if (a !== void 0) return {
				created: !1,
				session: toSession(a.sessionId)
			};
			let o = r.state;
			let s = await e.runtime.createSession({
				adapter: {
					...e.adapter,
					state: seedChannelState(e.adapter.state, o)
				},
				auth: r.auth,
				capabilities: { requestInput: !0 },
				channelName: e.channelName,
				continuationToken: n,
				initiatorAuth: r.initiatorAuth,
				input: i === void 0 ? {} : { history: i },
				requestId: t.requestId,
				title: r.title
			});
			return {
				created: s.claimedContinuation !== !1,
				session: toSession(s.sessionId)
			};
		},
		async send(e, t) {
			return await this.deliver({ message: e }, t);
		},
		async respond(e, t) {
			if (e === void 0 || e.length === 0) throw Error(`respond() requires at least one answer.`);
			return await this.deliver({ answers: e }, t);
		},
		async cancel(t) {
			let r = controlCommand({
				kind: `cancel`,
				turnId: t?.turnId
			}, t);
			let i = await e.runtime.dispatchContinuation({
				command: r,
				continuationToken: n
			});
			return commandDelivery(e.runtime, i, r.deliveryId);
		},
		async compact(t) {
			let r = controlCommand({ kind: `compact` }, t);
			let i = await e.runtime.dispatchContinuation({
				command: r,
				continuationToken: n
			});
			return commandDelivery(e.runtime, i, r.deliveryId);
		},
		async clear(t) {
			let r = controlCommand({ kind: `clear` }, t);
			let i = await e.runtime.dispatchContinuation({
				command: r,
				continuationToken: n
			});
			return commandDelivery(e.runtime, i, r.deliveryId);
		},
		async end(t) {
			let r = controlCommand({
				kind: `reset`,
				reason: t?.reason
			}, t);
			let i = await e.runtime.dispatchContinuation({
				command: r,
				continuationToken: n
			});
			return commandDelivery(e.runtime, i, r.deliveryId, { follow: !1 });
		},
		async resolveSession() {
			let r = await e.runtime.resolveContinuation(n);
			return r === void 0 ? void 0 : createSession(r.sessionId, e.runtime, {
				...t,
				turnPolicy: e.turnPolicy
			});
		}
	};
}
function createChannelAddressFn(e) {
	return (t) => createChannelAddress({
		...e,
		continuationToken: t
	});
}
function withValidatedHistory(e) {
	let { history: t, ...n } = e;
	let r = prepareSessionHistory(t);
	return r === void 0 ? n : {
		...n,
		history: r
	};
}
function bindChannelSessionOperations(e) {
	let t = e.from(e.address);
	let auth = (t) => t === void 0 ? e.defaultAuth : t;
	return {
		async send(n, r = {}) {
			return await t.send(n, {
				...r,
				auth: auth(r.auth),
				state: e.state
			});
		},
		async respond(n, r = {}) {
			let i = auth(r.auth);
			return await t.respond(n, {
				...r,
				auth: i,
				state: e.respondState?.(r.state, i) ?? r.state
			});
		},
		async cancel(e) {
			return await t.cancel(e);
		},
		async compact() {
			return await t.compact();
		},
		async clear() {
			return await t.clear();
		},
		async end(e) {
			return await t.end(e);
		},
		async resolveSession() {
			return await e.resolveSession(e.address);
		}
	};
}
function createChannelOperations(e) {
	let t = createChannelAddressFn(e);
	return {
		from(e) {
			let n = t(e);
			return {
				async send(e, t) {
					return await n.deliver(attachInputText({
						context: t.context,
						history: t.history,
						message: e,
						outputSchema: t.outputSchema,
						state: t.state
					}, t.answerText), t);
				},
				async create(e) {
					return await n.create(e);
				},
				async respond(e, t) {
					if (e.length === 0) throw Error(`respond() requires at least one answer.`);
					let r = parseAnswers(e);
					return await n.deliver({
						context: t.context,
						outputSchema: t.outputSchema,
						answers: r,
						state: t.state
					}, t);
				},
				async cancel(e) {
					return await n.cancel(e);
				},
				async compact(e) {
					return await n.compact(e);
				},
				async clear(e) {
					return await n.clear(e);
				},
				async end(e) {
					return await n.end(e);
				}
			};
		},
		async resolveSession(e) {
			return await t(e).resolveSession();
		}
	};
}
function toCrossChannelTargets(e) {
	return e.flatMap((e) => e.definition === void 0 ? [] : [{
		name: e.name,
		definition: e.definition,
		receive: e.receive,
		adapter: e.adapter,
		turnPolicy: e.turnPolicy
	}]);
}
function createCrossChannelToFn(e, t, n = {}) {
	return (r, i) => {
		let a = resolveTargetByReference(r, t);
		return { async send(t, r) {
			return await invokeChannelReceive({
				runtime: e,
				source: n,
				target: a,
				input: {
					...toSessionSendOptions(r),
					message: t,
					target: i
				},
				turnPolicy: r.turnPolicy
			});
		} };
	};
}
async function invokeChannelReceive(e) {
	let { name: t } = e.target;
	if (!e.target.receive) throw Error(`ctx.to(): channel "${t}" does not implement receive(). Declare a receive hook on the channel to accept cross-channel sessions.`);
	if (!e.target.adapter) throw Error(`ctx.to(): channel "${t}" has no adapter — cannot build ctx.from().`);
	let n = createChannelOperations({
		adapter: e.target.adapter,
		channelName: t,
		metadata: {
			...e.source,
			channelKind: `channel:${t}`,
			channelName: t
		},
		runtime: e.runtime,
		turnPolicy: e.turnPolicy ?? e.target.turnPolicy
	});
	return await e.target.receive(e.input, n);
}
function resolveTargetByReference(e, t) {
	for (let n of t) if (n.definition === e) return n;
	let n = resolveTargetByRouteFingerprint(e, t);
	if (n !== null) return n;
	throw Error(`ctx.to(): the channel passed as the first argument is not registered in this agent's channels/. Import the channel module's default export from agent/channels/<name>.ts and pass that value.`);
}
function resolveTargetByRouteFingerprint(e, t) {
	if (!isCompiledChannel(e)) return null;
	let n = createRouteFingerprint(e);
	if (n === null) return null;
	let r = /* @__PURE__ */ new Map();
	for (let e of t) createRouteFingerprint(e.definition) === n && r.set(e.name, e);
	if (r.size === 1) return [...r.values()][0];
	if (r.size > 1) throw Error(`ctx.to(): the channel passed as the first argument matches multiple registered channels by route shape. Import a channel with a unique route set from agent/channels/<name>.ts before passing it to ctx.to().`);
	return null;
}
function createRouteFingerprint(e) {
	return e.routes.length === 0 ? null : e.routes.map((e) => `${e.method.toUpperCase()} ${e.path}`).sort().join(`
`);
}
function interopAuthoredModuleNamespace(e) {
	if (typeof e != `object` || !e) return e;
	let t = Reflect.get(e, `default`);
	return typeof t == `object` && t && Reflect.get(t, `__esModule`) === !0 ? t : e;
}
function getAuthoredModuleExport(e, t) {
	return e[t.exportName ?? `default`];
}
async function materializeAuthoredModuleExport(e) {
	return typeof e == `function` ? await e() : e;
}
function expectObjectRecord(e, t) {
	if (typeof e != `object` || !e || Array.isArray(e)) throw Error(t);
	return e;
}
function expectString(e, t) {
	if (typeof e != `string`) throw Error(t);
	return e;
}
function expectBoolean(e, t) {
	if (typeof e != `boolean`) throw Error(t);
	return e;
}
function expectAgentToolExposure(e, t) {
	return e === `deferred` ? e : expectBoolean(e, `${t} Expected "tool" to be true, false, or "deferred".`);
}
function expectPositiveInteger(e, t) {
	if (typeof e != `number` || !Number.isInteger(e) || e <= 0) throw Error(t);
	return e;
}
function expectFunction(e, t) {
	if (typeof e != `function`) throw Error(t);
	return e;
}
function expectProviderOptions(e, t) {
	let n = expectObjectRecord(e, t);
	let r = {};
	for (let [e, i] of Object.entries(n)) r[e] = expectObjectRecord(i, t);
	return r;
}
function expectOnlyKnownKeys(e, t, n) {
	let r = new Set(t);
	for (let t of Object.keys(e)) if (!r.has(t)) throw Error(`${n} Unknown key "${t}".`);
}
function getOptionalStringRecordProperty(e, t, n) {
	let r = e[t];
	if (r === void 0) return;
	let i = expectObjectRecord(r, n);
	let a = {};
	for (let [e, t] of Object.entries(i)) a[e] = expectString(t, n);
	return a;
}
const referenceSchema$1 = Fc.string().min(1);
Fc.looseObject({
	executionId: referenceSchema$1.optional(),
	firedAt: Fc.string().optional(),
	name: referenceSchema$1,
	namespace: referenceSchema$1,
	payload: Fc.looseObject({
		eve: Fc.looseObject({
			application: referenceSchema$1,
			collection: referenceSchema$1,
			version: Fc.literal(1)
		}),
		payload: Fc.unknown()
	}),
	scheduleId: referenceSchema$1,
	scheduledAt: Fc.string().optional(),
	source: Fc.literal(`dynamic`)
});
var PermanentScheduleMessageError = class extends Error {};
const referenceSchema = Fc.string().min(1).max(2048);
const principalReferenceSchema = Fc.object({
	type: referenceSchema,
	authenticator: referenceSchema,
	issuer: referenceSchema.optional(),
	principalId: referenceSchema,
	subject: referenceSchema.optional()
}).strict();
const payloadSchema = Fc.object({
	eve: Fc.object({
		application: referenceSchema,
		collection: referenceSchema,
		version: Fc.literal(3)
	}).strict(),
	envelope: Fc.object({
		version: Fc.literal(3),
		payload: Fc.json(),
		scope: Fc.union([Fc.string().min(1), Fc.array(Fc.string().min(1)).min(1)]),
		principal: principalReferenceSchema
	}).strict()
}).strict();
function createScheduleCollectionPayload(e) {
	return parseSchedulePayload({
		eve: {
			application: e.application,
			collection: e.collection,
			version: 3
		},
		envelope: e.envelope
	});
}
function parseSchedulePayload(e, t) {
	let n;
	try {
		let t = JSON.stringify(e);
		if (t === void 0 || Buffer.byteLength(t) > 65536) throw Error();
		n = JSON.parse(t);
	} catch {
		throw Error(`Invalid scheduled collection payload; recreate the schedule.`);
	}
	let r = payloadSchema.safeParse(n);
	if (!r.success) throw Error(`Invalid scheduled collection payload; recreate the schedule.`);
	if (t !== void 0 && (r.data.eve.application !== t.application || r.data.eve.collection !== t.collection)) throw Error(`Schedule identity changed; recreate the schedule.`);
	return r.data;
}
async function validateSchedulePayload(e, t) {
	let n = await e[`~standard`].validate(t);
	if (n.issues !== void 0 || !(`value` in n)) throw Error(`Invalid schedule payload: ${n.issues?.map((e) => e.message).join(`; `) ?? `schema validation failed`}.`);
	return n.value;
}
const log$1 = createLogger(`schedule.dispatch`);
const SCHEDULE_ADAPTER = { kind: "schedule" };
var ScheduleDispatcher = class {
	runtime;
	channels;
	constructor(e) {
		this.runtime = e.runtime, this.channels = e.channels;
	}
	async trigger(e) {
		let t = new ContextContainer();
		return t.set(ScheduleIdKey, e.scheduleId), await contextStorage.run(t, async () => {
			if (e.run) return await this.runHandler(e.scheduleId, this.runtime, e.run);
			if (e.markdown !== void 0) return { sessions: [await this.runMarkdown(e.markdown)] };
			throw Error(`Schedule "${e.scheduleId}" has neither "run" nor "markdown" — at least one must be set.`);
		});
	}
	async triggerCollection(e) {
		let { envelope: t } = parseSchedulePayload(e.payload, {
			application: e.payload.eve.application,
			collection: e.collectionId
		});
		let { definition: n } = e;
		let r = {
			...e.occurrence,
			displayName: scheduleDisplayName(e.occurrence.name)
		};
		let i = n.preparePayload === void 0 ? await validateSchedulePayload(n.inputSchema, t.payload) : t.payload;
		await e.verifyDelivery?.();
		let a = resolveCreatorAuth(await n.auth({
			principal: t.principal,
			payload: i,
			occurrence: r,
			schedule: e.schedule
		}), t.principal);
		let o = new ContextContainer();
		o.set(ScheduleIdKey, e.collectionId), o.set(AuthKey, a), o.set(OccurrenceIdKey, r.executionId), o.set(ScheduleInstanceKey, r.name);
		let scheduledToken = (e) => `${e.channelName ? `${e.channelName}:` : ``}eve-scheduled-send:${e.idempotencyKey === void 0 ? randomUUID() : createHash(`sha256`).update(JSON.stringify([
			r.scheduleId,
			e.continuationToken,
			e.idempotencyKey
		])).digest(`hex`)}`;
		let s = /* @__PURE__ */ new Map();
		let occurrenceKey = (e, t, n) => {
			let i = messageDigest(n);
			let a = s.get(e) ?? /* @__PURE__ */ new Map();
			s.set(e, a);
			let o = JSON.stringify([t, i]);
			let c = a.get(o) ?? 0;
			return a.set(o, c + 1), `eve-occurrence:${createHash(`sha256`).update(JSON.stringify([
				r.executionId,
				i,
				c
			])).digest(`hex`)}`;
		};
		let freshRun = (e) => ({
			...e,
			auth: a,
			initiatorAuth: a,
			continuationToken: scheduledToken(e),
			continuationConflictCommand: e.idempotencyKey === void 0 ? void 0 : e.continuationConflictCommand
		});
		return await contextStorage.run(o, async () => {
			let t = {
				...this.runtime,
				resolveContinuation: async () => void 0,
				dispatchContinuation: async (e) => {
					if (e.command.kind !== `send`) throw Error(`Scheduled channel receive can only start a fresh session.`);
					return { status: `session_not_active` };
				},
				createSession: async (e) => await this.runtime.createSession(freshRun(e))
			};
			return await this.runHandler(e.collectionId, t, (t) => n.run({
				payload: i,
				occurrence: r,
				auth: a,
				schedule: e.schedule,
				to: (e, n) => ({ send: (r, i) => t.to(e, n).send(r, {
					...i,
					idempotencyKey: i?.idempotencyKey ?? occurrenceKey(e, n, r),
					auth: a
				}) }),
				waitUntil: t.waitUntil
			}));
		});
	}
	async runHandler(e, t, n) {
		let r = [];
		let i = [];
		let a = [];
		let o = !1;
		let s = createCrossChannelToFn(t, toCrossChannelTargets(this.channels), { acceptedDeploymentId: process.env.VERCEL_DEPLOYMENT_ID?.trim() || void 0 });
		let c = {
			appAuth: SCHEDULE_APP_AUTH,
			to(e, t) {
				let n = s(e, t);
				return { async send(e, t) {
					let i = await n.send(e, t);
					return r.push(i), i;
				} };
			},
			waitUntil(t) {
				let n = Promise.resolve(t).then(() => {}, (t) => {
					o || a.push(t), logError(log$1, `schedule background task failed`, t, { scheduleId: e });
				});
				o ? log$1.warn(`schedule handler called waitUntil after dispatch finished; eve won't wait for it`, { scheduleId: e }) : i.push(n);
			}
		};
		try {
			await n(c);
		} finally {
			for (; i.length > 0;) await Promise.all(i.splice(0));
			o = !0;
		}
		if (a.length === 1) throw a[0];
		if (a.length > 1) throw AggregateError(a, `Schedule "${e}" had ${a.length} failed waitUntil tasks.`);
		return { sessions: r };
	}
	async runMarkdown(e) {
		let t = createChannelDeliveryMetadata({
			channelKind: `schedule`,
			channelName: `schedule`
		});
		let n = await this.runtime.createSession({
			delivery: t,
			adapter: SCHEDULE_ADAPTER,
			auth: SCHEDULE_APP_AUTH,
			input: { message: e }
		});
		return commandDelivery(this.runtime, {
			status: `accepted`,
			sessionId: n.sessionId
		}, t.deliveryId);
	}
};
function messageDigest(e) {
	let t = createHash(`sha256`);
	let field = (e) => {
		t.update(`${typeof e == `string` ? Buffer.byteLength(e) : e.byteLength}:`), t.update(e);
	};
	for (let t of typeof e == `string` ? [{
		type: `text`,
		text: e
	}] : e) {
		if (field(t.type), t.type === `text`) {
			field(t.text);
			continue;
		}
		field(t.mediaType), field(t.filename ?? ``);
		let { data: e } = t;
		typeof e == `string` ? (field(`encoded`), field(e)) : e instanceof URL ? (field(`url`), field(e.href)) : (field(`bytes`), field(e instanceof ArrayBuffer ? new Uint8Array(e) : e));
	}
	return t.digest(`hex`);
}
function resolveCreatorAuth(e, t) {
	if (e === null) throw new PermanentScheduleMessageError(`Scheduled execution is no longer authorized: "auth" returned null for the schedule creator.`);
	if (typeof e == `object` && `principalId` in e) {
		if (e.principalId !== t.principalId || e.principalType !== t.type || e.authenticator !== t.authenticator || e.issuer !== t.issuer || e.subject !== t.subject) throw new PermanentScheduleMessageError(`Scheduled execution auth must resolve the schedule creator.`);
		return e;
	}
	let n = e?.attributes;
	if (typeof n != `object` || !n) throw new PermanentScheduleMessageError(`Scheduled execution "auth" must return { attributes }, a SessionAuthContext for the schedule creator, or null.`);
	let r = {
		attributes: n,
		authenticator: t.authenticator,
		principalId: t.principalId,
		principalType: t.type
	};
	return t.issuer !== void 0 && (r.issuer = t.issuer), t.subject !== void 0 && (r.subject = t.subject), r;
}
function relayedInteractionEvents(e, t, n) {
	if (t.type !== `interaction.opened`) {
		let n = relayedFact(e, t);
		return n === void 0 ? [] : [n];
	}
	let r = e.interactions[t.data.interactionId];
	return (interactionBatches(e, { signIns: !0 }).find((e) => e[0] === r) ?? []).map((t) => {
		let r = askedCall(e, t);
		let i = {
			interactionId: t.interactionId,
			sessionId: n
		};
		return relayEvent(`interaction.opened`, {
			audience: t.audience,
			interactionId: t.interactionId,
			origin: r === void 0 ? i : {
				...i,
				call: r
			},
			request: t.request,
			subject: t.subject
		});
	});
}
function relayedFact(e, t) {
	switch (t.type) {
		case `interaction.settled`: {
			let { cause: n } = t.data;
			let r = n !== void 0 && `responseId` in n ? e.responses[n.responseId] : void 0;
			return relayEvent(`interaction.settled`, r === void 0 ? t.data : {
				...t.data,
				cause: { deliveryId: r.deliveryId }
			});
		}
		case `response.admitted`: {
			let n = e.responses[t.data.responseId];
			return n === void 0 ? void 0 : relayEvent(`response.admitted`, {
				deliveryId: n.deliveryId,
				interactionId: n.interactionId
			});
		}
		case `response.settled`: {
			let { outcome: n, reason: r, responseId: i } = t.data;
			let a = e.responses[i];
			if (a === void 0 || n === `applied`) return;
			let { deliveryId: o, interactionId: s } = a;
			return relayEvent(`response.settled`, {
				deliveryId: o,
				interactionId: s,
				outcome: n,
				reason: r
			});
		}
		default: return;
	}
}
function formatCapabilityError(e, t) {
	let n = t.filter((e) => e !== void 0 && e.length > 0).flatMap((e) => [e, encodeURIComponent(e)]).sort((e, t) => t.length - e.length);
	return Object.fromEntries(Object.entries(formatError(e)).map(([e, t]) => [e, typeof t == `string` ? n.reduce((e, t) => e.replaceAll(t, `[redacted]`), t) : t]));
}
function isSubagentAdapterState(e) {
	if (typeof e != `object` || !e) return !1;
	let t = e;
	return typeof t.callId == `string` && t.callId.length > 0 && typeof t.parentContinuationToken == `string` && t.parentContinuationToken.length > 0 && typeof t.parentSessionId == `string` && typeof t.subagentName == `string` && t.subagentName.length > 0;
}
const log = createLogger(`execution.subagent-adapter`);
const SUBAGENT_ADAPTER = {
	kind: "subagent",
	async "interaction.opened"(e, t) {
		await relay(e, t);
	},
	async "interaction.settled"(e, t) {
		await relay(e, t);
	},
	async "response.admitted"(e, t) {
		await relay(e, t);
	},
	async "response.settled"(e, t) {
		await relay(e, t);
	}
};
async function relay(e, t) {
	let n = t.state;
	if (!isSubagentAdapterState(n) || t.view === void 0) return;
	let r = t.ctx.require(SessionIdKey);
	let i = relayedInteractionEvents(t.view, e, r);
	i.length !== 0 && await forwardToParentStep({
		hookPayload: {
			callId: n.callId,
			childSessionId: r,
			events: i,
			kind: `subagent-interaction`,
			subagentName: n.subagentName,
			...i.some((e) => e.type === `interaction.opened` && e.data.request.kind !== `sign-in`) && { route: {
				childContinuationToken: t.ctx.require(ContinuationTokenKey),
				...t.ctx.get(SessionInboxKey) !== void 0 && { childSessionInbox: t.ctx.get(SessionInboxKey) },
				...t.inputSource !== void 0 && { inputSource: t.inputSource }
			} }
		},
		parentContinuationToken: n.parentContinuationToken
	});
}
async function forwardToParentStep(e) {
	try {
		let { resumeRoutedHook: t } = await import("./_40.mjs");
		await t(e.parentContinuationToken, e.hookPayload);
	} catch (t) {
		throw log.warn(`failed to forward a child's interaction to its parent`, {
			callId: e.hookPayload.callId,
			childSessionId: e.hookPayload.childSessionId,
			errorId: createErrorId(),
			eventTypes: e.hookPayload.events.map((e) => e.type),
			subagentName: e.hookPayload.subagentName,
			error: formatCapabilityError(t, [e.parentContinuationToken, e.hookPayload.route?.childContinuationToken])
		}), t;
	}
}
f("step//eve@1.11.0//forwardToParentStep", forwardToParentStep);
var RuntimeRegistryError = class extends Error {
	registry;
	entryName;
	logicalPath;
	sourceId;
	constructor(e, t, n = {}) {
		super(t), this.name = `RuntimeRegistryError`, this.registry = e, n.entryName !== void 0 && (this.entryName = n.entryName), n.logicalPath !== void 0 && (this.logicalPath = n.logicalPath), n.sourceId !== void 0 && (this.sourceId = n.sourceId);
	}
};
var RuntimeRegistry = class {
	registry;
	_entries = /* @__PURE__ */ new Map();
	_reserved;
	constructor(e, t = []) {
		this.registry = e, this._reserved = new Set(t);
	}
	get size() {
		return this._entries.size;
	}
	has(e) {
		return this._entries.has(e);
	}
	get(e) {
		return this._entries.get(e) ?? null;
	}
	asMap() {
		return this._entries;
	}
	register(e, t, n = {}) {
		if (this._entries.has(e)) throw new RuntimeRegistryError(this.registry, n.duplicateMessage ?? `Duplicate ${this.registry} name "${e}".`, {
			...n.location,
			entryName: e
		});
		if (this._reserved.has(e)) throw new RuntimeRegistryError(this.registry, n.reservedMessage ?? `${capitalize(this.registry)} "${e}" collides with another runtime-visible name.`, {
			...n.location,
			entryName: e
		});
		this._entries.set(e, t), this._reserved.add(e);
	}
	set(e, t) {
		this._entries.set(e, t), this._reserved.add(e);
	}
};
function capitalize(e) {
	return e.length === 0 ? e : e.charAt(0).toUpperCase() + e.slice(1);
}
const FRAMEWORK_ADAPTERS = [
	HTTP_ADAPTER,
	SUBAGENT_ADAPTER,
	SCHEDULE_ADAPTER
];
const ADAPTER_NON_EVENT_FIELDS = /* @__PURE__ */ new Set([
	`kind`,
	`state`,
	`deliver`,
	`createAdapterContext`,
	`fetchFile`,
	`instrumentation`,
	`uploadPolicy`
]);
function createRuntimeAdapterRegistry(e) {
	let t = /* @__PURE__ */ new Map();
	let n = /* @__PURE__ */ new Set();
	for (let e of FRAMEWORK_ADAPTERS) {
		let r = requireAdapterKind(e);
		n.add(r), t.set(r, e);
	}
	for (let r of e.channels) {
		if (r.adapter === void 0) continue;
		let e = {
			logicalPath: r.logicalPath,
			sourceId: r.sourceId
		};
		let i = r.adapter;
		let a = requireAdapterKind(i, e);
		if (n.has(a)) {
			if (carriesAdapterBehavior(i)) throw new RuntimeRegistryError(`adapter`, `Channel adapter kind "${a}" is reserved by the framework. A route-declared adapter may share a framework kind only as a pass-through with no \`deliver\` hook, event handlers, \`attachments\` resolver, or \`createAdapterContext\` factory. Use a custom \`kind\` to add channel-specific behavior.`, {
				...e,
				entryName: a
			});
		} else t.set(a, i);
	}
	return { adaptersByKind: t };
}
function deserializeRuntimeAdapter(e, t) {
	let n = t;
	let r = e.adaptersByKind.get(n.kind);
	if (r === void 0) throw Error(`Unknown adapter kind: "${n.kind}". Declare the adapter on the route that starts this session so the runtime can rehydrate it.`);
	return {
		...r,
		state: seedChannelState(r.state, n.state)
	};
}
function requireAdapterKind(e, t) {
	let n = getAdapterKind(e);
	if (typeof n != `string` || n.length === 0) throw new RuntimeRegistryError(`adapter`, "Adapters must declare a non-empty `kind` field.", {
		entryName: `unknown`,
		logicalPath: t?.logicalPath,
		sourceId: t?.sourceId
	});
	return n;
}
function carriesAdapterBehavior(e) {
	if (e.deliver !== void 0 || e.fetchFile !== void 0 || e.uploadPolicy !== void 0 || e.createAdapterContext !== void 0) return !0;
	for (let [t, n] of Object.entries(e)) if (!ADAPTER_NON_EVENT_FIELDS.has(t) && typeof n == `function`) return !0;
	return !1;
}
function createRuntimeSession(e = `test-session`) {
	return {
		bundleCache: /* @__PURE__ */ new Map(),
		bundleCacheKeyBySourceKey: /* @__PURE__ */ new Map(),
		compiledArtifacts: null,
		describedAgents: /* @__PURE__ */ new Map(),
		id: e,
		skillFiles: null
	};
}
function setRuntimeSessionCompiledArtifacts(e, t) {
	let n = e.compiledArtifacts;
	n !== null && isSameCompiledArtifactSnapshot(n, t) || (e.bundleCache.clear(), e.bundleCacheKeyBySourceKey.clear(), e.describedAgents.clear()), e.compiledArtifacts = t;
}
function isSameCompiledArtifactSnapshot(e, t) {
	let n = e.metadata?.discovery.sourceGraphHash;
	let r = t.metadata?.discovery.sourceGraphHash;
	return n && r ? n === r && JSON.stringify(e.sandboxPreparedArtifacts) === JSON.stringify(t.sandboxPreparedArtifacts) : e.agentEntry === t.agentEntry && e.graph === t.graph && e.hostMetadata === t.hostMetadata && e.metadata === t.metadata;
}
const runtimeSessionStorage = new AsyncLocalStorage();
let processDefaultSession;
function resolveProcessDefaultSession() {
	return processDefaultSession ??= createRuntimeSession(`process-default`), processDefaultSession;
}
function getActiveRuntimeSession() {
	return runtimeSessionStorage.getStore() ?? resolveProcessDefaultSession();
}
function resolveRuntimeCompilerArtifactPaths(e, t) {
	let n = resolve(e);
	let r = t === void 0 ? join(n, `.eve`) : resolve(t);
	let i = join(r, `discovery`);
	let a = join(r, `compile`);
	return {
		agentEntryPath: join(a, `agent-entry.mjs`),
		appRoot: n,
		compileDirectoryPath: a,
		compileMetadataPath: join(a, `compile-metadata.json`),
		diagnosticsPath: join(i, `diagnostics.json`),
		discoveryDirectoryPath: i,
		discoveryManifestPath: join(i, `agent-discovery-manifest.json`),
		modelMetadataPath: join(a, `model-metadata.json`),
		sandboxPreparedArtifactsPath: join(a, `sandbox-prepared-artifacts.json`)
	};
}
function installBundledCompiledArtifacts(e) {
	setRuntimeSessionCompiledArtifacts(getActiveRuntimeSession(), {
		agentEntry: e.agentEntry,
		graph: e.graph,
		hostMetadata: e.hostMetadata,
		metadata: e.metadata,
		modelMetadata: e.modelMetadata,
		sandboxPreparedArtifacts: e.sandboxPreparedArtifacts
	});
}
function readBundledCompiledArtifacts() {
	return getActiveRuntimeSession().compiledArtifacts;
}
var LoadAgentEntryError = class extends Error {
	agentEntryPath;
	constructor(e, t) {
		super(e), this.name = `LoadAgentEntryError`, t !== void 0 && (this.agentEntryPath = t);
	}
};
async function loadBundledAgentEntry(e) {
	if (e.compiledArtifactsSource.kind === `disk`) {
		let t = resolveRuntimeCompilerArtifactPaths(e.compiledArtifactsSource.appRoot).agentEntryPath;
		try {
			let n = await (e.importAgentEntry?.(t) ?? import(createFileImportSpecifier(t)));
			return assertBundledAgentEntry(n.agentEntry ?? n.default, t);
		} catch (e) {
			throw e instanceof LoadAgentEntryError ? e : new LoadAgentEntryError(errorText(e), t);
		}
	}
	let t = readBundledCompiledArtifacts();
	if (t?.agentEntry !== void 0) return assertBundledAgentEntry(t.agentEntry, `bundled agent entry`);
	throw new LoadAgentEntryError(`Compiled agent entry is unavailable without an app root or bundled compiled artifacts.`, `bundled agent entry`);
}
async function loadHostMetadata(e) {
	if (e.compiledArtifactsSource.kind === `memory`) return e.compiledArtifactsSource.hostMetadata;
	if (e.compiledArtifactsSource.kind === `bundled`) {
		let e = readBundledCompiledArtifacts();
		let t = e?.hostMetadata ?? e?.agentEntry?.hostMetadata;
		if (t !== void 0) return t;
		throw new LoadAgentEntryError(`Compiled host metadata is unavailable without bundled compiled artifacts.`, `bundled agent entry`);
	}
	return (await loadBundledAgentEntry(e)).hostMetadata;
}
function assertBundledAgentEntry(e, t) {
	if (typeof e == `object` && e && typeof e.agentName == `string` && typeof e.buildGraph == `function` && typeof e.hostMetadata == `object` && e.hostMetadata !== null) return e;
	throw new LoadAgentEntryError(`Expected "${t}" to export a valid compiled eve agent entry.`, t);
}
const errorText = (e) => e instanceof Error ? e.message : `Unknown compiled artifact load failure.`;
function createFileImportSpecifier(e) {
	let t = e.replaceAll(`\\`, `/`);
	return /^[A-Za-z]:\//.test(t) ? `file:///${encodeURI(t)}` : t.startsWith(`/`) ? `file://${encodeURI(t)}` : t;
}
function createBundledRuntimeCompiledArtifactsSource(e) {
	return e === void 0 ? { kind: `bundled` } : {
		kind: `bundled`,
		sandboxScope: e
	};
}
function createDiskRuntimeCompiledArtifactsSource(e, t = {}) {
	return t.sandboxAppRoot !== void 0 || t.sandboxScope !== void 0 ? {
		appRoot: e,
		kind: `disk`,
		sandboxAppRoot: t.sandboxAppRoot,
		sandboxScope: t.sandboxScope
	} : {
		appRoot: e,
		kind: `disk`
	};
}
function getRuntimeCompiledArtifactsSandboxAppRoot(e) {
	return e.kind === `disk` || e.kind === `memory` ? e.sandboxAppRoot ?? e.appRoot : void 0;
}
function getRuntimeCompiledArtifactsCacheKey(e) {
	return e.kind === `memory` ? `memory:${e.id}` : e.kind === `disk` ? `disk:${e.appRoot}` : `bundled`;
}
function formatIssuePath(e) {
	let t = ``;
	for (let n of e) if (typeof n == `number`) t += `[${n}]`;
	else {
		let e = String(n);
		t += t.length === 0 ? e : `.${e}`;
	}
	return t;
}
function formatValidationError(e) {
	let t = e.issues.map((e) => {
		let t = e.path.length > 0 ? ` at "${formatIssuePath(e.path)}"` : ``;
		return `${e.message}${t}`;
	});
	return t.length === 0 ? e.message : t.join(`; `);
}
const compileArtifactDigestSchema = Fc.object({
	path: Fc.string(),
	sha256: Fc.string()
}).strict();
const compileMetadataSchema = Fc.object({
	compile: Fc.object({ agentEntry: compileArtifactDigestSchema }).strict(),
	discovery: Fc.object({
		diagnostics: compileArtifactDigestSchema,
		manifest: compileArtifactDigestSchema,
		sourceGraphHash: Fc.string(),
		summary: Fc.object({
			errors: Fc.number().finite(),
			warnings: Fc.number().finite()
		}).strict()
	}).strict(),
	generator: Fc.object({
		name: Fc.string(),
		version: Fc.string()
	}).strict(),
	kind: Fc.literal("eve-compile-metadata"),
	status: Fc.union([Fc.literal(`failed`), Fc.literal(`ready`)]),
	version: Fc.literal(7)
}).strict();
var CompileMetadataVersionMismatchError = class extends Error {
	expectedVersion;
	foundVersion;
	metadataPath;
	constructor(e, t, n) {
		let r = n === void 0 ? `compile metadata` : `"${n}"`;
		super(`Stale eve compile metadata in ${r} (found version ${e}, expected version ${t}). Rebuild the agent to regenerate ".eve/".`), this.name = `CompileMetadataVersionMismatchError`, this.expectedVersion = t, this.foundVersion = e, n !== void 0 && (this.metadataPath = n);
	}
};
var LoadCompileMetadataError = class extends Error {
	metadataPath;
	constructor(e, t) {
		super(e), this.name = `LoadCompileMetadataError`, t !== void 0 && (this.metadataPath = t);
	}
};
async function loadCompileMetadata(e) {
	if (e.compiledArtifactsSource.kind === `memory`) return e.compiledArtifactsSource.metadata;
	let t = e.compiledArtifactsSource.kind === `disk` ? resolveRuntimeCompilerArtifactPaths(e.compiledArtifactsSource.appRoot).compileMetadataPath : void 0;
	if (t !== void 0) {
		let { readFile: e } = await import(`node:fs/promises`);
		let n;
		try {
			n = JSON.parse(await e(t, `utf8`));
		} catch (e) {
			throw new LoadCompileMetadataError(formatLoadErrorMessage(e), t);
		}
		return parseCompileMetadata(n, t);
	}
	let n = readBundledCompiledArtifacts()?.metadata;
	return n === void 0 ? null : parseCompileMetadata(n, `bundled compile metadata`);
}
function parseCompileMetadata(e, t) {
	if (typeof e == `object` && e && e.kind === "eve-compile-metadata" && typeof e.version == `number` && e.version !== 7) throw new CompileMetadataVersionMismatchError(e.version, 7, t);
	let n = compileMetadataSchema.safeParse(e);
	if (!n.success) throw new LoadCompileMetadataError(`Expected "${t}" to contain valid eve compile metadata. ${formatValidationError(n.error)}`, t);
	return n.data;
}
function formatLoadErrorMessage(e) {
	return e instanceof Error ? e.message : `Unknown compile metadata load failure.`;
}
const bundledKeys = /* @__PURE__ */ new WeakMap();
const diskKeys = /* @__PURE__ */ new Map();
async function resolveRuntimeCompiledArtifactsVersionedCacheKey(e) {
	let t = getRuntimeCompiledArtifactsCacheKey(e);
	if (e.kind !== `disk`) {
		let n = readBundledCompiledArtifacts();
		if (n === null) return t;
		let r = bundledKeys.get(n);
		if (r !== void 0) return r;
		let { key: i } = await resolveVersionedKey(e, t, void 0);
		return bundledKeys.set(n, i), i;
	}
	let n = await resolveCompileMetadataMtimeMs(e);
	if (n === void 0) return (await resolveVersionedKey(e, t, void 0)).key;
	let r = diskKeys.get(t);
	if (r?.mtimeMs === n) return r.key;
	let { key: i, loaded: a } = await resolveVersionedKey(e, t, n);
	return a && diskKeys.set(t, {
		key: i,
		mtimeMs: n
	}), i;
}
async function resolveVersionedKey(e, t, n) {
	let r = n === void 0 ? `` : `:mtime-${formatMtimeMsForCacheKey(n)}`;
	try {
		let n = (await loadCompileMetadata({ compiledArtifactsSource: e }))?.discovery.sourceGraphHash;
		return {
			key: n === void 0 || n.length === 0 ? `${t}${r}` : `${t}:${n}${r}`,
			loaded: !0
		};
	} catch (e) {
		if (e instanceof CompileMetadataVersionMismatchError) throw e;
		return {
			key: `${t}${r}`,
			loaded: !1
		};
	}
}
async function resolveCompileMetadataMtimeMs(e) {
	if (e.kind !== `disk`) return;
	let { stat: t } = await import(`node:fs/promises`);
	let { compileMetadataPath: n } = resolveRuntimeCompilerArtifactPaths(e.appRoot);
	try {
		return (await t(n)).mtimeMs;
	} catch {
		return;
	}
}
function formatMtimeMsForCacheKey(e) {
	return Math.floor(e).toString(36);
}
function owningSandboxDefinition(e) {
	return e.inheritance?.definition ?? e.definition;
}
function createRuntimeSandboxRegistry(e) {
	let t = e.sandbox;
	if (t.kind === `parent` && (e.workspaceResourceRoot.contentHash !== void 0 || e.workspaceResourceRoot.rootEntries.length > 0)) throw Error(`Sandbox "${t.logicalPath}" selects parent.sandbox but has managed workspace resources. Remove the child workspace or give the child its own sandbox.`);
	return { sandbox: {
		definition: t,
		workspaceResourceRoot: e.workspaceResourceRoot
	} };
}
function eveNamespaceReservation(e) {
	return e === `eve` || e.startsWith(`eve__`) ? `eve reserves the "eve" namespace for its built-in tools` : void 0;
}
const SUBAGENT_TOOL_INPUT_JSON_SCHEMA = serializeInputSchema(SUBAGENT_TOOL_INPUT_SCHEMA);
function createRuntimeSubagentRegistry(e) {
	let t = [];
	let n = /* @__PURE__ */ new Set();
	let r = [];
	let i = new RuntimeRegistry(`subagent`);
	let a = new Set(e.reservedToolNames ?? []);
	let o = new Set(e.disabledToolNames ?? []);
	let s = /* @__PURE__ */ new Map();
	for (let c of e.subagents) {
		let e = {
			logicalPath: c.logicalPath,
			sourceId: c.sourceId
		};
		if (s.has(c.nodeId)) throw new RuntimeRegistryError(`subagent`, `Found multiple runtime subagents mapped to node id "${c.nodeId}".`, {
			...e,
			entryName: c.name
		});
		let l;
		let u = c.kind === `subagent` ? c.dynamic : void 0;
		if (u === void 0) {
			let n = createPreparedRuntimeSubagentTool(c, SUBAGENT_TOOL_INPUT_JSON_SCHEMA);
			l = {
				definition: c,
				prepared: n
			}, i.register(c.name, l, {
				location: e,
				duplicateMessage: duplicateSubagentMessage(c.name)
			});
			let r = c.tool !== !1 && !o.has(c.name);
			let s = eveNamespaceReservation(c.name);
			if (s !== void 0) throw new RuntimeRegistryError(`subagent`, `Subagent "${c.logicalPath}" uses the reserved name "${c.name}". Rename its path; ${s}.`, {
				...e,
				entryName: c.name
			});
			if (r && a.has(c.name)) throw new RuntimeRegistryError(`subagent`, `Subagent "${c.name}" collides with another runtime-visible tool name.`, {
				...e,
				entryName: c.name
			});
			r && t.push(n);
		} else n.add(c.nodeId), r.push({
			...u,
			kind: `subagent`,
			logicalPath: c.logicalPath,
			name: c.name,
			nodeId: c.nodeId,
			sourceId: c.sourceId,
			sourceKind: `module`,
			tool: !o.has(c.name) && void 0
		}), l = { definition: c };
		s.set(c.nodeId, l);
	}
	return assertUniqueDynamicSubagentNames(r, i.asMap()), {
		dynamicNodeIds: n,
		dynamicResolvers: r,
		preparedTools: t,
		subagentsByName: i.asMap(),
		subagentsByNodeId: s
	};
}
function createPreparedRuntimeSubagentTool(e, t = SUBAGENT_TOOL_INPUT_JSON_SCHEMA) {
	if (e.description === void 0) throw Error(`Static subagent "${e.name}" is missing a description.`);
	return {
		behavior: {
			availability: [],
			handling: {
				kind: `dispatch`,
				target: e.kind === `remote` ? {
					kind: `remote-agent-call`,
					nodeId: e.nodeId,
					remoteAgentName: e.name
				} : {
					kind: `subagent-call`,
					nodeId: e.nodeId,
					subagentName: e.name
				}
			}
		},
		deferred: e.tool === `deferred` || void 0,
		description: e.description,
		inputSchema: t,
		kind: e.kind,
		logicalPath: e.logicalPath,
		name: e.name,
		nodeId: e.nodeId,
		sourceId: e.sourceId
	};
}
function duplicateSubagentMessage(e) {
	return `Found multiple subagents named "${e}". Subagent names must be unique at runtime.`;
}
function assertUniqueDynamicSubagentNames(e, t) {
	let n = new Set(t.keys());
	for (let { logicalPath: t, name: r, sourceId: i } of e) {
		if (n.has(r)) throw new RuntimeRegistryError(`subagent`, duplicateSubagentMessage(r), {
			entryName: r,
			logicalPath: t,
			sourceId: i
		});
		n.add(r);
	}
}
async function createRuntimeToolRegistry(e, t = {}) {
	let n = [];
	let r = new RuntimeRegistry(`tool`, t.reservedToolNames ?? []);
	for (let i of e.tools) {
		let e = await createPreparedRuntimeTool(i, t);
		r.register(i.name, {
			definition: i,
			prepared: e
		}, {
			location: {
				logicalPath: i.logicalPath,
				sourceId: i.sourceId
			},
			duplicateMessage: `Found multiple authored tools named "${i.name}". Tool names must be unique at runtime.`,
			reservedMessage: `Tool "${i.name}" collides with another runtime-visible tool name.`
		}), n.push(e);
	}
	return {
		preparedTools: n,
		toolsByName: r.asMap()
	};
}
function findRegisteredRuntimeTool(e, t) {
	return e.toolsByName.get(t) ?? null;
}
async function createPreparedRuntimeTool(e, t) {
	let n = e.behavior?.handling?.kind === `dispatch` && e.behavior.handling.action === `self-agent`;
	return {
		availableInSubagents: e.availableInSubagents,
		behavior: prepareToolBehavior(e.behavior, t.nodeId),
		deferred: e.deferred ?? (n && t.deferSelfAgent || void 0),
		description: e.description,
		inputSchema: serializeInputSchema(e.inputSchema),
		kind: `authored-tool`,
		logicalPath: e.logicalPath,
		name: e.name,
		owner: e.owner,
		outputSchema: serializeOutputSchema(e.outputSchema),
		rootOnly: n || void 0,
		sourceId: e.sourceId,
		...e.workflowProgram !== void 0 && { workflowProgram: e.workflowProgram }
	};
}
function prepareToolBehavior(e, t) {
	if (e === void 0) return;
	let n;
	if (e.handling?.kind === `dispatch`) {
		if (t === void 0) throw Error(`The self-agent tool requires a concrete runtime node id.`);
		n = {
			kind: `dispatch`,
			target: {
				kind: `self-agent-call`,
				nodeId: t,
				subagentName: "agent"
			}
		};
	} else n = e.handling?.kind === `workflow-tool` ? {
		kind: `dispatch`,
		target: {
			entryPoint: e.handling.entryPoint,
			kind: `workflow-tool-call`,
			workflowId: e.handling.workflowId
		}
	} : e.handling;
	return {
		availability: e.availability,
		handling: n
	};
}
function getResolvedRuntimeAgentNode(e, t = "__root__") {
	let n = e.nodesByNodeId.get(t);
	if (n === void 0) throw Error(`Missing runtime agent node "${t}" in resolved agent graph.`);
	return n;
}
function createAgentNodeBundle(e, t = "__root__") {
	let n = getResolvedRuntimeAgentNode(e, t);
	return {
		adapterRegistry: e.adapterRegistry,
		agentGraph: e,
		appRoot: e.appRoot,
		compiledArtifactsSource: e.compiledArtifactsSource,
		...e.extensionMounts !== void 0 && { extensionMounts: e.extensionMounts },
		graph: {
			nodesByNodeId: e.nodesByNodeId,
			root: n
		},
		...e.hostMetadata !== void 0 && { hostMetadata: e.hostMetadata },
		modelMetadata: e.modelMetadata,
		node: n,
		...t !== "__root__" && { nodeId: t },
		...e.prepareSandboxes !== void 0 && { prepareSandboxes: e.prepareSandboxes },
		resolvedAgent: n.agent,
		...e.sandboxPreparedArtifacts !== void 0 && { sandboxPreparedArtifacts: e.sandboxPreparedArtifacts },
		subagentRegistry: n.subagentRegistry,
		toolRegistry: n.toolRegistry,
		turnAgent: n.turnAgent
	};
}
function collectResolvedChannels(e) {
	let t = [];
	for (let n of e.nodesByNodeId.values()) t.push(...n.channels);
	return t;
}
async function assembleRuntimeAgentNode(e) {
	let t = await createRuntimeToolRegistry({ tools: e.agent.tools }, {
		deferSelfAgent: e.agent.config?.tool === `deferred`,
		nodeId: e.nodeId
	});
	let n = createRuntimeSandboxRegistry({
		sandbox: e.agent.sandbox,
		workspaceResourceRoot: e.agent.workspaceResourceRoot
	});
	let r = createRuntimeSubagentRegistry({
		disabledToolNames: e.disabledToolNames,
		reservedToolNames: t.preparedTools.map((e) => e.name),
		subagents: e.subagents
	});
	return {
		agent: e.agent,
		channels: e.agent.channels,
		nodeId: e.nodeId,
		sandboxRegistry: n,
		...e.sourceId !== void 0 && { sourceId: e.sourceId },
		subagentRegistry: r,
		toolRegistry: t,
		turnAgent: createResolvedRuntimeTurnAgent({
			agent: e.agent,
			id: e.agentId,
			nodeId: e.nodeId,
			tools: [...t.preparedTools, ...r.preparedTools]
		})
	};
}
function attachInheritedSandboxWorkspaceResources(e) {
	let t = e.toNodeId ?? ((e) => e);
	let n = e.wrapError ?? ((e) => Error(e));
	let resolveOwner = (r) => {
		let i = e.nodesByNodeId.get(t(r));
		if (i === void 0) throw n(`Missing parent runtime node "${r}".`, r);
		if (i.sandboxRegistry.sandbox.definition.kind !== `parent`) return i;
		let a = e.parentNodeIdByChildNodeId.get(r);
		if (a === void 0) throw n(`Inherited sandbox node "${r}" has no parent.`, r);
		return resolveOwner(a);
	};
	for (let [t, r] of e.nodesByNodeId) {
		if (r.sandboxRegistry.sandbox.definition.kind !== `parent`) continue;
		let i = r.sandboxRegistry.sandbox.definition.logicalPath;
		if (r.agent.definitions.some(({ kind: e }) => e === `skill`)) throw n(`Sandbox "${i}" selects parent.sandbox but agent node "${t}" defines dynamic skills. Remove the child dynamic skills or give the child its own sandbox.`, t);
		let a = e.parentNodeIdByChildNodeId.get(t);
		if (a === void 0) throw n(`Sandbox "${i}" selects parent.sandbox but agent node "${t}" has no parent. Only a declared subagent can share its parent's sandbox with defineParentSandbox(). Give this agent its own sandbox with defineSandbox() and an exported environment.`, t);
		let o = resolveOwner(a);
		r.sandboxRegistry.sandbox.inheritance = {
			definition: o.sandboxRegistry.sandbox.definition,
			nodeId: o.nodeId,
			workspaceResourceRoot: o.sandboxRegistry.sandbox.workspaceResourceRoot
		}, r.turnAgent.workspaceSpec = o.agent.workspaceSpec;
	}
}
const MODEL_METADATA_KIND = `eve-model-metadata`;
const catalogModelProviderSchema = Fc.object({
	provider: Fc.string().min(1),
	providerModelId: Fc.string().min(1),
	contextWindowTokens: Fc.number().int().nonnegative().optional(),
	maxOutputTokens: Fc.number().int().nonnegative().optional()
}).passthrough();
const catalogModelSchema = Fc.object({
	slug: Fc.string().min(1),
	providers: Fc.array(catalogModelProviderSchema).min(1)
}).passthrough();
Fc.object({
	models: Fc.array(catalogModelSchema),
	providerAliases: Fc.record(Fc.string(), Fc.string())
}).passthrough();
const modelMetadataSchema = Fc.object({
	fetchedAt: Fc.string().nullable(),
	kind: Fc.literal(MODEL_METADATA_KIND),
	models: Fc.array(Fc.object({
		slug: Fc.string().min(1),
		providers: Fc.array(Fc.object({
			contextWindowTokens: Fc.number().int().positive(),
			maxOutputTokens: Fc.number().int().positive().optional(),
			provider: Fc.string().min(1),
			providerModelId: Fc.string().min(1)
		}).strict()).min(1)
	}).strict()),
	providerAliases: Fc.record(Fc.string(), Fc.string()),
	version: Fc.literal(1)
}).strict();
function normalizeCatalogModelId(e) {
	return e.endsWith(`-thinking`) ? e.slice(0, -9) : e;
}
function findCatalogModelBySlug(e, t) {
	let n = e.find((e) => e.slug === t);
	if (n !== void 0) return n;
	let r = normalizeCatalogModelId(t);
	return r === t ? void 0 : e.find((e) => e.slug === r);
}
function lookupCatalogModelBySlug(e, t) {
	let n = findCatalogModelBySlug(e.models, t);
	if (n === void 0) return null;
	for (let e of n.providers) {
		let t = contextWindowOf(e);
		if (t !== null) return entryOf(n.slug, t, e);
	}
	return null;
}
const BUILTIN_PROVIDER_ALIASES = /* @__PURE__ */ new Map([
	[`amazon-bedrock`, `bedrock`],
	[`google.vertex`, `vertex`],
	[`googleVertex`, `vertex`]
]);
function lookupCatalogModelByProviderModelId(e, t, n) {
	let r = normalizeCatalogModelId(n);
	for (let n of resolveCatalogProviders(e, t)) for (let t of e.models) for (let e of t.providers) {
		let i = contextWindowOf(e);
		if (i !== null && e.provider === n && normalizeCatalogModelId(e.providerModelId) === r) return entryOf(t.slug, i, e);
	}
	return null;
}
function resolveCatalogProviders(e, t) {
	let [n = ``, r] = t.split(`.`);
	let alias = (t) => Object.hasOwn(e.providerAliases, t) ? e.providerAliases[t] : void 0;
	let i = r === void 0 ? void 0 : `${n}.${r}`;
	let a = alias(n);
	let o = [
		i === void 0 ? void 0 : alias(i) ?? BUILTIN_PROVIDER_ALIASES.get(i),
		a ?? BUILTIN_PROVIDER_ALIASES.get(n),
		a === void 0 ? n : void 0
	];
	return new Set(o.filter((e) => e !== void 0));
}
function contextWindowOf(e) {
	return e.contextWindowTokens === void 0 || e.contextWindowTokens <= 0 ? null : e.contextWindowTokens;
}
function maxOutputOf(e) {
	return e.maxOutputTokens === void 0 || e.maxOutputTokens <= 0 ? void 0 : e.maxOutputTokens;
}
function entryOf(e, t, n) {
	let r = maxOutputOf(n);
	return r === void 0 ? {
		contextWindowTokens: t,
		slug: e
	} : {
		contextWindowTokens: t,
		maxOutputTokens: r,
		slug: e
	};
}
async function loadModelMetadata(e) {
	if (e.kind === `memory`) return e.modelMetadata;
	if (e.kind === `bundled`) {
		let e = readBundledCompiledArtifacts()?.modelMetadata;
		if (e === void 0) throw Error("The bundled compiled artifacts have no model metadata. Rebuild with `eve build`.");
		return e;
	}
	let t = resolveRuntimeCompilerArtifactPaths(e.appRoot).modelMetadataPath;
	try {
		return modelMetadataSchema.parse(JSON.parse(await readFile(t, `utf8`)));
	} catch (e) {
		throw e instanceof Error && `code` in e && e.code === `ENOENT` ? Error(`The compiled artifacts have no model metadata at "${t}". Rebuild with \`eve build\`, or restart \`eve dev\`.`, { cause: e }) : e;
	}
}
const isCacheDisabled = process.env.EVE_DISABLE_AGENT_CACHE === `1`;
const nodeBundlesByFullBundle = /* @__PURE__ */ new WeakMap();
async function loadGraphAndMetadata(e) {
	if (e.kind === `memory`) return {
		graph: e.graph,
		hostMetadata: e.hostMetadata
	};
	if (e.kind === `bundled`) {
		let e = readBundledCompiledArtifacts();
		if (e?.graph !== void 0 && e.hostMetadata !== void 0) return {
			graph: e.graph,
			hostMetadata: e.hostMetadata
		};
	}
	let t = await loadBundledAgentEntry({ compiledArtifactsSource: e });
	return {
		graph: await t.buildGraph(),
		hostMetadata: t.hostMetadata
	};
}
async function loadFullBundle(e) {
	let { graph: t, hostMetadata: n } = await loadGraphAndMetadata(e);
	let r;
	return {
		adapterRegistry: createRuntimeAdapterRegistry({ channels: collectResolvedChannels(t) }),
		compiledArtifactsSource: e,
		extensionMounts: n.extensionMounts,
		graph: t,
		hostMetadata: n,
		modelMetadata: () => (r ??= loadModelMetadata(e).catch((e) => {
			throw r = void 0, e;
		}), r),
		resolvedAgent: t.root.agent,
		subagentRegistry: t.root.subagentRegistry,
		toolRegistry: t.root.toolRegistry,
		turnAgent: t.root.turnAgent
	};
}
async function getOrLoadFullBundle(e) {
	if (isCacheDisabled) return loadFullBundle(e);
	let t = getActiveRuntimeSession();
	let n = getRuntimeCompiledArtifactsCacheKey(e);
	let r = await resolveRuntimeCompiledArtifactsVersionedCacheKey(e);
	let i = t.bundleCacheKeyBySourceKey.get(n);
	i !== void 0 && i !== r && t.bundleCache.delete(i), t.bundleCacheKeyBySourceKey.set(n, r);
	let a = t.bundleCache.get(r);
	if (a !== void 0) return a;
	let o = loadFullBundle(e).catch((e) => {
		throw t.bundleCache.delete(r), t.bundleCacheKeyBySourceKey.get(n) === r && t.bundleCacheKeyBySourceKey.delete(n), e;
	});
	return t.bundleCache.set(r, o), o;
}
async function getCompiledRuntimeAgentBundle(e) {
	let t = await getOrLoadFullBundle(e.compiledArtifactsSource);
	if (e.nodeId === void 0) return t;
	let n = nodeBundlesByFullBundle.get(t);
	n === void 0 && (n = /* @__PURE__ */ new Map(), nodeBundlesByFullBundle.set(t, n));
	let r = n.get(e.nodeId);
	if (r !== void 0) return r;
	let i = getResolvedRuntimeAgentNode(t.graph, e.nodeId);
	let a = {
		...t,
		graph: {
			nodesByNodeId: t.graph.nodesByNodeId,
			root: i
		},
		nodeId: e.nodeId,
		resolvedAgent: i.agent,
		subagentRegistry: i.subagentRegistry,
		toolRegistry: i.toolRegistry,
		turnAgent: i.turnAgent
	};
	return n.set(e.nodeId, a), a;
}
export { ScheduleDispatcher, assembleRuntimeAgentNode, attachInheritedSandboxWorkspaceResources, bindChannelSessionOperations, createAgentNodeBundle, createBundledRuntimeCompiledArtifactsSource, createChannelOperations, createCrossChannelToFn, createDiskRuntimeCompiledArtifactsSource, createPreparedRuntimeSubagentTool, createScheduleCollectionPayload, deserializeRuntimeAdapter, eveNamespaceReservation, expectAgentToolExposure, expectBoolean, expectFunction, expectObjectRecord, expectOnlyKnownKeys, expectPositiveInteger, expectProviderOptions, expectString, findRegisteredRuntimeTool, formatCapabilityError, formatValidationError, getActiveRuntimeSession, getAuthoredModuleExport, getCompiledRuntimeAgentBundle, getOptionalStringRecordProperty, getRuntimeCompiledArtifactsCacheKey, getRuntimeCompiledArtifactsSandboxAppRoot, installBundledCompiledArtifacts, interopAuthoredModuleNamespace, isSubagentAdapterState, loadHostMetadata, lookupCatalogModelByProviderModelId, lookupCatalogModelBySlug, materializeAuthoredModuleExport, owningSandboxDefinition, projectScheduleRecord, readBundledCompiledArtifacts, relayedInteractionEvents, resolveRuntimeCompiledArtifactsVersionedCacheKey, resolveRuntimeCompilerArtifactPaths, scheduleDisplayName, startsNewAddress, toCrossChannelTargets, validateSchedulePayload };
