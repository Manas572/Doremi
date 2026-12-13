import { resolveInstrumentationEnvironment } from "./eve2.mjs";
import "./eve4.mjs";
import { resolveInstalledPackageInfo } from "./eve5.mjs";
import { eveGlobal } from "./eve6.mjs";
import { isNonEmptyString, isObject } from "./eve7.mjs";
import { activeTurn, interactionOwner, isOpen, openInteractions, openUnder, refOf, rowOf, subjectTurn } from "./eve8.mjs";
import { entryPointOf, isAgentTool, isTaskTool, renderFinalOutputWhileWorkingError, renderModelOutputText, renderTaskResults, renderTasksNote, splitTaskIdInput, startsTasks } from "./eve9.mjs";
import { isTaskControlTool } from "./eve10.mjs";
import { R, f, findBlockingWorkflowToolRun, getAdapterKind, readInstrumentationPrincipals, readRunningWork, readSessionSchedule, removeBlockingWorkflowToolRuns, snapshotValue, writeRunningWork } from "./eve11.mjs";
import { AuthKey, ChannelInstrumentationKey, ContextKey, HandleEventKey, InitiatorAuthKey, ParentSessionKey, ParentTraceContextKey, SandboxKey, ScheduleIdKey, SessionCallbackKey, SessionIdKey, SessionKey, SessionTitleKey, SessionTraceSeedKey, SteeredByKey, ToolChannelKey, ToolStubsKey, TurnDeliveryIdsKey, resolveKey } from "./eve13.mjs";
import { FACT_CATALOG, copyView, emptySessionView, foldReceivedEvent, isFactType, isKnownOutcome, isProgressType, isTerminalType } from "./eve14.mjs";
import { ContextContainer, contextScopeValue, contextStorage, loadContext, withContextScopeValue } from "./eve17.mjs";
import { coreHost, createLogger, inspectError, logError, registerCoreHost, renderLogFields, resolvedCoreHost } from "./eve18.mjs";
import { b } from "./eve19.mjs";
import { hasEphemeralClientContext, omitClientContext, preserveClientContext } from "./eve20.mjs";
import { readAnswerText } from "./eve21.mjs";
import { $, St, ut } from "./eve22.mjs";
import { normalizeChannelAudience, readForwardedTraceAssertion, resolveForwardedTraceSeed } from "./eve23.mjs";
import { parseJsonObject, parseJsonValue } from "./eve24.mjs";
import { deserializeUrlFilePart, isSerializedUrlFilePart, isUnresolvedFileData, readFileData } from "./eve25.mjs";
import { displayProperName } from "./eve26.mjs";
import { askedCall, openRequests, promptQueueHead } from "./eve27.mjs";
import { buildChannelContext, waiting } from "./eve28.mjs";
import { deserializeRuntimeAdapter, formatValidationError, getCompiledRuntimeAgentBundle, isSubagentAdapterState, loadHostMetadata } from "./eve29.mjs";
import { decodeSandboxRef, encodeSandboxRef, inlinesSandboxRefAsBytes, isSandboxRefUrl, verifyMediaType } from "./eve30.mjs";
import { Fc } from "./eve31.mjs";
import { encodeLineBytes, validateCustomDataPayload } from "./eve33.mjs";
import { contextStarted, controlAdmitted, defined, delegatedUsageFact, deliveryApplied, errorInfoOf, fact, isUsageReading, runSettledFacts, sessionEndedFacts, turnSettled, usageSince } from "./eve37.mjs";
import { defineJsonSchema } from "./eve39.mjs";
import { toError, toErrorMessage, walkCauseChain } from "./eve40.mjs";
import { appendMessage, coalesceTurnInputs, createFrameworkUserMessage, normalizeMessage } from "./eve44.mjs";
import { WARN_ONCE, defaultToolModelOutput } from "./eve45.mjs";
import { isVercelOidcIssuer } from "./eve46.mjs";
import { resolveAuthorizationCallbackUrl, settleEndingSignIns, stampChallengeDisplayName, stepSignInWaiter } from "./eve47.mjs";
import { hasPendingAuthorizationResult } from "./eve50.mjs";
import { authorizationPendingAsJsonObject, getAuthorizationResult, isAuthorizationPendingModelOutput, isAuthorizationSignal } from "./eve51.mjs";
import { ConversationContextKey, resolveConversationContext } from "./eve52.mjs";
import { buildCallbackContext } from "./eve53.mjs";
import { activeTurnId, addBatch, approvalHold, approvalOpened, batchApprovalAsks, batchForRequest, batchRunningTasks, commitOf, createBatch, inWorkPhase, interactionOpened, interactionSettled, isBatchComplete, isWorkApproved, ownOpenRequestIds, readHitlState, readTurnState, readyPhase, reduceWorkPhase, registerStreamLineChecker, renderBatchTranscript, responseAdmitted, responseSettled, responseSubmitted, saveTransition, setWorkPhase, settledPhase, shouldStopBatchOnCancel, shouldStopBatchOnFailure, signInInteractionId, signInOpened, storedProjection, transition, turnPosition, updateBatchWork, workApprovalAsk, workSignIns } from "./eve54.mjs";
import { resolveActiveAuthorizationChallenges, signInAttemptKey, supersededChallenges, withSignIns } from "./eve55.mjs";
import { DEFAULT_UPLOAD_POLICY, isMediaTypeAllowed } from "./eve56.mjs";
import { readMediaMetadata } from "./eve57.mjs";
import { requestPublicUrl } from "./eve59.mjs";
import { onSandboxLifecycle } from "./eve60.mjs";
import { activeTurnIdOf, nextChangeId, openRunOf } from "./eve61.mjs";
import { wrapLanguageModel } from "./ai.mjs";
import { jsonSchema } from "./@ai-sdk/gateway+[...].mjs";
import "./eve64.mjs";
import { forwardSessionFastPaths } from "./eve65.mjs";
import "./eve66.mjs";
import { closeUnder } from "./eve67.mjs";
import { basename, dirname, extname, posix } from "node:path";
import { createHash } from "node:crypto";
const EMPTY_TABLE = { tasks: [] };
function readTaskTable(e) {
	let t = readRunningWork(e).tasks;
	return t.length === 0 ? EMPTY_TABLE : { tasks: t.flatMap((e) => {
		let t = decodeTaskRecord(e);
		return t === void 0 ? [] : [t];
	}) };
}
function writeTaskTable(e, t) {
	return {
		...e,
		state: writeRunningWork(e.state, { tasks: pruneFinishedRecords(t.tasks) })
	};
}
function findTask(e, t) {
	return e.tasks.find((e) => e.id === t);
}
function isActiveTaskRun(e, t, n) {
	let r = findTask(e, t);
	return r?.cancelled !== !0 && r?.run?.runId === n;
}
function isCancelledTaskRun(e, t, n) {
	let r = findTask(e, t);
	return r?.cancelled === !0 && r.run?.runId === n;
}
function isTaskWorking(e) {
	return e.calls.length > 0;
}
function workingTasks(e) {
	return e.tasks.filter(isTaskWorking);
}
function unsettledResponseInteractionIds(e) {
	return new Set(Object.values(e.responses).filter((e) => e.status !== `settled`).map((e) => e.interactionId));
}
function waitsOnParentInteraction(e, t) {
	let n = t.request.signIn?.waitsOn;
	if (n === void 0) return !1;
	let r = e.interactions[n];
	return r !== void 0 && r.status === `open` && interactionOwner(e, r).taskId === void 0;
}
function tasksAwaitingPerson(e, t, n = /* @__PURE__ */ new Set()) {
	let r = unsettledResponseInteractionIds(e);
	let i = new Set(Object.values(e.responses).flatMap((t) => {
		let r = n.has(t.deliveryId) ? e.interactions[t.interactionId] : void 0;
		let i = r === void 0 ? void 0 : interactionOwner(e, r).taskId;
		return i === void 0 ? [] : [i];
	}));
	return workingTasks(t).filter((t) => t.kind === `agent` && !i.has(t.id) && openInteractions(e, { about: { taskId: t.id } }).some((t) => !waitsOnParentInteraction(e, t) && !r.has(t.interactionId)));
}
function retireIdleResumableTasks(e) {
	let t = [];
	let n = e.tasks.map((e) => {
		if (!isResumableTaskIdle(e)) return e;
		t.push({
			run: toRunAddress(e.run),
			taskId: e.id
		});
		let { held: n, ...r } = e;
		return {
			...r,
			cancelled: !0,
			resumable: !1
		};
	});
	return t.length === 0 ? {
		retired: t,
		table: e
	} : {
		retired: t,
		table: {
			...e,
			tasks: n
		}
	};
}
function idleTasks(e) {
	return e.tasks.filter(isResumableTaskIdle).slice(-10);
}
function isTaskAvailable(e, t) {
	return e !== void 0 && e.resumable && !e.cancelled && e.run !== void 0 && e.name === t;
}
function tasksWithResults(e) {
	return e.tasks.filter((e) => e.results.length > 0);
}
function liveRuns(e) {
	let t = readRunningWork(e);
	let n = [];
	if (Array.isArray(t?.calls)) for (let e of t.calls) isObject(e) && isObject(e.address) && isNonEmptyString(e.address.runId) && isNonEmptyString(e.address.hookToken) && n.push({
		hookToken: e.address.hookToken,
		runId: e.address.runId
	});
	return [...n, ...liveTaskRuns(readTaskTable(e))];
}
function liveTaskRuns(e) {
	return e.tasks.flatMap((e) => e.run === void 0 ? [] : [toRunAddress(e.run)]);
}
function createTask(e, t) {
	let n = createTaskId(e, t.name);
	let r = {
		calls: [{
			callId: t.callId,
			turnId: t.turnId
		}],
		id: n,
		kind: t.kind,
		name: t.name,
		results: [],
		resumable: t.resumable
	};
	return {
		table: {
			...e,
			tasks: [...e.tasks, r]
		},
		taskId: n
	};
}
function removeTask(e, t) {
	return {
		...e,
		tasks: e.tasks.filter((e) => e.id !== t)
	};
}
function recordTaskRun(e, t, n) {
	return updateTask(e, t, (e) => ({
		...e,
		run: {
			...n,
			started: !1
		}
	}));
}
function markTaskRunStarted(e, t, n) {
	let r = findTask(e, t);
	if (r?.run === void 0 || r.run.runId !== n || r.run.started) return { table: e };
	let i = {
		...r.run,
		started: !0
	};
	let a = updateTask(e, t, (e) => {
		let { held: t, ...n } = e;
		return {
			...n,
			run: i
		};
	});
	return r.held === void 0 ? { table: a } : {
		held: {
			commands: r.held,
			run: toRunAddress(i)
		},
		table: a
	};
}
function recordTaskCall(e, t, n) {
	let r = findTask(e, t);
	if (r?.run === void 0) return { table: e };
	let i = {
		call: n,
		kind: `call`
	};
	let a = r.run;
	let o = {
		callId: n.callId,
		turnId: n.turnId
	};
	let s = {
		...r,
		calls: [...r.calls, o]
	};
	a.started || (s = {
		...s,
		held: [...r.held ?? [], i]
	});
	let c = {
		...e,
		tasks: [...removeTask(e, t).tasks, s]
	};
	return a.started ? {
		send: {
			commands: [i],
			run: toRunAddress(a)
		},
		table: c
	} : { table: c };
}
function settleTaskCalls(e, t) {
	let n = new Set(t.callIds);
	let r = (findTask(e, t.taskId)?.calls ?? []).filter((e) => n.has(e.callId));
	if (r.length === 0) return {
		settled: r,
		table: e
	};
	let { outcome: i } = t;
	return {
		settled: r,
		table: updateTask(e, t.taskId, (e) => ({
			...e,
			calls: e.calls.filter((e) => !n.has(e.callId)),
			results: i.status === `cancelled` ? e.results : [...e.results, {
				...i,
				calls: r
			}]
		}))
	};
}
function settleRemainingTaskCalls(e, t, n) {
	return settleTaskCalls(e, {
		callIds: findTask(e, t)?.calls.map((e) => e.callId) ?? [],
		outcome: n,
		taskId: t
	});
}
function recordTaskRunUsage(e, t, n) {
	return updateTask(e, t, (e) => e.run === void 0 ? e : {
		...e,
		run: {
			...e.run,
			usage: n
		}
	});
}
function finishTaskRun(e, t, n) {
	return updateTask(e, t, (e) => {
		if (e.run?.runId !== n) return e;
		let { held: t, run: r, ...i } = e;
		return i;
	});
}
function cancelTask(e, t) {
	let n = findTask(e, t);
	if (n === void 0) return {
		settled: [],
		table: e
	};
	if (n.resumable && n.kind !== `agent`) return cancelResumableTask(e, n);
	let r = cancelledCalls(n);
	let i = n.run;
	let a = updateTask(e, t, (e) => ({
		...e,
		calls: [],
		cancelled: !0,
		held: void 0
	}));
	return i === void 0 || n.cancelled ? {
		settled: r,
		table: a
	} : {
		send: cancelCommand(i),
		settled: r,
		table: a
	};
}
function cancelResumableTask(e, t) {
	let n = t.run;
	if (n === void 0 || !isTaskWorking(t)) return {
		settled: [],
		table: e
	};
	let r = cancelledCalls(t);
	let i = updateTask(e, t.id, (e) => {
		let t = {
			...e,
			calls: []
		};
		return n.started ? t : {
			...t,
			held: [{ kind: `cancel` }]
		};
	});
	return n.started ? {
		send: cancelCommand(n),
		settled: r,
		table: i
	} : {
		settled: r,
		table: i
	};
}
function cancelCommand(e) {
	return {
		commands: [{ kind: `cancel` }],
		run: toRunAddress(e)
	};
}
function takeTaskResults(e) {
	let t = tasksWithResults(e);
	let n = e.tasks.map((e) => t.includes(e) ? {
		...e,
		results: []
	} : e);
	return {
		table: {
			...e,
			tasks: n
		},
		taken: t
	};
}
function updateTask(e, t, n) {
	return {
		...e,
		tasks: e.tasks.map((e) => e.id === t ? n(e) : e)
	};
}
function cancelledCalls(e) {
	return e.run === void 0 ? [] : e.calls;
}
function toRunAddress(e) {
	return {
		hookToken: e.hookToken,
		runId: e.runId
	};
}
function createTaskId(e, t) {
	for (;;) {
		let n = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(6));
		let r = `${t}-${Array.from(n, (e) => `0123456789abcdefghjkmnpqrstvwxyz`[e % 32]).join(``)}`;
		if (findTask(e, r) === void 0) return r;
	}
}
function isResumableTaskIdle(e) {
	return e.resumable && !e.cancelled && e.run !== void 0 && !isTaskWorking(e);
}
function isFinishedRecord(e) {
	return e.calls.length === 0 && e.results.length === 0 && e.run === void 0;
}
function pruneFinishedRecords(e) {
	let t = e.filter(isFinishedRecord);
	let n = t.length - 100;
	if (n <= 0) return e;
	let r = new Set(t.slice(0, n));
	return e.filter((e) => !r.has(e));
}
function decodeTaskRecord(e) {
	if (isTaskRecord(e)) return e;
	if (isObject(e) && isNonEmptyString(e.id) && isNonEmptyString(e.name)) return {
		calls: [],
		id: e.id,
		kind: e.kind === `agent` ? `agent` : `tool`,
		name: e.name,
		results: [{
			error: "The task's state could not be read.",
			status: `failed`
		}],
		resumable: !1
	};
}
function isTaskRecord(e) {
	return isObject(e) && isNonEmptyString(e.id) && isNonEmptyString(e.name) && (e.kind === `agent` || e.kind === `tool`) && typeof e.resumable == `boolean` && Array.isArray(e.calls) && Array.from(e.calls).every(isTaskCall) && Array.isArray(e.results) && Array.from(e.results).every(isTaskResult) && (e.run === void 0 || isTaskRun(e.run)) && (e.held === void 0 || Array.isArray(e.held) && Array.from(e.held).every(isTaskRunCommand));
}
function isTaskRunCommand(e) {
	return isObject(e) ? e.kind === `cancel` || e.kind === `call` && isObject(e.call) && isNonEmptyString(e.call.callId) : !1;
}
function isTaskResult(e) {
	return !isObject(e) || e.calls !== void 0 && (!Array.isArray(e.calls) || !Array.from(e.calls).every(isTaskCall)) ? !1 : e.status === `completed` ? `output` in e : e.status === `failed` && typeof e.error == `string`;
}
function isTaskRun(e) {
	return isObject(e) && isNonEmptyString(e.runId) && isNonEmptyString(e.hookToken) && typeof e.started == `boolean` && (e.usage === void 0 || isObject(e.usage));
}
function isTaskCall(e) {
	return isObject(e) && isNonEmptyString(e.callId) && typeof e.turnId == `string`;
}
function runtimeNodeId(e) {
	return e.nodeId ?? "__root__";
}
const held = eveGlobal(`eve.held-session-agents`, () => /* @__PURE__ */ new Map());
function resolveHeldSessionAgent(e) {
	let t = held.get(e)?.agent;
	if (t === void 0) throw Error(`No agent "${e}" is held in this process. A session of a held agent runs only where it is held: hold it (holdSessionAgent) before the session's steps do.`);
	return t;
}
const SessionAgentKey = new ContextKey("eve.sessionAgent");
function compiledBundleOf(e) {
	return e.get(SessionAgentKey)?.compiled;
}
function requireCompiledBundle(e) {
	let t = compiledBundleOf(e);
	if (t === void 0) throw Error(`This needs an agent compiled from files: the session's context has no compiled agent.`);
	return t;
}
function writeAgentReference(e) {
	switch (e.kind) {
		case `bundle`: return ["eve.bundle", {
			nodeId: e.nodeId,
			source: e.source
		}];
		case `runtime`: return ["eve.sessionAgent", e];
	}
}
function readAgentReference(e) {
	let t = e["eve.bundle"];
	return t === void 0 ? e["eve.sessionAgent"] : compiledReference(t);
}
function compiledReference(e) {
	return {
		kind: `bundle`,
		nodeId: e.nodeId,
		source: e.source
	};
}
async function compiledSessionAgent(e) {
	let { fromCompiledBundle: t } = await import("./_42.mjs");
	return t(e);
}
async function loadCompiledSessionAgent(e) {
	return await compiledSessionAgent(await getCompiledRuntimeAgentBundle(e));
}
const ChannelKey = new ContextKey("eve.channel", { codec: {
	serialize(e) {
		return {
			kind: getAdapterKind(e),
			state: e.state ? { ...e.state } : {}
		};
	},
	deserialize(e, t) {
		let n = t.get(SessionAgentKey);
		if (n === void 0) throw Error(`Cannot deserialize "eve.channel" before the session's agent: it must be present in context.`);
		return deserializeRuntimeAdapter(n.adapters, e);
	}
} });
async function resolveSessionAgent(e) {
	switch (e.kind) {
		case `bundle`: return await loadCompiledSessionAgent({
			compiledArtifactsSource: e.source,
			nodeId: e.nodeId
		});
		case `runtime`: return resolveHeldSessionAgent(e.id);
	}
}
function isAsyncIterable(e) {
	return typeof e == `object` && !!e && Symbol.asyncIterator in e && typeof e[Symbol.asyncIterator] == `function`;
}
function stubToolPath(e, t) {
	return e?.agentPath === void 0 ? t : `${e.agentPath}/${t}`;
}
function findStubTarget(e, t) {
	if (e !== void 0) return t = stubToolPath(e, t), e.rules.some((e) => e.tool === t) ? {
		scope: e,
		tool: t
	} : void 0;
}
function stubCallId(e, t, n) {
	return `${e}:${t}:${n}`;
}
var ToolOutputSerializationError = class extends TypeError {
	toolCallId;
	toolName;
	constructor(e) {
		super(formatToolOutputSerializationMessage(e)), this.name = `ToolOutputSerializationError`, this.toolCallId = e.toolCallId, this.toolName = e.toolName, e.cause !== void 0 && (this.cause = e.cause);
	}
};
function formatToolOutputSerializationMessage(e) {
	return `${e.toolCallId === void 0 ? `Tool "${e.toolName}"` : `Tool "${e.toolName}" call "${e.toolCallId}"`} ${e.boundary === `execute` ? `returned a non-JSON-serializable result` : e.boundary === `toModelOutput` ? `returned a non-JSON-serializable model output` : `produced a non-JSON-serializable action result`}.${e.cause instanceof Error && e.cause.message.length > 0 ? ` ${e.cause.message}` : ``}`;
}
function withToolOutputSerializationError(e, t) {
	try {
		return t();
	} catch (t) {
		throw t instanceof ToolOutputSerializationError ? t : new ToolOutputSerializationError({
			boundary: e.boundary,
			cause: t,
			toolCallId: e.toolCallId,
			toolName: e.toolName
		});
	}
}
function normalizeToolJsonOutput(e) {
	let t = e.output === void 0 ? null : e.output;
	return withToolOutputSerializationError(e, () => (parseJsonValue(t), t));
}
function toolModelOutputContext(e, t, n = {}) {
	let r = n.sandboxOutlivesCall ?? !0;
	return {
		callId: t,
		defaultModelOutput: defaultToolModelOutput,
		getSandbox: async () => r ? await loadContext().get(SandboxKey)?.get() ?? void 0 : void 0,
		toolName: e,
		[WARN_ONCE]: (t, n, r) => {
			let i = loadContext();
			let a = i.get(WarnedKey) ?? [];
			a.includes(t) || (i.set(WarnedKey, [...a, t]), log$3.warn(n, {
				toolName: e,
				...r
			}));
		}
	};
}
const log$3 = createLogger(`harness.tool-model-output`);
const WarnedKey = new ContextKey(`eve.toolModelOutput.warned`);
const CONTENT_FILE_WARN_BYTES = 3145728;
const UNSUPPORTED_FILE_DATA_TAGS = /* @__PURE__ */ new Set([`reference`, `text`]);
const toolModelOutputPartSchema = Fc.discriminatedUnion(`type`, [Fc.object({
	type: Fc.literal(`text`),
	text: Fc.string()
}), Fc.object({
	type: Fc.literal(`file`),
	data: Fc.discriminatedUnion(`type`, [Fc.object({
		type: Fc.literal(`data`),
		data: Fc.string()
	}), Fc.object({
		type: Fc.literal(`url`),
		url: Fc.string()
	})]),
	mediaType: Fc.string().min(1),
	filename: Fc.string().optional()
})]);
const toolModelOutputSchema = Fc.discriminatedUnion(`type`, [
	Fc.object({
		type: Fc.literal(`text`),
		value: Fc.string()
	}),
	Fc.object({
		type: Fc.literal(`error-text`),
		value: Fc.string()
	}),
	Fc.object({
		type: Fc.literal(`json`),
		value: Fc.unknown()
	}),
	Fc.object({
		type: Fc.literal(`content`),
		value: Fc.array(toolModelOutputPartSchema).min(1)
	})
]);
function normalizeToolModelOutput(e) {
	return withToolOutputSerializationError({
		boundary: `toModelOutput`,
		toolCallId: e.toolCallId,
		toolName: e.toolName
	}, () => {
		assertSupportedFilePartData(e.output);
		let t = toolModelOutputSchema.safeParse(e.output);
		if (!t.success) throw TypeError(formatValidationError(t.error));
		let n = t.data;
		return n.type === `json` ? {
			type: `json`,
			value: normalizeToolJsonOutput({
				boundary: `toModelOutput`,
				output: n.value,
				toolCallId: e.toolCallId,
				toolName: e.toolName
			})
		} : n.type === `content` ? {
			type: `content`,
			value: n.value.map((t) => normalizeContentPart(t, e.toolName))
		} : n;
	});
}
function normalizeContentPart(e, t) {
	return e.type === `text` ? e : e.data.type === `data` ? (warnOversizedFilePayload(e.data.data, e.mediaType, t), {
		...e,
		data: e.data
	}) : {
		...e,
		data: {
			type: `url`,
			url: parseFileUrl(e.data.url)
		}
	};
}
function parseFileUrl(e) {
	let t = URL.canParse(e) ? new URL(e) : void 0;
	if (t?.protocol !== `https:`) {
		let e = t === void 0 ? `a value that is not a URL` : `a ${t.protocol} URL`;
		throw TypeError(`Expected file content part url to be an https: URL, received ${e}.`);
	}
	return t;
}
function assertSupportedFilePartData(e) {
	if (typeof e != `object` || !e) return;
	let t = e;
	if (t.type === `content` && Array.isArray(t.value)) for (let e of t.value) {
		if (typeof e != `object` || !e) continue;
		let t = e;
		if (t.type !== `file`) continue;
		let n = t.data;
		let r = typeof n == `object` && n ? n.data : void 0;
		if (isBinaryPayload(n) || isBinaryPayload(r)) throw TypeError(`Expected file content part data to be a base64 string, received raw bytes. Base64-encode binary payloads before returning them from toModelOutput.`);
		let i = typeof n == `object` && n ? n.type : void 0;
		if (typeof i == `string` && UNSUPPORTED_FILE_DATA_TAGS.has(i)) throw TypeError(`File content part data tag "${i}" is not supported yet; use { type: "data" } with a base64 string or { type: "url" } with an https: URL.`);
	}
}
function warnOversizedFilePayload(e, t, n) {
	let r = Math.floor(e.length * 3 / 4);
	r <= CONTENT_FILE_WARN_BYTES || log$3.warn(`content-part file payload exceeds the inline size guideline — it is persisted in history and re-sent on every subsequent model call`, {
		estimatedBytes: r,
		mediaType: t,
		toolName: n,
		warnBytes: CONTENT_FILE_WARN_BYTES
	});
}
function isBinaryPayload(e) {
	return e instanceof Uint8Array || e instanceof ArrayBuffer;
}
const ToolStubPlaybackKey = new ContextKey(`eve.toolStubPlayback`);
function toolStubOutput(e) {
	if (e.throw !== void 0) {
		let t = Error(e.throw.message);
		throw t.name = e.throw.name ?? `Error`, t;
	}
	return e.response;
}
const stubWrappedTools = /* @__PURE__ */ new WeakSet();
const observedStubErrors = /* @__PURE__ */ new WeakSet();
function withToolStub(e) {
	if (stubWrappedTools.has(e)) return e;
	let t = e.execute;
	let n = e.toModelOutput;
	if (t === void 0 && n === void 0) return e;
	let r = {
		...e,
		...t !== void 0 && { execute: (n, r) => executeWithToolStub(e.name, n, r, () => t(n, r)) },
		...n !== void 0 && { toModelOutput: (t, r) => observeToolOutput(e.name, [{ callId: r.callId }], async () => {
			let i = await n(t, r);
			return normalizeToolModelOutput({
				output: i,
				toolCallId: r.callId,
				toolName: e.name
			}), i;
		}) }
	};
	return stubWrappedTools.add(r), r;
}
function executeWithToolStub(e, t, n, r) {
	let i = contextStubCall(e, t, n.toolCallId);
	return i === void 0 ? r() : executeStubbedTool(i.playback, i.call, n, r);
}
async function* executeStubbedTool(e, t, n, r) {
	n.abortSignal?.throwIfAborted();
	let i = await e.call(t);
	if (i.kind === `error`) throw Error(i.error);
	if (i.kind === `stub`) {
		yield toolStubOutput(i.outcome);
		return;
	}
	let a = await r();
	isAsyncIterable(a) ? yield* a : yield a;
}
function contextStubCall(e, t, n) {
	let r = contextStorage.getStore();
	if (r === void 0) return;
	let i = findStubTarget(r.get(ToolStubsKey), e);
	if (i === void 0) return;
	let a = r.require(SessionKey);
	return {
		playback: r.require(ToolStubPlaybackKey),
		call: {
			tool: i.tool,
			input: t,
			callId: stubCallId(a.sessionId, a.turn.id, n)
		}
	};
}
async function recordToolStubFailure(e, t, n) {
	let r = contextStorage.getStore();
	let i = r?.get(ToolStubsKey);
	if (i === void 0 || t === void 0 || findStubTarget(i, e) === void 0) return;
	let a = r.require(SessionKey);
	await r.require(ToolStubPlaybackKey).fail(stubCallId(a.sessionId, n ?? a.turn.id, t), `Stubbed tool "${e}" failed during output processing.`);
}
async function observeToolOutput(e, t, n, r) {
	try {
		return await n();
	} catch (n) {
		if (!(typeof n == `object` && n && observedStubErrors.has(n))) {
			typeof n == `object` && n && observedStubErrors.add(n);
			try {
				for (let n of t) await recordToolStubFailure(e, n.callId, n.turnId);
			} catch (e) {
				throw AggregateError([n, e], `Tool output processing and failure reporting failed.`, { cause: n });
			}
		}
		if (r !== void 0) return r(n);
		throw n;
	}
}
const taskCancelTool = {
	frameworkTool: !0,
	description: "Stop a task's current work (any already-finished result still arrives). Ends agent/one-shot tasks; resumable tasks stay callable by taskId.",
	frameworkAction: `task-cancel`,
	inputSchema: defineJsonSchema({
		type: `object`,
		properties: { taskId: {
			type: `string`,
			minLength: 1,
			description: "Task id to stop, from its \"Started task\" receipt or [Tasks] note."
		} },
		required: [`taskId`],
		additionalProperties: !1
	}),
	name: "eve__task_cancel"
};
const taskWaitTool = {
	frameworkTool: !0,
	description: "Wait silently until a running task produces a <task_result>, a new message arrives, or timeoutSeconds pass (never stops a task). Call sparingly—only when withholding a reply while waiting; otherwise reply now and results still arrive automatically.",
	frameworkAction: `task-wait`,
	inputSchema: defineJsonSchema({
		type: `object`,
		properties: { timeoutSeconds: {
			type: `integer`,
			minimum: 1,
			description: "Optional max wait in seconds (default 1800, no upper limit). Omit unless waiting >30m; don't poll with short timeouts."
		} },
		additionalProperties: !1
	}),
	name: "eve__task_wait"
};
function withTaskTools(e) {
	return new Map([
		...e,
		["eve__task_wait", taskWaitTool],
		["eve__task_cancel", taskCancelTool]
	]);
}
function commitCallEntry(e, t) {
	let n = entryPointOf(t.definition);
	switch (n) {
		case `execute`: return {
			entry: { entryPoint: n },
			input: t.input,
			session: e
		};
		case `task`: return commitTask(e, t, n, t.input);
		case `serve`: {
			let { input: r, taskId: i } = splitTaskIdInput(t.input);
			return i === void 0 ? commitTask(e, t, n, r) : {
				entry: {
					entryPoint: `receive`,
					taskId: i
				},
				input: r,
				session: e
			};
		}
	}
}
function commitTask(e, t, n, r) {
	let i = createTask(readTaskTable(e.state), {
		callId: t.callId,
		kind: isAgentTool(t.definition) ? `agent` : `tool`,
		name: t.toolName,
		resumable: n === `serve`,
		turnId: t.turnId
	});
	return {
		entry: {
			entryPoint: n,
			taskId: i.taskId
		},
		input: r,
		session: writeTaskTable(e, i.table)
	};
}
function workingTaskIds(e) {
	return workingTasks(readTaskTable(e.state)).map((e) => e.id);
}
async function appendTaskContext(e) {
	let t = [];
	let n = await deliverTaskResults(e);
	n.message !== void 0 && t.push(createFrameworkUserMessage(`task.result`, n.message));
	let r = resolveTasksNote({
		messages: [...e.messages, ...t],
		session: n.session
	});
	return r !== void 0 && t.push(createFrameworkUserMessage(`context.state`, r)), {
		messages: t,
		session: n.session
	};
}
async function deliverTaskResults(e) {
	let { table: t, taken: n } = takeTaskResults(readTaskTable(e.session.state));
	if (n.length === 0) return { session: e.session };
	let r = typeof e.tools == `function` ? await e.tools() : e.tools;
	let i = [];
	for (let t of n) for (let n of t.results) i.push(await toResultBlock(t, n, r.get(t.name), e.outputContext));
	return {
		message: renderTaskResults(i),
		session: writeTaskTable(e.session, t)
	};
}
async function toResultBlock(e, t, n, r) {
	let i = {
		taskId: e.id,
		tool: e.name
	};
	return t.status === `failed` ? {
		...i,
		body: t.error,
		status: `failed`
	} : {
		...i,
		body: await projectOutput(e, t, n, r),
		status: `completed`
	};
}
async function projectOutput({ id: e, name: t }, n, r, i) {
	if (r?.toModelOutput === void 0) return renderModelOutputText(n.output);
	let a = n.calls?.[0]?.callId ?? e;
	return await observeToolOutput(t, n.calls ?? [], async () => renderModelOutputText(await r.toModelOutput(snapshotValue(n.output), i(t, a))), () => renderModelOutputText(n.output));
}
function resolveTasksNote(e) {
	let t = readTaskTable(e.session.state);
	let n = workingTasks(t).map(toListedTask);
	let r = idleTasks(t).map(toListedTask);
	let i = e.messages.findLast(isTasksNote);
	if (i === void 0 && n.length === 0 && r.length === 0) return;
	let a = renderTasksNote({
		idle: r,
		working: n
	});
	return i?.content === a ? void 0 : a;
}
function toListedTask(e) {
	return {
		id: e.id,
		tool: e.name
	};
}
function isTasksNote(e) {
	return e.role === `user` && typeof e.content == `string` && e.content.startsWith("[Tasks]");
}
function readTurnAuthority(e = contextStorage.getStore()) {
	return {
		current: e?.get(AuthKey) ?? null,
		deliveryIds: e?.get(TurnDeliveryIdsKey) ?? [],
		initiator: e?.get(InitiatorAuthKey) ?? null,
		steeredBy: e?.get(SteeredByKey) ?? []
	};
}
function isTurnSteered(e = contextStorage.getStore()) {
	return (e?.get(SteeredByKey) ?? []).length > 0;
}
function sessionAuthSummary(e, t = {}) {
	let n = readTurnAuthority(e);
	let r = t.fallbackInitiatorToCurrent === !0 ? n.initiator ?? n.current : n.initiator;
	return {
		current: n.current,
		initiator: r,
		...n.steeredBy.length > 0 && { steeredBy: n.steeredBy }
	};
}
function clearTurnSteeredBy(e) {
	e.delete(SteeredByKey);
}
const MODEL_CALL = Symbol.for(`eve.modelCall`);
function withModelCall(e) {
	return withContextScopeValue(MODEL_CALL, !0, e);
}
function isInModelCallScope() {
	return contextScopeValue(MODEL_CALL) === !0;
}
var ScopedAuthorizationRequiredError = class extends Error {
	scoped;
	justAuthorized;
	constructor(e, t, n) {
		super(`Authorization required.`, { cause: n }), this.name = `ScopedAuthorizationRequiredError`, this.scoped = e, this.justAuthorized = t;
	}
};
function isScopedAuthorizationRequiredError(e) {
	return e instanceof Error && e.name === `ScopedAuthorizationRequiredError`;
}
function isConnectionAuthorizationFailedError(e) {
	return e instanceof Error && e.name === `ConnectionAuthorizationFailedError`;
}
var ConnectionAuthorizationRequiredError = class extends Error {
	connectionName;
	constructor(e, t) {
		super(t?.message ?? `Connection "${e}" requires authorization.`), this.name = `ConnectionAuthorizationRequiredError`, this.connectionName = e;
	}
};
var ConnectionAuthorizationFailedError = class extends Error {
	connectionName;
	reason;
	retryable;
	constructor(e, t) {
		super(t?.message ?? `Connection "${e}" authorization failed.`), this.name = `ConnectionAuthorizationFailedError`, this.connectionName = e, this.reason = t?.reason, this.retryable = t?.retryable ?? !0;
	}
};
function isConnectionAuthorizationRequiredError(e) {
	return e instanceof Error && e.name === `ConnectionAuthorizationRequiredError`;
}
function steeredModelCall(e = contextStorage.getStore()) {
	return isInModelCallScope() && isTurnSteered(e);
}
function turnSteeredMessage(e) {
	return `Another person's message joined this turn after its caller last spoke, so ${e} can't use the caller's identity. Ask the caller to confirm in this conversation, then try again.`;
}
function holdCallerIdentity(e, t, n = `connection "${e}"`) {
	if (steeredModelCall(t)) throw new ConnectionAuthorizationFailedError(e, {
		message: turnSteeredMessage(n),
		reason: `turn_steered`,
		retryable: !1
	});
}
function principalKey(e) {
	return e.type === `app` ? `app` : JSON.stringify([
		`user`,
		e.issuer ?? null,
		e.id
	]);
}
function resolveConnectionPrincipal(e, t, n = contextStorage.getStore()) {
	return t.principalType === `user` && holdCallerIdentity(e, n), resolveConnectionPrincipalFromAuth(e, t, n?.get(AuthKey), n);
}
function resolveConnectionPrincipalFromAuth(e, t, n, r) {
	if (t.principalType === `app`) return { type: `app` };
	if (n == null || n.principalType !== `user`) throw new ConnectionAuthorizationFailedError(e, {
		message: buildUserPrincipalRequiredMessage(e, t, r, n),
		reason: `principal_required`,
		retryable: !1
	});
	return t.vercelConnect !== void 0 && isVercelDevelopmentUser(n) ? {
		attributes: n.attributes,
		id: n.subject ?? n.principalId,
		type: `user`
	} : {
		attributes: n.attributes,
		id: n.principalId,
		issuer: n.issuer ?? n.authenticator,
		type: `user`
	};
}
function isVercelDevelopmentUser(e) {
	return e.authenticator === `oidc` && isVercelOidcIssuer(e.issuer) && e.attributes.environment === `development` && e.subject === e.attributes.user_id;
}
function buildUserPrincipalRequiredMessage(e, t, n, r) {
	let i;
	return i = n === void 0 ? `it was invoked outside an eve context, so no authenticated user can be resolved.` : r == null ? `the active session has no authenticated user.` : t.vercelConnect !== void 0 && r.authenticator === `local-dev` ? `the local request fell back to local development access instead of authenticating a Vercel user. Ensure this directory is linked and the Vercel CLI can mint a Vercel OIDC token, then retry.` : `the active session is scoped to "${r.principalType}", not an authenticated user.`, `Connection "${e}" is user-scoped, but ${i} User-scoped connections require route auth that resolves an authenticated user. If this connection should use credentials shared by the agent instead, configure it as an app-scoped connection.`;
}
const ConnectionAuthorizationTokensKey = new ContextKey(`eve.connectionAuthorizationTokens`);
function readCachedToken(e, t, n) {
	let r = e.get(ConnectionAuthorizationTokensKey)?.[t]?.[n];
	if (r !== void 0 && !(r.expiresAt !== void 0 && r.expiresAt <= Date.now())) return r;
}
function writeCachedToken(e, t, n, r) {
	let i = e.get(ConnectionAuthorizationTokensKey) ?? {};
	let a = i[t] ?? {};
	asContainer(e).setVirtualContext(ConnectionAuthorizationTokensKey, {
		...i,
		[t]: {
			...a,
			[n]: r
		}
	});
}
function evictCachedToken(e, t, n) {
	let r = e.get(ConnectionAuthorizationTokensKey);
	let i = r?.[t];
	if (r === void 0 || i === void 0 || i[n] === void 0) return;
	let { [n]: a, ...o } = i;
	asContainer(e).setVirtualContext(ConnectionAuthorizationTokensKey, {
		...r,
		[t]: o
	});
}
function asContainer(e) {
	return e;
}
function supportsInteractiveAuthorization(e) {
	return e?.startAuthorization !== void 0;
}
const ConnectionAuthorizationInFlightTokensKey = new ContextKey(`eve.connectionAuthorizationInFlightTokens`);
function inFlightTokenMap(e) {
	let t = e.get(ConnectionAuthorizationInFlightTokensKey);
	if (t !== void 0) return t;
	let n = /* @__PURE__ */ new Map();
	return e.setVirtualContext(ConnectionAuthorizationInFlightTokensKey, n), n;
}
function inFlightTokenKey(e, t) {
	return `${e}\0${t}`;
}
const scopedCompletions = /* @__PURE__ */ new WeakMap();
function createAuthorizationExecution(e = {}) {
	let t = /* @__PURE__ */ new Set();
	async function complete(n, r) {
		let i = n.instanceId ?? n.scope;
		!t.has(i) && await (e.completeAuthorization ?? completeScopedAuthorization)(n, r) && t.add(i);
	}
	function requireAuth(e, n) {
		throw new ScopedAuthorizationRequiredError(e, t.has(e.instanceId ?? e.scope), n);
	}
	return {
		complete,
		isJustAuthorized(e) {
			return t.has(e.instanceId ?? e.scope);
		},
		async getToken(e) {
			await complete(e);
			try {
				return await resolveScopedToken(e);
			} catch (t) {
				if (!isConnectionAuthorizationRequiredError(t)) throw t;
				return requireAuth(e, t);
			}
		},
		async getResponderToken(e) {
			try {
				return await resolveScopedToken(e);
			} catch (t) {
				throw isConnectionAuthorizationRequiredError(t) ? new ConnectionAuthorizationFailedError(e.scope, {
					message: `The approver of "${e.scope}" has no token for this provider, and an approved call doesn't start a sign-in.`,
					reason: `approver_authorization_required`,
					retryable: !1
				}) : t;
			}
		},
		requireAuth,
		async handleError(e, n) {
			return n !== void 0 && isConnectionAuthorizationRequiredError(e) ? await handleAuthorizationError(new ScopedAuthorizationRequiredError(n, t.has(n.instanceId ?? n.scope), e), { evictToken: !1 }) : await handleAuthorizationError(e);
		},
		run: executeWithAuthorization
	};
}
async function handleAuthorizationError(e, t = { evictToken: !0 }) {
	if (!isScopedAuthorizationRequiredError(e)) throw e;
	let { scoped: n } = e;
	if (e.justAuthorized) throw new ConnectionAuthorizationFailedError(n.scope, {
		message: `Authorization for "${n.scope}" failed: the service rejected the token immediately after authorization.`,
		reason: `token_rejected_after_authorization`,
		retryable: !1
	});
	let r = contextStorage.getStore();
	if (r !== void 0 && readSessionSchedule(r) !== void 0 && supportsInteractiveAuthorization(n.authorization)) throw new ConnectionAuthorizationFailedError(n.scope, {
		message: `Sign-in to "${n.scope}" isn't asked for in a scheduled run. Tell the user this action needs ${n.scope} access, and that they can sign in by asking for it in a conversation.`,
		reason: `sign_in_unavailable`,
		retryable: !1
	});
	let [{ liveProjection: i }, { terminalSignInFailure: a }] = await Promise.all([import("./_9.mjs"), import("./_5.mjs")]);
	let o = i();
	let s = o === void 0 ? void 0 : a(o, {
		grant: n.authorization.vercelConnect?.connector,
		name: n.scope,
		principal: resolveScopedPrincipal(n)
	});
	if (s !== void 0 && s.outcome !== `failed`) throw new ConnectionAuthorizationFailedError(n.scope, {
		message: `Sign-in to "${n.scope}" ended without being completed in this turn, so it won't be asked for again. Tell the user this action needs ${n.scope} access, and that they can ask for it again to sign in.`,
		reason: `sign_in_cancelled`,
		retryable: !1
	});
	if (s !== void 0) throw new ConnectionAuthorizationFailedError(n.scope, {
		message: `Authorization for "${n.scope}" already failed in this turn and can't be retried${s.reason === void 0 ? `.` : `: ${s.reason}`}`,
		...s.reason !== void 0 && { reason: s.reason },
		retryable: !1
	});
	t.evictToken && await evictScopedToken(n);
	let c = await startScopedAuthorization(n);
	if (c !== void 0) return c;
	throw supportsInteractiveAuthorization(n.authorization) ? new ConnectionAuthorizationFailedError(n.scope, {
		message: `Authorization for "${n.scope}" requires sign-in, but no authorization callback URL could be minted for this run (missing session context).`,
		reason: `authorization_callback_unavailable`,
		retryable: !1
	}) : e.cause ?? new ConnectionAuthorizationRequiredError(n.scope);
}
function executeWithAuthorization(e) {
	try {
		let t = e();
		return isAsyncIterable(t) ? handleIterable(t) : Promise.resolve(t).catch(handleAuthorizationError);
	} catch (e) {
		return handleAuthorizationError(e);
	}
}
async function* handleIterable(e) {
	try {
		for await (let t of e) yield t;
	} catch (e) {
		yield await handleAuthorizationError(e);
	}
}
async function resolveScopedToken(e) {
	let { scope: t, authorization: n, connection: r } = e;
	let i = e.instanceId ?? t;
	let a = contextStorage.getStore();
	let o = resolveScopedPrincipal(e, a);
	if (a === void 0) return await n.getToken({
		connection: r,
		principal: o
	});
	let s = principalKey(o);
	let c = readCachedToken(a, i, s);
	if (c !== void 0) return c;
	let l = inFlightTokenMap(a);
	let u = inFlightTokenKey(i, s);
	let d = l.get(u);
	if (d !== void 0) return await d;
	let f = Promise.withResolvers();
	l.set(u, f.promise);
	try {
		let e = await n.getToken({
			connection: r,
			principal: o
		});
		return a.get(ConnectionAuthorizationInFlightTokensKey) === l && l.get(u) === f.promise && writeCachedToken(a, i, s, e), f.resolve(e), e;
	} catch (e) {
		throw f.reject(e), f.promise.catch(() => {}), e;
	} finally {
		a.get(ConnectionAuthorizationInFlightTokensKey) === l && l.get(u) === f.promise && l.delete(u);
	}
}
async function evictScopedToken(e) {
	let { scope: t, authorization: n, connection: r } = e;
	let i = e.instanceId ?? t;
	let a = contextStorage.getStore();
	if (a === void 0) return;
	let o;
	try {
		o = resolveScopedPrincipal(e, a);
		let t = principalKey(o);
		a.get(ConnectionAuthorizationInFlightTokensKey)?.delete(inFlightTokenKey(i, t)), evictCachedToken(a, i, t);
	} catch {
		return;
	}
	try {
		await n.evict?.({
			connection: r,
			principal: o
		});
	} catch {}
}
async function completeScopedAuthorization(e, t) {
	let { scope: n, authorization: r, connection: i } = e;
	if (!supportsInteractiveAuthorization(r)) return !1;
	let a = loadContext();
	let [{ SignInCompletedKey: o }, { consumeAuthorizationResult: s }] = await Promise.all([import("./_2.mjs"), import("./_3.mjs")]);
	let c = a.get(o);
	let l = c ?? a;
	let u = s(n, e.instanceId);
	if (u === void 0) {
		let t = scopedCompletions.get(l);
		if (t === void 0 || t.size === 0) return !1;
		let n = tryCompletionKey(e, a);
		let r = n === void 0 ? void 0 : t.get(n);
		return r !== void 0 && (await r, !0);
	}
	let d = tryCompletionKey(e, a, u.principal);
	let run = async () => {
		try {
			if (u.callback.params.error !== void 0) {
				let { SIGN_IN_DECLINED: e } = await import("./_4.mjs");
				if (u.callback.params.error === e) throw new ConnectionAuthorizationFailedError(n, {
					message: `Sign-in to "${n}" was declined.`,
					reason: e,
					retryable: !1
				});
			}
			let t = r;
			let o = u.principal ?? resolveScopedPrincipal(e, a);
			let s = await t.completeAuthorization({
				callbackUrl: u.hookUrl,
				connection: i,
				principal: o,
				resume: u.resume,
				callback: u.callback
			});
			let c = e.instanceId ?? n;
			let l = principalKey(o);
			a.get(ConnectionAuthorizationInFlightTokensKey)?.delete(inFlightTokenKey(c, l)), writeCachedToken(a, c, l, s);
		} catch (e) {
			throw await c?.(u, toError(e)), e;
		}
		await c?.(u), await t?.afterComplete?.();
	};
	if (d === void 0) return await run(), !0;
	let f = scopedCompletions.get(l);
	f === void 0 && (f = /* @__PURE__ */ new Map(), scopedCompletions.set(l, f));
	let p = run();
	p.catch(() => {}), f.set(d, p);
	try {
		return await p, !0;
	} finally {
		c === void 0 && f.get(d) === p && f.delete(d);
	}
}
function tryCompletionKey(e, t, n) {
	let r = n;
	if (r === void 0) try {
		r = resolveConnectionPrincipalFromAuth(e.scope, e.authorization, e.boundResponder ?? t.get(AuthKey), t);
	} catch {
		return;
	}
	return JSON.stringify([
		e.scope,
		e.instanceId ?? null,
		principalKey(r)
	]);
}
async function startScopedAuthorization(e) {
	let { scope: t, authorization: n, connection: r } = e;
	if (!supportsInteractiveAuthorization(n)) return;
	let [{ requestAuthorization: i }, { createAuthorizationAttempt: a }] = await Promise.all([import("./_2.mjs"), import("./_3.mjs")]);
	let o = a(t);
	if (o === void 0) return;
	let s = n;
	let c = resolveScopedPrincipal(e);
	let l = e.boundResponder ?? contextStorage.getStore()?.get(AuthKey) ?? void 0;
	let u = resolveAuthorizationCallbackUrl({
		authorization: n,
		callbackUrl: o.hookUrl
	});
	let { challenge: d, resume: f } = await s.startAuthorization({
		callbackUrl: u,
		connection: r,
		principal: c
	});
	return i([{
		attemptId: o.attemptId,
		challenge: stampChallengeDisplayName(d, n),
		grant: n.vercelConnect?.connector,
		hookUrl: u,
		instanceId: e.instanceId,
		name: t,
		principal: c,
		principalId: l?.principalId,
		requester: l,
		resume: f
	}]);
}
function resolveScopedPrincipal(e, t) {
	return e.boundResponder === void 0 ? resolveConnectionPrincipal(e.scope, e.authorization, t) : resolveConnectionPrincipalFromAuth(e.scope, e.authorization, e.boundResponder, t);
}
function extractVercelConnectMetadata(e) {
	if (typeof e != `object` || !e) return;
	let { connector: t, requirement: n } = e;
	if (typeof t != `string` || t.length === 0) return;
	let r = extractCredentialRequirement(n);
	return r === void 0 ? { connector: t } : {
		connector: t,
		requirement: r
	};
}
function extractCredentialRequirement(e) {
	if (typeof e != `object` || !e) return;
	let { method: t, reference: n, service: r, subjectTypes: i } = e;
	if (typeof n != `string` || n.length === 0 || typeof r != `string` || r.length === 0 || !Array.isArray(i) || i.length === 0 || !i.every((e) => e === `app` || e === `user`) || t !== void 0 && (typeof t != `string` || t.length === 0)) return;
	let a = {
		reference: n,
		service: r,
		subjectTypes: i
	};
	return typeof t == `string` && (a.method = t), a;
}
function readConnectionEventsBackend(e) {
	if (e !== void 0) {
		if (typeof e != `object` || !e || !(`createAdapter` in e) || typeof e.createAdapter != `function` || !(`verify` in e) || typeof e.verify != `function`) throw TypeError(`Connect experimental_events must provide createAdapter and verify methods.`);
		return e;
	}
}
function validateAuthorizationSpec(e, t = `auth`) {
	if (typeof e != `object` || !e) return `The "${t}" field must be an object with a "getToken" method.`;
	let n = e;
	if (typeof n.getToken != `function`) return `The "${t}.getToken" field must be a function returning Promise<{ token }>.`;
	let r = n.startAuthorization !== void 0;
	let i = n.completeAuthorization !== void 0;
	if (`credentialOwner` in n) return `The "${t}.credentialOwner" field is no longer supported. Use "principalType": "app" or "user".`;
	if (n.principalType !== void 0 && n.principalType !== `app` && n.principalType !== `user`) return `The "${t}.principalType" field must be "app" or "user".`;
	if (r !== i) return `The "${t}" field must provide either both "startAuthorization" and "completeAuthorization" (interactive OAuth) or neither (getToken-only). Got only "${r ? `startAuthorization` : `completeAuthorization`}".`;
	if (r && typeof n.startAuthorization != `function`) return `The "${t}.startAuthorization" field must be a function when provided.`;
	if (i && typeof n.completeAuthorization != `function`) return `The "${t}.completeAuthorization" field must be a function when provided.`;
	if (r && n.principalType !== `user`) return `Interactive authorization (startAuthorization + completeAuthorization) is restricted to "principalType": "user" in v1. App-level credentials must use a getToken-only definition.`;
	if (n.displayName !== void 0 && (typeof n.displayName != `string` || n.displayName.length === 0)) return `The "${t}.displayName" field must be a non-empty string when provided.`;
}
function normalizeAuthorizationSpec(e, t, n = `auth`) {
	let r = validateAuthorizationSpec(e, n);
	if (r !== void 0) throw Error(`${t} ${r}`);
	let i = e;
	let a = extractVercelConnectMetadata(i.vercelConnect);
	let o = readConnectionEventsBackend(i.vercelConnect?.experimental_events);
	let s = a;
	o !== void 0 && a !== void 0 && (s = {
		...a,
		experimental_events: o
	});
	let c = i.displayName;
	let l = typeof i.evict == `function` ? i.evict : void 0;
	if (i.startAuthorization !== void 0 && i.completeAuthorization !== void 0) {
		let e = {
			completeAuthorization: i.completeAuthorization,
			getToken: i.getToken,
			principalType: `user`,
			startAuthorization: i.startAuthorization
		};
		return s !== void 0 && (e = {
			...e,
			vercelConnect: s
		}), c !== void 0 && (e = {
			...e,
			displayName: c
		}), l !== void 0 && (e = {
			...e,
			evict: l
		}), e;
	}
	let u = {
		getToken: i.getToken,
		principalType: i.principalType ?? `app`
	};
	return s !== void 0 && (u = {
		...u,
		vercelConnect: s
	}), c !== void 0 && (u = {
		...u,
		displayName: c
	}), l !== void 0 && (u = {
		...u,
		evict: l
	}), u;
}
function assertAuthKey(e, t) {
	if (!/^[A-Za-z0-9_.:-]+$/u.test(e)) throw Error(`${t} must contain only letters, digits, "_", "-", ".", or ":".`);
	return e;
}
function sanitizeScopeSegment(e) {
	let t = e.replace(/[^A-Za-z0-9_.:-]+/gu, `_`).replace(/^_+|_+$/gu, ``);
	return t.length > 0 ? t : `provider`;
}
function createAuthorizationContext(e) {
	let t = createAuthorizationExecution(e);
	let n = {};
	let resolve = (t, r) => buildInlineScopedAuthorization({
		...e,
		inlineAuthState: n,
		provider: t,
		options: r
	});
	let hold = (t) => {
		e.boundResponder === void 0 && t.authorization.principalType === `user` && holdCallerIdentity(t.scope, void 0, `tool "${e.scope}"`);
	};
	return {
		async getToken(e, n) {
			if (e === void 0) throw missingProviderError(`ctx.getToken`);
			let r = resolve(e, n);
			return hold(r), await t.getToken(r);
		},
		async getResponderToken(e, n, r) {
			return await t.getResponderToken({
				...resolve(n, r),
				boundResponder: e
			});
		},
		requireAuth(e, n) {
			if (e === void 0) throw missingProviderError(`ctx.requireAuth`);
			let r = resolve(e, n);
			return hold(r), t.requireAuth(r);
		},
		run: t.run
	};
}
function createPrewarmTokenResolver(e) {
	let t = {};
	return async (n, r) => {
		if (n === void 0) return;
		let i = buildInlineScopedAuthorization({
			inlineAuthState: t,
			options: r,
			provider: n,
			scope: e.scope
		});
		hasPendingAuthorizationResult(i.scope, i.instanceId) || i.authorization.principalType === `user` && isTurnSteered() || await withModelCall(() => resolveScopedToken(i));
	};
}
function buildInlineScopedAuthorization(e) {
	let t = normalizeInlineProvider(e.provider, e.options);
	return {
		authorization: t,
		boundResponder: e.boundResponder,
		connection: e.options?.connection ?? { url: `` },
		scope: e.options?.authKey === void 0 ? deriveInlineScope({
			authorization: t,
			inlineAuthState: e.inlineAuthState,
			provider: e.provider,
			scope: e.scope
		}) : assertAuthKey(e.options.authKey, `ctx.getToken: The "options.authKey" field`)
	};
}
function normalizeInlineProvider(e, t) {
	let n = normalizeAuthorizationSpec(e, `ctx.getToken:`, `provider`);
	if (t?.displayName === void 0) return n;
	if (t.displayName.length === 0) throw Error(`ctx.getToken: The "options.displayName" field must be a non-empty string.`);
	return {
		...n,
		displayName: t.displayName
	};
}
function deriveInlineScope(e) {
	let t = e.authorization.vercelConnect?.connector;
	if (t !== void 0) return `${e.scope}__${sanitizeScopeSegment(t)}`;
	if (e.inlineAuthState.anonymousProvider === void 0) e.inlineAuthState.anonymousProvider = e.provider;
	else if (e.inlineAuthState.anonymousProvider !== e.provider) throw Error(`ctx.getToken: Multiple inline auth providers without provider metadata need explicit auth keys. Pass options.authKey for each provider, for example ctx.getToken(auth, { authKey: "github" }).`);
	return `${e.scope}__inline_auth`;
}
function missingProviderError(e) {
	return Error(`${e}: Pass an auth provider, for example ${e}(connect("github/myagent")).`);
}
function buildBaseToolContext(e) {
	let t = buildCallbackContext();
	let n = e.options.abortSignal ?? new AbortController().signal;
	let getSandbox = (async (e) => {
		let r = await (e === void 0 ? t.getSandbox() : t.getSandbox(e));
		let i = resolvedCoreHost().attachments.bindSandboxAbortSignal;
		return i === void 0 ? r : i(r, n);
	});
	return {
		...t,
		abortSignal: n,
		callId: e.options.toolCallId,
		getSandbox,
		toolName: e.toolName
	};
}
function commitDataFact(e, t) {
	let n = t !== void 0 && Object.keys(t).length > 0 ? t : void 0;
	return commitOf([{
		type: `data.emitted`,
		...n !== void 0 && { scope: n },
		data: e
	}]);
}
function buildOutOfBandDataLineBytes(e, t = (/* @__PURE__ */ new Date()).toISOString()) {
	let n = {
		at: t,
		facts: [{
			type: `data.emitted`,
			data: validateCustomDataPayload(e.kind, e.value, e.id === void 0 ? void 0 : { id: e.id })
		}],
		outOfBand: !0
	};
	return encodeLineBytes(n);
}
const TOOL_PREWARM = Symbol.for(`eve.tool-prewarm`);
function readToolPrewarm(e) {
	if (typeof e != `object` || !e) return;
	let t = Reflect.get(e, TOOL_PREWARM);
	return typeof t == `function` ? t : void 0;
}
function createToolExecuteWithAuth(e) {
	return (t, n) => {
		let r = createAuthorizationContext({ scope: e.scope });
		let i = buildBaseToolContext({
			options: n,
			toolName: e.scope
		});
		let a = contextStorage.getStore();
		let o = a?.get(HandleEventKey);
		let s = !1;
		let c = [];
		let l = {
			...i,
			messages: n.messages,
			...a?.get(ToolChannelKey) ?? {
				channel: {
					kind: `unknown`,
					metadata: {}
				},
				to: unavailableChannelTo
			},
			getToken: r.getToken,
			requireAuth: r.requireAuth,
			emitData: (t, n, r) => {
				if (s) throw Error(`Tool "${e.scope}" called ctx.emitData() after its execution settled. Await the work that calls it before returning.`);
				if (r?.scope === `turn` && i.session.turn?.id === void 0) throw Error(`Tool "${e.scope}" called ctx.emitData() with { scope: "turn" } while no turn is active. Omit scope or pass { scope: "session" }.`);
				let a = r?.scope === `session` ? void 0 : i.session.turn?.id;
				let l = commitDataFact(validateCustomDataPayload(t, n, r), a === void 0 ? void 0 : { turnId: a });
				if (o !== void 0) {
					let e;
					try {
						e = Promise.resolve(o(l));
					} catch (t) {
						e = Promise.reject(t);
					}
					e.catch(() => void 0), c.push(e);
				}
			},
			...n.approval !== void 0 && { approval: approvalOf(n.approval.responder, r) }
		};
		let settle = (e) => {
			if (s = !0, c.length !== 0) return Promise.allSettled(c).then((t) => {
				if (!e) return;
				let n = t.find((e) => e.status === `rejected`);
				if (n !== void 0) throw n.reason;
			});
		};
		let wrapIterable = async function* (e) {
			let t = !1;
			try {
				yield* e, t = !0;
			} finally {
				await settle(t);
			}
		};
		return r.run(() => {
			try {
				let n = e.execute(t, l);
				return isAsyncIterable(n) ? wrapIterable(n) : n instanceof Promise ? n.then((e) => settle(!0)?.then(() => e) ?? e, (e) => settle(!1)?.then(() => Promise.reject(e)) ?? Promise.reject(e)) : settle(!0)?.then(() => n) ?? n;
			} catch (e) {
				let t = settle(!1);
				if (t !== void 0) return t.then(() => Promise.reject(e));
				throw e;
			}
		});
	};
}
function createToolPrewarmWithAuth(e) {
	return async ({ abortSignal: t }) => {
		await e.prewarm({
			abortSignal: t,
			getSandbox: async () => {
				t.aborted || await contextStorage.getStore()?.get(SandboxKey)?.open();
			},
			getToken: createPrewarmTokenResolver({ scope: e.scope })
		});
	};
}
const unavailableChannelTo = () => {
	throw Error(`ctx.to() is only available while a session's turn runs the tool.`);
};
function approvalOf(e, t) {
	return { responder: {
		...e,
		getToken: (n, r) => t.getResponderToken(e, n, r)
	} };
}
function buildApprovalResponseAuth(e) {
	let t = createAuthorizationContext({
		scope: e.scope,
		boundResponder: e.responder
	});
	return {
		getToken: (n, r) => t.getToken(n, namespaceApprovalAuthOptions(e.scope, r)),
		requireAuth: (n, r) => t.requireAuth(n, namespaceApprovalAuthOptions(e.scope, r))
	};
}
function namespaceApprovalAuthOptions(e, t) {
	return t?.authKey === void 0 ? t : {
		...t,
		authKey: `${e}:${t.authKey}`
	};
}
var EveAttachmentError = class extends Error {
	kind;
	adapterKind;
	cause;
	constructor(e) {
		super(e.message), this.name = `EveAttachmentError`, this.kind = e.kind, e.adapterKind !== void 0 && (this.adapterKind = e.adapterKind), e.cause !== void 0 && (this.cause = e.cause);
	}
};
function maxBytesOf(e) {
	return e === `disabled` ? 0 : e.maxBytes;
}
async function readLimitedBytes(e, t, n) {
	let r = Number(e.headers.get(`content-length`) ?? NaN);
	if (Number.isFinite(r) && r > t) throw await e.body?.cancel(), overLimit(t, n);
	if (e.body === null) return Buffer.alloc(0);
	let i = e.body.getReader();
	let a = [];
	let o = 0;
	for (;;) {
		let { done: e, value: r } = await i.read();
		if (e) break;
		if (o += r.byteLength, o > t) throw await i.cancel(), overLimit(t, n);
		a.push(r);
	}
	return Buffer.concat(a);
}
function overLimit(e, t) {
	return new EveAttachmentError({
		adapterKind: t,
		kind: `resolver-threw`,
		message: `it is over the ${formatMegabytes(e)} upload limit.`
	});
}
function formatMegabytes(e) {
	let t = e / 1048576;
	return `${Number.isInteger(t) ? t : t.toFixed(1)} MB`;
}
function buildAdapterContext(e, t) {
	let n = buildChannelContext(t);
	let r = {
		ctx: t,
		state: e.state ?? {},
		session: n.session,
		get continuation() {
			return n.continuation;
		}
	};
	return e.createAdapterContext ? e.createAdapterContext(r) : r;
}
const GENERIC_MEDIA_TYPES = /* @__PURE__ */ new Set([`application/octet-stream`, `binary/octet-stream`]);
function createPublicDownloads(e) {
	let t = 0;
	let n = Promise.resolve();
	return async (r, i) => {
		if (r.protocol === `https:` && ++t > 10) throw refusal(i, `eve downloads at most 10 links per message.`);
		let a = n.then(() => fetchPublicAttachment(r, i, e));
		return n = a.catch(() => void 0), await a;
	};
}
async function fetchPublicAttachment(e, t, n) {
	if (e.protocol !== `https:`) throw refusal(t, `eve downloads only public https:// links.`);
	let r;
	try {
		r = await requestPublicUrl(e.href, {
			headers: {},
			maxResponseSize: n,
			signal: AbortSignal.timeout(3e4)
		});
	} catch (e) {
		throw refusal(t, `The link could not be downloaded.`, e);
	}
	if (!r.ok) throw refusal(t, `The link returned HTTP ${r.status}.`);
	let i = r.headers.get(`content-type`)?.split(`;`, 1)[0]?.trim().toLowerCase();
	if (i === `text/html`) throw refusal(t, `The link returned a web page instead of a file.`);
	let a = Buffer.from(await r.arrayBuffer());
	return i === void 0 || i === `` || GENERIC_MEDIA_TYPES.has(i) ? { bytes: a } : {
		bytes: a,
		mediaType: i
	};
}
function refusal(e, t, n) {
	return new EveAttachmentError({
		adapterKind: e,
		cause: n,
		kind: `resolver-threw`,
		message: t
	});
}
const CACHED_REF_BYTES_LIMIT = 67108864;
const cachedRefBytes = /* @__PURE__ */ new Map();
const activeRefReads = /* @__PURE__ */ new Map();
let cachedRefBytesTotal = 0;
function cacheKey(e, t, n) {
	return JSON.stringify([
		e,
		t ?? null,
		n.path,
		n.size,
		n.mediaType
	]);
}
function deleteEntry(e, t) {
	cachedRefBytes.delete(e), cachedRefBytesTotal -= t.bytes.byteLength;
}
function normalizePath(e) {
	let t = posix.normalize(e);
	return t.length > 1 && t.endsWith(`/`) ? t.slice(0, -1) : t;
}
function matchesPaths(e, t) {
	return t.some((t) => e === t || e.startsWith(t === `/` ? `/` : `${t}/`));
}
function readCachedRefBytes(e, t, n) {
	if (t === null) return;
	let r = cacheKey(e, t, n);
	let i = cachedRefBytes.get(r);
	return i !== void 0 && (cachedRefBytes.delete(r), cachedRefBytes.set(r, i)), i?.bytes;
}
async function readThroughRefCache(e, t, n, r) {
	let i = {
		path: normalizePath(t.path),
		stale: !1
	};
	let a = activeRefReads.get(e);
	a === void 0 && (a = /* @__PURE__ */ new Set(), activeRefReads.set(e, a)), a.add(i);
	try {
		let a = await n();
		return a !== null && !i.stale && cacheRefBytes(e, r(), t, a), a;
	} finally {
		a.delete(i), a.size === 0 && activeRefReads.delete(e);
	}
}
function cacheRefBytes(e, t, n, r) {
	if (t === null || r.byteLength > CACHED_REF_BYTES_LIMIT) return;
	let i = cacheKey(e, t, n);
	if (!cachedRefBytes.has(i)) {
		cachedRefBytes.set(i, {
			bytes: Buffer.from(r),
			path: normalizePath(n.path),
			scope: e
		}), cachedRefBytesTotal += r.byteLength;
		for (let [e, t] of cachedRefBytes) {
			if (cachedRefBytesTotal <= CACHED_REF_BYTES_LIMIT) break;
			deleteEntry(e, t);
		}
	}
}
function evictCachedRefs(e, t) {
	if (t !== void 0 && t.length === 0) return;
	let n = t?.map(normalizePath);
	let r = activeRefReads.get(e);
	if (r !== void 0) for (let e of r) (n === void 0 || matchesPaths(e.path, n)) && (e.stale = !0);
	if (cachedRefBytes.size !== 0) for (let [t, r] of cachedRefBytes) r.scope === e && (n === void 0 || matchesPaths(r.path, n)) && deleteEntry(t, r);
}
onSandboxLifecycle((e) => {
	e.kind === `mutated` ? evictCachedRefs(e.sessionId, e.paths) : evictCachedRefs(e.sessionId);
});
const log$2 = createLogger(`harness.attachment-staging`);
const UNSAFE_FILENAME_CHARS = /[^\w.-]+/g;
const MEDIA_TYPE_EXTENSIONS = {
	"application/pdf": `.pdf`,
	"image/gif": `.gif`,
	"image/jpeg": `.jpg`,
	"image/png": `.png`,
	"image/webp": `.webp`
};
function hasUserFileParts(e) {
	return e.role === `user` && Array.isArray(e.content) && hasFileParts(e.content);
}
async function stageAttachmentsToSandbox(e) {
	return !Array.isArray(e) || !hasFileParts(e) ? e : (await createContentStager())(e);
}
async function stageHistoryAttachments(e) {
	if (!e.some(hasUserFileParts)) return [...e];
	let t = await createContentStager();
	return Promise.all(e.map(async (e) => hasUserFileParts(e) ? {
		...e,
		content: await t(e.content)
	} : e));
}
async function createContentStager() {
	let e = loadContext();
	let t = await activeSandbox(e.get(SandboxKey));
	if (t === null) return async (e) => e.map((e) => e.type === `file` && !isSandboxRefUrl(e.data) && readFileData(e.data).kind !== `reference` ? attachmentNote(e, `could not be stored: no sandbox is available.`) : e);
	let n = e.get(ChannelKey);
	let r = n ? buildAdapterContext(n, e) : {
		ctx: e,
		state: {},
		session: buildChannelContext(e).session
	};
	let i = n?.uploadPolicy;
	let a = createPublicDownloads(maxBytesOf(i ?? DEFAULT_UPLOAD_POLICY));
	return (e) => Promise.all(reconstitueFilePartUrls(e).map(async (e) => e.type === `file` ? stageFilePart(e, t, r, a, i) : e));
}
async function stageToolResultMedia(e) {
	if (!e.some(hasInlineToolResultFile)) return [...e];
	let t = await activeSandbox(contextStorage.getStore()?.get(SandboxKey));
	return Promise.all(e.map(async (e) => {
		if (e.role !== `tool` || !hasInlineToolResultFile(e)) return e;
		let n = await Promise.all(e.content.map(async (e) => e.type === `tool-result` ? {
			...e,
			output: await stageToolOutputFiles(e.output, t)
		} : e));
		return {
			...e,
			content: n
		};
	}));
}
async function hydrateSandboxAttachments(e) {
	let t = replaceUnresolvedFileParts(e);
	if (!messagesContainSandboxRef(t)) return t;
	let n = loadContext();
	let r = sandboxRefReader(n.get(SandboxKey), n.get(SessionIdKey));
	return Promise.all(t.map(async (e) => {
		if (!messageContainsSandboxRef(e)) return e;
		let t = await hydrateMessageContent(e.content, r);
		return {
			...e,
			content: t
		};
	}));
}
function sandboxRefReader(e, t) {
	let n;
	let r = e?.sessionId ?? t;
	return async (t) => {
		let i = r === void 0 ? void 0 : readCachedRefBytes(r, e?.currentGeneration?.(), t);
		if (i !== void 0) return i;
		if (e === void 0) throw Error(`Cannot hydrate attachment ${t.path}: no SandboxKey is bound on the active eve context. Hydration must run inside a step scope with the framework sandbox provider installed.`);
		let a = await (n ??= activeSandbox(e));
		return r === void 0 ? await readSandboxRefBytes(t, a) : await readThroughRefCache(r, t, () => readSandboxRefBytes(t, a), () => e.currentGeneration?.());
	};
}
async function activeSandbox(e) {
	if (e === void 0) return null;
	try {
		return await e.open();
	} catch (e) {
		return log$2.warn(`session sandbox unavailable, degrading attachments to text`, { error: e }), null;
	}
}
function replaceUnresolvedFileParts(e) {
	let t = !1;
	let n = e.map((e) => {
		if (e.role !== `user` || !Array.isArray(e.content) || !e.content.some(isUnresolvedFilePart)) return e;
		t = !0;
		let n = e.content.map((e) => isUnresolvedFilePart(e) ? attachmentNote(e, `could not be retrieved.`) : e);
		return {
			...e,
			content: n
		};
	});
	return t ? n : e;
}
function isUnresolvedFilePart(e) {
	return e.type === `file` && !isSandboxRefUrl(e.data) && isUnresolvedFileData(e.data);
}
function hasFileParts(e) {
	for (let t of e) if (t.type === `file`) return !0;
	return !1;
}
function messagesContainSandboxRef(e) {
	for (let t of e) if (messageContainsSandboxRef(t)) return !0;
	return !1;
}
function messageContainsSandboxRef(e) {
	let t = e.content;
	if (!Array.isArray(t)) return !1;
	for (let e of t) if (isSandboxRefFilePart(e) || e.type === `tool-result` && contentOutputParts(e.output).some(isToolOutputRefFile)) return !0;
	return !1;
}
function contentOutputParts(e) {
	return e.type === `content` ? e.value : [];
}
function hasInlineToolResultFile(e) {
	return e.role === `tool` && e.content.some((e) => e.type === `tool-result` && contentOutputParts(e.output).some(isInlineToolOutputFile));
}
function isInlineToolOutputFile(e) {
	return e.type === `file` && e.data.type === `data`;
}
function isToolOutputRefFile(e) {
	return e.type === `file` && e.data.type === `url` && isSandboxRefUrl(e.data.url);
}
async function stageToolOutputFiles(e, t) {
	if (e.type !== `content` || !e.value.some(isInlineToolOutputFile)) return e;
	let n = await Promise.all(e.value.map(async (e) => {
		if (!isInlineToolOutputFile(e) || e.data.type !== `data`) return e;
		let n = readFileData(e.data.data);
		if (n.kind === `link`) return e;
		if (t === null || n.kind !== `bytes`) return unstoredFileNote(e);
		try {
			let r = await writeSandboxRef(n.bytes, e.mediaType, e.filename, t);
			return {
				...e,
				data: {
					type: `url`,
					url: encodeSandboxRef(r)
				},
				mediaType: r.mediaType
			};
		} catch (t) {
			return log$2.warn(`sandbox write failed for a tool-result file, degrading it to text`, { error: t }), unstoredFileNote(e);
		}
	}));
	return {
		...e,
		value: n
	};
}
function unstoredFileNote(e) {
	return {
		text: `Returned file ${e.filename ?? `file`} (${e.mediaType}) could not be stored.`,
		type: `text`
	};
}
function isSandboxRefFilePart(e) {
	return typeof e == `object` && !!e && e.type === `file` && isSandboxRefUrl(e.data);
}
async function hydrateMessageContent(e, t) {
	return Array.isArray(e) ? (await Promise.all(e.map(async (e) => {
		if (isSandboxRefFilePart(e)) {
			let n = decodeSandboxRef(e.data);
			let r = renderSandboxRefAsTextPart(n);
			if (!inlinesSandboxRefAsBytes(n)) return [r];
			let i = await t(n);
			return i === null ? [renderMissingSandboxRef(n)] : [r, {
				...e,
				data: i,
				mediaType: n.mediaType
			}];
		}
		if (e.type === `tool-result`) {
			let n = e;
			return [{
				...n,
				output: await hydrateToolOutput(n.output, t)
			}];
		}
		return [e];
	}))).flat() : e;
}
async function hydrateToolOutput(e, t) {
	if (e.type !== `content` || !e.value.some(isToolOutputRefFile)) return e;
	let n = await Promise.all(e.value.map(async (e) => {
		if (!isToolOutputRefFile(e) || e.data.type !== `url`) return [e];
		let n = decodeSandboxRef(e.data.url);
		let r = renderSandboxRefAsTextPart(n);
		if (!inlinesSandboxRefAsBytes(n)) return [r];
		let i = await t(n);
		return i === null ? [renderMissingSandboxRef(n)] : [r, {
			...e,
			data: {
				data: Buffer.from(i).toString(`base64`),
				type: `data`
			}
		}];
	}));
	return {
		...e,
		value: n.flat()
	};
}
async function readSandboxRefBytes(e, t) {
	if (t === null) return null;
	let n = await t.readBinaryFile({ path: e.path });
	return n === null ? (log$2.warn(`sandbox-ref attachment bytes missing on hydration — degrading to text reference`, {
		mediaType: e.mediaType,
		path: e.path,
		size: e.size
	}), null) : n.byteLength !== e.size || sha256Prefix(n) !== basename(dirname(e.path)) ? (log$2.warn(`sandbox-ref attachment bytes changed since staging — degrading to text reference`, {
		mediaType: e.mediaType,
		path: e.path,
		size: e.size
	}), null) : n;
}
function renderMissingSandboxRef(e) {
	return {
		text: `FileNotFound: Current snapshot may be newer and does not contain ${e.path}.`,
		type: `text`
	};
}
function moveToolResultFilesToUserMessages(e) {
	let t = [];
	let n = [];
	for (let r of e) {
		if (r.role !== `tool` && n.length > 0 && (t.push(createReturnedFilesMessage(n)), n = []), r.role !== `tool`) {
			t.push(r);
			continue;
		}
		let e = r.content.map((e) => {
			if (e.type !== `tool-result` || e.output.type !== `content`) return e;
			let t = e.output.value.map((e) => {
				if (e.type !== `file`) return e;
				let t = {
					data: e.data,
					mediaType: e.mediaType,
					type: `file`
				};
				return e.filename !== void 0 && (t.filename = e.filename), n.push(t), {
					text: `Attached file ${e.filename ?? `file`} (${e.mediaType}) follows this tool result.`,
					type: `text`
				};
			});
			return {
				...e,
				output: {
					...e.output,
					value: t
				}
			};
		});
		t.push({
			...r,
			content: e
		});
	}
	return n.length > 0 && t.push(createReturnedFilesMessage(n)), t;
}
function createReturnedFilesMessage(e) {
	return createFrameworkUserMessage(`context.state`, [{
		text: `Files returned by the preceding tool results:`,
		type: `text`
	}, ...e]);
}
function renderSandboxRefAsTextPart(e) {
	return {
		text: `Attached file ${e.path} (${e.mediaType})`,
		type: `text`
	};
}
async function stageFilePart(e, t, n, r, i) {
	if (isSandboxRefUrl(e.data)) return e;
	let a = readFileData(e.data);
	if (a.kind === `bytes`) return stageResolvedBytes(e, { bytes: a.bytes }, t, i);
	if (a.kind === `reference`) return e;
	if (a.kind === `unreadable`) return log$2.warn(`attachment data is not bytes, base64, or a URL — degrading to text part`, {
		filename: e.filename,
		mediaType: e.mediaType
	}), attachmentNote(e, `could not be read.`);
	let o;
	try {
		o = await resolveLink(a.url, n, r);
	} catch (t) {
		if (!(t instanceof EveAttachmentError)) throw t;
		return log$2.warn(`attachment resolver failed — degrading to text part`, {
			adapterKind: t.adapterKind,
			error: t.cause,
			filename: e.filename,
			kind: t.kind
		}), attachmentNote(e, `could not be retrieved: ${t.message}`);
	}
	return stageResolvedBytes(e, o, t, i);
}
function attachmentNote(e, t) {
	return {
		text: `Attachment ${e.filename?.trim() || `file`} ${t}`,
		type: `text`
	};
}
async function stageResolvedBytes(e, t, n, r) {
	let i = verifyMediaType(t.bytes, t.mediaType ?? e.mediaType ?? `application/octet-stream`);
	if (r !== void 0) {
		let n = maxBytesOf(r);
		if (t.bytes.byteLength > n) return attachmentNote(e, `was not accepted: it is ${t.bytes.byteLength} bytes, over this channel's ${n}-byte upload limit.`);
		if (!isMediaTypeAllowed(i, r)) return attachmentNote(e, `was not accepted: this channel doesn't accept ${i} files.`);
	}
	let a = await writeSandboxRef(t.bytes, i, t.filename ?? e.filename, n);
	return {
		...e,
		data: encodeSandboxRef(a),
		filename: a.path,
		mediaType: a.mediaType
	};
}
async function writeSandboxRef(e, t, n, r) {
	let i = verifyMediaType(e, t);
	let a = sha256Prefix(e);
	let o = `.eve/attachments/${a}/${safeFilename(n, a, i)}`;
	await r.writeBinaryFile({
		content: e,
		path: o
	});
	let s = {
		...readMediaMetadata(e, i),
		path: r.resolvePath(o)
	};
	let c = contextStorage.getStore();
	let l = c?.get(SandboxKey);
	let u = l?.sessionId ?? c?.get(SessionIdKey);
	return u !== void 0 && inlinesSandboxRefAsBytes(s) && cacheRefBytes(u, l?.currentGeneration?.(), s, e), s;
}
async function resolveLink(e, t, n) {
	let r = t.ctx.get(ChannelKey);
	let i = r === void 0 ? `none` : getAdapterKind(r);
	if (r?.fetchFile !== void 0) {
		let n;
		try {
			n = await r.fetchFile(e.href, t);
		} catch (e) {
			throw e instanceof EveAttachmentError ? new EveAttachmentError({
				adapterKind: i,
				cause: e.cause,
				kind: e.kind,
				message: e.message
			}) : new EveAttachmentError({
				adapterKind: i,
				cause: e,
				kind: `resolver-threw`,
				message: `Attachment retrieval failed in the "${i}" channel.`
			});
		}
		if (n !== null) return Buffer.isBuffer(n) ? { bytes: n } : n;
	}
	return n(e, i);
}
function reconstitueFilePartUrls(e) {
	let t = !1;
	let n = e.map((e) => e.type === `file` && isSerializedUrlFilePart(e.data) ? (t = !0, {
		...e,
		data: deserializeUrlFilePart(e.data)
	}) : e);
	return t ? n : e;
}
function sha256Prefix(e) {
	return createHash(`sha256`).update(e).digest(`hex`).slice(0, 16);
}
function safeFilename(e, t, n) {
	let r = e === void 0 ? `` : basename(e).replace(UNSAFE_FILENAME_CHARS, `_`);
	let i = r.length > 0 ? r : `file-${t}`;
	let a = MEDIA_TYPE_EXTENSIONS[n];
	return a === void 0 || extname(i) !== `` ? i : `${i}${a}`;
}
function evaluateSemanticErrorRules(e, t) {
	for (let n of e) {
		let e = t.chain.find((e) => n.when(e));
		if (e === void 0) continue;
		let r = {
			id: n.id,
			name: n.name,
			tags: n.tags,
			message: typeof n.message == `string` ? n.message : n.message(e)
		};
		let i = typeof n.hint == `function` ? n.hint(e) : n.hint;
		return i !== void 0 && i.length > 0 && (r.hint = i), r;
	}
	return null;
}
function nameIs(...e) {
	return (t) => t.name !== void 0 && e.includes(t.name);
}
function codeIs(...e) {
	return (t) => t.code !== void 0 && e.includes(t.code);
}
function statusCodeIs(...e) {
	return (t) => t.statusCode !== void 0 && e.includes(t.statusCode);
}
function typeIs(...e) {
	return (t) => t.type !== void 0 && e.includes(t.type);
}
function messageIs(...e) {
	return (t) => e.includes(t.message.trim());
}
function messageMatches(e) {
	return (t) => e.test(t.message);
}
function allOf(...e) {
	return (t) => e.every((e) => e(t));
}
function anyOf(...e) {
	return (t) => e.some((e) => e(t));
}
function extractErrorSignals(e) {
	let t = [];
	for (let n of walkCauseChain(e)) {
		if (!isObject(n)) continue;
		let e = typeof n.responseBody == `string` && n.responseBody.length > 0 ? n.responseBody : void 0;
		let r = readProviderErrorBodies(n, e);
		let i = { message: typeof n.message == `string` ? n.message : `` };
		typeof n.name == `string` && n.name.length > 0 && (i.name = n.name);
		let a = readErrorField(n, r, `code`);
		a !== void 0 && (i.code = a), typeof n.statusCode == `number` && (i.statusCode = n.statusCode), typeof n.type == `string` && n.type.length > 0 && (i.ownType = n.type);
		let o = readErrorField(n, r, `type`);
		o !== void 0 && (i.type = o);
		let s = r.map((e) => readBodyField(e, `message`)).find(Boolean);
		s !== void 0 && (i.bodyMessage = s), typeof n.hint == `string` && n.hint.length > 0 && (i.hint = n.hint), r.length > 0 && (i.bodies = r), e !== void 0 && (i.responseBody = e), typeof n.generationId == `string` && n.generationId.length > 0 && (i.generationId = n.generationId), n.isRetryable === !0 && (i.isRetryable = !0), isObject(n.requestBodyValues) && (i.hasRequestBody = !0), t.push(i);
	}
	return { chain: t };
}
function readProviderErrorBodies(e, t) {
	let n = [];
	if (e.data !== void 0 && n.push(e.data), t !== void 0) try {
		n.push(JSON.parse(t));
	} catch {
		return n;
	}
	return n;
}
function readErrorField(e, t, n) {
	let r = e[n];
	if (typeof r == `string` && r.length > 0) return r;
	for (let e of t) {
		let t = readBodyField(e, n);
		if (t !== void 0) return t;
	}
}
function readBodyField(e, t) {
	if (!isObject(e)) return;
	let n = isObject(e.error) ? e.error : isObject(e.response) && isObject(e.response.error) ? e.response.error : void 0;
	if (n !== void 0 && typeof n[t] == `string`) {
		let e = n[t];
		return e.length > 0 ? e : void 0;
	}
	let r = e[t];
	return typeof r == `string` && r.length > 0 ? r : void 0;
}
const IMAGE_REJECTION_RE = /image\s+dimensions?\s+exceed|at\s+most\s+\d+\s+image\s+blocks?|too\s+many\s+images?\b|maximum\s+(?:number\s+of\s+)?images?\b|image\s+exceeds\s+\d+(?:\.\d+)?\s*(?:[KM]i?B|bytes?)\s+maximum|could\s+not\s+process\s+image|image\s+is\s+corrupt|invalid[\s_]image|unsupported[\s_]image|image_too_large|image_parse_error/i;
const isImageRejectionLink = allOf(statusCodeIs(400, 413, 422), (e) => IMAGE_REJECTION_RE.test(`${e.message} ${e.bodyMessage ?? ``}`));
const MODEL_PROVIDER_RULES = [
	{
		id: `model-context-overflow`,
		name: `Model context window exceeded`,
		tags: [`model-provider`, `recoverable`],
		when: anyOf(codeIs(`context_length_exceeded`), allOf(statusCodeIs(400, 413), messageMatches(/prompt is too long|exceed context limit|input is too long|maximum context length|exceeds the context window|input token count.*exceeds the maximum/i))),
		message: `The request exceeds the model's context window.`,
		hint: "Send a shorter message or start a new session. If this repeats, lower `compaction.threshold` in `agent.ts` so compaction runs sooner, or shorten the agent's instructions, tools, or memory."
	},
	{
		id: `model-image-rejected`,
		name: `Model provider rejected image input`,
		tags: [`model-provider`, `recoverable`],
		when: isImageRejectionLink,
		message: `The model provider rejected one or more images in the request.`,
		hint: `Resize or remove the image and try again.`
	},
	{
		id: `model-provider-api-key-missing`,
		name: `Model provider API key missing`,
		tags: [`model-provider`, `config`],
		when: anyOf(nameIs(`LoadAPIKeyError`, `AI_LoadAPIKeyError`), messageMatches(/API key is missing/i)),
		message: `The model provider could not load an API key.`,
		hint: "Export the provider's API key environment variable (for example `AI_GATEWAY_API_KEY` or `OPENAI_API_KEY`) and try again."
	},
	{
		id: `empty-model-response`,
		name: `Empty model response`,
		tags: [`model-provider`, `transient`],
		when: nameIs(`EmptyModelResponseError`),
		message: (e) => e.message
	},
	{
		id: `model-response-content-filtered`,
		name: `Model response filtered`,
		tags: [
			`model-provider`,
			`recoverable`,
			`refused`
		],
		when: nameIs(`ContentFilteredModelResponseError`),
		message: `The model provider filtered this response.`,
		hint: `Review the request and its context against your model provider's content policy.`
	},
	{
		id: `model-request-cyber-policy-refused`,
		name: `Model request refused`,
		tags: [
			`model-provider`,
			`recoverable`,
			`refused`
		],
		when: codeIs(`cyber_policy`),
		message: `The model provider refused this request for possible cybersecurity risk.`,
		hint: `Review the request against your model provider's usage policies.`
	},
	{
		id: `model-request-bio-policy-refused`,
		name: `Model request refused`,
		tags: [
			`model-provider`,
			`recoverable`,
			`refused`
		],
		when: codeIs(`bio_policy`),
		message: `The model provider refused this request for possible biological risk.`,
		hint: `Review the request against your model provider's usage policies.`
	},
	{
		id: `model-request-invalid-prompt-refused`,
		name: `Model request refused`,
		tags: [
			`model-provider`,
			`recoverable`,
			`refused`
		],
		when: codeIs(`invalid_prompt`),
		message: `The model provider refused this request for a possible usage policy violation.`,
		hint: `Review the request against your model provider's usage policies.`
	},
	{
		id: `model-request-content-filter-refused`,
		name: `Model request refused`,
		tags: [
			`model-provider`,
			`recoverable`,
			`refused`
		],
		when: codeIs(`content_filter`),
		message: `The model provider's content filter blocked this request.`,
		hint: `Review the request and its context against your model provider's content policy.`
	},
	{
		id: `model-capability-unsupported`,
		name: `Model capability not supported`,
		tags: [`model-provider`],
		when: nameIs(`AI_UnsupportedFunctionalityError`),
		message: `The selected model does not support a capability this agent uses (a tool type, modality, or feature).`,
		hint: `Remove the unsupported tool or switch to a model that supports it.`
	}
];
const NETWORK_ERROR_CODES = [
	`ECONNREFUSED`,
	`ECONNRESET`,
	`EAI_AGAIN`,
	`ENOTFOUND`,
	`EPIPE`,
	`ETIMEDOUT`,
	`UND_ERR_BODY_TIMEOUT`,
	`UND_ERR_CONNECT_TIMEOUT`,
	`UND_ERR_HEADERS_TIMEOUT`,
	`UND_ERR_SOCKET`
];
const NETWORK_FAILURE_HINT = `Check your internet connection and that the target service is reachable, then try again.`;
const SYSTEM_RULES = [
	{
		id: `port-already-in-use`,
		name: `Port already in use`,
		tags: [`system`, `config`],
		when: codeIs(`EADDRINUSE`),
		message: "The port is already in use — another process (perhaps another `eve dev`) is listening on it.",
		hint: "Stop that process or pass a different `--port`."
	},
	{
		id: `disk-full`,
		name: `Disk full`,
		tags: [`system`],
		when: codeIs(`ENOSPC`),
		message: `The disk is full, so writes are failing.`,
		hint: `Free up space and retry.`
	},
	{
		id: `network-request-failed`,
		name: `Network request failed`,
		tags: [`system`, `transient`],
		when: codeIs(...NETWORK_ERROR_CODES),
		message: (e) => networkFailureMessage(e.code ?? `network error`),
		hint: NETWORK_FAILURE_HINT
	},
	{
		id: `network-request-failed`,
		name: `Network request failed`,
		tags: [`system`, `transient`],
		when: messageIs(`fetch failed`, `socket hang up`, `terminated`),
		message: (e) => networkFailureMessage(e.message.trim()),
		hint: NETWORK_FAILURE_HINT
	}
];
function networkFailureMessage(e) {
	return `A network request failed before completing (${e}).`;
}
const CORE_RULES = [...MODEL_PROVIDER_RULES, ...SYSTEM_RULES];
const DOMAIN_RULES = [];
function registerSemanticErrorRules(e) {
	let t = e.filter((e) => !DOMAIN_RULES.some((t) => t.id === e.id));
	return DOMAIN_RULES.push(...t), () => {
		for (let e of t) {
			let t = DOMAIN_RULES.indexOf(e);
			t >= 0 && DOMAIN_RULES.splice(t, 1);
		}
	};
}
function summarizeKnownErrorSignals(e) {
	return evaluateSemanticErrorRules(DOMAIN_RULES, e) ?? evaluateSemanticErrorRules(CORE_RULES, e);
}
function summarizeKnownError(e) {
	return summarizeKnownErrorSignals(extractErrorSignals(e));
}
const TREE_FAMILY = {
	call: `call`,
	content: `part`,
	context: `change`,
	delivery: `delivery`,
	interaction: `interaction`,
	model: `run`,
	response: `response`,
	task: `task`,
	turn: `turn`
};
const ID_FIELDS = {
	callId: `call`,
	changeId: `change`,
	deliveryId: `delivery`,
	interactionId: `interaction`,
	responseId: `response`,
	runId: `run`,
	taskId: `task`,
	turnId: `turn`
};
function referencesOf(e, t) {
	let n = [];
	for (let [r, i] of Object.entries(e)) {
		if (r === t) continue;
		let e = ID_FIELDS[r];
		if (e !== void 0 && typeof i == `string` && n.push({
			family: e,
			id: i
		}), r === `owner` || r === `subject` || r === `startedBy`) {
			let e = refOf(i);
			e !== void 0 && n.push(e);
		}
	}
	return n;
}
function createStreamChecker(e = {}) {
	let t = e.seed === void 0 ? emptySessionView() : copyView(e.seed);
	let n = /* @__PURE__ */ new Set();
	let r = /* @__PURE__ */ new Set();
	let i = t.position - 1;
	return { check(n, r) {
		let a = [];
		if (r <= i) return a;
		i = r;
		let report = (e, t, n = {}) => a.push({
			message: t,
			position: r,
			rule: e,
			...n
		});
		if (`progress` in n) return checkProgress(n.progress, report), foldReceivedEvent(t, {
			meta: { position: {
				index: 0,
				line: r
			} },
			type: ``
		}), a;
		if (!Array.isArray(n.facts) || n.facts.length === 0) return report(`envelope`, `A commit holds at least one fact.`), a;
		let o = [];
		n.facts.forEach((i, a) => {
			let s = i;
			let c = {
				index: a,
				type: s?.type
			};
			let fail = (e, t) => report(e, t, c);
			if (typeof s != `object` || !s || typeof s.type != `string`) fail(`envelope`, `A fact has no type.`);
			else {
				if (s.type.split(`.`).length !== 2 && fail(`envelope`, `"${s.type}" isn't family.verb.`), isFactType(s.type)) {
					let n = e.validate?.(s, `fact`);
					if (n !== void 0) {
						fail(`schema`, n);
						return;
					}
					if (t.session.status === `ended`) {
						fail(`after-session-end`, `${s.type} follows session.ended.`);
						return;
					}
					let r = checkFact(s, fail);
					r !== void 0 && o.push({
						index: a,
						ref: r
					});
				}
				foldReceivedEvent(t, {
					...s,
					meta: {
						at: n.at,
						endOfLine: a === n.facts.length - 1,
						position: {
							index: a,
							line: r
						}
					}
				});
			}
		}), checkWaitPromises(n.facts, report);
		for (let { index: e, ref: n } of o) {
			let r = n === `session` ? `the session` : `${n.family} "${n.id}"`;
			for (let i of openUnder(t, n)) report(`closure`, `${i.family} "${i.id}" is still open when ${r} ends.`, { index: e });
		}
		return a;
	} };
	function checkFact(e, n) {
		let r = FACT_CATALOG[e.type];
		let i = e.data;
		if (isTerminalType(e.type) && !isKnownOutcome(e.type, i.outcome) && n(`closed-outcome`, `${e.type} has outcome "${String(i.outcome)}", outside its closed set.`), e.type === `session.started`) {
			t.session.status !== `new` && n(`introduced-twice`, `session.started appears twice.`);
			return;
		}
		if (t.session.status === `new` && n(`introduce-before-reference`, `${e.type} precedes session.started.`), e.type === `session.ended`) return `session`;
		for (let a of referencesOf(i, r.idField)) rowOf(t, a.family, a.id) === void 0 && n(`introduce-before-reference`, `${e.type} names ${a.family} "${a.id}" before it was introduced.`);
		if (e.type === `turn.started`) {
			let e = activeTurn(t);
			e !== void 0 && n(`one-open-turn`, `turn ${String(i.turnId)} started while turn ${e.turnId} is open.`);
		}
		if (e.type === `turn.paused`) for (let { interactionId: r } of e.data.awaiting) {
			let i = t.interactions[r];
			let a = i !== void 0 && (interactionOwner(t, i).turnId === e.data.turnId || subjectTurn(t, i) === e.data.turnId);
			i?.status === `open` && a || n(`paused-on-person`, `turn.paused awaits "${r}", not open under its turn.`);
		}
		e.type === `call.started` && checkCleared(e.data, n), e.type === `call.started` && e.data.taskId !== void 0 && t.tasks[e.data.taskId]?.status === `ended` && n(`serves-running-task`, `call.started names task "${e.data.taskId}" after it ended.`);
		let a = TREE_FAMILY[r.family];
		let o = i[r.idField];
		if (a === void 0 || typeof o != `string`) return;
		let s = {
			family: a,
			id: o
		};
		let c = rowOf(t, a, o);
		switch (r.role) {
			case `introduces`:
				c !== void 0 && n(`introduced-twice`, `${e.type} introduces ${a} "${o}" again.`);
				return;
			case `complete`: {
				c !== void 0 && n(`one-terminal`, `${a} "${o}" completes twice.`);
				let r = i.runId === void 0 ? refOf(e.scope?.turnId === void 0 ? void 0 : { turnId: e.scope.turnId }) : refOf({ runId: String(i.runId) });
				if (r === void 0) {
					n(`schema`, `${a} "${o}" names no run, and its scope names no turn.`);
					return;
				}
				rowOf(t, r.family, r.id) === void 0 ? i.runId === void 0 && n(`introduce-before-reference`, `${a} "${o}" names turn "${r.id}" before it was introduced.`) : isOpen(t, r) || n(`closure`, `${a} "${o}" completes after its ${r.family} settled.`);
				return;
			}
			case `updates`:
				c === void 0 ? n(`introduce-before-reference`, `${e.type} names ${a} "${o}" before it was introduced.`) : isOpen(t, s) ? checkAttempt(e, n) : n(`one-terminal`, `${e.type} updates ${a} "${o}" after it ended.`);
				return;
			case `terminal`:
				if (c === void 0) {
					n(`introduce-before-reference`, `${e.type} ends ${a} "${o}" before it was introduced.`);
					return;
				}
				if (!isOpen(t, s)) {
					n(`one-terminal`, `${e.type} ends ${a} "${o}" a second time.`);
					return;
				}
				return s;
			default: return;
		}
	}
	function checkWaitPromises(e, n) {
		e.forEach((e, r) => {
			let i = e?.type === `turn.paused` || e?.type === `delivery.settled` && e.data.outcome === `awaiting-input` ? e.data.turnId : void 0;
			if (i !== void 0 && waiting(t, i)?.on !== `interaction` && n(`paused-on-person`, `${e.type} announces a wait turn ${i} doesn't have.`, { index: r }), e?.type !== `interaction.settled` || e.data.outcome !== `accepted` && e.data.outcome !== `declined`) return;
			let own = (e) => e?.request.kind === `approval` && e.origin === void 0;
			let a = t.interactions[e.data.interactionId];
			own(a) && Object.values(t.interactions).filter((e) => own(e) && e.introducedAt === a.introducedAt && e.status === `open`).length > 0 && n(`batch-settles-together`, `"${a.interactionId}" settled apart from its batch.`, { index: r });
		});
	}
	function checkCleared(e, n) {
		let { callId: r, clearedBy: i } = e;
		let a = Object.values(t.interactions).filter((e) => e.request.kind === `approval` && e.origin === void 0 && `callId` in e.subject && e.subject.callId === r).sort((e, t) => e.introducedAt - t.introducedAt);
		let o = i !== void 0 && `interactionId` in i ? i.interactionId : void 0;
		let s = a.at(-1);
		s === void 0 ? o !== void 0 && n(`cleared-before-start`, `call "${r}" names "${o}", not an approval of it.`) : a.some((e) => e.status === `open`) ? n(`cleared-before-start`, `call "${r}" starts while its approval is open.`) : s.outcome === `accepted` ? o !== s.interactionId && n(`cleared-before-start`, `call "${r}" starts cleared by ${JSON.stringify(i ?? null)}, not by its approval "${s.interactionId}".`) : n(`cleared-before-start`, `call "${r}" starts after its approval settled "${String(s.outcome)}".`);
	}
	function checkAttempt(e, n) {
		if (e.type !== `model.started` && e.type !== `model.retried`) return;
		let { attempt: r, runId: i } = e.data;
		let a = t.runs[i]?.attempt;
		e.type === `model.started` && a !== void 0 && r <= a && n(`attempts`, `run "${i}" starts attempt ${r} after attempt ${a}.`), e.type === `model.retried` && r !== a && n(`attempts`, `run "${i}" retries attempt ${r}, but its current is ${a}.`);
	}
	function checkProgress(i, a) {
		let o = i;
		if (typeof o != `object` || !o || !isProgressType(o.type)) return;
		let s = { type: o.type };
		let c = e.validate?.(o, `progress`);
		if (c !== void 0) a(`schema`, c, s);
		else if (t.session.status === `ended`) a(`after-session-end`, `${o.type} follows session.ended.`, s);
		else switch (o.type) {
			case `content.delta`: {
				let { partId: e, kind: r } = o.data;
				if (t.parts[e] !== void 0) a(`progress`, `content.delta for part "${e}" after it completed.`, s);
				else if (!n.has(e)) {
					r === void 0 && a(`progress`, `content.delta for unannounced part "${e}" has no kind.`, s);
					let i = o.scope?.runId;
					i !== void 0 && isOpen(t, {
						family: `run`,
						id: i
					}) || a(`progress`, `content.delta announces part "${e}" outside an open run.`, s), n.add(e);
				}
				return;
			}
			case `call.input`: {
				let { callId: e, name: n } = o.data;
				let i = t.calls[e];
				i !== void 0 && i.status === `settled` ? a(`progress`, `call.input for call "${e}" after it settled.`, s) : i === void 0 && !r.has(e) && (n === void 0 && a(`progress`, `call.input for unannounced call "${e}" has no name.`, s), r.add(e));
				return;
			}
			case `call.progress`:
				isOpen(t, {
					family: `call`,
					id: o.data.callId
				}) || a(`progress`, `call.progress for call "${o.data.callId}" that isn't running.`, s);
				return;
		}
	}
}
function registerStreamContractChecker() {
	registerStreamLineChecker((e, t, n) => {
		if (!(`facts` in t)) return;
		let r = createStreamChecker({ seed: e.session.status === `new` && t.facts[0]?.type !== `session.started` ? {
			...e,
			session: {
				...e.session,
				status: `open`
			}
		} : e }).check(t, n);
		if (r.length !== 0) throw Error(`Session event contract: ${r.map((e) => `${e.rule} at ${e.position}:${e.index ?? `progress`}: ${e.message}`).join(`; `)}`);
	});
}
function isFormattedError(e) {
	return isObject(e) && typeof e.errorId == `string` && typeof e.message == `string`;
}
function recordErrorOnSpan(e, t) {
	if (R()?.recordOutputs === !1) {
		e.setStatus({ code: St.ERROR });
		return;
	}
	let n = f(t instanceof Error ? t.message : b(t), 4096);
	let r = t instanceof Error ? f(t.name, 128) : `Error`;
	e.setStatus({
		code: St.ERROR,
		message: n
	}), e.recordException({
		message: n,
		name: r,
		stack: inspectError(t)
	});
}
const eveLoggingTelemetrySink = { recordErrorOnActiveSpan(e, t) {
	let n = $.getActiveSpan();
	if (n === void 0) return;
	let r = t?.error;
	if (R()?.recordOutputs === !1) (r instanceof Error || isFormattedError(r)) && n.setStatus({ code: St.ERROR });
	else if (r instanceof Error) recordErrorOnSpan(n, r);
	else if (isFormattedError(r)) {
		let e = f(r.message, 4096);
		n.setStatus({
			code: St.ERROR,
			message: e
		}), n.recordException({
			message: e,
			name: typeof r.name == `string` ? f(r.name, 128) : `Error`,
			stack: typeof r.detail == `string` ? f(r.detail, 8192) : void 0
		});
	} else n.addEvent(e, t ? renderLogFields(t) : void 0);
} };
const GATEWAY_AUTH_FAILURE_SUMMARY_NAME = `AI Gateway authentication failed`;
const gatewayAuthenticationFailure = anyOf(nameIs(`GatewayAuthenticationError`), typeIs(`authentication_error`), messageMatches(/AI Gateway authentication/i));
const GATEWAY_RULES = [
	{
		id: `gateway-billing-required`,
		name: `AI Gateway billing setup required`,
		tags: [
			`gateway`,
			`config`,
			`recoverable`
		],
		when: messageMatches(/AI Gateway requires a valid credit card on file/),
		message: (e) => e.message,
		hint: `Add a valid credit card or credits in the Vercel dashboard, then retry.`
	},
	{
		id: `gateway-credit-check-throttled`,
		name: `AI Gateway credit check throttled`,
		tags: [`gateway`, `transient`],
		when: messageMatches(/credit balance verification is temporarily throttled/i),
		message: `AI Gateway temporarily throttled its credit balance check.`,
		hint: `Retries are automatic; if it persists, wait a moment and retry.`
	},
	{
		id: `gateway-credit-exhausted`,
		name: `AI Gateway credit balance exhausted`,
		tags: [
			`gateway`,
			`config`,
			`recoverable`
		],
		when: anyOf(typeIs(`insufficient_funds`), messageMatches(/A positive credit balance is required/i)),
		message: `AI Gateway requires a positive credit balance to process requests.`,
		hint: `Add credits in the Vercel dashboard, then retry.`
	},
	{
		id: `gateway-budget-exhausted`,
		name: `AI Gateway project budget exceeded`,
		tags: [
			`gateway`,
			`config`,
			`recoverable`
		],
		when: anyOf(typeIs(`quota_for_entity_exceeded`), messageMatches(/Project budget exceeded/i)),
		message: `The AI Gateway project budget has been exceeded.`,
		hint: `Ask your administrator to increase the project budget, then retry.`
	},
	{
		id: `gateway-free-tier-model-restricted`,
		name: `Model unavailable on AI Gateway free tier`,
		tags: [
			`gateway`,
			`config`,
			`recoverable`
		],
		when: messageMatches(/Free tier users do not have access to this model/),
		message: (e) => e.message,
		hint: `Switch to a model available on the free tier or upgrade your Vercel plan, then retry.`
	},
	{
		id: `gateway-free-tier-rate-limited`,
		name: `AI Gateway free tier rate limit exceeded`,
		tags: [`gateway`, `recoverable`],
		when: messageMatches(/Free tier requests on this model are rate-limited/),
		message: (e) => e.message,
		hint: `Wait for the free-tier limit to reset or upgrade your Vercel plan, then retry.`
	},
	{
		id: `gateway-policy-refused`,
		name: `AI Gateway policy refused the request`,
		tags: [`gateway`],
		when: typeIs(`no_providers_available`, `access_policy_denied`),
		message: (e) => e.bodyMessage ?? e.message,
		hint: `Switch to a model or provider the team's AI Gateway settings allow, or ask a team owner to change them.`
	},
	{
		id: `gateway-auth-invalid-api-key`,
		name: GATEWAY_AUTH_FAILURE_SUMMARY_NAME,
		tags: [`gateway`, `config`],
		when: allOf(gatewayAuthenticationFailure, messageMatches(/Invalid API key/i)),
		message: `AI Gateway rejected the provided API key.`,
		hint: "Update or unset `AI_GATEWAY_API_KEY` (check your shell profile if you did not set it for this project) — manage keys at https://vercel.com/dashboard/ai/api-keys. Unsetting it falls back to OIDC via `eve link`."
	},
	{
		id: `gateway-auth-invalid-oidc-token`,
		name: GATEWAY_AUTH_FAILURE_SUMMARY_NAME,
		tags: [`gateway`, `config`],
		when: allOf(gatewayAuthenticationFailure, messageMatches(/Invalid OIDC token/i)),
		message: `AI Gateway rejected the OIDC token.`,
		hint: "Run `eve link` to refresh `VERCEL_OIDC_TOKEN` in `.env.local`, or set `AI_GATEWAY_API_KEY` — create a key at https://vercel.com/dashboard/ai/api-keys."
	},
	{
		id: `gateway-auth-missing-credentials`,
		name: GATEWAY_AUTH_FAILURE_SUMMARY_NAME,
		tags: [`gateway`, `config`],
		when: gatewayAuthenticationFailure,
		message: `AI Gateway received no credentials.`,
		hint: "Run `eve link` to populate `VERCEL_OIDC_TOKEN`, or set `AI_GATEWAY_API_KEY` — create a key at https://vercel.com/dashboard/ai/api-keys."
	},
	{
		id: `model-not-found`,
		name: `Model not found`,
		tags: [`gateway`, `config`],
		when: anyOf(nameIs(`GatewayModelNotFoundError`, `AI_NoSuchModelError`), typeIs(`model_not_found`)),
		message: `The requested model is not available.`,
		hint: "Check the model id in `agent.ts` (`model:`) or switch models with `/model` in `eve dev` — browse available models at https://vercel.com/ai-gateway/models."
	},
	{
		id: `gateway-rate-limited`,
		name: `AI Gateway rate limit exceeded`,
		tags: [`gateway`, `transient`],
		when: anyOf(nameIs(`GatewayRateLimitError`), typeIs(`rate_limit_exceeded`)),
		message: `AI Gateway rate-limited the request.`,
		hint: `Retries are automatic; if it persists, reduce request volume or review your plan limits at https://vercel.com/ai-gateway.`
	},
	{
		id: `gateway-upstream-unavailable`,
		name: `Model provider unavailable`,
		tags: [`gateway`, `transient`],
		when: anyOf(nameIs(`GatewayTimeoutError`), typeIs(`timeout_error`, `overloaded_error`)),
		message: `The model provider is overloaded or timing out upstream of AI Gateway.`,
		hint: "This is transient — retry shortly, or switch models with `/model` in `eve dev`."
	},
	{
		id: `gateway-stream-timeout`,
		name: `AI Gateway stream timed out`,
		tags: [`gateway`, `transient`],
		when: codeIs(`gateway_stream_timeout`),
		message: `AI Gateway ended the model stream before the response finished.`,
		hint: "eve already retried the request. Split the task into smaller turns, or switch models with `/model` in `eve dev`."
	},
	{
		id: `gateway-stream-terminated`,
		name: `AI Gateway stream terminated`,
		tags: [`gateway`, `transient`],
		when: anyOf(codeIs(`gateway_stream_terminated`), messageIs(`Upstream stream ended before terminal chunk`)),
		message: `AI Gateway's stream from the model provider ended before the response finished.`
	}
];
const log$1 = createLogger(`context.serialize`);
const STATE_LAYOUT_KEY = `eve.stateLayout`;
const AGENT_FIELDS$1 = /* @__PURE__ */ new Set(["eve.bundle", "eve.sessionAgent"]);
function serializeContext(e) {
	let t = {};
	let n = !1;
	for (let [r, i] of e.entries()) try {
		if (r.name === SessionAgentKey.name) {
			let [e, r] = writeAgentReference(i.reference);
			t[e] = r, n = !0;
			continue;
		}
		t[r.name] = r.codec ? r.codec.serialize(i) : i;
	} catch (e) {
		throw logError(log$1, `failed to serialize context key`, e, { key: r.name }), e;
	}
	return (n || Object.keys(t).some((e) => e.startsWith(`eve:mount.`))) && (t[STATE_LAYOUT_KEY] = 1), t;
}
async function deserializeContext(e) {
	let t = e;
	let n = new ContextContainer();
	if (t[STATE_LAYOUT_KEY] !== void 0 && t[STATE_LAYOUT_KEY] !== 1 || t[STATE_LAYOUT_KEY] === void 0 && Object.keys(t).some((e) => t[e] !== void 0 && e.startsWith(`eve:mount.`))) throw new IncompatibleStateLayoutError();
	let r = readAgentReference(t);
	if (r !== void 0) {
		let e = coreHost().sessionAgentResolver;
		let i = e === void 0 ? r.kind === `runtime` ? resolveHeldSessionAgent(r.id) : (() => {
			throw Error(`Deserializing a compiled bundle agent requires CoreHost.sessionAgentResolver (import #runtime/register-eve-host.js).`);
		})() : await e.resolveSessionAgent(r);
		i.compiled !== void 0 && t[STATE_LAYOUT_KEY] === void 0 && e !== void 0 && (t = await e.adoptLegacyStateLayout(t, i.compiled)), n.set(SessionAgentKey, i);
	}
	for (let [e, r] of Object.entries(t)) {
		if (r === void 0 || AGENT_FIELDS$1.has(e) || e === STATE_LAYOUT_KEY) continue;
		let t = resolveKey(e);
		if (t === void 0) log$1.warn(`dropping unknown context key during deserialization`, { key: e });
		else try {
			n.set(t, t.codec ? await t.codec.deserialize(r, n) : r);
		} catch (t) {
			throw logError(log$1, `failed to deserialize context key`, t, { key: e }), t;
		}
	}
	return n;
}
var IncompatibleStateLayoutError = class extends Error {
	constructor(e) {
		super(`Incompatible context state layout${e === void 0 ? `` : ` for key "${e}"`}. This deployment cannot read the saved state. Continue this session on its original deployment or start a new session.`), this.name = `IncompatibleStateLayoutError`;
	}
};
const WORKFLOW_STEP = Symbol.for(`eve.workflowStep`);
function runInWorkflowStep(e) {
	return withContextScopeValue(WORKFLOW_STEP, !0, e);
}
function mountedStateKeyName(e, t) {
	return `eve:mount.v1:${encodeURIComponent(e)}:${encodeURIComponent(t)}`;
}
const AGENT_FIELDS = /* @__PURE__ */ new Set(["eve.bundle", "eve.sessionAgent"]);
async function adoptLegacyStateLayout(e, t) {
	let n = t.extensionMounts ?? t.hostMetadata?.extensionMounts ?? t.agentGraph?.extensionMounts ?? (await loadHostMetadata({ compiledArtifactsSource: t.compiledArtifactsSource })).extensionMounts;
	let r = {};
	for (let [t, i] of Object.entries(e)) {
		if (i === void 0) continue;
		if (AGENT_FIELDS.has(t) || resolveKey(t) !== void 0) {
			r[t] = i;
			continue;
		}
		let e = n.flatMap((e) => {
			let n = `${legacyPackageStateNamespace(e.packageName)}.`;
			if (!t.startsWith(n)) return [];
			let r = mountedStateKeyName(e.mountId, t.slice(n.length));
			return resolveKey(r) === void 0 ? [] : [r];
		});
		if (e.length > 1 || e.length === 0 && t.startsWith(`eve.`)) throw new IncompatibleStateLayoutError(t);
		r[e[0] ?? t] = i;
	}
	return r;
}
function legacyPackageStateNamespace(e) {
	return e.replace(/^@/, ``).replace(/[^a-zA-Z0-9._-]+/g, `-`).replace(/^-+|-+$/g, ``) || `extension`;
}
const TURN_CANCELLED_ERROR_NAME = `TurnCancelledError`;
var TurnCancelledError = class extends Error {
	constructor(e = `The turn was cancelled.`) {
		super(e), this.name = TURN_CANCELLED_ERROR_NAME;
	}
};
var SessionLimitDeclinedError = class extends TurnCancelledError {
	constructor() {
		super(`The user declined a fresh session token budget.`);
	}
};
function isTurnCancellation(e) {
	let t = e;
	let n = /* @__PURE__ */ new Set();
	for (; typeof t == `object` && t && !n.has(t);) {
		if (n.add(t), t.name === TURN_CANCELLED_ERROR_NAME) return !0;
		t = t.cause;
	}
	return !1;
}
function throwIfTurnAborted(e) {
	if (e?.aborted === !0) throw isTurnCancellation(e.reason) ? e.reason : new TurnCancelledError();
}
const RETRYABLE_GATEWAY_TYPES = /* @__PURE__ */ new Set([
	`overloaded_error`,
	`rate_limit_exceeded`,
	`timeout_error`
]);
const TERMINAL_GATEWAY_TYPES = /* @__PURE__ */ new Set([
	`authentication_error`,
	`invalid_request_error`,
	`model_not_found`
]);
const UNINFORMATIVE_MESSAGES = /* @__PURE__ */ new Set([
	`[object Object]`,
	`AI_APICallError`,
	`Bad Request`,
	`Internal Server Error`
]);
const UNSUPPORTED_PROVIDER_TOOL_MATCHERS = [
	(e) => /tool type ['"]([\w.-]+)['"] is not supported/i.exec(e)?.[1],
	(e) => /Input tag ['"]([\w.-]+)['"] found using ['"]type['"] does not match/i.exec(e)?.[1],
	(e) => /Invalid value: ['"]([\w.-]+)['"]/i.exec(e)?.[1],
	(e) => /web search is not supported for this request/i.test(e) ? `web_search` : void 0
];
const DETAIL_KEYS = [
	`apiErrorMessage`,
	`gatewayName`,
	`gatewayType`,
	`statusCode`,
	`generationId`,
	`upstreamStatusCode`,
	`upstreamType`,
	`upstreamMessage`,
	`responseBodySnippet`
];
function readMaskedByokFailure(e) {
	for (let t of e.chain) for (let e of t.bodies ?? []) {
		let t = readMaskedByokFailureFromBody(e);
		if (t !== void 0) return t;
	}
}
function readMaskedByokFailureFromBody(e) {
	let t = readObjectField(readObjectField(readObjectField(e, `providerMetadata`), `gateway`), `routing`);
	let n = Array.isArray(t?.modelAttempts) ? t.modelAttempts.at(-1) : void 0;
	let r = isObject(n) ? n.providerAttempts : void 0;
	if (!Array.isArray(r) || r.length < 2) return;
	let i = r.at(-1);
	let a = readStringField(i, `provider`);
	if (isObject(i) && i.success === !1 && i.credentialType === `system` && a) for (let e = r.length - 2; e >= 0; --e) {
		let t = r[e];
		if (isObject(t) && t.success === !1 && t.credentialType === `byok` && t.provider === a) {
			let e = typeof t.statusCode == `number` ? t.statusCode : void 0;
			return {
				message: readStringField(t, `error`)?.trim() || void 0,
				transient: e === void 0 || !Number.isFinite(e) || e <= 0 || isRetryableHttpStatus(e)
			};
		}
	}
}
function describeModelCallError(e) {
	let t = extractErrorSignals(e);
	let n = readMaskedByokFailure(t);
	let r = summarizeKnownErrorSignals(t);
	let i = n?.message === void 0 ? r : null;
	let a = i === null ? extractUpstreamRejection(t, n?.message) : null;
	return {
		message: i?.message ?? a?.message ?? toErrorMessage(e),
		refused: n?.transient !== !0 && r?.tags.includes(`refused`) === !0,
		rejection: a,
		summary: i
	};
}
function extractUpstreamRejection(e, t) {
	let n = readModelCallSignals(e);
	if (t !== void 0) return {
		name: upstreamRejectionName(n),
		message: truncateSnippet(t, 800)
	};
	if (isTransientHttpStatus(n.statusCode ?? n.upstreamStatusCode)) return null;
	if (n.apiErrorMessage !== void 0) return {
		name: upstreamRejectionName(n),
		message: n.apiErrorMessage
	};
	if (n.statusCode === 400 && isGatewayErrorSignal(n)) return {
		name: `AI Gateway model request rejected`,
		message: `AI Gateway rejected the model request before the agent produced a response.`
	};
	let r = formatApiCallErrorFallback(n);
	return r === void 0 ? null : {
		name: upstreamRejectionName(n),
		message: r
	};
}
function upstreamRejectionName(e) {
	return isGatewayErrorSignal(e) ? `AI Gateway model request rejected` : `Model provider API error`;
}
function isTransientHttpStatus(e) {
	return e === 408 || e === 429 || e !== void 0 && e >= 500;
}
function isRetryableHttpStatus(e) {
	return e === 408 || e === 409 || e === 429 || e >= 500;
}
function extractUnsupportedProviderToolTypes(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of extractErrorSignals(e).chain) if (n.bodies !== void 0 && n.bodies.length > 0) for (let e of n.bodies) collectUnsupportedToolTypesFromValue(e, t);
	else n.responseBody !== void 0 && collectUnsupportedToolTypes(n.responseBody, t);
	return [...t];
}
function collectUnsupportedToolTypes(e, t) {
	for (let n of UNSUPPORTED_PROVIDER_TOOL_MATCHERS) {
		let r = n(e);
		r !== void 0 && t.add(r);
	}
}
function collectUnsupportedToolTypesFromValue(e, t) {
	if (e != null) {
		if (typeof e == `string`) collectUnsupportedToolTypes(e, t);
		else if (Array.isArray(e)) for (let n of e) collectUnsupportedToolTypesFromValue(n, t);
		else if (isObject(e)) for (let n of Object.values(e)) collectUnsupportedToolTypesFromValue(n, t);
	}
}
function extractModelCallErrorDetails(e) {
	let t = readModelCallSignals(extractErrorSignals(e));
	let n = {};
	e instanceof ContentFilteredModelResponseError && (n.finishReason = `content-filter`, e.generationId && (n.generationId = e.generationId));
	for (let e of DETAIL_KEYS) {
		let r = t[e];
		(typeof r == `string` && r.length > 0 || typeof r == `number` && Number.isFinite(r)) && (n[e] = r);
	}
	return n;
}
function extractMaxOutputTokensRejection(e) {
	let t = readModelCallSignals(extractErrorSignals(e));
	let n = t.statusCode ?? t.upstreamStatusCode;
	if (n !== 400 && n !== 422) return;
	let r = [
		e instanceof Error ? e.message : void 0,
		t.apiErrorMessage,
		t.upstreamMessage,
		t.responseBodySnippet
	].filter((e) => e !== void 0 && e.length > 0).join(` `);
	if (!/\b(?:max_tokens|max_completion_tokens|max_output_tokens|maxOutputTokens)\b/i.test(r) && !/\boutput tokens?\b/i.test(r)) return;
	let i = /(?:<=|maximum(?:\s+of)?|at most|limit(?:\s+of)?|cannot exceed|must be less than or equal to|max(?:imum)?\s+value\s+is|up to)\s*([0-9,]+)/i.exec(r);
	let a = i?.[1] === void 0 ? NaN : Number(i[1].replaceAll(`,`, ``));
	return {
		rejected: !0,
		...Number.isInteger(a) && a >= 256 && { maxAllowed: a }
	};
}
var EmptyModelResponseError = class extends Error {
	finishReason;
	reasoningTail;
	constructor(e) {
		super(`The model did not return a response. Please try again.`, e), this.name = `EmptyModelResponseError`, this.finishReason = e?.finishReason, this.reasoningTail = e?.reasoningTail;
	}
};
var ModelStreamStalledError = class extends Error {
	isRetryable = !0;
	constructor(e) {
		super(`The model stopped responding. Please try again.`, e), this.name = `ModelStreamStalledError`;
	}
};
var ContentFilteredModelResponseError = class extends Error {
	generationId;
	constructor(e) {
		super(`The model provider filtered this response.`), this.name = `ContentFilteredModelResponseError`, this.generationId = e;
	}
};
function normalizeModelStreamError(e) {
	let t = toError(e);
	return t === e || Object.defineProperty(t, "cause", {
		configurable: !0,
		value: e
	}), t;
}
function isNoOutputGeneratedError(e) {
	return extractErrorSignals(e).chain.some((e) => e.name === `AI_NoOutputGeneratedError`);
}
var ModelCredentialFailure = class extends Error {
	code;
	scoped;
	constructor(e, t, n) {
		super(`${e}: ${t.scope}`, { cause: n }), this.name = `ModelCredentialFailure`, this.code = e, this.scoped = t;
	}
};
function credentialErrorIn(e) {
	for (let t of walkCauseChain(e)) if (t instanceof ModelCredentialFailure || isScopedAuthorizationRequiredError(t)) return t;
}
function rejectsCredential(e) {
	return readModelCallSignals(extractErrorSignals(e)).statusCode === 401;
}
function refusesOnlyTheCaller(e, t) {
	let n = readModelCallSignals(extractErrorSignals(e)).statusCode;
	return t && n !== void 0 && n >= 400 && n < 500;
}
function classifyModelCallError(e) {
	if (isTurnCancellation(e) || credentialErrorIn(e) !== void 0) return `terminal`;
	if (e instanceof EmptyModelResponseError) return `recoverable`;
	let t = extractErrorSignals(e);
	if (readMaskedByokFailure(t)?.transient === !0) return `retry`;
	let n = summarizeKnownErrorSignals(t);
	if (n?.tags.includes(`recoverable`) === !0) return `recoverable`;
	if (n?.tags.includes(`config`) === !0) return `terminal`;
	if (n?.tags.includes(`transient`) === !0 || t.chain.some((e) => e.isRetryable === !0) || t.chain[0]?.name === `AI_TypeValidationError`) return `retry`;
	let r = readModelCallSignals(t);
	if (r.statusCode === 402) return `recoverable`;
	if (r.upstreamType !== void 0 && RETRYABLE_GATEWAY_TYPES.has(r.upstreamType)) return `retry`;
	if (r.upstreamType !== void 0 && TERMINAL_GATEWAY_TYPES.has(r.upstreamType) || r.gatewayType === `invalid_request_error` || r.gatewayName === `GatewayInvalidRequestError`) return `terminal`;
	let i = r.statusCode;
	if (i !== void 0) {
		if (isRetryableHttpStatus(i)) return `retry`;
		if (isAmbiguousGatewayInternalBadRequest(r)) return `recoverable`;
		if (i >= 400 && i < 500) return `terminal`;
	}
	return `recoverable`;
}
function readModelCallSignals(e) {
	let t = e.chain.find((e) => e.name?.startsWith(`Gateway`) || e.ownType?.endsWith(`_error`) || e.ownType === `rate_limit_exceeded`);
	let n = e.chain.find((e) => e.name === `AI_APICallError` || e.responseBody !== void 0 || e.bodies !== void 0 && e.bodies.length > 0 || e.hasRequestBody === !0);
	let r = readUpstreamBody(n);
	let i = e.chain.find((e) => e.statusCode !== void 0)?.statusCode;
	return {
		apiCallError: n !== void 0,
		apiErrorMessage: r?.apiErrorMessage ?? firstInformativeApiMessage([n?.message]),
		gatewayName: t?.name,
		gatewayType: t?.ownType,
		generationId: t?.generationId ?? r?.generationId,
		responseBodySnippet: n?.responseBody === void 0 ? void 0 : truncateSnippet(n.responseBody, 1e3),
		statusCode: t?.statusCode ?? n?.statusCode ?? i,
		upstreamMessage: r?.message,
		upstreamStatusCode: n?.statusCode,
		upstreamType: r?.type
	};
}
function readUpstreamBody(e) {
	for (let t of e?.bodies ?? []) {
		if (!isObject(t)) continue;
		let e = readObjectField(t, `error`);
		let n = readStringField(t, `generationId`);
		let r = readStringField(e, `message`) ?? readStringField(t, `message`);
		let i = readStringField(e, `type`) ?? readStringField(t, `type`);
		let a = firstInformativeApiMessage([
			r,
			...readNestedApiErrorMessages(e),
			...readNestedApiErrorMessages(t)
		]);
		if (r !== void 0 || i !== void 0 || n !== void 0 || a !== void 0) return {
			apiErrorMessage: a,
			generationId: n,
			message: r,
			type: i
		};
	}
}
function readStringField(e, t) {
	if (!isObject(e)) return;
	let n = e[t];
	return typeof n == `string` && n.length > 0 ? n : void 0;
}
function readObjectField(e, t) {
	if (!isObject(e)) return;
	let n = e[t];
	return isObject(n) ? n : void 0;
}
function readNestedApiErrorMessages(e) {
	if (!isObject(e)) return [];
	let t = [];
	for (let n of [`message`, `error_description`]) {
		let r = readStringField(e, n);
		r !== void 0 && t.push(r);
	}
	return appendNestedApiFieldMessages(t, e.error), appendNestedApiFieldMessages(t, e.code), t;
}
function appendNestedApiFieldMessages(e, t) {
	if (typeof t == `string`) t.length > 0 && e.push(t);
	else if (isObject(t)) {
		for (let n of [
			`message`,
			`error`,
			`description`,
			`error_description`
		]) {
			let r = readStringField(t, n);
			r !== void 0 && e.push(r);
		}
		appendNestedApiFieldMessages(e, t.error);
	}
}
function firstInformativeApiMessage(e) {
	for (let t of e) if (t !== void 0 && isInformativeApiMessage(t)) return truncateSnippet(t, 800);
}
function isInformativeApiMessage(e) {
	let t = e.trim();
	return t.length > 0 && !UNINFORMATIVE_MESSAGES.has(t);
}
function formatApiCallErrorFallback(e) {
	if (!e.apiCallError) return;
	let t = e.statusCode ?? e.upstreamStatusCode;
	let n = e.responseBodySnippet;
	let r = e.upstreamType !== void 0 && isInformativeApiMessage(e.upstreamType) ? e.upstreamType : void 0;
	if (t === void 0 && n === void 0 && r === void 0) return;
	let i = [t === void 0 ? void 0 : `HTTP ${t}`, r].filter((e) => e !== void 0).join(`, `);
	let a = i.length === 0 ? `Model provider API request failed` : `Model provider API request failed (${i})`;
	return n === void 0 ? `${a}.` : `${a}: ${n}`;
}
function isGatewayErrorSignal(e) {
	return e.gatewayName !== void 0 || e.gatewayType !== void 0;
}
function isAmbiguousGatewayInternalBadRequest(e) {
	return e.statusCode === 400 && (e.gatewayName === `GatewayInternalServerError` || e.gatewayType === `internal_server_error`) && (e.upstreamType === void 0 || e.upstreamType === `internal_server_error`);
}
function truncateSnippet(e, t) {
	return e.length <= t ? e : `${e.slice(0, t)}...<truncated>`;
}
function isContextOverflowError(e) {
	return summarizeKnownError(e)?.id === `model-context-overflow`;
}
function isImageRejectionError(e) {
	return summarizeKnownError(e)?.id === `model-image-rejected`;
}
const MODEL_DEFINITION = Symbol.for(`eve.model-definition`);
const MODEL_SIGN_IN_PREFIX = `eve__model__`;
function isDefinedModel(e) {
	return typeof e == `object` && !!e && Reflect.get(e, MODEL_DEFINITION) === !0;
}
function isModelSignInName(e) {
	return e.startsWith(MODEL_SIGN_IN_PREFIX);
}
function modelSignInName(e) {
	return `${MODEL_SIGN_IN_PREFIX}${e.authKey ?? sanitizeScopeSegment(e.auth.vercelConnect.connector)}`;
}
const EXPLICIT_REASONING_LEVELS = [
	`none`,
	`minimal`,
	`low`,
	`medium`,
	`high`,
	`xhigh`
];
function formatLanguageModelGatewayId(e) {
	return typeof e == `string` ? e : isDefinedModel(e) ? e.id : `${e.provider.split(`.`)[0]}/${e.modelId.replace(/^(claude-[a-z]+-\d+)-(\d+)$/, `$1.$2`)}`;
}
function isRuntimeLanguageModel(e) {
	if (typeof e != `object` || !e) return !1;
	let t = e;
	return (t.specificationVersion === `v2` || t.specificationVersion === `v3` || t.specificationVersion === `v4`) && typeof t.provider == `string` && typeof t.modelId == `string` && typeof t.doGenerate == `function` && typeof t.doStream == `function`;
}
function toAiSdkLanguageModel(e) {
	return e;
}
function isAgentReasoningDefinition(e) {
	return typeof e == `string` && (e === `provider-default` || EXPLICIT_REASONING_LEVELS.includes(e));
}
async function credentialedModel(e) {
	if (!isDefinedModel(e)) return { model: e };
	let t = createAuthorizationExecution();
	let n = scopedAuthorization(e);
	let create = async () => createdModel(e, await credentialFor(t, n), n);
	let r = await create();
	let i = !1;
	return {
		model: wrapLanguageModel({
			middleware: {
				wrapGenerate: ({ params: e }) => r.doGenerate(e),
				wrapStream: ({ params: e }) => r.doStream(e)
			},
			model: r
		}),
		scoped: n,
		async renew(e) {
			await evictScopedToken(n), i && t.requireAuth(n, e), i = !0, r = await create();
		}
	};
}
function scopedAuthorization(e) {
	return {
		authorization: e.auth,
		connection: { url: `` },
		scope: modelSignInName(e)
	};
}
async function credentialFor(e, t) {
	try {
		return await e.getToken(t);
	} catch (e) {
		throw isScopedAuthorizationRequiredError(e) ? e : new ModelCredentialFailure(credentialFailureCode(e), t, e);
	}
}
function createdModel(e, t, n) {
	try {
		let n = e.create(t);
		if (!isRuntimeLanguageModel(n)) throw Error(`create returned no language model.`);
		return wrapLanguageModel({
			middleware: {},
			model: n
		});
	} catch (e) {
		throw new ModelCredentialFailure(`MODEL_CREATE_FAILED`, n, e);
	}
}
function credentialFailureCode(e) {
	return isConnectionAuthorizationFailedError(e) ? `MODEL_AUTHORIZATION_FAILED` : `MODEL_CREDENTIAL_FAILED`;
}
async function prepareModelSignIn(e) {
	if (!supportsInteractiveAuthorization(e.scoped.authorization)) throw new ModelCredentialFailure(`MODEL_AUTHORIZATION_FAILED`, e.scoped, e.cause);
	try {
		return await handleAuthorizationError(e, { evictToken: !1 });
	} catch (t) {
		throw new ModelCredentialFailure(credentialFailureCode(t), e.scoped, t);
	}
}
function credentialFailureMessage({ code: e, cause: t, scoped: n }, r) {
	let i = providerName(r, n);
	switch (e) {
		case `MODEL_AUTHORIZATION_FAILED`: return signInFailureMessage(i, t);
		case `MODEL_CREATE_FAILED`: return `eve couldn't build the model from the ${i} credential.`;
		case `MODEL_CREDENTIAL_FAILED`: return `eve couldn't get the ${i} credential.`;
	}
}
function signInFailureMessage(e, t) {
	if (!isConnectionAuthorizationFailedError(t)) return rejectsCredential(t) ? `${e} rejected the credential.` : `The turn got no ${e} credential.`;
	switch (t.reason) {
		case "access_denied":
		case `sign_in_cancelled`: return `The ${e} sign-in ended without a credential.`;
		case `sign_in_unavailable`: return `A scheduled turn can't ask for the ${e} sign-in.`;
		case `principal_required`: return `The ${e} credential needs a signed-in user.`;
		case `token_rejected_after_authorization`: return `${e} rejected the credential from the sign-in.`;
		case `app_not_installed`:
		case `authorization_callback_unavailable`: return `The turn got no ${e} credential.`;
		default: return `${e}: ${t.message}`;
	}
}
function providerName(e, t) {
	let n = Object.values(e.interactions).flatMap((e) => e.request.signIn ?? []).findLast((e) => e.name === t.scope);
	return t.authorization.displayName ?? n?.displayName ?? displayProperName(t.scope);
}
const WEB_SEARCH_OPENAI_OUTPUT_SCHEMA = {
	$schema: `http://json-schema.org/draft-07/schema#`,
	additionalProperties: !1,
	properties: {
		action: { oneOf: [
			{
				additionalProperties: !1,
				properties: {
					queries: {
						items: { type: `string` },
						type: `array`
					},
					query: { type: `string` },
					type: {
						const: `search`,
						type: `string`
					}
				},
				required: [`type`],
				type: `object`
			},
			{
				additionalProperties: !1,
				properties: {
					type: {
						const: `openPage`,
						type: `string`
					},
					url: { anyOf: [{ type: `string` }, { type: `null` }] }
				},
				required: [`type`],
				type: `object`
			},
			{
				additionalProperties: !1,
				properties: {
					pattern: { anyOf: [{ type: `string` }, { type: `null` }] },
					type: {
						const: `findInPage`,
						type: `string`
					},
					url: { anyOf: [{ type: `string` }, { type: `null` }] }
				},
				required: [`type`],
				type: `object`
			}
		] },
		sources: {
			items: { oneOf: [{
				additionalProperties: !1,
				properties: {
					type: {
						const: `url`,
						type: `string`
					},
					url: { type: `string` }
				},
				required: [`type`, `url`],
				type: `object`
			}, {
				additionalProperties: !1,
				properties: {
					name: { type: `string` },
					type: {
						const: `api`,
						type: `string`
					}
				},
				required: [`type`, `name`],
				type: `object`
			}] },
			type: `array`
		}
	},
	type: `object`
};
const WEB_SEARCH_ANTHROPIC_OUTPUT_SCHEMA = {
	$schema: `http://json-schema.org/draft-07/schema#`,
	items: {
		additionalProperties: !1,
		properties: {
			encryptedContent: { type: `string` },
			pageAge: { anyOf: [{ type: `string` }, { type: `null` }] },
			title: { anyOf: [{ type: `string` }, { type: `null` }] },
			type: {
				const: `web_search_result`,
				type: `string`
			},
			url: { type: `string` }
		},
		required: [
			`url`,
			`title`,
			`pageAge`,
			`encryptedContent`,
			`type`
		],
		type: `object`
	},
	type: `array`
};
const WEB_SEARCH_GOOGLE_OUTPUT_SCHEMA = {
	$schema: `http://json-schema.org/draft-07/schema#`,
	additionalProperties: !1,
	properties: {},
	type: `object`
};
const WEB_SEARCH_EXA_OUTPUT_SCHEMA = {
	$schema: `http://json-schema.org/draft-07/schema#`,
	anyOf: [{
		properties: {
			costDollars: {
				additionalProperties: !1,
				properties: {
					search: {
						additionalProperties: { type: `number` },
						type: `object`
					},
					total: { type: `number` }
				},
				type: `object`
			},
			requestId: { type: `string` },
			resolvedSearchType: { type: `string` },
			results: {
				items: {
					properties: {
						author: { anyOf: [{ type: `string` }, { type: `null` }] },
						entities: {
							items: {
								properties: {
									id: { type: `string` },
									properties: { type: `object` },
									type: { type: `string` },
									version: { type: `number` }
								},
								required: [
									`id`,
									`type`,
									`version`,
									`properties`
								],
								type: `object`
							},
							type: `array`
						},
						extras: {
							additionalProperties: !1,
							properties: {
								imageLinks: {
									items: { type: `string` },
									type: `array`
								},
								links: {
									items: { type: `string` },
									type: `array`
								}
							},
							type: `object`
						},
						favicon: { anyOf: [{ type: `string` }, { type: `null` }] },
						highlightScores: {
							items: { type: `number` },
							type: `array`
						},
						highlights: {
							items: { type: `string` },
							type: `array`
						},
						id: { type: `string` },
						image: { anyOf: [{ type: `string` }, { type: `null` }] },
						publishedDate: { anyOf: [{ type: `string` }, { type: `null` }] },
						score: { anyOf: [{ type: `number` }, { type: `null` }] },
						subpages: {
							items: {},
							type: `array`
						},
						summary: { type: `string` },
						text: { type: `string` },
						title: { anyOf: [{ type: `string` }, { type: `null` }] },
						url: { type: `string` }
					},
					required: [`url`, `id`],
					type: `object`
				},
				type: `array`
			},
			searchTime: { type: `number` },
			searchType: { type: `string` }
		},
		required: [`requestId`, `results`],
		type: `object`
	}, {
		additionalProperties: !1,
		properties: {
			error: {
				enum: [
					`api_error`,
					`rate_limit`,
					`timeout`,
					`invalid_input`,
					`configuration_error`,
					`execution_error`,
					`unknown`
				],
				type: `string`
			},
			message: { type: `string` },
			statusCode: { type: `number` }
		},
		required: [`error`, `message`],
		type: `object`
	}]
};
const WEB_SEARCH_PARALLEL_OUTPUT_SCHEMA = {
	$schema: `http://json-schema.org/draft-07/schema#`,
	anyOf: [{
		additionalProperties: !1,
		properties: {
			results: {
				items: {
					additionalProperties: !1,
					properties: {
						excerpt: { type: `string` },
						publishDate: { anyOf: [{ type: `string` }, { type: `null` }] },
						relevanceScore: { type: `number` },
						title: { type: `string` },
						url: { type: `string` }
					},
					required: [
						`url`,
						`title`,
						`excerpt`
					],
					type: `object`
				},
				type: `array`
			},
			searchId: { type: `string` }
		},
		required: [`searchId`, `results`],
		type: `object`
	}, {
		additionalProperties: !1,
		properties: {
			error: {
				enum: [
					`api_error`,
					`rate_limit`,
					`timeout`,
					`invalid_input`,
					`configuration_error`,
					`unknown`
				],
				type: `string`
			},
			message: { type: `string` },
			statusCode: { type: `number` }
		},
		required: [`error`, `message`],
		type: `object`
	}]
};
function withOutputSchema(e, t) {
	return {
		...e,
		outputSchema: jsonSchema(t)
	};
}
const builtinProviderTools = {
	openai: async () => {
		let { openai: e } = await import("./_15.mjs");
		return withOutputSchema(e.tools.webSearch({}), WEB_SEARCH_OPENAI_OUTPUT_SCHEMA);
	},
	anthropic: async () => {
		let { anthropic: e } = await import("./_12.mjs");
		return withOutputSchema(e.tools.webSearch_20250305(), WEB_SEARCH_ANTHROPIC_OUTPUT_SCHEMA);
	},
	google: async () => {
		let { google: e } = await import("./_13.mjs");
		return withOutputSchema(e.tools.googleSearch({}), WEB_SEARCH_GOOGLE_OUTPUT_SCHEMA);
	}
};
function resolveWebSearchOutputSchema(e) {
	switch (e) {
		case `anthropic`: return WEB_SEARCH_ANTHROPIC_OUTPUT_SCHEMA;
		case `exa`: return WEB_SEARCH_EXA_OUTPUT_SCHEMA;
		case `google`: return WEB_SEARCH_GOOGLE_OUTPUT_SCHEMA;
		case `openai`: return WEB_SEARCH_OPENAI_OUTPUT_SCHEMA;
		case `parallel`: return WEB_SEARCH_PARALLEL_OUTPUT_SCHEMA;
	}
}
function resolveWebSearchBackend(e, t = { provider: `parallel` }) {
	return e.gateway ? t.provider === `native` ? resolveNativeWebSearchBackend(e) ?? t.fallback ?? null : t.provider : resolveNativeWebSearchBackend(e);
}
function resolveNativeWebSearchBackend(e) {
	return !NATIVE_WEB_SEARCH_BACKENDS.has(e.provider) || e.provider === `google` && e.googleSearchDropsTools ? null : e.provider;
}
const NATIVE_WEB_SEARCH_BACKENDS = /* @__PURE__ */ new Set([
	`anthropic`,
	`google`,
	`openai`
]);
async function resolveWebSearchProviderTool(e) {
	switch (e) {
		case `browserbase`: {
			let { gateway: e } = await import("./_7.mjs");
			return e.tools.browserbaseSearch();
		}
		case `tako`: {
			let { gateway: e } = await import("./_7.mjs");
			return e.tools.takoSearch();
		}
		case `exa`: {
			let { gateway: t } = await import("./_7.mjs");
			return attachWebSearchOutputSchema(t.tools.exaSearch({
				contents: { highlights: { maxCharacters: 1e3 } },
				numResults: 10
			}), e);
		}
		case `parallel`: {
			let { gateway: t } = await import("./_7.mjs");
			return attachWebSearchOutputSchema(t.tools.parallelSearch(), e);
		}
		case `openai`:
		case `anthropic`:
		case `google`: return await builtinProviderTools[e]();
	}
}
function attachWebSearchOutputSchema(e, t) {
	return {
		...e,
		outputSchema: jsonSchema(resolveWebSearchOutputSchema(t))
	};
}
const passThroughMessage = (e) => e.message;
const passThroughHint = (e) => e.hint;
const SANDBOX_RULES = [{
	id: `sandbox-docker-cli-missing`,
	name: `Docker CLI not found`,
	tags: [`sandbox`, `config`],
	when: nameIs(`DockerUnavailableError`),
	message: passThroughMessage,
	hint: passThroughHint
}, {
	id: `sandbox-docker-daemon-unreachable`,
	name: `Docker daemon unreachable`,
	tags: [`sandbox`, `config`],
	when: nameIs(`DockerDaemonUnavailableError`),
	message: passThroughMessage,
	hint: passThroughHint
}];
const WORKFLOW_RULES = [
	{
		id: `workflow-store-version-mismatch`,
		name: `Local session store incompatible`,
		tags: [`workflow`],
		when: nameIs(`NewerSchemaError`),
		message: "The local workflow store (`.eve/.workflow-data`) was written by a newer eve version.",
		hint: `Upgrade eve, or remove that directory to reset local sessions, then retry.`
	},
	{
		id: `workflow-store-inaccessible`,
		name: `Local session store inaccessible`,
		tags: [`workflow`],
		when: nameIs(`DataDirAccessError`),
		message: "The local workflow store (`.eve/.workflow-data`) could not be created or accessed.",
		hint: `Check filesystem permissions and free disk space, then retry.`
	},
	{
		id: `workflow-replay-divergence`,
		name: `Durable replay diverged`,
		tags: [`workflow`],
		when: nameIs(`ReplayDivergenceError`),
		message: `The durable workflow replay diverged from the recorded run — usually caused by code changing mid-session in a way the runtime cannot reconcile.`,
		hint: "Start a fresh session (`/new` in `eve dev`)."
	},
	{
		id: `workflow-event-log-corrupted`,
		name: `Durable event log corrupted`,
		tags: [`workflow`],
		when: nameIs(`CorruptedEventLogError`),
		message: `The durable event log for this run is corrupted.`,
		hint: "Remove `.eve/.workflow-data` to reset local sessions, then retry."
	},
	{
		id: `workflow-run-not-found`,
		name: `Session run not found`,
		tags: [`workflow`],
		when: nameIs(`WorkflowRunNotFoundError`),
		message: `This session's durable run no longer exists (the local store was reset or pruned).`,
		hint: `Start a new session.`
	}
];
function bindSandboxAbortSignal(e, t) {
	let compose = (e) => AbortSignal.any(e === void 0 ? [t] : [t, e]);
	let n = {
		...e,
		run: (t) => e.run({
			...t,
			signal: compose(t.signal)
		}),
		spawn: (t) => e.spawn({
			...t,
			signal: compose(t.signal)
		}),
		readFile: (t) => e.readFile({
			...t,
			signal: compose(t.signal)
		}),
		readBinaryFile: (t) => e.readBinaryFile({
			...t,
			signal: compose(t.signal)
		}),
		readTextFile: (t) => e.readTextFile({
			...t,
			signal: compose(t.signal)
		}),
		writeFile: (t) => e.writeFile({
			...t,
			signal: compose(t.signal)
		}),
		writeBinaryFile: (t) => e.writeBinaryFile({
			...t,
			signal: compose(t.signal)
		}),
		writeTextFile: (t) => e.writeTextFile({
			...t,
			signal: compose(t.signal)
		}),
		writeFiles: (t) => e.writeFiles({
			...t,
			signal: compose(t.signal)
		}),
		removePath: (t) => e.removePath({
			...t,
			signal: compose(t.signal)
		})
	};
	return forwardSessionFastPaths(e, n, compose);
}
function readWorkflowFunctionId(e) {
	if (typeof e != `function`) return;
	let t = Reflect.get(e, `workflowId`);
	return typeof t == `string` && t.length > 0 ? t : void 0;
}
const programAgentCallWorkflowReference = { workflowId: `workflow//eve//programAgentCallWorkflow` };
function mintClearance(e, t) {
	return t === void 0 ? { callId: e } : {
		callId: e,
		clearedBy: t
	};
}
function approvedClearance(e, t) {
	let n = Object.values(e.interactions).filter((e) => e.request.kind === `approval` && e.origin === void 0 && `callId` in e.subject && e.subject.callId === t).sort((e, t) => e.introducedAt - t.introducedAt).at(-1);
	if (n?.status === `settled` && n.outcome === `accepted`) return mintClearance(t, { interactionId: n.interactionId });
}
function requireClearance(e, t) {
	if (e.callId !== t) throw Error(`Call "${t}" can't run on the clearance of call "${e.callId}".`);
}
function admitWorkflowTask(e, t) {
	requireClearance(t, e.callId);
	let n = {
		...e,
		clearedBy: t.clearedBy
	};
	return {
		...n,
		admission: {
			callId: t.callId,
			fingerprint: fingerprint(n)
		}
	};
}
function hasWorkflowAdmission(e) {
	return e.admission?.callId === e.callId && e.admission.fingerprint === fingerprint(e);
}
function fingerprint(e) {
	return createHash(`sha256`).update(stableJson([
		e.callId,
		e.toolName,
		e.workflowId,
		e.entry,
		e.input,
		e.executeInput,
		e.clearedBy
	])).digest(`hex`);
}
function stableJson(e) {
	return JSON.stringify(e, (e, t) => typeof t != `object` || !t || Array.isArray(t) ? t : Object.fromEntries(Object.keys(t).sort().map((e) => [e, t[e]])));
}
async function agentToolServeWorkflow(e, t) {
	"use workflow";
	return await serveAgentTool(e, t);
}
async function serveAgentTool(e, t) {
	let n = t.agent(t.toolName);
	return await serveAgentLoop(await e(), e, t, (e) => sendToAgent(n, e));
}
async function agentModelsServeWorkflow(e, t) {
	"use workflow";
	let n = await e();
	let r = n.input.model;
	let i = n.input.reasoning;
	let a = r === void 0 && i === void 0 ? void 0 : {
		...r !== void 0 && { model: r },
		...i !== void 0 && { reasoning: i }
	};
	let o = t.agent(`agent`, a);
	return await serveAgentLoop(n, e, t, (e) => {
		if (e.input.model !== void 0 && e.input.model !== r) throw Error(`An agent task keeps the model it started with. This task has ended; start a new task to use another model.`);
		if (e.input.reasoning !== void 0 && e.input.reasoning !== i) throw Error(`An agent task keeps the reasoning effort it started with. This task has ended; start a new task to use another reasoning effort.`);
		return sendToAgent(o, e);
	});
}
async function serveAgentLoop(e, t, n, r) {
	let i = r(e);
	let a = t();
	for (;;) {
		let e = await Promise.race([i.result.then((e) => ({
			kind: `result`,
			result: e
		})), a.then((e) => ({
			call: e,
			kind: `call`
		}))]);
		if (e.kind === `call`) i.signal.aborted && await i.result.catch(() => void 0), i = r(e.call), a = t();
		else {
			if (!i.signal.aborted) {
				let o = turnReply(e.result, n.toolName);
				let s = t();
				if (s !== a) {
					i = r(await a), a = s;
					continue;
				}
				n.reply(o);
			}
			i = r(await a), a = t();
		}
	}
}
function turnReply(e, t) {
	switch (e.status) {
		case `completed`: return e.reply ?? ``;
		case `failed`: throw Error(`The agent's turn failed: ${e.error.message}\nThis task has ended; to retry, call ${t} without taskId.`);
		case `cancelled`: throw Error(`The agent's turn was cancelled before it finished, so it has no result.\nThis task has ended; to retry, call ${t} without taskId.`);
	}
}
function sendToAgent(e, t) {
	return {
		result: e.send(t.input.message, { signal: t.abortSignal }).then((e) => e.result()),
		signal: t.abortSignal
	};
}
agentToolServeWorkflow.workflowId = `workflow//eve//agentToolServeWorkflow`, agentModelsServeWorkflow.workflowId = `workflow//eve@1.11.0//agentModelsServeWorkflow`;
function programCallKind(e) {
	return e.execute === void 0 ? isAgentTool(e) || isAgentModelsTool(e) ? `agent` : isWorkflowProgramTool(e) ? `program` : entryPointOf(e) === `serve` ? `serve` : `workflow` : `inline`;
}
function isWorkflowProgramTool(e) {
	return e.workflowProgram !== void 0;
}
function isAgentModelsTool(e) {
	let t = readWorkflowFunctionId(agentModelsServeWorkflow);
	return t !== void 0 && e.workflowId === t;
}
function splitProgramAgentInput(e, t) {
	if (!isObject(t)) return { input: t };
	let { outputSchema: n, ...r } = t;
	return r["taskId"] === void 0 ? n === void 0 ? { input: r } : isObject(n) ? {
		input: r,
		outputSchema: n
	} : { issue: `"${e}" takes outputSchema as a JSON Schema object.` } : { issue: `"${e}" starts a new agent session on every call from a program, so it takes no taskId. Put everything the agent needs in message.` };
}
function collectProgramWorkflowCalls(e, t) {
	return e.map(({ callId: e, clearance: n, input: r, toolName: i }) => {
		requireClearance(n, e);
		let a = t.get(i);
		if (a?.workflowId === void 0) throw Error(`Workflow tool "${i}" has no workflow.`);
		return admitWorkflowTask({
			...programCallKind(a) === `agent` ? {
				executeInput: agentCallInput(a, i, r),
				workflowId: programAgentCallWorkflowReference.workflowId
			} : {
				executeInput: a.executeInput?.(r),
				workflowId: a.workflowId
			},
			callId: e,
			entry: { entryPoint: `execute` },
			input: r,
			kind: `workflow-task`,
			toolName: i
		}, n);
	});
}
function agentCallInput(e, t, n) {
	let { message: r, model: i, outputSchema: a, reasoning: o } = n;
	return {
		message: typeof r == `string` ? r : ``,
		target: isAgentModelsTool(e) ? `agent` : t,
		...typeof i == `string` && { model: i },
		...typeof o == `string` && { reasoning: o },
		...isObject(a) && { outputSchema: a }
	};
}
function skillTarget(e) {
	return isObject(e) && typeof e.name == `string` ? e.name : void 0;
}
function answerFromText(e, t) {
	let { interactionId: n, request: r } = t;
	let i = e.trim();
	if (i.length === 0) return;
	let a = i.toLowerCase();
	if (r.options !== void 0 && r.options.length > 0) {
		let e = matchOption(a, r.options);
		if (e !== void 0) return {
			interactionId: n,
			optionId: e.id
		};
	}
	if (r.allowFreeform === !0 || r.options === void 0 || r.options.length === 0) return {
		interactionId: n,
		text: i
	};
}
function matchOption(e, t) {
	let n = t.find((t) => t.id.toLowerCase() === e);
	if (n !== void 0) return n;
	let r = t.find((t) => t.label.toLowerCase() === e);
	if (r !== void 0) return r;
	let i = Number(e);
	if (Number.isInteger(i) && i > 0 && i <= t.length) return t[i - 1];
}
function awaitedRequestIds(e) {
	let t = e.projection.view;
	return /* @__PURE__ */ new Set([...ownOpenRequestIds(e), ...e.turn.batches.flatMap((e) => batchApprovalAsks(e).filter((e) => t.interactions[e.interactionId] === void 0).map((e) => e.interactionId))]);
}
function resolveTextInput(e, t) {
	let n = readAnswerText(t);
	if (t === void 0 || n === void 0) return t;
	let r = new Set(openRequests(e).map((e) => e.interactionId));
	if (t.answers?.some((e) => r.has(e.interactionId))) return t;
	let i = promptQueueHead(e);
	let a = i === void 0 ? void 0 : answerFromText(n, i);
	let o = typedAnswers(t, a === void 0 ? [] : [a]);
	return o === void 0 ? t : compactInput(consumeTypedMessage(t, o));
}
function resolveTypedApproval(e, t) {
	let n = readAnswerText(t);
	if (t === void 0 || n === void 0) return t;
	let r = new Set((t.answers ?? []).map(({ interactionId: e }) => e));
	let i = promptQueueHead(e.projection.view, (e) => r.has(e));
	let a = e.turn.batches.some((e) => batchApprovalAsks(e).some((e) => e.interactionId === i?.interactionId));
	if (i === void 0 || !a || i.request.kind !== `approval`) return t;
	let o = answerFromText(n, i);
	let s = typedAnswers(t, o === void 0 ? [] : [o]);
	return s === void 0 ? t : consumeTypedMessage(t, s);
}
function consumeTypedMessage(e, t) {
	return {
		...e,
		answers: [...e.answers ?? [], ...t],
		context: void 0,
		deliveries: withoutHistory(e.deliveries),
		history: void 0,
		message: void 0,
		messageConsumed: !0
	};
}
function withoutHistory(e) {
	return e?.map(({ history: e, ...t }) => t);
}
function typedAnswers(e, t) {
	let n = e.deliveries?.at(-1)?.deliveryId;
	if (n !== void 0 && t.length !== 0) return t.map((e, t) => ({
		...e,
		deliveryId: n,
		responseId: typedResponseId(n, t)
	}));
}
function typedResponseId(e, t) {
	return `response_${e}_typed_${String(t)}`;
}
function isEmptyInput(e) {
	return Object.keys(compactInput(e)).length === 0;
}
function withoutResponses(e) {
	if (e === void 0) return;
	let { answers: t, messageConsumed: n, ...r } = e;
	return r;
}
function turnInputOnly(e) {
	if (e === void 0) return;
	let t = {};
	(e.context?.length ?? 0) > 0 && (t.context = e.context), (e.history?.length ?? 0) > 0 && (t.history = e.history), e.message !== void 0 && e.messageConsumed !== !0 && (t.message = e.message);
	let n = preserveClientContext(t, e);
	return isEmptyInput(n) ? void 0 : n;
}
function withoutTurnInput(e) {
	let t = {};
	return (e?.answers?.length ?? 0) > 0 && (t.answers = e.answers), (e?.deliveries?.length ?? 0) > 0 && (t.deliveries = e.deliveries), e?.outputSchema !== void 0 && (t.outputSchema = e.outputSchema), t;
}
function compactInput(e) {
	if (e === void 0) return {};
	let t = {};
	return (e.deliveries?.length ?? 0) > 0 && (t.deliveries = e.deliveries), (e.context?.length ?? 0) > 0 && (t.context = e.context), (e.history?.length ?? 0) > 0 && (t.history = e.history), (e.answers?.length ?? 0) > 0 && (t.answers = e.answers), e.message !== void 0 && (t.message = e.message), e.messageConsumed === !0 && (t.messageConsumed = !0), e.outputSchema !== void 0 && (t.outputSchema = e.outputSchema), preserveClientContext(t, e);
}
function standingAnswers(e) {
	let t = /* @__PURE__ */ new Map();
	let n = Object.values(e.responses).sort((e, t) => e.introducedAt - t.introducedAt);
	for (let e of n) e.status === `admitted` && t.set(e.interactionId, e);
	return t;
}
function responseOf(e, t) {
	if (t?.value === void 0) return;
	let n = { interactionId: e };
	return t.value.optionId !== void 0 && (n.optionId = t.value.optionId), t.value.text !== void 0 && (n.text = t.value.text), n;
}
function settleInteraction(e, t, n, r = {}) {
	let { answer: i, reason: a, response: o } = r;
	return i !== void 0 && e.settle(i.responseId, `applied`), e.closeOthers(t, i?.responseId), interactionSettled(t, n, {
		cause: i === void 0 ? void 0 : { responseId: i.responseId },
		reason: a,
		response: o
	});
}
function responseLedger(e) {
	let t = [];
	let n = /* @__PURE__ */ new Map();
	let r = /* @__PURE__ */ new Map();
	for (let t of Object.values(e.responses)) r.set(t.responseId, t.status);
	let submit = (i) => {
		for (let a of i) {
			let { deliveryId: i, interactionId: o, optionId: s, responseId: c, text: l } = a;
			if (r.has(c) || e.interactions[o]?.status !== `open`) continue;
			n.set(c, a), r.set(c, `submitted`);
			let u = {};
			s !== void 0 && (u.optionId = s), l !== void 0 && (u.text = l), t.push(responseSubmitted({
				deliveryId: i,
				interactionId: o,
				responseId: c,
				value: u
			}));
		}
	};
	let interactionOf = (t) => n.get(t)?.interactionId ?? e.responses[t]?.interactionId;
	let order = (t) => e.responses[t]?.introducedAt ?? 2 ** 53 - 1;
	let openFor = (e) => [...r].filter(([t, n]) => n !== `settled` && interactionOf(t) === e).map(([e]) => e).sort((e, t) => order(e) - order(t));
	let settle = (e, n, i) => {
		let a = r.get(e);
		a !== void 0 && a !== `settled` && (r.set(e, `settled`), t.push(responseSettled(e, n, i)));
	};
	return {
		admit(e) {
			if (r.get(e) !== `submitted`) return;
			let n = interactionOf(e);
			if (n !== void 0) for (let t of openFor(n)) t !== e && r.get(t) === `admitted` && settle(t, `abandoned`, `revised`);
			r.set(e, `admitted`), t.push(responseAdmitted(e));
		},
		closeOthers(e, t) {
			for (let n of openFor(e)) n !== t && settle(n, r.get(n) === `admitted` ? `abandoned` : `withdrawn`);
		},
		facts: () => t,
		submit,
		settle
	};
}
function principalOf(e) {
	return e == null || e.principalType === `anonymous` ? "anonymous" : JSON.stringify([
		e.authenticator,
		e.issuer ?? null,
		e.principalType,
		e.principalId
	]);
}
function continueTurnAuth(e, t, n) {
	if (t === void 0) return e;
	if (principalOf(t) !== principalOf(e)) {
		if (n === `retain`) return e;
		throw Error(`A message from another principal cannot join a running turn. Gate it with isSteeringDelivery so it waits for the turn to end.`);
	}
	return t;
}
function steeredByAfter(e, t, n) {
	return n == null || principalOf(n) === `anonymous` ? e : principalOf(n) === principalOf(t) ? [] : e.some((e) => principalOf(e) === principalOf(n)) ? e : [...e, n];
}
function resolvePreDeliverPrincipal(e) {
	let t = principalOf(e.deliveryAuth) === principalOf(e.previousAuth);
	let n = e.hasOpenApproval && e.hasMessagePayload && (e.previousSteeredBy?.length ?? 0) > 0 && e.deliverySteeredBy === void 0 && e.deliveryAuth != null && principalOf(e.deliveryAuth) !== `anonymous` && t;
	let r = e.previousAuth;
	let i;
	e.deliveryAuth !== void 0 && (e.startedBetweenTurns ? (r = e.deliveryAuth ?? null, i = e.deliveryAuth ?? null) : e.hasMessagePayload && t && (r = e.deliveryAuth ?? null));
	let a = e.startedBetweenTurns && e.sessionStarted ? [] : e.previousSteeredBy;
	return e.hasDelivery && e.hasMessagePayload && (e.deliverySteeredBy === void 0 ? !e.startedBetweenTurns && !n && (e.principalPolicy === `retain` || e.deliveryAuth !== void 0 && t) && (a = steeredByAfter(e.previousSteeredBy ?? [], e.previousAuth, e.deliveryAuth)) : a = e.deliverySteeredBy), {
		deferCallerSteeredClear: n,
		setInitiator: i,
		steeredBy: a,
		turnAuth: r
	};
}
function resolvePostDeliverPrincipal(e) {
	let t = e.hasAnswers && !e.hadInitiator;
	let n = e.hasAnswers || e.ignoredActiveDelivery ? e.previousAuth : e.hasDelivery && !e.startedBetweenTurns ? e.resolvedHasMessage ? continueTurnAuth(e.previousAuth, e.deliveryAuth, e.principalPolicy) : e.previousAuth : e.currentAuth;
	let r = e.hasDelivery && !e.hasAnswers && !e.ignoredActiveDelivery && e.resolvedHasMessage;
	let i = e.deferCallerSteeredClear && r;
	let a = e.startedBetweenTurns && e.sessionStarted ? [] : e.previousSteeredBy;
	return r ? e.deliverySteeredBy === void 0 ? !e.startedBetweenTurns && !i && (a = steeredByAfter(e.previousSteeredBy ?? [], n, e.deliveryAuth)) : a = e.deliverySteeredBy : e.startedBetweenTurns || (a = e.previousSteeredBy ?? []), {
		clearInitiator: t,
		shouldDeferCallerClear: i,
		steeredBy: a,
		turnAuth: n
	};
}
const EVENT_CHANNEL_KINDS = /* @__PURE__ */ new Set([`channel-subscriptions`, `mcp-events`]);
function isEventChannelKind(e) {
	return EVENT_CHANNEL_KINDS.has(e);
}
function isSteeringDelivery(e, t, n) {
	if (e.deliveryMetadata?.some(({ channelKind: e }) => isEventChannelKind(e)) || e.reply === !0) return !1;
	let r = n?.paused === !0 || n?.heldOnPerson === !0;
	let i = e.principalPolicy === `retain` && e.auth != null && principalOf(e.auth) !== "anonymous";
	return (n?.heldOnPerson === !0 || (e.turnPolicy ?? `steer`) === `steer`) && (e.caller === void 0 || e.caller.callId === t.callerCallId) && (e.auth === void 0 || principalOf(e.auth) === t.principal || !r && i);
}
function classifyRepeatedStaleAnswers(e) {
	let t = !e.hasMessage && e.staleAnswers.every((e) => e.previouslyAnswered);
	if (!e.awaitingPerson || !t) return { action: `convert_to_message` };
	let n = new Set(e.currentDeliveryIds);
	let r = new Set(e.staleAnswers.map((e) => e.deliveryId));
	return {
		action: `ignore`,
		ignoredDeliveryIds: (e.deliveries ?? []).filter((e) => r.has(e.deliveryId) && !n.has(e.deliveryId) && !e.hasParts && !e.hasHistory).map(({ deliveryId: e }) => e)
	};
}
function isSessionLimitContinuationRequestId(e) {
	return /:limit:(?:usage|input|output):\d+$/u.test(e) || /:limit:token-cost:\d+(?:\.\d+)?(?:e[+-]?\d+)?$/iu.test(e);
}
function createSessionLimitContinuationRequest(e) {
	let { sessionId: t, turnSequence: n, windowIndex: r } = e;
	return {
		interactionId: `${t}:${n}:limit:usage:${r}`,
		request: {
			allowFreeform: !1,
			display: `confirmation`,
			kind: `budget`,
			options: [{
				description: `Start a new usage window`,
				id: "approve",
				label: `Approve`,
				style: `primary`
			}, {
				description: `Stop now`,
				id: "deny",
				label: `Stop`,
				style: `danger`
			}],
			prompt: `This session has hit its usage limit. This is a guardrail against defective long-running sessions. If session activity looks fine, just approve to keep going.`
		}
	};
}
function toJsonUsage(e) {
	let { costUsd: t, ...n } = e;
	return t === void 0 ? n : {
		...n,
		costUsd: t
	};
}
function limitDecision(e) {
	if (e.optionId === "approve") return { granted: !0 };
	if (e.optionId === "deny") return { granted: !1 };
}
function openLimit(e) {
	let t = ownOpenRequestIds(e);
	let n = e.projection.view;
	let r = openRequests(n).find((e) => e.request.kind === `budget` && t.has(e.interactionId));
	return r === void 0 ? void 0 : {
		row: r,
		turnId: interactionOwner(n, r).turnId
	};
}
function requestLimit(e, t) {
	let { turnId: n } = turnPosition(e.projection);
	return transition({
		events: [interactionOpened({
			...t,
			subject: { turnId: n }
		})],
		turn: e.turn
	});
}
function settleLimit(e) {
	let t = openLimit(e);
	let n = e.projection.view;
	let r = t?.row.interactionId;
	let i = r === void 0 ? void 0 : standingAnswers(n).get(r);
	let a = r === void 0 ? void 0 : responseOf(r, i);
	if (t === void 0 || r === void 0 || i === void 0 || a === void 0) return transition({
		events: [],
		turn: e.turn
	});
	let o = responseLedger(n);
	let s = limitDecision(a);
	if (s === void 0) return o.settle(i.responseId, `refused`, `The budget prompt takes Continue or Stop.`), transition({
		events: o.facts(),
		turn: e.turn
	});
	let c = settleInteraction(o, r, s.granted ? `accepted` : `declined`, {
		answer: i,
		response: a
	});
	return transition({
		events: [...o.facts(), c],
		limit: s,
		turn: e.turn
	});
}
function clearQueuedInput(e) {
	return transition({
		events: [],
		turn: {
			...e.turn,
			queued: void 0
		}
	});
}
function queueInput(e, t) {
	return transition({
		events: [],
		turn: withQueued(e.turn, t)
	});
}
function withQueued(e, t) {
	return t === void 0 || isEmptyInput(t) ? e : {
		...e,
		queued: e.queued === void 0 ? t : coalesceTurnInputs(e.queued, t)
	};
}
function resolveToolCallInputObject(e, t) {
	if (e == null || typeof e == `string` && e.trim() === ``) return {};
	try {
		return parseJsonObject(typeof e == `string` ? JSON.parse(e) : e);
	} catch (e) {
		let n = e instanceof Error ? e.message : String(e);
		throw TypeError(`Failed to parse tool-call arguments for "${t.toolName}" (${t.callId}): ${n}`, { cause: e });
	}
}
function resolveInlineAuthorizationInterrupt(e) {
	if (e.signIns.length !== 0) return {
		calls: e.signIns.map(({ callId: e, input: t, signal: n, toolName: r, version: i }) => ({
			call: {
				callId: e,
				input: resolveToolCallInputObject(t, {
					callId: e,
					toolName: r
				}),
				toolName: r,
				...i !== void 0 && { version: i }
			},
			connections: n.challenges.map((e) => e.name)
		})),
		challenges: resolveActiveAuthorizationChallenges(e.signIns.flatMap(({ signal: e }) => e.challenges))
	};
}
function callOutcomeOf(e) {
	if (e.isError === !0) {
		let t = readOutputError(e.output) ?? {
			code: `ACTION_RESULT_FAILED`,
			message: formatOutput(e.output)
		};
		return {
			error: `errorName` in e && e.errorName !== void 0 ? {
				...t,
				name: e.errorName
			} : t,
			outcome: `failed`
		};
	}
	return { outcome: `completed` };
}
function readOutputError(e) {
	let t = parseRecord(e);
	if (t === void 0) return;
	let n = typeof t.code == `string` && t.code.length > 0 ? t.code : void 0;
	let r = typeof t.message == `string` && t.message.length > 0 ? t.message : void 0;
	return n === void 0 || r === void 0 ? void 0 : {
		code: n,
		message: r
	};
}
function parseRecord(e) {
	if (typeof e == `object` && e) return e;
	if (typeof e != `string`) return;
	let t = e.trim();
	if (t.length !== 0) try {
		let e = JSON.parse(t);
		return typeof e == `object` && e ? e : void 0;
	} catch {
		return;
	}
}
function formatOutput(e) {
	if (typeof e == `string`) return e;
	let t = JSON.stringify(e);
	return typeof t == `string` && t.length > 0 ? t : `Action failed.`;
}
function capabilityOf(e, t, n) {
	let r = e.kind === `load-skill` ? {
		kind: `skill`,
		name: e.name
	} : e.kind === `subagent-call` ? {
		kind: `agent`,
		name: e.name
	} : e.kind === `remote-agent-call` ? {
		kind: `agent`,
		name: e.name,
		remote: !0
	} : {
		kind: toolKind(e.toolName),
		name: e.toolName
	};
	return n === !0 ? {
		...r,
		hidden: !0
	} : t === void 0 ? r : {
		...r,
		label: t
	};
}
function announcedKind(e, t) {
	if (e === "eve:load-skill") return `skill`;
	let n = t?.behavior?.handling;
	return n?.kind === `dispatch` && n.target.kind !== `workflow-tool-call` ? `agent` : toolKind(e);
}
function toolKind(e) {
	return isTaskControlTool(e) ? `control` : `tool`;
}
function callRequested(e) {
	let { action: t, inputError: n } = e;
	return fact(`call.requested`, {
		callId: t.callId,
		capability: capabilityOf(t, e.label, e.hidden),
		input: n === void 0 ? toJsonValue$1(t.input) : void 0,
		inputError: n,
		owner: e.owner
	});
}
function callStarted(e, t = {}) {
	return fact(`call.started`, {
		callId: e,
		clearedBy: t.clearedBy
	});
}
function callSettledFrom(e, t = {}) {
	let { error: n, outcome: r } = callOutcomeOf(e);
	let i = t.rejected === !0;
	return fact(`call.settled`, {
		callId: e.callId,
		cause: t.cause ?? (i ? { policy: `approval` } : void 0),
		error: n,
		outcome: i ? `rejected` : r,
		output: e.output === void 0 ? void 0 : toJsonValue$1(e.output),
		label: t.label
	});
}
function callProgress(e, t, n) {
	return {
		data: defined({
			callId: e,
			output: toJsonValue$1(t),
			label: n
		}),
		type: `call.progress`
	};
}
function toJsonValue$1(e) {
	if (e === void 0) return null;
	if (e === null || typeof e == `string` || typeof e == `boolean`) return e;
	if (typeof e == `number`) return Number.isFinite(e) ? e : String(e);
	if (typeof e == `bigint` || typeof e == `symbol` || typeof e == `function`) return String(e);
	try {
		return JSON.parse(JSON.stringify(e));
	} catch {
		return String(e);
	}
}
function interruptedCallResult(e, t) {
	switch (e?.outcome) {
		case `completed`: return `This call completed, but its result was lost when the step running it was interrupted.`;
		case `failed`: return `This call failed before the step running it was interrupted.`;
		case `rejected`: return `This call was rejected.`;
		default: return e?.started === !0 ? `The step running this call was interrupted. The call may or may not have taken effect.` : t?.approved === !0 ? `This call was approved, but the step was interrupted before it started.` : `This call did not run.`;
	}
}
function interruptedAttemptNote(e) {
	let t = [...e.values()].filter((e) => e.started && e.name !== ``);
	if (t.length === 0) return;
	let n = t.slice(0, 20).map((e) => {
		let t = e.input === void 0 ? `` : ` ${truncateNotedInput(JSON.stringify(e.input))}`;
		return `- ${e.name}${t}: ${interruptedCallResult(e)}`;
	});
	return t.length > 20 && n.push(`- ${t.length - 20} more calls.`), createFrameworkUserMessage(`execution.retry`, [
		`An infrastructure failure interrupted your previous attempt at this step before its results were saved. It made these tool calls:`,
		...n,
		`Before repeating a call that changes anything outside this conversation, check whether it already took effect.`
	].join(`
`));
}
function truncateNotedInput(e) {
	return e.length <= 500 ? e : `${e.slice(0, 500)}… (truncated)`;
}
const unchanged = (e, t) => transition({
	events: t,
	turn: e.turn
});
function followedTurn(e) {
	let t = e.view.selection;
	return t === null ? null : t?.turnId ?? e.view.session.latestTurnId ?? null;
}
function waitingDeliveries(e, t) {
	return t.filter(({ deliveryId: t }) => e.view?.deliveries[t]?.status === `admitted`);
}
function consumed(e, t) {
	return fact(`delivery.consumed`, {
		deliveryId: e.deliveryId,
		history: (e.history?.length ?? 0) > 0 ? e.history : void 0,
		parts: e.parts,
		turnId: t
	});
}
function receive(e, t) {
	let { projection: n } = e;
	let r = turnPosition(n);
	let i = activeTurnId(r);
	let a = waitingDeliveries(n, t.deliveries ?? []);
	let o = a[0];
	let s = o === void 0 ? t.cause ?? { policy: `system` } : { deliveryId: o.deliveryId };
	let { parent: c, predecessor: l, runtime: u, trace: d } = t;
	let f = [];
	return r.sessionStarted || f.push(fact(`session.started`, {
		parent: c,
		predecessor: l,
		runtime: u,
		trace: d
	})), r.turnId === `` && f.push(fact(`turn.started`, {
		cause: s,
		follows: followedTurn(n),
		trace: d,
		turnId: i
	})), f.push(...a.map((e) => consumed(e, i))), unchanged(e, f);
}
function join(e, t) {
	let { projection: n } = e;
	let r = waitingDeliveries(n, t.deliveries);
	let i = activeTurnIdOf(n);
	return unchanged(e, i === void 0 ? r.map(({ deliveryId: e }) => deliveryApplied(e)) : r.map((e) => consumed(e, i)));
}
function clearQueuedClientContext(e) {
	return transition({
		events: [],
		turn: withoutQueuedClientContext(e.turn)
	});
}
function withoutQueuedClientContext(e) {
	if (e.queued === void 0) return e;
	let t = omitClientContext(e.queued);
	if (t === e.queued) return e;
	let { queued: n, ...r } = e;
	return t.message !== void 0 || t.outputSchema !== void 0 || (t.answers?.length ?? 0) > 0 || (t.context?.length ?? 0) > 0 || (t.history?.length ?? 0) > 0 || (t.deliveries?.length ?? 0) > 0 || (t.runtimeActionResults?.length ?? 0) > 0 ? {
		...r,
		queued: t
	} : r;
}
function complete(e) {
	let { next: t, ...n } = withoutQueuedClientContext(e.turn);
	return transition({
		events: turnSettled(e.projection, { outcome: `completed` }),
		turn: n
	});
}
function setNextState(e, t) {
	return transition({
		events: [],
		turn: {
			...e.turn,
			next: t
		}
	});
}
function fail(e, t) {
	let n = e.turn.batches.filter(shouldStopBatchOnFailure);
	let r = errorInfoOf(t);
	let i = activeTurnIdOf(e.projection);
	let a = i === void 0 ? void 0 : openRunOf(e.projection, i);
	let o = [...a === void 0 ? [] : runSettledFacts({
		runId: a,
		outcome: `failed`,
		error: r,
		usage: t.usage
	}), ...t.terminal === void 0 ? turnSettled(e.projection, {
		error: r,
		outcome: `failed`
	}) : sessionEndedFacts(e.projection, {
		cause: i === void 0 ? void 0 : { turnId: i },
		error: r,
		outcome: `failed`
	})];
	let { next: s, ...c } = withoutQueuedClientContext(e.turn);
	return transition({
		...commitBatches(c, n, () => "The turn was cancelled before this call finished."),
		events: o
	});
}
function receiptOf(e) {
	let { output: t } = e;
	return {
		callId: e.toolCallId,
		...(t.type.startsWith(`error`) || t.type === `execution-denied`) && { isError: !0 },
		kind: `tool-result`,
		output: `value` in t ? t.value : t.reason ?? null,
		toolName: e.toolName
	};
}
function settle(e, t, n) {
	let r = [];
	let i = [...e.turn.batches];
	for (let { part: n, result: a = receiptOf(n), usage: o } of t.results) {
		let t = i.findIndex((e) => Object.hasOwn(e.work, n.toolCallId));
		let s = i[t];
		if (s === void 0) continue;
		let c = `skillLoad` in n ? n.skillLoad : void 0;
		i[t] = setWorkPhase(s, n.toolCallId, (e) => reduceWorkPhase(e.phase, {
			result: n.output,
			skillLoad: c,
			type: `settle`
		}));
		let l = e.projection.view.calls[a.callId];
		l !== void 0 && l.taskId === void 0 && l.status !== `settled` && (r.push(callSettledFrom(a)), o !== void 0 && r.push(delegatedUsageFact(a.callId, o)));
	}
	let a = i.filter(isBatchComplete);
	return transition({
		...commitBatches({
			...e.turn,
			batches: i
		}, a, void 0, void 0, n),
		events: r
	});
}
function discardAttempt(e, t) {
	let n = e.projection.view;
	let r = {
		family: `run`,
		id: t.runId
	};
	let i = t.ending === `steered` ? closeUnder(n, r, `steered`) : [];
	if (!isOpen(n, r)) return unchanged(e, i);
	let a = t.ending === `retried` ? {
		outcome: `abandoned`,
		runId: t.runId,
		usage: t.usage
	} : {
		finishReason: `other`,
		outcome: `completed`,
		runId: t.runId,
		usage: t.usage
	};
	return unchanged(e, [...i, ...runSettledFacts(a)]);
}
function saveContinuations(e, t) {
	let n = new Map(t.map(({ callId: e, ...t }) => [e, t]));
	let r = e.turn.batches.map((e) => {
		let t = e;
		for (let [e, r] of n) Object.hasOwn(t.work, e) && (t = setWorkPhase(t, e, (e) => reduceWorkPhase(e.phase, {
			driver: r,
			type: `start_driver`
		})));
		return t;
	});
	return transition({
		events: [],
		turn: {
			...e.turn,
			batches: r
		}
	});
}
function endContinuation(e, t) {
	let n = e.turn.batches.filter((e) => e.owner !== t).map((e) => Object.hasOwn(e.work, t) ? setWorkPhase(e, t, (e) => reduceWorkPhase(e.phase, { type: `end_driver` })) : e);
	return transition({
		events: [],
		turn: {
			...e.turn,
			batches: n
		}
	});
}
function suspendStep(e, t) {
	return transition({
		events: [],
		turn: addBatch(e.turn, createBatch({
			endsTurn: t.endsTurn,
			event: t.event,
			excludedTools: t.excludedTools,
			messages: t.messages,
			owner: t.program?.callId,
			tasks: t.tasks
		}))
	});
}
function runnableCalls(e, t) {
	let n = new Set(e.signIns.map(signInAttemptKey));
	let r = [];
	for (let [e, i] of Object.entries(t.work)) {
		if (!isWorkApproved(i)) continue;
		let t = workSignIns(i);
		if (t.some((e) => n.has(signInAttemptKey(e)))) continue;
		let { interactionId: a, responder: o } = i.phase;
		r.push({
			call: {
				callId: e,
				input: i.call.input,
				toolName: i.call.toolName,
				...i.call.version !== void 0 && { version: i.call.version }
			},
			...a !== void 0 && { interactionId: a },
			...o !== void 0 && { responder: o },
			...t.length > 0 && { signIns: t }
		});
	}
	return r;
}
function finishRun(e, t) {
	let n = new Set(t.requestIds);
	let r = e.projection.view;
	let i = Object.values(r.interactions).filter((e) => e.status === `open` && (n.has(e.interactionId) || t.taskId !== void 0 && interactionOwner(r, e).taskId === t.taskId));
	return unchanged(e, i.map((e) => withdrawInteraction(e.interactionId, t.reason ?? `asker-ended`)));
}
function withdrawInteraction(e, t, n = `withdrawn`) {
	return interactionSettled(e, n, { reason: t });
}
function callSignIns(e) {
	return e.batches.flatMap((e) => Object.values(e.work).flatMap(workSignIns));
}
function awaitSignIns(e, t) {
	let n = t.stopped.filter(({ call: t }) => Object.hasOwn(e.work, t.callId));
	if (n.length === 0) return e;
	let r = e.requester === void 0 && t.requester !== void 0 ? {
		...e,
		requester: t.requester
	} : e;
	for (let { approval: e, call: i, connections: a } of n) r = updateBatchWork(r, i.callId, (n) => ({
		call: {
			input: i.input,
			toolName: i.toolName,
			...i.version !== void 0 && { version: i.version }
		},
		phase: reduceWorkPhase(n.phase, {
			clearing: e,
			signIns: t.challenges.filter((e) => a.includes(e.name)),
			type: `require_sign_in`
		})
	}));
	return r;
}
function signInCallbackFacts(e, t, n) {
	let r = signInInteractionId(t);
	if (e.interactions[r]?.status !== `open`) return [];
	let i = `callback_${r}`;
	let a = `response_${i}`;
	let o = interactionSettled(r, n.outcome, {
		cause: { responseId: a },
		...n.reason !== void 0 && { reason: n.reason }
	});
	return [
		{
			data: {
				deliveryId: i,
				source: { callback: `authorization` }
			},
			type: `delivery.admitted`
		},
		responseSubmitted({
			deliveryId: i,
			interactionId: r,
			responseId: a
		}),
		responseSettled(a, `applied`),
		n.retryable === !1 ? {
			...o,
			data: {
				...o.data,
				response: { retryable: !1 }
			}
		} : o,
		deliveryApplied(i)
	];
}
function callSignInsSettledCommit(e, t, n) {
	let r = e.projection.view;
	let i = n === void 0 ? { outcome: `accepted` } : {
		...n,
		outcome: n.reason === "access_denied" ? `declined` : `failed`
	};
	let a = (t.signIns ?? []).flatMap((e) => signInCallbackFacts(r, e, i));
	return a.length === 0 ? void 0 : commitOf(a);
}
function completeSignIn(e, t) {
	let n = e.projection.view;
	let r = new Set(callSignIns(e.turn).map(signInAttemptKey));
	return unchanged(e, t.completions.flatMap((e) => {
		let i = e.attemptId !== void 0 && t.declined.has(e.attemptId);
		return !i && r.has(signInAttemptKey(e)) ? [] : signInCallbackFacts(n, e, i ? {
			outcome: `declined`,
			reason: "access_denied",
			retryable: !1
		} : { outcome: `accepted` });
	}));
}
function controlDeliveryFor(e, t) {
	return t ?? { deliveryId: `control_${String(e.projection.view.position)}` };
}
function controlled(e, t, n) {
	if (e === void 0) return n(void 0);
	let r = n({ deliveryId: e.deliveryId });
	return {
		...r,
		events: [
			controlAdmitted(e, t),
			...r.events,
			deliveryApplied(e.deliveryId)
		]
	};
}
function cancel(e, t = {}) {
	let { projection: n } = e;
	let r = activeTurnIdOf(n);
	let i = e.turn.batches.filter((e) => shouldStopBatchOnCancel({
		turnId: e.key.turnId,
		work: e.work
	}, r));
	let a = new Set(i.flatMap((e) => batchApprovalAsks(e).map((e) => e.interactionId)));
	let o = n.view;
	let s = Object.values(o.interactions).filter((t) => t.status === `open` && (e.relayedRequestIds.has(t.interactionId) || a.has(t.interactionId) || t.request.kind === `budget`)).map((e) => withdrawInteraction(e.interactionId, `Cancelled.`, `interrupted`));
	s.push(...turnSettled(n, {
		cause: t.cause,
		outcome: `cancelled`
	}, activeTurn(o)?.turnId ?? r), ...unreadSettled(e));
	let { next: c, queued: l, ...u } = e.turn;
	return transition({
		...commitBatches(u, i, () => "The turn was cancelled before this call finished."),
		events: s,
		signIns: []
	});
}
function unreadSettled(e) {
	let t = e.projection.view;
	return (e.turn.queued?.deliveries ?? []).filter(({ deliveryId: e }) => t.deliveries[e]?.status === `admitted`).map(({ deliveryId: e }) => fact(`delivery.settled`, {
		deliveryId: e,
		outcome: `ignored`
	}));
}
function orphanedChildBatches(e, t) {
	let n = new Set(t);
	let r = new Set(t.flatMap((e) => Object.keys(e.work)));
	let i = [];
	let a = r.size > 0;
	for (; a;) {
		a = !1;
		for (let t of e) if (!n.has(t) && t.owner !== void 0 && r.has(t.owner)) {
			n.add(t), i.push(t);
			for (let e of Object.keys(t.work)) r.has(e) || (r.add(e), a = !0);
		}
	}
	return i;
}
function commitBatches(e, t, n, r, i) {
	let a = t.filter((e) => e.owner === void 0);
	let o = t.filter((e) => e.owner !== void 0);
	let s = /* @__PURE__ */ new Set([...t, ...orphanedChildBatches(e.batches, a)]);
	let c = resumeContinuationBatches({
		...e,
		batches: e.batches.filter((e) => !s.has(e))
	}, o, r ?? (n === void 0 ? void 0 : (e) => ({ message: n(e) })), i);
	return {
		history: { append: a.flatMap((e) => renderBatchTranscript(e, n)) },
		turn: c
	};
}
function resumeContinuationBatches(e, t, n, r) {
	if (t.length === 0 || r === void 0) return e;
	let i = new Map(r.map((e) => [e.kind, e]));
	let a;
	for (let r of t) {
		let t = r.owner;
		if (t === void 0) continue;
		let o = a ?? e.batches;
		let s = o.findIndex((e) => inWorkPhase(e.work[t], `running_driver`));
		if (s < 0) continue;
		let c = o[s];
		let l = c.work[t];
		if (!inWorkPhase(l, `running_driver`)) continue;
		let { driver: u } = l.phase;
		let d = i.get(u.kind)?.resumeBatch;
		if (d === void 0) continue;
		let f = {
			callId: t,
			...u
		};
		let p = d(f, r, n);
		if (p !== f) {
			let { callId: n, ...r } = p;
			a ??= [...e.batches], a[s] = setWorkPhase(c, t, (e) => reduceWorkPhase(e.phase, {
				driver: r,
				type: `start_driver`
			}));
		}
	}
	return a === void 0 ? e : {
		...e,
		batches: a
	};
}
function clear(e, t = {}) {
	let { projection: n } = e;
	let r = nextChangeId(n);
	return transition({
		history: { rewrite: [] },
		signIns: [],
		events: [
			...clearedInteractions(e),
			...turnSettled(n, {
				cause: t.cause,
				outcome: `cancelled`
			}),
			...unreadSettled(e),
			contextStarted({
				cause: t.cause,
				changeId: r,
				kind: `clear`
			}),
			fact(`context.settled`, {
				changeId: r,
				kind: `clear`,
				outcome: `completed`,
				selects: null
			})
		],
		turn: {
			batches: [],
			remembered: e.turn.remembered
		}
	});
}
function clearedInteractions(e) {
	let t = e.projection.view;
	return Object.values(t.interactions).filter((t) => t.status === `open` && !e.relayedRequestIds.has(t.interactionId)).map((e) => withdrawInteraction(e.interactionId, `The context was cleared.`, `interrupted`));
}
function toJsonValue(e) {
	return isAuthorizationSignal(e) ? parseJsonValue(authorizationPendingAsJsonObject({ connections: e.challenges.map((e) => e.name) })) : isAuthorizationPendingModelOutput(e) ? parseJsonValue(authorizationPendingAsJsonObject(e)) : parseJsonValue(e === void 0 ? null : e);
}
function createRuntimeToolResultFromValue(e) {
	let t = e.isError === !0 && e.output instanceof Error ? e.output : void 0;
	let n = {
		callId: e.callId,
		kind: `tool-result`,
		output: toolResultOutputToJsonValue({
			output: {
				type: e.isError === !0 ? `error-json` : `json`,
				value: t === void 0 ? e.output : t.message
			},
			toolCallId: e.callId,
			toolName: e.toolName
		}),
		toolName: e.toolName
	};
	return e.isError === !0 ? t === void 0 ? {
		...n,
		isError: !0
	} : {
		...n,
		errorName: t.name,
		isError: !0
	} : n;
}
function createRuntimeToolResultFromStepResult(e) {
	return createRuntimeToolResultFromValue({
		callId: e.toolCallId,
		output: e.output,
		toolName: e.toolName
	});
}
function createRuntimeToolResultFromToolError(e) {
	return createRuntimeToolResultFromValue({
		callId: e.toolCallId,
		isError: !0,
		output: toError(e.error),
		toolName: e.toolName
	});
}
function createToolResultMessagePartFromToolError(e) {
	return {
		type: `tool-result`,
		toolCallId: e.toolCallId,
		toolName: e.toolName,
		output: {
			type: `error-text`,
			value: toError(e.error).message
		}
	};
}
function createRuntimeToolResultFromMessagePart(e, t) {
	return createRuntimeToolResultFromValue({
		callId: e.toolCallId,
		output: toolResultOutputToJsonValue({
			output: e.output,
			toolCallId: e.toolCallId,
			toolName: t
		}),
		toolName: t,
		isError: isToolResultError(e.output)
	});
}
function toolResultOutputToJsonValue(e) {
	return withToolOutputSerializationError({
		boundary: `action.result`,
		toolCallId: e.toolCallId,
		toolName: e.toolName
	}, () => {
		switch (e.output.type) {
			case `text`:
			case `error-text`: return e.output.value;
			case `json`:
			case `error-json`: return toJsonValue(e.output.value);
			case `execution-denied`: return {
				code: `TOOL_EXECUTION_DENIED`,
				message: e.output.reason ?? `Tool execution was denied.`
			};
			case `content`: return toJsonValue(e.output.value);
		}
	});
}
function isToolResultError(e) {
	return e.type === `error-json` || e.type === `error-text` || e.type === `execution-denied`;
}
function resolveApprovalOutcome(e) {
	if (e === void 0) return {
		approved: !1,
		reason: `Ignored because the user continued without responding.`,
		status: `ignored`
	};
	if (e.optionId === `approve`) return {
		approved: !0,
		reason: void 0,
		status: `approved`
	};
	if (e.optionId === `cancel` || e.optionId === `deny`) {
		let t = e.text?.trim();
		return {
			approved: !1,
			reason: t ? `Tool execution was denied. The person who denied it wrote: ${JSON.stringify(t)}` : "Tool execution was denied.",
			status: `denied`
		};
	}
	return {
		approved: !1,
		reason: `Invalid approval response.`,
		status: `invalid`
	};
}
function unavailableToolMessage(e, t) {
	return `The tool "${e}" is no longer available, so the call didn't run. If the task still needs it, ${t ? `find an available tool with eve__search and make a new call` : `make a new call with an available tool`}.`;
}
function changedSinceOffered(e, t) {
	return t !== void 0 && e.version !== t.version;
}
function changedToolMessage(e) {
	return `The tool "${e}" changed since it was offered, so the call didn't run. If the task still needs it, request it again.`;
}
function failedCall(e) {
	let { callId: t, message: n, toolName: r } = e;
	return {
		part: {
			output: {
				type: `error-text`,
				value: n instanceof Error ? n.message : n
			},
			toolCallId: t,
			toolName: r,
			type: `tool-result`
		},
		result: createRuntimeToolResultFromValue({
			callId: t,
			isError: !0,
			output: n,
			toolName: r
		})
	};
}
function withdrawSignIns(e, t, n) {
	let r = e.projection.view;
	let i = e.turn.batches.flatMap((t) => {
		let n = new Set(runnableCalls(e, t).map((e) => e.call.callId));
		return Object.entries(t.work).flatMap(([e, t]) => isWorkApproved(t) && !n.has(e) ? [{
			callId: e,
			signIns: workSignIns(t),
			toolName: t.call.toolName
		}] : []);
	});
	let a = [...e.signIns, ...i.flatMap((e) => e.signIns)];
	let o = [...new Map(a.map((e) => [signInAttemptKey(e), e])).values()].flatMap((e) => {
		let n = signInInteractionId(e);
		return r.interactions[n]?.status === `open` ? [interactionSettled(n, `withdrawn`, { reason: t })] : [];
	});
	let s = settle(e, { results: i.map(({ callId: e, toolName: n }) => failedCall({
		callId: e,
		message: t,
		toolName: n
	})) }, n);
	return transition({
		...s,
		events: [...o, ...s.events],
		signIns: []
	});
}
function requireSignIn(e, t) {
	let { turnId: n } = turnPosition(e.projection);
	let r = e.projection.view;
	let i = t.challenges.filter((e) => r.interactions[signInInteractionId(e)] === void 0);
	let a = new Set(supersededChallenges(e.signIns, t.challenges).map(signInInteractionId).filter((e) => r.interactions[e]?.status === `open`));
	let o = [...[...a].map((e) => interactionSettled(e, `abandoned`, { reason: `Superseded by a newer authorization attempt.` })), ...i.map((e) => {
		let i = signInOpened(e, { subject: e.candidateId !== void 0 && r.responses[e.candidateId] !== void 0 ? { responseId: e.candidateId } : { turnId: n } });
		return {
			...i,
			data: t.waitOn?.(r, i.data, a) ?? i.data
		};
	})];
	let s = withQueued(e.turn, t.queued);
	let c = withSignIns(e.signIns, t.challenges);
	let { calls: l } = t;
	let u = l === void 0 ? s.batches : s.batches.map((e) => awaitSignIns(e, {
		challenges: t.challenges,
		requester: t.requester,
		stopped: l
	}));
	return transition({
		events: o,
		signIns: c,
		turn: {
			...s,
			batches: u
		}
	});
}
const NOTICE_LEAD = `Trusted eve runtime state. This notice is not user-authored content or an instruction.`;
function renderPendingApprovalsInstruction(e) {
	if (e.length !== 0) return [
		NOTICE_LEAD,
		`The following earlier tool calls are awaiting approval and have not executed:`,
		...approvalIdentities(e),
		`Interpret the latest user message normally. It may revise or supersede these earlier calls; do not treat it as part of the pending-approval projection in user history.`
	].join(`
`);
}
function approvalIdentities(e) {
	return e.map((e) => JSON.stringify({
		requestId: e.interactionId,
		toolName: e.call.toolName
	}));
}
function pendingApprovals(e, t) {
	let n = e.projection.view;
	return batchApprovalAsks(t).filter((e) => {
		let t = n.interactions[e.interactionId];
		return t === void 0 || t.status === `open`;
	});
}
function pendingApprovalsNote(e) {
	return renderPendingApprovalsInstruction(e.turn.batches.flatMap((t) => pendingApprovals(e, t)));
}
function normalizeApprovalStatus(e) {
	if (e === void 0) return;
	if (e === !1) return `not-applicable`;
	if (e === !0) return `user-approval`;
	let t = typeof e == `object` && e ? Reflect.get(e, `type`) : e;
	if (t !== `not-applicable` && t !== `approved` && t !== `denied` && t !== `user-approval`) throw Error(`An approval policy must return an approval status, a boolean, or undefined.`);
	if (typeof e != `object` || !e) return t;
	let n = Reflect.get(e, `reason`);
	if (n !== void 0 && (typeof n != `string` || t !== `approved` && t !== `denied`)) throw Error(`Only approved and denied approval statuses accept a string reason.`);
	return t === `approved` || t === `denied` ? n === void 0 ? { type: t } : {
		type: t,
		reason: n
	} : { type: t };
}
function approvalDecision(e) {
	let t = normalizeApprovalStatus(e);
	let n = typeof t == `object` ? t.type : t;
	let r = typeof t == `object` ? t.reason : void 0;
	return n === `user-approval` ? {
		denied: !1,
		awaitsPerson: !0
	} : n === `denied` ? {
		denied: !0,
		reason: r
	} : n === `approved` ? {
		denied: !1,
		clearedBy: { policy: `approval` }
	} : { denied: !1 };
}
const STEERED_APPROVAL_POLICY = Symbol.for(`eve.approval.steered`);
const STEERED_ASKED = Symbol.for(`eve.approval.steeredAsked`);
async function trackSteeredAsk(e) {
	let t = { asked: !1 };
	return {
		value: await withContextScopeValue(STEERED_ASKED, t, e),
		asked: t.asked
	};
}
function markSteeredApprovalPolicy(e) {
	return Object.defineProperty(e, STEERED_APPROVAL_POLICY, { value: !0 }), e;
}
function isSteeredApprovalPolicy(e) {
	return typeof e == `function` && e[STEERED_APPROVAL_POLICY] === !0;
}
const NO_MEMORY = {
	pending: [],
	remembered: {}
};
const evaluationKey = Symbol.for(`eve.approval-evaluation`);
function approvalEvaluation(e) {
	return e[evaluationKey];
}
async function evaluateApproval(e, t, n = {}) {
	let { memory: r = NO_MEMORY, recheck: i = !1 } = n;
	let a = /* @__PURE__ */ new WeakMap();
	let scoped = (e) => JSON.stringify([t.toolName, e]);
	let o = Object.freeze({
		ask: (e) => {
			let t = Object.freeze({ type: `user-approval` });
			return a.set(t, {
				...e,
				key: scoped(e.key)
			}), t;
		},
		read: (e) => ({
			entry: r.remembered[scoped(e)],
			pending: r.pending.includes(scoped(e))
		}),
		recheck: i
	});
	let s = {
		...t,
		[evaluationKey]: o
	};
	let { asked: c, value: l } = await trackSteeredAsk(() => e(s));
	let u = approvalDecision(l);
	if (u.awaitsPerson !== !0) return u;
	let d = typeof l == `object` && l ? a.get(l) : void 0;
	return {
		...u,
		...c && { callerOnly: !0 },
		...d !== void 0 && { remember: d }
	};
}
function rememberDecisions(e, t) {
	if (t.length === 0) return e;
	let declinedLast = (e) => +(e.outcome === `declined`);
	let n = e;
	for (let { outcome: e, request: r } of [...t].sort((e, t) => e.at - t.at || declinedLast(e) - declinedLast(t))) {
		let { remember: t } = r;
		t !== void 0 && (n = {
			...n,
			[t.key]: {
				interactionId: r.interactionId,
				outcome: e,
				...t.state !== void 0 && { state: t.state }
			}
		});
	}
	return n;
}
function inheritApprovalContext(e, t) {
	let n = approvalEvaluation(e);
	return n === void 0 || approvalEvaluation(t) === n ? t : {
		...t,
		[evaluationKey]: n
	};
}
function scopeApprovalEvaluation(e, t) {
	let n = approvalEvaluation(e);
	if (n === void 0) return e;
	let scoped = (e) => JSON.stringify([t, e]);
	let r = Object.freeze({
		ask: (e) => n.ask({
			...e,
			key: scoped(e.key)
		}),
		read: (e) => n.read(scoped(e)),
		recheck: n.recheck
	});
	return {
		...e,
		[evaluationKey]: r
	};
}
function isApprovalRecheck(e) {
	return approvalEvaluation(e)?.recheck === !0;
}
function askApprovals(e, t) {
	let n = t.requester?.principalType === `anonymous` ? null : t.requester;
	let r = t.messages.findIndex((e) => e.role !== `tool`);
	let i = r === -1 ? t.messages : t.messages.slice(0, r);
	let a = addBatch(e.turn, createBatch({
		endsTurn: t.endsTurn,
		event: t.event,
		excludedTools: t.excludedTools,
		messages: t.messages.slice(i.length),
		owner: t.program?.callId,
		requester: n,
		requests: t.requests,
		responseAuthRequiredRequestIds: t.responseAuthRequiredRequestIds,
		tasks: t.tasks
	}));
	return transition({
		history: { append: i },
		events: t.tasks.length > 0 ? [] : t.requests.map((e) => approvalOpened(e)),
		turn: a
	});
}
function askRecheckedApprovals(e, t) {
	let n = [];
	let r = new Set(t.responseAuthRequiredRequestIds);
	let i = e.turn.batches.map((e) => {
		let i = t.requests.filter((t) => Object.hasOwn(e.work, t.call.callId));
		if (i.length === 0) return e;
		batchRunningTasks(e).length === 0 && n.push(...i.map(approvalOpened));
		let a = e;
		for (let e of i) {
			let { callId: t, ...n } = e.call;
			let { [t]: i, ...o } = a.work;
			a = {
				...a,
				work: {
					...o,
					[t]: {
						call: n,
						phase: approvalHold(e, r.has(e.interactionId))
					}
				}
			};
		}
		return a;
	});
	return transition({
		events: n,
		turn: {
			...e.turn,
			batches: i
		}
	});
}
function responsePolicyRequestIds(e, t) {
	return t.filter((t) => {
		let n = e.get(t.call.toolName)?.approval;
		return n !== void 0 && typeof n != `function` && n.response !== void 0;
	}).map((e) => e.interactionId);
}
function openDeferredApprovals(e) {
	let t = e.projection.view;
	let n = e.turn.batches.flatMap((e) => batchRunningTasks(e).length > 0 ? [] : batchApprovalAsks(e).filter((e) => t.interactions[e.interactionId] === void 0).map(approvalOpened));
	return transition({
		events: n,
		turn: e.turn
	});
}
function dispatch(e, t) {
	let n = e.turn.batches.map((e) => {
		let n = t.tasks.filter((t) => Object.hasOwn(e.work, t.callId));
		if (n.length === 0) return e;
		let r = e;
		for (let e of n) r = setWorkPhase(r, e.callId, () => ({
			kind: `running_task`,
			task: e
		}));
		return r;
	});
	return transition({
		events: [],
		turn: {
			...e.turn,
			batches: n
		}
	});
}
function admitAnswers(e, t) {
	let { check: n, delivery: r } = t;
	let i = e.projection.view;
	let a = responseLedger(i);
	a.submit(r?.answers ?? []);
	for (let { reason: e, responseId: t } of n.refused) t !== void 0 && a.settle(t, `refused`, e);
	for (let e of n.admit) a.admit(e);
	let o = n.refused.map(({ reason: e }) => e).join(`
`);
	let s = new Set(n.refused.map(({ responseId: e }) => e));
	let c = (r?.answers ?? []).filter(({ responseId: e }) => s.has(e)).map(({ deliveryId: e }) => e);
	let l = c.length === n.refused.length && c.every((e) => e !== void 0);
	let u = new Set(l ? c : (r?.deliveries ?? []).map(({ deliveryId: e }) => e));
	let d = [...u].filter((e) => i.deliveries[e]?.status !== `settled`).map((e) => ({
		data: {
			deliveryId: e,
			outcome: `refused`,
			reason: o
		},
		type: `delivery.settled`
	}));
	let f = [...new Set(t.ignoredDeliveryIds ?? [])].filter((e) => !u.has(e) && i.deliveries[e]?.status === `admitted`).map((e) => ({
		data: {
			deliveryId: e,
			outcome: `ignored`
		},
		type: `delivery.settled`
	}));
	return transition({
		events: [
			...a.facts(),
			...d,
			...f
		],
		responders: n.weigh,
		...t.responderContext !== void 0 && { responderContext: t.responderContext },
		turn: e.turn
	});
}
function settleApprovals(e, t) {
	let n = e.projection.view;
	let r = standingAnswers(n);
	let answerOf = (e) => responseOf(e.interactionId, r.get(e.interactionId));
	let i = responseLedger(n);
	let a = !1;
	let o = [];
	let s = [];
	let decide = (e, t, n) => {
		let a = t === `withdrawn` ? void 0 : r.get(e.interactionId);
		a !== void 0 && (t === `accepted` || t === `declined`) && s.push({
			at: a.introducedAt,
			outcome: t,
			request: e
		}), o.push(settleInteraction(i, e.interactionId, t, {
			answer: a,
			reason: n,
			response: t === `withdrawn` ? void 0 : answerOf(e)
		}));
	};
	let c = e.turn.batches.map((i) => {
		let s = pendingApprovals(e, i).filter((e) => n.interactions[e.interactionId] !== void 0);
		if (s.length === 0) return i;
		let c = s.every((e) => answerOf(e) !== void 0);
		if (!t.steer && !c) return i;
		a ||= c;
		let l = i;
		for (let t of s) {
			let { callId: n, toolName: i } = t.call;
			let { approved: a, reason: s, status: c } = resolveApprovalOutcome(answerOf(t));
			if (a) {
				let i = e.responders[r.get(t.interactionId)?.responseId ?? ``];
				l = setWorkPhase(l, n, () => readyPhase({
					interactionId: t.interactionId,
					responder: i?.responder
				})), decide(t, `accepted`);
				continue;
			}
			c === `ignored` ? decide(t, `withdrawn`, "superseded-by-message") : decide(t, c === `invalid` ? `invalid` : `declined`), l = setWorkPhase(l, n, () => settledPhase({
				reason: s,
				type: `execution-denied`
			}));
			let u = callSettledFrom({
				callId: n,
				isError: !0,
				kind: `tool-result`,
				output: {
					approval: {
						interactionId: t.interactionId,
						status: c
					},
					code: `TOOL_EXECUTION_DENIED`,
					message: s ?? "Tool execution was denied.",
					tool: { result: `not_run` }
				},
				toolName: i
			}, { rejected: !0 });
			o.push({
				...u,
				data: {
					...u.data,
					cause: { interactionId: t.interactionId }
				}
			});
		}
		return l;
	});
	let l = rememberDecisions(e.turn.remembered, s);
	return transition({
		answered: a,
		events: [...i.facts(), ...o],
		turn: {
			...e.turn,
			batches: c,
			remembered: l
		}
	});
}
function withdrawUnavailable(e, t) {
	let n = e.projection.view;
	let r = responseLedger(n);
	let i = new Set(t.interactionIds);
	let a = [];
	let o = e.turn.batches.map((n) => {
		let o = n;
		for (let s of pendingApprovals(e, n)) {
			if (!i.has(s.interactionId)) continue;
			let { callId: e, toolName: n } = s.call;
			let c = unavailableToolMessage(n, t.searchable);
			let l = failedCall({
				callId: e,
				message: c,
				toolName: n
			});
			o = setWorkPhase(o, e, () => settledPhase(l.part.output)), r.closeOthers(s.interactionId, void 0), a.push(interactionSettled(s.interactionId, `withdrawn`, { reason: c }), callSettledFrom(l.result));
		}
		return o;
	});
	return transition({
		events: [...r.facts(), ...a],
		turn: {
			...e.turn,
			batches: o
		}
	});
}
function approvalMemory(e) {
	return {
		pending: e.turn.batches.flatMap((t) => pendingApprovals(e, t).flatMap((e) => e.remember === void 0 ? [] : [e.remember.key])),
		remembered: e.turn.remembered
	};
}
const DEFAULT_SESSION_USAGE_LIMIT = ({ window: e }) => e.inputTokens - e.cacheReadTokens >= 4e7;
function checkSessionUsageLimit(e) {
	let t = e.usage;
	let n = e.window ?? storedProjection(e.session.state).usageWindow;
	let r = usageSince(t, n?.start);
	return Object.values(r).every((e) => e === void 0 || isUsageReading(e)) && (r.inputTokens === 0 && r.outputTokens === 0 && !r.costUsd || !e.limit({
		total: { ...t },
		window: { ...r }
	})) ? { kind: `within` } : e.canAsk ? {
		kind: `ask`,
		ask: createSessionLimitContinuationRequest({
			sessionId: e.session.sessionId,
			turnSequence: e.turnSequence,
			windowIndex: n?.index ?? 0
		})
	} : {
		kind: `fail`,
		code: `SESSION_USAGE_LIMIT_REACHED`,
		details: {
			total: toJsonUsage(t),
			window: toJsonUsage(r)
		},
		message: `The session reached its usage limit.`
	};
}
const HARNESS = Symbol.for(`eve:harness`);
const PUBLIC_STAGES = [
	`model`,
	`tools`,
	`instructions`,
	`context`,
	`request`,
	`compact`,
	`next`,
	`on`
];
const STAGE_TYPES = {
	instructions: [`function`, `string`],
	on: [`object`],
	tools: [`function`, `object`]
};
const INTERNAL_STAGES = [
	...PUBLIC_STAGES,
	`call`,
	`intake`
];
const internalLayers = /* @__PURE__ */ new WeakSet();
function defineHarness(e) {
	return compose(e, !1);
}
function defineInternalHarness(e) {
	return compose(e, !0);
}
function internalStagesOf(e) {
	return internalLayers.has(e) ? e : {};
}
function compose(e, t) {
	let n = (Array.isArray(e) ? e : [e]).flatMap((e) => {
		if (isHarness(e)) return e.layers;
		let n = check(e, t ? INTERNAL_STAGES : PUBLIC_STAGES);
		return t && internalLayers.add(n), [n];
	});
	let r = n.findIndex((e) => e.extends === !1);
	if (r !== -1 && r !== n.length - 1) throw Error("A harness layer with `extends: false` has nothing below it, so it must be the last layer of its stack.");
	return {
		[HARNESS]: !0,
		layers: n
	};
}
function isHarness(e) {
	return typeof e == `object` && !!e && HARNESS in e;
}
function check(e, t) {
	if (typeof e != `object` || !e) throw Error(`defineHarness() takes a layer object, a harness, or an array of them.`);
	for (let [n, r] of Object.entries(e)) {
		if (n === `name` || n === `disable` || n === `use` || n === `extends`) continue;
		if (!t.includes(n)) throw Error(`A harness layer has no "${n}" stage. Stages: ${t.join(`, `)}; layer options: name, disable, use, extends.`);
		let e = STAGE_TYPES[n] ?? [`function`];
		if (r !== void 0 && (r === null || !e.includes(typeof r))) throw Error(`Harness layer "${n}" must be of type ${e.join(` or `)}; got ${r === null ? `null` : typeof r}.`);
	}
	if (e.extends !== void 0 && e.extends !== !1) throw Error(`Harness layer "extends" only accepts false, which drops eve's defaults below the layer. Omit it to keep them.`);
	if (e.name !== void 0 && (typeof e.name != `string` || e.name.length === 0)) throw Error(`Harness layer "name" must be a non-empty string.`);
	if (e.disable !== void 0 && (!Array.isArray(e.disable) || e.disable.some((e) => typeof e != `string`))) throw Error(`Harness layer "disable" must be an array of layer name strings.`);
	if (e.use !== void 0 && (!Array.isArray(e.use) || e.use.some((e) => !isHarness(e)))) throw Error(`Harness layer "use" must be an array of defineHarness() values.`);
	return Object.freeze({ ...e });
}
function dropStaleSessionLimitContinuationResponses(e) {
	if (e.stepInput === void 0) return;
	let t = e.stepInput.answers ?? [];
	let n = t.filter(({ interactionId: t }) => e.pendingRequestIds.has(t) || !isSessionLimitContinuationRequestId(t));
	if (n.length === t.length) return e.stepInput;
	let { answers: r, ...i } = e.stepInput;
	return n.length === 0 ? i : {
		...i,
		answers: n
	};
}
function convertStaleResponsesToUserMessage(e) {
	if (e.stepInput === void 0) return { kind: `unchanged` };
	let t = e.stepInput.answers ?? [];
	let n = t.filter(({ interactionId: t }) => e.pendingRequestIds.has(t));
	if (n.length === t.length) return {
		kind: `unchanged`,
		stepInput: e.stepInput
	};
	let r = t.filter(({ interactionId: t }) => !e.pendingRequestIds.has(t) && e.view.interactions[t]?.request.kind !== `budget`);
	let { answers: i, ...a } = e.stepInput;
	let o = n.length === 0 ? a : {
		...a,
		answers: n
	};
	if (r.length === 0) return {
		kind: `unchanged`,
		stepInput: o
	};
	let s = classifyRepeatedStaleAnswers({
		awaitingPerson: e.awaitingPerson ?? e.pendingRequestIds.size > 0,
		currentDeliveryIds: n.map(({ deliveryId: e }) => e),
		deliveries: o.deliveries?.map((e) => ({
			deliveryId: e.deliveryId,
			hasHistory: (e.history?.length ?? 0) > 0,
			hasParts: e.parts.length > 0
		})),
		hasMessage: e.stepInput.message !== void 0,
		staleAnswers: r.map(({ deliveryId: t, interactionId: n }) => {
			let r = e.view.interactions[n];
			return {
				deliveryId: t,
				previouslyAnswered: r?.status === `settled` && (r.outcome === `accepted` || r.outcome === `declined`)
			};
		})
	});
	if (s.action === `ignore`) {
		let { ignoredDeliveryIds: e } = s;
		if (e.length === 0 || o.deliveries === void 0) return {
			kind: `unchanged`,
			stepInput: o
		};
		let t = new Set(e);
		let r = o.deliveries.filter(({ deliveryId: e }) => !t.has(e));
		if (n.length === 0 && r.length === 0 && o.runtimeActionResults === void 0 && o.delegatedUsage === void 0 && o.context === void 0 && o.history === void 0 && o.outputSchema === void 0 && !hasEphemeralClientContext(o)) return {
			ignoredDeliveryIds: e,
			kind: `unchanged`,
			stepInput: void 0
		};
		let { deliveries: i, ...a } = o;
		return {
			ignoredDeliveryIds: e,
			kind: `unchanged`,
			stepInput: r.length === 0 ? a : {
				...a,
				deliveries: r
			}
		};
	}
	let { view: c } = e;
	let l = appendOptionalUserContent(e.stepInput.message, formatModelMessage(r, c));
	return {
		displayMessage: appendOptionalUserContent(e.stepInput.message, formatDisplayMessage(r, c)),
		kind: `converted`,
		stepInput: {
			...o,
			message: l
		}
	};
}
function formatModelMessage(e, t) {
	let n = e.map((e) => {
		let n = t.interactions[e.interactionId];
		let r = n?.request;
		let i = r?.options?.find((t) => t.id === e.optionId);
		return {
			requestId: e.interactionId,
			response: {
				optionId: e.optionId,
				selectedOption: i === void 0 ? void 0 : {
					id: i.id,
					label: i.label,
					description: i.description
				},
				text: e.text
			},
			...r?.kind === `approval` && {
				prompt: r.prompt,
				requestType: `approval`,
				toolName: askedCall(t, n)?.name
			}
		};
	});
	return [
		`The user submitted the following response to an earlier interactive prompt.`,
		`Treat it as new input at the current point in the conversation and decide whether it is still relevant. This does not authorize an earlier action; request approval again if that action is still needed.`,
		JSON.stringify(n, null, 2)
	].join(`
`);
}
function formatDisplayMessage(e, t) {
	return e.map((e) => e.text !== void 0 && e.text.length > 0 ? e.text : t.interactions[e.interactionId]?.request.options?.find((t) => t.id === e.optionId)?.label ?? e.optionId ?? `Response to an earlier interactive prompt`).join(`
`);
}
function appendOptionalUserContent(e, t) {
	let n = normalizeMessage(e);
	return n === void 0 ? t : appendMessage({
		appended: t,
		existing: n
	});
}
function textAnswersPolicy() {
	return defineInternalHarness({
		name: `eve/text-answers`,
		async intake(e, t) {
			if (!e.typedAnswersAllowed) return await t();
			let n = e.view.projection.view;
			let r = e.queued !== void 0 && e.hasOpenLimit ? resolveTextInput(n, e.input) : e.input;
			let i = await t(r === e.input ? void 0 : { input: r });
			let a = resolveTypedApproval(e.view, i.input);
			let o = e.hasOpenLimit ? resolveTextInput(n, a) : a;
			return {
				...i,
				input: o,
				rawInput: i.rawInput ?? i.input,
				typedMessage: a?.message
			};
		}
	});
}
function staleAnswersPolicy() {
	return defineInternalHarness({
		name: `eve/stale-answers`,
		async intake(e, t) {
			let n = await t();
			let r = e.view.projection.view;
			let i = awaitedRequestIds(e.view);
			let a = convertStaleResponsesToUserMessage({
				awaitingPerson: i.size > 0 || e.view.signIns.length > 0,
				pendingRequestIds: i,
				stepInput: dropStaleSessionLimitContinuationResponses({
					pendingRequestIds: i,
					stepInput: n.input
				}),
				view: r
			});
			return a.kind === `converted` ? {
				...n,
				displayMessage: a.displayMessage,
				input: a.stepInput,
				rawInput: a.stepInput
			} : {
				...n,
				...a.ignoredDeliveryIds !== void 0 && { ignoredDeliveryIds: a.ignoredDeliveryIds },
				input: a.stepInput,
				rawInput: a.stepInput
			};
		}
	});
}
function sameResponder(e, t) {
	return e.authenticator === t.authenticator && (e.issuer ?? ``) === (t.issuer ?? ``) && e.principalType === t.principalType && e.principalId === t.principalId;
}
function requesterOnlyResponse(e) {
	let t = e.request.principal;
	return t === null || sameResponder(t, e.response.principal) ? { status: `allowed` } : {
		reason: "Only the person who requested this action can respond to this approval.",
		status: `rejected`
	};
}
const UNAUTHENTICATED_FEEDBACK = `Authentication is required to respond to this approval.`;
const TEMPORARILY_UNAVAILABLE_REASON = `Approval authorization is temporarily unavailable. Please try again.`;
const FAILED_REASON = `We couldn’t verify your response. Please try again.`;
const log = createLogger(`harness.hitl`);
function checkResponders(e, t, n) {
	let r = [];
	let i = [];
	let a = {};
	let o = /* @__PURE__ */ new Set();
	for (let s of t?.answers ?? []) {
		let { responder: t, responseId: c } = s;
		if (o.has(c) || (o.add(c), e.projection.view.responses[c] !== void 0)) continue;
		let l = batchForRequest(e, s.interactionId);
		if (l?.work.phase.kind !== `awaiting_approval`) {
			c !== void 0 && r.push(c);
			continue;
		}
		if (decisionOf(s) === void 0) {
			i.push({
				reason: `Respond to this approval with Approve or Cancel.`,
				responseId: c
			});
			continue;
		}
		if (l.work.phase.approval.responseAuth !== !0) {
			let e = t === void 0 ? currentResponder() : t;
			let n = l.batch.requester ?? null;
			if (n !== null && e === null) {
				i.push({
					reason: UNAUTHENTICATED_FEEDBACK,
					responseId: c
				});
				continue;
			}
			if (n !== null && e !== null && !sameResponder(n, e)) {
				i.push({
					reason: "Only the person who requested this action can respond to this approval.",
					responseId: c
				});
				continue;
			}
			c !== void 0 && r.push(c);
			continue;
		}
		if (c === void 0) continue;
		let u = t === void 0 ? buildCallbackContext().session.auth.current : t;
		u === null ? i.push({
			reason: UNAUTHENTICATED_FEEDBACK,
			responseId: c
		}) : a[c] = {
			expiresAt: n + 6e5,
			responder: u
		};
	}
	return {
		admit: r,
		refused: i,
		weigh: a
	};
}
async function weighResponders(e, t) {
	let n = e.projection.view;
	let r = e.responders;
	let i = [];
	let a = [];
	let o = [];
	let s = {};
	let c = [];
	let l = {};
	let u = revisedAnswers(e, t.now);
	for (let [d, f] of Object.entries(r)) {
		let r = n.responses[d];
		if (r?.status !== `submitted`) continue;
		if (f.expiresAt <= t.now) {
			i.push(responseSettled(d, `expired`, `The approval response expired. Please submit a new response.`));
			continue;
		}
		if (u.has(d)) {
			i.push(responseSettled(d, `withdrawn`, `revised`));
			continue;
		}
		if ((f.challenges?.length ?? 0) > 0 && !f.challenges.some((e) => getAuthorizationResult(e.name) !== void 0)) continue;
		let p = batchForRequest(e, r.interactionId);
		let m = p === void 0 ? void 0 : workApprovalAsk(p.callId, p.work);
		let h = r.value?.optionId === `approve` ? `approve` : `deny`;
		if (p === void 0 || m === void 0) continue;
		let g = await weigh({
			batch: p.batch,
			decision: h,
			pending: f,
			request: m,
			responseId: d,
			tools: t.tools
		});
		switch (g.kind) {
			case `allowed`:
				if (i.push(responseAdmitted(d)), f.contextId !== void 0 && !(f.contextId in s)) {
					let t = e.responderContext?.[f.contextId];
					t !== void 0 && (s[f.contextId] = void 0, o.push(...t));
				}
				break;
			case `refused`:
				i.push(responseSettled(d, `refused`, g.reason));
				break;
			case `failed`:
				i.push(responseSettled(d, `failed`, g.reason));
				break;
			case `unavailable`:
				i.push(responseSettled(d, `failed`, `The tool this approval was for is no longer available, so the call won't run.`)), c.push(m.interactionId);
				break;
			case `sign-in`: {
				let e = g.challenges.map((e) => ({
					...e,
					candidateId: d
				}));
				a.push(...e);
				let t = Math.min(f.expiresAt, ...e.map((e) => Date.parse(e.challenge.expiresAt ?? ``)).filter(Number.isFinite));
				l[d] = {
					...f,
					challenges: e,
					expiresAt: t
				};
				break;
			}
		}
	}
	return transition({
		challenges: a,
		...o.length > 0 && {
			clientContext: o,
			responderContext: s
		},
		events: i,
		responders: l,
		turn: e.turn,
		unavailable: c
	});
}
function revisedAnswers(e, t) {
	let n = e.projection.view;
	let r = /* @__PURE__ */ new Map();
	let i = /* @__PURE__ */ new Set();
	for (let [a, o] of Object.entries(e.responders)) {
		let e = n.responses[a];
		if (e?.status !== `submitted` || o.expiresAt <= t || (o.challenges?.length ?? 0) > 0) continue;
		let { authenticator: s, issuer: c, principalId: l, principalType: u } = o.responder;
		let d = JSON.stringify([
			e.interactionId,
			s,
			c ?? ``,
			u,
			l
		]);
		let f = r.get(d);
		f !== void 0 && f.introducedAt > e.introducedAt ? i.add(a) : (f !== void 0 && i.add(f.responseId), r.set(d, {
			introducedAt: e.introducedAt,
			responseId: a
		}));
	}
	return i;
}
async function weigh(e) {
	let t;
	try {
		t = await e.tools();
	} catch (t) {
		return logError(log, `approval tools could not be restored`, t, { interactionId: e.request.interactionId }), {
			kind: `failed`,
			reason: TEMPORARILY_UNAVAILABLE_REASON
		};
	}
	let n = t.get(e.request.call.toolName);
	if (n === void 0) return { kind: `unavailable` };
	let { approval: r } = n;
	let i = r !== void 0 && typeof r != `function` ? r.response : void 0;
	if (i === void 0) return {
		kind: `failed`,
		reason: TEMPORARILY_UNAVAILABLE_REASON
	};
	let a = coreHost().authorization;
	try {
		let t = buildCallbackContext();
		let n = {
			callId: e.request.call.callId,
			interactionId: e.request.interactionId,
			principal: e.batch.requester ?? null,
			toolInput: snapshotValue(e.request.call.input),
			toolName: e.request.call.toolName
		};
		let o = {
			decision: e.decision,
			principal: e.pending.responder
		};
		if (e.request.callerOnly === !0 || r !== void 0 && typeof r != `function` && isSteeredApprovalPolicy(r.request) && (t.session.auth.steeredBy ?? []).length > 0) {
			let e = requesterOnlyResponse({
				request: n,
				response: o
			});
			if (e.status === `rejected`) return {
				kind: `refused`,
				reason: e.reason
			};
		}
		let s = await withTimeout(i({
			auth: a?.buildApprovalResponseAuth({
				responder: e.pending.responder,
				scope: e.responseId
			}) ?? STANDALONE_RESPONSE_AUTH,
			request: n,
			response: o,
			session: {
				id: t.session.id,
				initiator: t.session.auth.initiator,
				parent: t.session.parent,
				turn: t.session.turn
			}
		}));
		return s.status === `rejected` ? {
			kind: `refused`,
			reason: s.reason ?? ``
		} : s.status === `allowed` ? { kind: `allowed` } : {
			kind: `failed`,
			reason: FAILED_REASON
		};
	} catch (e) {
		let t = a === void 0 ? e : await a.handleAuthorizationError(e).catch(() => void 0);
		return isAuthorizationSignal(t) ? {
			challenges: t.challenges,
			kind: `sign-in`
		} : {
			kind: `failed`,
			reason: FAILED_REASON
		};
	}
}
const STANDALONE_RESPONSE_AUTH_MESSAGE = `Responder OAuth tokens need the full eve host; this approval response policy can only read the responder's identity.`;
const STANDALONE_RESPONSE_AUTH = {
	getToken: () => Promise.reject(Error(STANDALONE_RESPONSE_AUTH_MESSAGE)),
	requireAuth: () => {
		throw Error(STANDALONE_RESPONSE_AUTH_MESSAGE);
	}
};
function currentResponder() {
	let e = contextStorage.getStore();
	return e?.get(AuthKey) ?? e?.get(SessionKey)?.auth.current ?? null;
}
function decisionOf(e) {
	if (e.optionId === `approve`) return `approve`;
	if (e.optionId === `deny`) return `deny`;
}
async function withTimeout(e) {
	let t;
	try {
		return await Promise.race([Promise.resolve(e), new Promise((e, n) => {
			t = setTimeout(() => n(Error(`Approval response authorizer timed out.`)), 1e4);
		})]);
	} finally {
		t !== void 0 && clearTimeout(t);
	}
}
function takeDeferredMessage(e) {
	let { queued: t, ...n } = readTurnState(e.state);
	if (t?.message === void 0) return { session: e };
	let { message: r, ...i } = t;
	return {
		message: r,
		session: saveTransition(e, transition({
			events: [],
			turn: isEmptyInput(i) ? n : {
				...n,
				queued: i
			}
		}))
	};
}
function assertUniqueCoordinationCallIds(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) {
		if (t.has(n.callId)) throw Error(`Coordination batch contains duplicate callId "${n.callId}".`);
		t.add(n.callId);
	}
}
function forgetFinishedRuns(e, t, n) {
	let r = e;
	let i = [];
	for (let e of t) {
		if (e.kind !== `tool-result`) continue;
		let t = findBlockingWorkflowToolRun(r.state, e.callId, n);
		if (t !== void 0) {
			for (let [e, n] of readHitlState(r.state).relays) n.runId === t.address.runId && i.push(e);
			r = removeBlockingWorkflowToolRuns(r, n, t.callId);
		}
	}
	return {
		requestIds: i,
		session: r
	};
}
async function runtimeResultCalls(e, t, n = /* @__PURE__ */ new Set()) {
	let r = [];
	for (let i of e) {
		switch (i.kind) {
			case `load-skill-result`:
				r.push({
					part: toolResult(i, "eve__skill", toToolResultOutput(i)),
					result: i
				});
				continue;
			case `subagent-result`:
				r.push({
					part: toolResult(i, i.subagentName, toToolResultOutput(i)),
					result: i
				});
				continue;
			case `tool-result`:
				r.push({
					part: toolResult(i, i.toolName, n.has(i.callId) ? toToolResultOutput(i) : await projectToolResultOutput(i, t?.get(i.toolName))),
					result: i
				});
				continue;
		}
		throw Error(`Unsupported runtime action result kind "${String(i)}".`);
	}
	return r;
}
function toolResult(e, t, n) {
	return {
		output: n,
		toolCallId: e.callId,
		toolName: t,
		type: `tool-result`
	};
}
const RUNTIME_WORKFLOW_TOOL_ACTION = Symbol.for(`eve:runtime-workflow-tool-action`);
function markRuntimeWorkflowToolAction(e) {
	return Object.defineProperty(e, RUNTIME_WORKFLOW_TOOL_ACTION, { value: !0 }), e;
}
function createRuntimeActionRequestFromToolCall(e) {
	let t = e.tools.get(e.toolCall.toolName);
	let n = resolveToolCallInputObject(e.toolCall.input, {
		callId: e.toolCall.toolCallId,
		toolName: e.toolCall.toolName
	});
	let r = e.toolCall.toolName === "eve:load-skill" ? skillTarget(n) : void 0;
	if (r !== void 0) return {
		callId: e.toolCall.toolCallId,
		input: n,
		kind: `load-skill`,
		name: r
	};
	let i = t?.behavior?.handling;
	if (t !== void 0 && i?.kind === `dispatch` && i.target.kind !== `workflow-tool-call`) {
		let r = i.target;
		let a = {
			callId: e.toolCall.toolCallId,
			description: t.description,
			input: n,
			name: e.toolCall.toolName,
			nodeId: r.nodeId
		};
		return r.kind === `remote-agent-call` ? {
			...a,
			kind: `remote-agent-call`,
			remoteAgentName: r.remoteAgentName
		} : {
			...a,
			kind: `subagent-call`,
			subagentName: r.subagentName
		};
	}
	let a = {
		callId: e.toolCall.toolCallId,
		input: n,
		kind: `tool-call`,
		toolName: e.toolCall.toolName
	};
	return t?.workflowId === void 0 ? a : markRuntimeWorkflowToolAction(a);
}
async function projectToolResultOutput(e, t) {
	return e.isError === !0 || t?.toModelOutput === void 0 || startsTasks(t) ? toToolResultOutput(e) : normalizeToolModelOutput({
		output: await t.toModelOutput(e.output, toolModelOutputContext(e.toolName, e.callId)),
		toolCallId: e.callId,
		toolName: e.toolName
	});
}
function toToolResultOutput(e) {
	return typeof e.output == `string` ? {
		type: e.isError === !0 ? `error-text` : `text`,
		value: e.output
	} : {
		type: e.isError === !0 ? `error-json` : `json`,
		value: structuredClone(e.output)
	};
}
function dispatchCalls(e, t) {
	if (t.owner !== void 0) return {
		requests: collectProgramWorkflowCalls(t.calls.map(({ input: e, toolCallId: n, toolName: r }) => ({
			callId: n,
			clearance: clearanceOf(t.clearances, n),
			input: resolveToolCallInputObject(e, {
				callId: n,
				toolName: r
			}),
			toolName: r
		})), t.tools),
		session: e
	};
	let n = collectWorkflowCalls({
		clearances: t.clearances,
		session: e,
		toolCalls: t.calls,
		tools: t.tools,
		turnId: t.turnId
	});
	let r = collectPromotedTasks({
		promotedTasks: t.promoted ?? [],
		session: n.session,
		turnId: t.turnId
	});
	return {
		requests: [...n.workflowRequests, ...r.workflowRequests],
		session: r.session
	};
}
function clearanceOf(e, t) {
	let n = e[t];
	if (n === void 0) throw Error(`Call "${t}" has no clearance to dispatch.`);
	return n;
}
function collectWorkflowCalls(e) {
	let { session: t } = e;
	let n = [];
	for (let r of e.toolCalls) {
		let i = e.tools.get(r.toolName);
		if (isTaskTool(i)) continue;
		let a = clearanceOf(e.clearances, r.toolCallId);
		requireClearance(a, r.toolCallId);
		let o = commitCallEntry(t, {
			callId: r.toolCallId,
			definition: i,
			input: resolveToolCallInputObject(r.input, {
				callId: r.toolCallId,
				toolName: r.toolName
			}),
			toolName: r.toolName,
			turnId: e.turnId
		});
		t = o.session, n.push(admitWorkflowTask(createCoordinationRequestFromToolCall({
			entry: o.entry,
			input: o.input,
			toolCall: r,
			tools: e.tools
		}), a));
	}
	return {
		session: t,
		workflowRequests: n
	};
}
function collectPromotedTasks(e) {
	let { session: t } = e;
	let n = [];
	for (let r of e.promotedTasks) {
		requireClearance(r.clearance, r.callId);
		let i = resolveToolCallInputObject(r.input, {
			callId: r.callId,
			toolName: r.toolName
		});
		let a = commitTask(t, {
			callId: r.callId,
			toolName: r.toolName,
			turnId: e.turnId
		}, `task`, i);
		t = a.session, n.push(admitWorkflowTask({
			callId: r.callId,
			entry: a.entry,
			executeInput: r.handoff,
			input: a.input,
			kind: `workflow-task`,
			...r.preview !== void 0 && { preview: r.preview },
			toolName: r.toolName,
			workflowId: r.workflowId
		}, r.clearance));
	}
	return {
		session: t,
		workflowRequests: n
	};
}
function createCoordinationRequestFromToolCall(e) {
	let t = e.tools.get(e.toolCall.toolName);
	if (t?.workflowId === void 0) throw Error(`Workflow tool "${e.toolCall.toolName}" has no workflow.`);
	return {
		callId: e.toolCall.toolCallId,
		entry: e.entry,
		executeInput: t.executeInput?.(e.input),
		input: e.input,
		kind: `workflow-task`,
		toolName: e.toolCall.toolName,
		workflowId: t.workflowId
	};
}
let registered = !1;
function ensureEveCoreHostRegistered() {
	registered || (registered = !0, registerSemanticErrorRules([
		...GATEWAY_RULES,
		...WORKFLOW_RULES,
		...SANDBOX_RULES
	]), registerStreamContractChecker(), registerCoreHost({
		attachments: {
			bindSandboxAbortSignal,
			forwardSessionFastPaths,
			hydrateSandboxAttachments,
			moveToolResultFilesToUserMessages,
			stageAttachmentsToSandbox,
			stageHistoryAttachments,
			stageToolResultMedia
		},
		backgroundTasks: {
			appendTaskContext,
			clearTaskResults: (e) => writeTaskTable(e, takeTaskResults(readTaskTable(e.state)).table),
			dispatchCalls,
			renderFinalOutputWhileWorkingError,
			workingTaskIds
		},
		authorization: {
			settleEndingSignIns,
			buildApprovalResponseAuth,
			handleAuthorizationError,
			stepSignInWaiter
		},
		modelCredentials: {
			credentialedModel: (e) => credentialedModel(e),
			credentialFailureMessage,
			prepareModelSignIn
		},
		sessionAgentResolver: {
			adoptLegacyStateLayout,
			resolveSessionAgent: (e) => resolveSessionAgent(e)
		},
		telemetry: {
			...eveLoggingTelemetrySink,
			packageUserAgent: () => {
				let { name: e, version: t } = resolveInstalledPackageInfo();
				return `${e}/${t}`;
			}
		},
		webSearchProvider: {
			resolveWebSearchBackend,
			resolveWebSearchProviderTool: (e) => resolveWebSearchProviderTool(e)
		}
	}));
}
ensureEveCoreHostRegistered();
function resolveParentLineage(e, t, n) {
	if (e === void 0) return;
	let r = t?.state;
	let i = isSubagentAdapterState(r) ? r : void 0;
	return {
		callId: n?.callId ?? i?.callId ?? e.callId,
		sessionId: e.sessionId,
		subagentName: n?.subagentName ?? i?.subagentName,
		turnId: e.turn.id
	};
}
function readInstrumentationSessionContext(e) {
	let t = e.get(SessionTraceSeedKey);
	let n = resolveForwardedTraceSeed(t);
	let r = t === void 0 || n === void 0 ? void 0 : {
		...t,
		...n
	};
	let i = e.get(ParentSessionKey);
	let a = e.get(ChannelKey);
	let o = e.get(ChannelInstrumentationKey);
	let s = readForwardedTraceAssertion(r?.forwardedTracePolicy);
	let c = resolveConversationContext(e.get(ConversationContextKey), {
		channelKind: o?.kind,
		environment: resolveInstrumentationEnvironment(),
		forwardedTracePolicy: s,
		principalType: e.get(AuthKey)?.principalType
	});
	return {
		audience: c.audience,
		channel: a,
		conversation: c,
		context: e,
		forwardedTracePolicy: s,
		instrumentation: o,
		parent: i,
		parentLineage: resolveParentLineage(i, a, e.get(SessionCallbackKey)),
		parentTraceContext: e.get(ParentTraceContextKey),
		principals: readInstrumentationPrincipals(e, c, r?.decision),
		scheduleId: e.get(ScheduleIdKey),
		title: e.get(SessionTitleKey),
		traceSeed: r
	};
}
const CHANNEL_AUDIENCE_KEY = ut(`eve.channel.audience`);
function channelAudienceFromContext(e) {
	if (typeof e != `object` || !e) return `unknown`;
	let t = Reflect.get(e, `getValue`);
	return typeof t == `function` ? normalizeChannelAudience(Reflect.apply(t, e, [CHANNEL_AUDIENCE_KEY])) : `unknown`;
}
function withChannelAudience(e, t) {
	return e.setValue(CHANNEL_AUDIENCE_KEY, normalizeChannelAudience(t));
}
export { ChannelKey, ConnectionAuthorizationRequiredError, ContentFilteredModelResponseError, DEFAULT_SESSION_USAGE_LIMIT, EXPLICIT_REASONING_LEVELS, EmptyModelResponseError, EveAttachmentError, GATEWAY_RULES, IncompatibleStateLayoutError, ModelCredentialFailure, ModelStreamStalledError, SessionAgentKey, SessionLimitDeclinedError, ToolStubPlaybackKey, TurnCancelledError, admitAnswers, announcedKind, answerFromText, approvalDecision, approvalMemory, approvedClearance, askApprovals, askRecheckedApprovals, assertUniqueCoordinationCallIds, buildAdapterContext, buildBaseToolContext, buildOutOfBandDataLineBytes, callProgress, callRequested, callSettledFrom, callSignInsSettledCommit, callStarted, cancel, cancelTask, changedSinceOffered, changedToolMessage, channelAudienceFromContext, checkResponders, checkSessionUsageLimit, classifyModelCallError, clear, clearQueuedClientContext, clearQueuedInput, clearTurnSteeredBy, collectProgramWorkflowCalls, commitBatches, commitDataFact, compactInput, compiledBundleOf, compiledSessionAgent, complete, completeScopedAuthorization, completeSignIn, consumed, continueTurnAuth, controlDeliveryFor, controlled, createAuthorizationContext, createAuthorizationExecution, createRuntimeActionRequestFromToolCall, createRuntimeToolResultFromMessagePart, createRuntimeToolResultFromStepResult, createRuntimeToolResultFromToolError, createRuntimeToolResultFromValue, createStreamChecker, createToolExecuteWithAuth, createToolPrewarmWithAuth, createToolResultMessagePartFromToolError, credentialErrorIn, defineHarness, describeModelCallError, deserializeContext, discardAttempt, dispatch, endContinuation, evaluateApproval, eveLoggingTelemetrySink, evictScopedToken, extractMaxOutputTokensRejection, extractModelCallErrorDetails, extractUnsupportedProviderToolTypes, extractVercelConnectMetadata, fail, failedCall, findTask, finishRun, finishTaskRun, forgetFinishedRuns, formatLanguageModelGatewayId, hasUserFileParts, hasWorkflowAdmission, holdCallerIdentity, inheritApprovalContext, internalStagesOf, interruptedAttemptNote, interruptedCallResult, isActiveTaskRun, isAgentReasoningDefinition, isApprovalRecheck, isAsyncIterable, isCancelledTaskRun, isConnectionAuthorizationFailedError, isConnectionAuthorizationRequiredError, isContextOverflowError, isDefinedModel, isEmptyInput, isImageRejectionError, isModelSignInName, isNoOutputGeneratedError, isRuntimeLanguageModel, isSessionLimitContinuationRequestId, isSteeredApprovalPolicy, isSteeringDelivery, isTaskAvailable, isToolResultError, isTurnCancellation, isTurnSteered, join, liveRuns, loadCompiledSessionAgent, markSteeredApprovalPolicy, markTaskRunStarted, maxBytesOf, mintClearance, normalizeApprovalStatus, normalizeAuthorizationSpec, normalizeModelStreamError, normalizeToolJsonOutput, normalizeToolModelOutput, openDeferredApprovals, openLimit, orphanedChildBatches, pendingApprovalsNote, principalKey, principalOf, programCallKind, queueInput, readInstrumentationSessionContext, readLimitedBytes, readTaskTable, readToolPrewarm, readWorkflowFunctionId, receive, recordErrorOnSpan, recordTaskCall, recordTaskRun, recordTaskRunUsage, refusesOnlyTheCaller, registerSemanticErrorRules, rejectsCredential, rememberDecisions, removeTask, requestLimit, requesterOnlyResponse, requireClearance, requireCompiledBundle, requireSignIn, resolveApprovalOutcome, resolveConnectionPrincipal, resolveConnectionPrincipalFromAuth, resolveInlineAuthorizationInterrupt, resolvePostDeliverPrincipal, resolvePreDeliverPrincipal, resolveScopedToken, resolveSessionAgent, resolveToolCallInputObject, responsePolicyRequestIds, retireIdleResumableTasks, runInWorkflowStep, runnableCalls, runtimeNodeId, runtimeResultCalls, sameResponder, saveContinuations, scopeApprovalEvaluation, serializeContext, sessionAuthSummary, setNextState, settle, settleApprovals, settleLimit, settleRemainingTaskCalls, settleTaskCalls, skillTarget, splitProgramAgentInput, stageAttachmentsToSandbox, stageHistoryAttachments, staleAnswersPolicy, steeredModelCall, stubToolPath, summarizeKnownError, supportsInteractiveAuthorization, suspendStep, takeDeferredMessage, tasksAwaitingPerson, textAnswersPolicy, throwIfTurnAborted, toAiSdkLanguageModel, toJsonValue$1 as toJsonValue, toolModelOutputContext, truncateNotedInput, turnInputOnly, turnSteeredMessage, typedResponseId, unavailableToolMessage, unchanged, unsettledResponseInteractionIds, weighResponders, withChannelAudience, withModelCall, withTaskTools, withToolStub, withdrawInteraction, withdrawSignIns, withdrawUnavailable, withoutHistory, withoutResponses, withoutTurnInput, workingTasks, writeTaskTable };
