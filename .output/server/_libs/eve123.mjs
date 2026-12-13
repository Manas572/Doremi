import { isEveDevEnvironment } from "./eve2.mjs";
import { GATEWAY_RULES, registerSemanticErrorRules } from "./eve12.mjs";
import { contextScopeValue, withContextScopeValue } from "./eve17.mjs";
import { createLogger } from "./eve18.mjs";
import { expectAgentToolExposure, expectObjectRecord, expectOnlyKnownKeys } from "./eve29.mjs";
import { delegatedUsageFact, fact, runRequested, runSettledFacts, runStarted, runUsageRecorded, usageOf } from "./eve37.mjs";
import { getStandardSchemaProperties } from "./eve39.mjs";
import { commitOf, transition } from "./eve54.mjs";
import { createGateway } from "./@ai-sdk/gateway+[...].mjs";
import { developmentModelBrokerAvailable, readDevelopmentModelCredential, resolveGatewayModelCredential } from "./eve137.mjs";
function resolveApprovalPolicy(e) {
	return typeof e == `function` ? e : e.request;
}
function requestRun(e, t) {
	return commitOf([runRequested(e, t)]);
}
function startRun(e) {
	return commitOf([runStarted(e)]);
}
function retryRun(e) {
	let { usage: t, ...n } = e;
	return commitOf([fact(`model.retried`, n), ...t === void 0 ? [] : [runUsageRecorded(e.runId, t)]]);
}
function recordRunUsage(e, t) {
	return commitOf([runUsageRecorded(e, t)]);
}
function settleRun(e, t) {
	return commitOf([...t === void 0 ? [] : [fact(`content.completed`, t)], ...runSettledFacts(e)]);
}
function recordUsage$1(e) {
	return commitOf([fact(`usage.recorded`, {
		kind: e.kind,
		...e.callId !== void 0 && { owner: { callId: e.callId } },
		usage: e.usage
	})]);
}
function recordLateSpend(e) {
	return commitOf(e.map((e) => delegatedUsageFact(void 0, e)));
}
function taskSpend(e, t) {
	let n = t.settling.filter((e) => e.type === `call.settled`);
	let r = n.find((e) => e.data.callId === t.sourceCallId) ?? n[0];
	let i = r === void 0 ? {
		...delegatedUsageFact(void 0, t.spend),
		scope: { taskId: t.taskId }
	} : delegatedUsageFact(r.data.callId, t.spend);
	return transition({
		events: [i],
		turn: e.turn
	});
}
function lateTaskSpend(e, t) {
	return transition({
		events: t === void 0 ? [] : [delegatedUsageFact(void 0, t)],
		turn: e.turn
	});
}
const SINK = Symbol.for(`eve.usageSink`);
const USAGE_CALL_ID = Symbol.for(`eve.usageCallId`);
const USAGE_IN_EFFECT = Symbol.for(`eve.usageInEffect`);
const log = createLogger(`harness.usage-sink`);
async function withUsageSink(e, t) {
	let n = [];
	let r = await withContextScopeValue(SINK, {
		pending: n,
		publish: e
	}, t);
	return await Promise.all(n), r;
}
function withUsageCall(e, t) {
	return contextScopeValue(SINK) === void 0 ? t() : withContextScopeValue(USAGE_CALL_ID, e, t);
}
function withUsageInEffect(e) {
	return contextScopeValue(SINK) === void 0 ? e() : withContextScopeValue(USAGE_IN_EFFECT, !0, e);
}
async function recordUsage(e, t = {}) {
	let n = contextScopeValue(SINK);
	if (n === void 0) return;
	let r = contextScopeValue(USAGE_IN_EFFECT) === !0;
	let i = r ? void 0 : contextScopeValue(USAGE_CALL_ID);
	let a = usageOf(e);
	let o = n.publish(recordUsage$1({
		callId: i,
		kind: t.kind ?? `auxiliary`,
		usage: a
	}));
	if (!r) return await o;
	n.pending.push(o.catch((e) => log.error(`recording usage failed`, { error: e })));
}
const LOCAL_DATE_TIME_PARTS = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/u;
function validateScheduleTimezone(e) {
	let t = e.trim();
	if (t.length === 0 || t.length > 50 || /^[+-]/.test(t)) throw Error(`Schedule timezone must be a valid IANA timezone.`);
	try {
		return new Intl.DateTimeFormat(`en-US`, { timeZone: t }).resolvedOptions().timeZone;
	} catch {
		throw Error(`Invalid IANA timezone: ${t}`);
	}
}
function parseScheduleLocalDateTime(e, t = `UTC`) {
	let n = LOCAL_DATE_TIME_PARTS.exec(e);
	if (n === null) throw Error(`One-time schedule time ${JSON.stringify(e)} must be a local datetime in "YYYY-MM-DDTHH:mm" format without an offset.`);
	let [, r, i, a, o, s, c = `0`] = n;
	let l = Date.UTC(Number(r), Number(i) - 1, Number(a), Number(o), Number(s), Number(c));
	let u = [-864e5, 864e5].map((e) => l - timezoneOffset(l + e, t));
	let d = u.filter((e) => e + timezoneOffset(e, t) === l);
	return d.length > 0 ? Math.min(...d) : Math.max(...u);
}
function timezoneOffset(e, t) {
	let n = new Intl.DateTimeFormat(`en-US`, {
		timeZone: t,
		hourCycle: `h23`,
		year: `numeric`,
		month: `2-digit`,
		day: `2-digit`,
		hour: `2-digit`,
		minute: `2-digit`,
		second: `2-digit`
	}).formatToParts(e);
	let field = (e) => Number(n.find((t) => t.type === e)?.value);
	return Date.UTC(field(`year`), field(`month`) - 1, field(`day`), field(`hour`), field(`minute`), field(`second`)) - e;
}
registerSemanticErrorRules(GATEWAY_RULES);
function createLocalGateway() {
	if (!isEveDevEnvironment() || Reflect.get(globalThis, `AI_SDK_DEFAULT_PROVIDER`) != null) return;
	let e = process.env["EVE_MODEL_CONNECTION"];
	if (!developmentModelBrokerAvailable() && e !== `vercel` && e !== `vercel-cli` && e !== `ai-gateway-key` && e !== `ai-gateway-project`) return;
	let resolve = async (e, t) => await readDevelopmentModelCredential(`gateway`, e, t) ?? await resolveGatewayModelCredential(e);
	return createGateway({
		apiKey: `eve-local-credential`,
		fetch: async (e, t) => {
			let n = new Headers(t?.headers);
			let authenticate = (e) => {
				n.set(`authorization`, `Bearer ${e.token}`), n.delete("x-vercel-ai-gateway-team"), e.teamId && n.set("x-vercel-ai-gateway-team", e.teamId);
			};
			let r = await resolve(void 0, t?.signal);
			authenticate(r);
			let i = await fetch(e, {
				...t,
				headers: n
			});
			return i.status !== 401 || r.kind !== `oauth` || t?.body !== void 0 && t.body !== null && typeof t.body != `string` ? i : (await i.body?.cancel(), authenticate(await resolve(r.token, t?.signal)), fetch(e, {
				...t,
				headers: n
			}));
		}
	});
}
function localGatewayModel(e) {
	return createLocalGateway()?.languageModel(e);
}
function localGatewayDecisionModel(e) {
	return createLocalGateway()?.decisionModel(e);
}
const SCHEDULE_COLLECTION_DEFINITION_BRAND = Symbol.for(`eve:schedule-collection-definition`);
const SCHEDULE_COLLECTION_SOURCE = Symbol.for(`eve:schedule-collection-source`);
function stampScheduleCollectionSource(e, t) {
	let n = readScheduleCollectionSource(e);
	if (n !== void 0) {
		if (n.application !== t.application || n.collection !== t.collection || n.logicalPath !== t.logicalPath || n.sourceId !== t.sourceId) throw Error(`Schedule collection source identity does not match its compiled module.`);
	} else Object.defineProperty(e, SCHEDULE_COLLECTION_SOURCE, {
		configurable: !1,
		enumerable: !1,
		value: Object.freeze({ ...t })
	});
}
function readScheduleCollectionSource(e) {
	return Reflect.get(e, SCHEDULE_COLLECTION_SOURCE);
}
function isScheduleCollectionDefinition(e) {
	return typeof e == `object` && !!e && Reflect.get(e, SCHEDULE_COLLECTION_DEFINITION_BRAND) === !0;
}
const SCHEDULE_OPERATIONS = [
	`create`,
	`get`,
	`list`,
	`update`,
	`enable`,
	`disable`,
	`invoke`,
	`delete`
];
const PROVIDER_KEYS = [
	`kind`,
	`create`,
	`list`,
	`get`,
	`update`,
	`enable`,
	`disable`,
	`invoke`,
	`delete`,
	`validateExpression`
];
const PROVIDER_METHODS = PROVIDER_KEYS.filter((e) => e !== `kind` && e !== `validateExpression`);
const DEFINITION_KEYS = [
	`id`,
	`description`,
	`provider`,
	`scope`,
	`inputSchema`,
	`preparePayload`,
	`run`,
	`auth`,
	`events`,
	`tool`,
	`scopes`,
	`approval`
];
const SCHEDULE_COLLECTION_ID_PATTERN = /^(?=.{1,64}$)[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/u;
const SCHEDULE_SCOPE_NAME_PATTERN = /^[a-zA-Z0-9_-]{1,64}$/u;
function normalizeScheduleCollectionDefinition(e, t) {
	if (!isScheduleCollectionDefinition(e)) throw Error(t);
	let n = expectObjectRecord(e, t);
	if (expectOnlyKnownKeys(n, DEFINITION_KEYS, t), n.id !== void 0 && (typeof n.id != `string` || !SCHEDULE_COLLECTION_ID_PATTERN.test(n.id))) throw Error(`${t} "id" must be 1 to 64 ASCII letters, digits, underscores, and dashes, with "/" only between segments.`);
	if (n.description !== void 0 && (typeof n.description != `string` || n.description.trim() === ``)) throw Error(`${t} "description" must be a non-empty string when provided.`);
	let r = getStandardSchemaProperties(n.inputSchema);
	if (r === void 0) throw Error(`${t} "inputSchema" is required and must be a Standard Schema.`);
	if (typeof r.validate != `function`) throw Error(`${t} "inputSchema" must supply a Standard Schema validate function.`);
	if (n.preparePayload !== void 0 && typeof n.preparePayload != `function`) throw Error(`${t} "preparePayload" must be a function when provided.`);
	if (typeof n.run != `function`) throw Error(`${t} "run" is required and must be a function.`);
	if (n.scope !== void 0 && typeof n.scope != `function`) throw Error(`${t} "scope" must be a function when provided.`);
	if (typeof n.auth != `function`) throw Error(`${t} "auth" is required and must be a function that resolves the schedule creator to execution auth.`);
	if (n.events !== void 0) {
		let e = expectObjectRecord(n.events, `${t} "events" must be an object.`);
		expectOnlyKnownKeys(e, [`occurrence.dispatched`, `occurrence.failed`], `${t} "events"`);
		for (let [n, r] of Object.entries(e)) if (r !== void 0 && typeof r != `function`) throw Error(`${t} "events.${n}" must be a function.`);
	}
	let i = expectObjectRecord(n.provider, `${t} "provider" must be an object.`);
	if (expectOnlyKnownKeys(i, PROVIDER_KEYS, `${t} "provider"`), typeof i.kind != `string` || i.kind.trim() === ``) throw Error(`${t} provider.kind must be a non-empty string.`);
	for (let e of PROVIDER_METHODS) if (typeof i[e] != `function`) throw Error(`${t} provider.${e} must be a function.`);
	if (i.validateExpression !== void 0 && typeof i.validateExpression != `function`) throw Error(`${t} provider.validateExpression must be a function when provided.`);
	if (n.tool !== void 0 && expectAgentToolExposure(n.tool, t), n.scopes !== void 0) {
		if (n.scope !== void 0) throw Error(`${t} Set "scope" or "scopes", not both.`);
		let e = expectObjectRecord(n.scopes, `${t} "scopes" must be an object.`);
		if (Object.keys(e).length === 0) throw Error(`${t} "scopes" must declare at least one scope.`);
		for (let [r, i] of Object.entries(e)) {
			let e = `${t} "scopes.${r}"`;
			if (!SCHEDULE_SCOPE_NAME_PATTERN.test(r) || r === `__proto__`) throw Error(`${e} must be named with 1 to 64 ASCII letters, digits, underscores, and dashes.`);
			if (typeof i == `function`) continue;
			let a = expectObjectRecord(i, `${e} must be a scope resolver function or an object with "resolve".`);
			if (expectOnlyKnownKeys(a, [
				`description`,
				`id`,
				`resolve`,
				`preparePayload`,
				`run`,
				`approval`
			], e), typeof a.resolve != `function`) throw Error(`${e} "resolve" is required and must be a function.`);
			for (let t of [`preparePayload`, `run`]) if (a[t] !== void 0 && typeof a[t] != `function`) throw Error(`${e} "${t}" must be a function when provided.`);
			if (a.description !== void 0 && (typeof a.description != `string` || a.description.trim() === ``)) throw Error(`${e} "description" must be a non-empty string when provided.`);
			if (a.id !== void 0 && (typeof a.id != `string` || !SCHEDULE_COLLECTION_ID_PATTERN.test(a.id))) throw Error(`${e} "id" must be 1 to 64 ASCII letters, digits, underscores, and dashes, with "/" only between segments.`);
			if (a.approval !== void 0) {
				if (n.tool === !1) throw Error(`${t} "scopes.${r}.approval" cannot be configured when tool is false.`);
				expectApprovals(a.approval, t, `scopes.${r}.approval`);
			}
		}
	}
	if (n.tool === !1 && n.approval !== void 0) throw Error(`${t} "approval" cannot be configured when tool is false.`);
	return n.approval !== void 0 && expectApprovals(n.approval, t, `approval`), e;
}
function expectApprovals(e, t, n) {
	let r = expectObjectRecord(e, `${t} "${n}" must be an object.`);
	expectOnlyKnownKeys(r, SCHEDULE_OPERATIONS, `${t} "${n}"`);
	for (let [e, i] of Object.entries(r)) if (typeof i != `function` && (typeof i != `object` || !i || typeof Reflect.get(i, `request`) != `function` || Reflect.get(i, `response`) !== void 0 && typeof Reflect.get(i, `response`) != `function`)) throw Error(`${t} "${n}.${e}" must be an approval policy.`);
}
const built = /* @__PURE__ */ new WeakMap();
function namedScopeCollectionName(e, t, n) {
	return (typeof n == `function` ? void 0 : n.id) ?? `${e}/${t}`;
}
function namedScopeDefinition(e, t) {
	let n = e.scopes !== void 0 && Object.hasOwn(e.scopes, t) ? e.scopes[t] : void 0;
	if (n === void 0) throw Error(`Dynamic schedules definition has no scope "${t}". Its scopes are: ${Object.keys(e.scopes ?? {}).join(`, `) || `none`}.`);
	let r = built.get(e);
	r === void 0 && (r = /* @__PURE__ */ new Map(), built.set(e, r));
	let i = r.get(t);
	if (i !== void 0) return i;
	let a = typeof n == `function` ? { resolve: n } : n;
	let { scopes: o, id: s, ...c } = e;
	let l = a.preparePayload ?? c.preparePayload;
	let u = {
		...c,
		...a.run !== void 0 && { run: a.run },
		...a.approval !== void 0 && { approval: {
			...c.approval,
			...a.approval
		} },
		...l !== void 0 && { preparePayload: (e, n) => l(e, {
			...n,
			scopeName: t
		}) },
		scope: (e) => a.resolve({
			...e,
			scopeName: t
		})
	};
	return r.set(t, u), u;
}
const DISABLED_PRINCIPAL_TYPES = /* @__PURE__ */ new Set([`anonymous`, `runtime`]);
const PRINCIPAL_SCOPE_TRACKER = Symbol.for(`eve.principalScopeTracker`);
async function trackPrincipalScope(e) {
	let t = { used: !1 };
	return {
		value: await withContextScopeValue(PRINCIPAL_SCOPE_TRACKER, t, e),
		used: t.used
	};
}
function principalScope(e) {
	let t = e.current;
	if (t === null || DISABLED_PRINCIPAL_TYPES.has(t.principalType)) return null;
	let n = contextScopeValue(PRINCIPAL_SCOPE_TRACKER);
	return n !== void 0 && (n.used = !0), t.principalType === `local-dev` ? `local-dev` : JSON.stringify([
		t.principalType,
		t.authenticator,
		t.issuer ?? null,
		t.principalId
	]);
}
export { isScheduleCollectionDefinition, lateTaskSpend, localGatewayDecisionModel, localGatewayModel, namedScopeCollectionName, namedScopeDefinition, normalizeScheduleCollectionDefinition, parseScheduleLocalDateTime, principalScope, readScheduleCollectionSource, recordLateSpend, recordRunUsage, recordUsage, requestRun, resolveApprovalPolicy, retryRun, settleRun, stampScheduleCollectionSource, startRun, taskSpend, trackPrincipalScope, validateScheduleTimezone, withUsageCall, withUsageInEffect, withUsageSink };
