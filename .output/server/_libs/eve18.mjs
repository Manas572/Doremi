import { isNonEmptyString, isObject } from "./eve7.mjs";
import { contextScopeValue, withContextScopeValue } from "./eve17.mjs";
import { readStampedPackageVersion } from "./eve3.mjs";
import "./eve4.mjs";
import { readEnv } from "./eve16.mjs";
import { b } from "./eve19.mjs";
var CoreHostNotRegisteredError = class extends Error {
	port;
	constructor(e, t) {
		super(`CoreHost port "${e}" is not registered: ${t}`), this.name = `CoreHostNotRegisteredError`, this.port = e;
	}
};
function failClosed(e, t) {
	throw new CoreHostNotRegisteredError(e, t);
}
const DEFAULT_TELEMETRY = {
	packageUserAgent: () => `eve/${readStampedPackageVersion() ?? `0.0.0`}`,
	recordErrorOnActiveSpan: () => {}
};
const WEB_SEARCH_UNREGISTERED = `Provider-native web search tools require the full eve host or a registered webSearchProvider.`;
const ATTACHMENTS_UNREGISTERED = `Sandbox attachment staging requires the full eve host or an explicit HostPorts.attachments port.`;
const UNREGISTERED_ATTACHMENTS = {
	hydrateSandboxAttachments: () => failClosed(`attachments`, ATTACHMENTS_UNREGISTERED),
	moveToolResultFilesToUserMessages: () => failClosed(`attachments`, ATTACHMENTS_UNREGISTERED),
	stageAttachmentsToSandbox: () => failClosed(`attachments`, ATTACHMENTS_UNREGISTERED),
	stageHistoryAttachments: () => failClosed(`attachments`, ATTACHMENTS_UNREGISTERED),
	stageToolResultMedia: () => failClosed(`attachments`, ATTACHMENTS_UNREGISTERED)
};
const DEFAULT_CORE_HOST = {
	attachments: {
		hydrateSandboxAttachments: async (e) => [...e],
		moveToolResultFilesToUserMessages: (e) => [...e],
		stageAttachmentsToSandbox: async (e) => e,
		stageHistoryAttachments: async (e) => [...e],
		stageToolResultMedia: async (e) => [...e]
	},
	backgroundTasks: {
		appendTaskContext: async (e) => ({
			messages: [],
			session: e.session
		}),
		clearTaskResults: (e) => e,
		dispatchCalls: (e, t) => t.calls.length === 0 && (t.promoted?.length ?? 0) === 0 ? {
			requests: [],
			session: e
		} : failClosed(`backgroundTasks`, `Workflow task dispatch requires the full eve host.`),
		renderFinalOutputWhileWorkingError: (e) => `Background tasks are still running (${e.join(`, `)}).`,
		workingTaskIds: () => []
	},
	telemetry: DEFAULT_TELEMETRY,
	webSearchProvider: {
		resolveWebSearchBackend: () => failClosed(`webSearchProvider`, WEB_SEARCH_UNREGISTERED),
		resolveWebSearchProviderTool: () => failClosed(`webSearchProvider`, WEB_SEARCH_UNREGISTERED)
	}
};
const CORE_HOST_SCOPE = Symbol.for(`eve.core-host`);
let activeHost = {};
let resolvedHost = {
	...DEFAULT_CORE_HOST,
	attachments: UNREGISTERED_ATTACHMENTS
};
function resolveCoreHost(e) {
	return {
		attachments: e.attachments ?? DEFAULT_CORE_HOST.attachments,
		backgroundTasks: e.backgroundTasks ?? DEFAULT_CORE_HOST.backgroundTasks,
		telemetry: e.telemetry === void 0 ? DEFAULT_TELEMETRY : {
			packageUserAgent: e.telemetry.packageUserAgent ?? DEFAULT_TELEMETRY.packageUserAgent,
			recordErrorOnActiveSpan: e.telemetry.recordErrorOnActiveSpan
		},
		webSearchProvider: e.webSearchProvider ?? DEFAULT_CORE_HOST.webSearchProvider
	};
}
function registerCoreHost(e) {
	activeHost = {
		...activeHost,
		...e,
		...e.telemetry !== void 0 && { telemetry: {
			...activeHost.telemetry,
			...e.telemetry
		} }
	}, resolvedHost = {
		...resolveCoreHost(activeHost),
		...activeHost.attachments === void 0 && { attachments: UNREGISTERED_ATTACHMENTS }
	};
}
function withCoreHost(e, t) {
	return contextScopeValue(CORE_HOST_SCOPE)?.raw === e ? t() : withContextScopeValue(CORE_HOST_SCOPE, {
		raw: e,
		resolved: resolveCoreHost(e)
	}, t);
}
function coreHost() {
	return contextScopeValue(CORE_HOST_SCOPE)?.raw ?? activeHost;
}
function resolvedCoreHost() {
	return contextScopeValue(CORE_HOST_SCOPE)?.resolved ?? resolvedHost;
}
function coreAttachments() {
	return resolvedCoreHost().attachments;
}
const MAX_INSPECT_STRING_LENGTH = 8192;
const LEVEL_SEVERITY = {
	debug: 10,
	info: 20,
	warn: 30,
	error: 40
};
function createLogger(e) {
	return {
		debug(t, n) {
			write(`debug`, e, t, n);
		},
		info(t, n) {
			write(`info`, e, t, n);
		},
		warn(t, n) {
			write(`warn`, e, t, n);
		},
		error(t, n) {
			write(`error`, e, t, n), recordOnActiveSpan(t, n);
		}
	};
}
function logError(e, t, n, r) {
	let i = formatError(n);
	return e.error(t, {
		...r,
		error: i
	}), typeof i.errorId == `string` ? i.errorId : createErrorId();
}
function createErrorId() {
	return crypto.randomUUID();
}
function formatError(e, t) {
	let n = {
		errorId: t ?? createErrorId(),
		message: extractErrorMessage(e)
	};
	let r = extractErrorName(e);
	return r !== void 0 && (n.name = r), n.detail = inspectError(e), n;
}
function extractErrorName(e) {
	if (e instanceof Error) return e.name === `Error` ? void 0 : e.name;
	if (isObject(e) && isNonEmptyString(e.name) && e.name !== `Error`) return e.name;
}
function extractErrorMessage(e) {
	return isObject(e) && !(e instanceof Error) && typeof e.message == `string` ? e.message : b(e);
}
function formatErrorHint(e) {
	let t = isObject(e.details) ? e.details.name : void 0;
	let n = isNonEmptyString(t) ? t : void 0;
	let r = typeof e.message == `string` ? e.message.trim() : ``;
	return n && r.length > 0 ? ` (${n}: ${truncateForDisplay(r)})` : n ? ` (${n})` : r.length > 0 ? ` (${truncateForDisplay(r)})` : ``;
}
function truncateForDisplay(e, t = 160) {
	return e.length <= t ? e : `${e.slice(0, t - 1).trimEnd()}…`;
}
function resolveThreshold() {
	let e = readEnv(`EVE_LOG_LEVEL`)?.toLowerCase();
	return e === `debug` || e === `info` || e === `warn` || e === `error` ? LEVEL_SEVERITY[e] : LEVEL_SEVERITY.info;
}
function write(e, t, n, r) {
	if (LEVEL_SEVERITY[e] < resolveThreshold()) return;
	let a = e === `error` ? console.error : e === `warn` ? console.warn : console.log;
	let o = `[eve:${t}] ${n}`;
	r === void 0 ? a(o) : a(o, renderLogFields(r));
}
function renderLogFields(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) r !== void 0 && (t[n] = r instanceof Error ? formatError(r) : r);
	return t;
}
function recordOnActiveSpan(e, t) {
	resolvedCoreHost().telemetry.recordErrorOnActiveSpan(e, t);
}
function inspectError(e) {
	return truncate(formatDetail(e, 0, []), 16384);
}
function descriptorEntry(e, t, n = t) {
	let r = Object.getOwnPropertyDescriptor(e, t);
	if (r !== void 0) return r.get === void 0 ? r.set === void 0 ? [n, { value: r.value }] : [n, { raw: `[Setter]` }] : [n, { raw: r.set === void 0 ? `[Getter]` : `[Getter/Setter]` }];
}
function errorHeadline(e) {
	try {
		return String(e.stack ?? `${e.name}: ${e.message}`);
	} catch {
		return `[Error]`;
	}
}
function formatDetail(e, t, n) {
	if (typeof e == `string`) {
		let n = e.length > MAX_INSPECT_STRING_LENGTH ? `${e.slice(0, MAX_INSPECT_STRING_LENGTH)}…` : e;
		return t === 0 ? n : JSON.stringify(n);
	}
	if (typeof e == `bigint`) return `${e}n`;
	if (typeof e == `function`) return `[Function ${e.name || `(anonymous)`}]`;
	if (typeof e != `object` || !e) return String(e);
	if (n.includes(e)) return `[Circular]`;
	if (t > 10) return Array.isArray(e) ? `[Array]` : `[Object]`;
	let r = Array.isArray(e);
	let i = r ? e.slice(0, 100).map((e) => [``, { value: e }]) : Object.keys(e).flatMap((t) => {
		let n = descriptorEntry(e, t);
		return n === void 0 ? [] : [n];
	});
	if (e instanceof AggregateError) {
		let t = descriptorEntry(e, `errors`, `[errors]`);
		t !== void 0 && i.unshift(t);
	}
	if (e instanceof Error && `cause` in e) {
		let t = descriptorEntry(e, `cause`, `[cause]`);
		t !== void 0 && i.push(t);
	}
	let a = `  `.repeat(t + 1);
	let o = [...n, e];
	let s = i.map(([e, n]) => {
		let r = `raw` in n ? n.raw : formatDetail(n.value, t + 1, o);
		return `${a}${e && `${e}: `}${r}`;
	});
	r && e.length > 100 && s.push(`${a}... ${e.length - 100} more`);
	let c = e instanceof Error ? errorHeadline(e) : ``;
	let [l, u] = r ? [`[`, `]`] : [`{`, `}`];
	return s.length === 0 ? c || `${l}${u}` : `${c && `${c} `}${l}\n${s.join(`,
`)}\n${`  `.repeat(t)}${u}`;
}
function truncate(e, t) {
	let { read: n } = new TextEncoder().encodeInto(e, new Uint8Array(t));
	return n === e.length ? e : `${e.slice(0, n)}<…truncated>`;
}
export { coreAttachments, coreHost, createErrorId, createLogger, formatError, formatErrorHint, inspectError, logError, registerCoreHost, renderLogFields, resolvedCoreHost, withCoreHost };
