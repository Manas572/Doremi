import { isNonEmptyString, isObject as isObject$1 } from "./eve7.mjs";
import { UNSPECIFIED_INPUT_SCHEMA, defineJsonSchema, followRefs, isToolSchema, serializeInputSchema, serializeModelInputSchema, serializeOutputSchema, toInputSchema, toModelSchema, toOutputSchema } from "./eve39.mjs";
import { assembleRuntimeAgentNode, attachInheritedSandboxWorkspaceResources, createAgentNodeBundle, createPreparedRuntimeSubagentTool, eveNamespaceReservation, expectAgentToolExposure, expectBoolean, expectFunction, expectObjectRecord, expectOnlyKnownKeys, expectPositiveInteger, expectProviderOptions, expectString, getAuthoredModuleExport, getOptionalStringRecordProperty, lookupCatalogModelByProviderModelId, lookupCatalogModelBySlug, materializeAuthoredModuleExport, owningSandboxDefinition, resolveRuntimeCompiledArtifactsVersionedCacheKey } from "./eve29.mjs";
import "./eve66.mjs";
import { ChannelKey, ConnectionAuthorizationRequiredError, EXPLICIT_REASONING_LEVELS, EmptyModelResponseError, SessionAgentKey, approvalDecision, buildBaseToolContext, classifyModelCallError, compiledBundleOf, createAuthorizationContext, createAuthorizationExecution, createToolExecuteWithAuth, createToolPrewarmWithAuth, defineHarness, evictScopedToken, extractMaxOutputTokensRejection, extractUnsupportedProviderToolTypes, extractVercelConnectMetadata, formatLanguageModelGatewayId, holdCallerIdentity, inheritApprovalContext, internalStagesOf, isAgentReasoningDefinition, isApprovalRecheck, isConnectionAuthorizationFailedError, isConnectionAuthorizationRequiredError, isContextOverflowError, isDefinedModel, isImageRejectionError, isRuntimeLanguageModel, isSteeredApprovalPolicy, isTurnSteered, markSteeredApprovalPolicy, normalizeApprovalStatus, normalizeAuthorizationSpec, normalizeToolModelOutput, pendingApprovalsNote, principalKey, principalOf as principalOf$1, programCallKind, readToolPrewarm, readWorkflowFunctionId, requesterOnlyResponse, requireCompiledBundle, resolveConnectionPrincipal, resolveScopedToken, resolveSessionAgent, resolveToolCallInputObject, runtimeNodeId, scopeApprovalEvaluation, sessionAuthSummary, skillTarget, staleAnswersPolicy, steeredModelCall, summarizeKnownError, supportsInteractiveAuthorization, textAnswersPolicy, toAiSdkLanguageModel, toolModelOutputContext, turnSteeredMessage, withModelCall, withTaskTools, withToolStub } from "./eve12.mjs";
import { createLogger } from "./eve18.mjs";
import { toErrorMessage, walkCauseChain } from "./eve40.mjs";
import { ContextContainer, contextScopeValue, contextStorage, loadContext, withContextScopeValue } from "./eve17.mjs";
import { AgentSessionRuntimeOverridesKey, AuthKey, ChannelDeliveryKey, ChannelInstrumentationKey, ConnectionRegistryKey, ContextKey, ContinuationTokenKey, DisabledProviderToolsKey, DynamicSkillSandboxKey, DynamicSubagentAgentConfigKey, HistoryStateKey, InitiatorAuthKey, ModelMaxOutputTokensKey, ParentSessionKey, PendingDataPublicationsKey, SandboxKey, SessionIdKey, SessionKey, SessionPredecessorKey, SessionTraceSeedKey, ToolStubsKey, resolveKey } from "./eve13.mjs";
import { buildCallbackContext, sandboxOf } from "./eve53.mjs";
import { authorizationPendingModelText, getAuthorizationResults, isAuthorizationPendingModelOutput, isAuthorizationSignal } from "./eve51.mjs";
import { displayProperName, displayTitle } from "./eve26.mjs";
import { isScheduleCollectionDefinition, localGatewayModel, namedScopeCollectionName, namedScopeDefinition, normalizeScheduleCollectionDefinition, parseScheduleLocalDateTime, resolveApprovalPolicy, stampScheduleCollectionSource, trackPrincipalScope, validateScheduleTimezone, withUsageInEffect } from "./eve123.mjs";
import { hasPendingAuthorizationResult, normalizePublicRoutePrefix } from "./eve50.mjs";
import { FINAL_REPLY_TASK_SYSTEM_BLOCK, TASK_SYSTEM_BLOCK, entryPointOf, formatDuration, guardSchema, isAgentTool, isProgramTool, refineJsonSchema, startsTasks, withTaskIdInput, withTaskIdSchema } from "./eve9.mjs";
import { N as N$1, Q as Q$1, W as W$1, eveOutputMapping, f as f$1, getAdapterKind as getAdapterKind$1, getChannelBuildMetadata, h$1, isCompiledChannel, readSessionSchedule, setChannelInstrumentationKind } from "./eve11.mjs";
import { ConversationContextKey, normalizeInstrumentationChannelKind } from "./eve52.mjs";
import { isDisabledRouteSentinel, isHttpRouteDefinition, isWebSocketRouteDefinition, removedEventKeyMessage, sessionTables, snapshotOf } from "./eve124.mjs";
import { currentProjection, currentView } from "./eve73.mjs";
import { createFrameworkUserMessage, isUserModelMessage, normalizeMessage, turnAnchorOf } from "./eve44.mjs";
import { announcementDigest, bytesToBase64, sha256Base64Url, utf8ByteLength } from "./eve54.mjs";
import { parseJsonObject, parseJsonValue } from "./eve24.mjs";
import { activeTurnIdOf, latestTurnIdOf, turnCoordinatesOf } from "./eve61.mjs";
import { serializeFilePartsInMessage } from "./eve28.mjs";
import { activeTurn as activeTurn$1 } from "./eve8.mjs";
import { validateCustomDataPayload } from "./eve33.mjs";
import { sessionAgent, withConnectionEventSpan } from "./eve125.mjs";
import { resolveSandboxSkillRoot, resolveSandboxSkillWritePath } from "./eve126.mjs";
import { declared } from "./eve127.mjs";
import { assertDynamicSentinelKeys, connectionDefinitionKey, dynamicEvaluate, hasDynamicSentinel, isDynamicSentinel, registerDefinitionSource, registerDynamicDefinitionSource } from "./eve128.mjs";
import { getBoundSandboxEnvironment, isSandboxEnvironment } from "./eve129.mjs";
import { TypeValidationError, asSchema } from "./@ai-sdk/gateway+[...].mjs";
import { defaultToolModelOutput } from "./eve45.mjs";
import { stripEveTraceBaggage } from "./eve69.mjs";
import { $ as $$1, Pt as Pt$1, jt as jt$1 } from "./eve22.mjs";
import { installedDurableHost } from "./eve131.mjs";
import { eveGlobal } from "./eve6.mjs";
import { isWorkflowToolDefinition, readWorkflowToolEntryPoints } from "./eve134.mjs";
import "./eve4.mjs";
import { isBrandedToolEntry, isDisabledToolSentinel } from "./eve133.mjs";
import { frameworkTool, isFrameworkTool, isInteractionOnly, isPromotesToTask, markInteractionOnly, markPromotesToTask } from "./eve62.mjs";
import { isWebSearchToolDefinition, resolveWebSearchActivityLabel } from "./eve64.mjs";
import "./eve135.mjs";
import { scheduleCollectionToolSlot } from "./eve136.mjs";
import { MockLanguageModelV3 } from "./ai2.mjs";
import "./eve43.mjs";
import { createBootstrapGenerateResult, createBootstrapStreamResult, estimateTokenCount, getLastUserPromptText, getPromptText } from "./eve140.mjs";
import { Fc } from "./eve31.mjs";
import { defineParentSandbox } from "./eve141.mjs";
import { readToolBehavior } from "./eve142.mjs";
import { isEveDevEnvironment } from "./eve2.mjs";
import "./eve143.mjs";
import { isLoopbackHostname } from "./eve58.mjs";
import "./eve48.mjs";
import { isDefinedAgent } from "./eve144.mjs";
import "./eve42.mjs";
import { NonRetryableError } from "./eve130.mjs";
import "./eve145.mjs";
import { withPackageUserAgent } from "./eve146.mjs";
import { instrumentMemoryOperation, recordMemoryToolStore } from "./eve74.mjs";
import { resolveVercelProjectIdFromEnvironment } from "./eve46.mjs";
import "./eve147.mjs";
import { decodeSandboxRef, isSandboxRefUrl } from "./eve30.mjs";
import { sleep } from "./eve148.mjs";
import { sep } from "node:path";
import { createHash, randomUUID } from "node:crypto";
import { Buffer as Buffer$1 } from "node:buffer";
function connectionToolName(e, t) {
	return `${e}__${t}`;
}
function owningConnection(e, t) {
	for (let n of t) if (e === n || e.startsWith(connectionToolName(n, ``))) return n;
}
function assertNotConnectionOwned(e) {
	let t = owningConnection(e.name, e.connectionNames);
	if (t === void 0) return;
	let n = e.name === t ? `has the same name as connection "${t}"` : `starts with "${t}__", which belongs to connection "${t}"`;
	throw Error(`${e.subject} "${e.name}" ${n}. ${e.remedy}`);
}
function assertSubscriptionSourceNamesDistinct(e) {
	let t = e.connectionNames.filter((t) => e.channelNames.has(t));
	if (t.length > 0) throw Error(`A channel and a connection are both named ${t.map((e) => `"${e}"`).join(`, `)} and both offer subscriptions, so a subscription's source name would be ambiguous. Rename one.`);
}
function assertStaticConnectionOwnership(e) {
	let { connectionNames: t } = e;
	let n = [
		[
			`Connection`,
			t,
			`Rename one of the connections.`
		],
		[
			`Tool`,
			e.toolNames,
			`Rename the tool file.`
		],
		[
			`Subagent`,
			e.subagentNames,
			`Rename the subagent directory.`
		]
	];
	for (let [e, r, i] of n) for (let n of r) assertNotConnectionOwned({
		connectionNames: r === t ? t.filter((e) => e !== n) : t,
		name: n,
		remedy: i,
		subject: e
	});
}
function rankCandidates(e, t) {
	let n = tokenize$1(e);
	let r = scoringTerms(n);
	return t.map((e) => ({
		candidate: e,
		...rankCandidate(n, r, e)
	})).filter((e) => e.score > 0).sort((e, t) => e.tier - t.tier || t.score - e.score || compareCodeUnits(e.candidate.connection?.name ?? ``, t.candidate.connection?.name ?? ``) || compareCodeUnits(e.candidate.name, t.candidate.name)).map((e) => e.candidate);
}
function isEmptyQuery(e) {
	return tokenize$1(e).length === 0;
}
function closestNames(e, t) {
	return isEmptyQuery(e) ? [] : rankCandidates(e, t).slice(0, 5).map((e) => e.name);
}
const Tier = {
	exact: 0,
	exactWithoutNamespace: 1,
	connection: 2,
	namePrefix: 3,
	keyword: 4
};
function rankCandidate(e, t, n) {
	let r = n.connection === void 0 ? n.name : connectionToolName(n.connection.name, n.name);
	let i = tokenize$1(r);
	let a = r.lastIndexOf(`__`);
	let o = tokenize$1(a < 0 ? r : r.slice(a + 2));
	let s = sameWords(i, e) ? Tier.exact : sameWords(o, e) ? Tier.exactWithoutNamespace : n.connection !== void 0 && startsWithWholeWords(tokenize$1(n.connection.name), e) ? Tier.connection : startsWithWords(i, e) || startsWithWords(o, e) ? Tier.namePrefix : Tier.keyword;
	return {
		score: scoreFields(t, candidateFields(n)),
		tier: s
	};
}
const FILLER_WORDS = /* @__PURE__ */ new Set([
	`a`,
	`an`,
	`and`,
	`for`,
	`in`,
	`is`,
	`me`,
	`my`,
	`of`,
	`or`,
	`please`,
	`the`,
	`to`,
	`with`
]);
function scoringTerms(e) {
	let t = e.filter((e) => e.length > 1 && !FILLER_WORDS.has(e));
	return t.length > 0 ? t : e;
}
function sameWords(e, t) {
	return e.length === t.length && startsWithWholeWords(e, t);
}
function startsWithWholeWords(e, t) {
	return t.length <= e.length && t.every((t, n) => e[n] === t);
}
function startsWithWords(e, t) {
	return t.length <= e.length && t.every((n, r) => r === t.length - 1 ? e[r].startsWith(n) : e[r] === n);
}
function candidateFields(e) {
	let t = isObject$1(e.inputSchema?.properties) ? Object.entries(e.inputSchema.properties) : [];
	let n = e.inputSchema ?? {};
	let r = t.flatMap(([, e]) => {
		for (let t of followRefs(n, e)) if (typeof t.description == `string`) return [t.description];
		return [];
	});
	return [
		[tokenize$1(e.name), 6],
		[tokenize$1(e.connection?.name ?? ``), 4],
		[t.flatMap(([e]) => tokenize$1(e)), 3],
		[proseWords(e.description), 2],
		[r.flatMap(proseWords), 1],
		[proseWords(e.connection?.description ?? ``), 1]
	];
}
function scoreFields(e, t) {
	let n = 0;
	for (let r of e) for (let [e, i] of t) e.some((e) => matchesWord(e, r)) && (n += i);
	return n;
}
function matchesWord(e, t) {
	return e.startsWith(t) || e.length >= 3 && t.startsWith(e);
}
function tokenize$1(e) {
	return e.replaceAll(/([A-Z]+)([A-Z][a-z])/gu, `$1 $2`).replaceAll(/([a-z0-9])([A-Z])/gu, `$1 $2`).toLowerCase().split(/[^a-z0-9]+/u).filter((e) => e !== ``);
}
function proseWords(e) {
	return tokenize$1(e).filter((e) => e.length > 1);
}
function compareCodeUnits(e, t) {
	return e < t ? -1 : +(e > t);
}
function programEntry(e, t) {
	if (t === "eve__search") return { issue: `"${t}" can't be called from a program; use search({ query }).` };
	let n = { issue: `"${t}" is in your tool list; call it directly.` };
	if (eveNamespaceReservation(t) !== void 0) return n;
	let r = e.get(t);
	if (r === void 0) return { issue: unknownEntryMessage(t, e, `search({ query })`) };
	if (!callableByName(r)) return n;
	if (r.endsTurn !== void 0 && r.endsTurn !== !1) return { issue: `"${t}" ends your turn, so a program can't call it; call it directly.` };
	let i = programCallKind(r);
	return i === `serve` ? { issue: `"${t}" keeps a task open between calls, which a program can't hold; call it directly.` } : i === `program` ? { issue: `"${t}" runs a workflow program, which a program can't nest. Call tools or agents directly from this program, or call "${t}" directly.` } : { entry: r };
}
function callableByName(e) {
	return e.deferred === !0 || eveNamespaceReservation(e.name) === void 0 && (e.execute !== void 0 || e.workflowId !== void 0);
}
function unknownEntryMessage(e, t, n = "eve__search") {
	if (t.skills.has(e)) return `"${e}" is a skill; load it with eve__skill({ name: "${e}" }).`;
	let i = closestNames(e, [...t.deferred.values()].map(({ description: e, name: t }) => ({
		description: e,
		name: t
	})));
	return `No tool named "${e}".${i.length > 0 ? ` Closest tools: ${i.join(`, `)}.` : ` Find tools with ${n}.`}`;
}
const ConnectionAuthorizationResolversKey = new ContextKey(`eve.connectionAuthorizationResolvers`);
async function resolveConnectionAuthorization(e, t) {
	let n = e.authorization;
	if (n === void 0 || typeof n != `function`) return n;
	let r = contextStorage.getStore();
	if (r === void 0) return await resolveDynamicAuthorization(e, t);
	let i = getResolverCache(r);
	let a = i.get(e);
	return a === void 0 && (a = resolveDynamicAuthorization(e, t), i.set(e, a)), await a;
}
async function resolveDynamicAuthorization(e, t) {
	let n = e.authorization;
	if (typeof n != `function`) return n;
	let r = await n(t ?? buildCallbackContext());
	return normalizeAuthorizationSpec(r, `Connection "${e.connectionName}" auth resolver:`);
}
function getResolverCache(e) {
	let t = e.get(ConnectionAuthorizationResolversKey);
	if (t !== void 0) return t;
	let n = /* @__PURE__ */ new Map();
	return e.setVirtualContext(ConnectionAuthorizationResolversKey, n), n;
}
function passesToolFilter(e, t) {
	return t === void 0 ? !0 : `allow` in t ? e.some((e) => t.allow.includes(e)) : !e.some((e) => t.block.includes(e));
}
const log$12 = createLogger(`framework.catalog-connections`);
async function completeConnectionSignIn(e, t) {
	assertPendingSignInInstance(t);
	let n = await interactiveAuthorization(t);
	let r = createAuthorizationExecution();
	return n !== void 0 && await r.complete(n, { afterComplete: async () => {
		let n = e.getClient(t.connectionName);
		await n.invalidateToolMetadata?.(), await n.close();
	} }), {
		auth: r,
		client: e.getClient(t.connectionName),
		scoped: n
	};
}
async function listConnectionTools(e, t, n) {
	let r = e.connectionName;
	try {
		return { tools: await listToolMetadata(e, t.client, n) };
	} catch (e) {
		return isConnectionAuthorizationRequiredError(e) ? authorizationRequired(r, t, e) : (log$12.warn(`failed to load connection tools`, {
			connection: r,
			error: e
		}), {
			...isConnectionAuthorizationFailedError(e) && { error: e },
			failure: listingFailureMessage(r, e)
		});
	}
}
function authorizationRequired(e, { auth: t, scoped: n }, r) {
	return n === void 0 ? { failure: `"${e}" requires authorization and cannot start interactive sign-in.` } : t.isJustAuthorized(n) ? { failure: `Authorization failed for "${e}": the service rejected the token immediately after authorization.` } : {
		authorization: n,
		error: r
	};
}
var ListingTimeoutError = class extends Error {};
async function withListingDeadline(e, t, n, r = 1e4) {
	let i;
	let a = new Promise((n, a) => {
		i = setTimeout(() => {
			a(new ListingTimeoutError(`"${e}" did not list its ${t} within ${r / 1e3}s. Try again later.`));
		}, r);
	});
	try {
		return await Promise.race([n(), a]);
	} finally {
		clearTimeout(i);
	}
}
async function listToolMetadata(e, t, n) {
	return (await withListingDeadline(e.connectionName, `tools`, () => t.getToolMetadata(n), e.listingTimeoutMs)).filter((t) => passesToolFilter(t.operationId === void 0 ? [t.name] : [t.name, t.operationId], e.tools));
}
function listingFailureMessage(e, t) {
	return t instanceof ListingTimeoutError ? t.message : isConnectionAuthorizationFailedError(t) ? `Authorization failed for "${e}": ${t.message}` : `Failed to load tools for "${e}": ${toErrorMessage(t)}`;
}
async function interactiveAuthorization(e) {
	let t = await resolveConnectionAuthorization(e);
	if (t !== void 0 && supportsInteractiveAuthorization(t)) return {
		scope: e.connectionName,
		instanceId: e.instanceId,
		connection: { url: e.url ?? `` },
		authorization: t
	};
}
function assertPendingSignInInstance(e) {
	for (let t of getAuthorizationResults()) if (t.name === e.connectionName && t.instanceId !== void 0 && t.instanceId !== e.instanceId) throw Error(`Authorization for "${t.name}" cannot complete because its resolved connection changed while sign-in was pending. Sign in again with eve__tool({ name: "${t.name}" }).`);
}
const CONSTRAINT_KEYS = [
	`format`,
	`pattern`,
	`minimum`,
	`maximum`,
	`exclusiveMinimum`,
	`exclusiveMaximum`,
	`minLength`,
	`maxLength`,
	`minItems`,
	`maxItems`,
	`default`
];
const IDENTIFIER = /^[A-Za-z_$][\w$]*$/u;
function renderToolSignature(e) {
	let t = renderOutputType(e.outputSchema) ?? `unknown`;
	return capped$1((n) => renderSignature(e, n, t), 4e3);
}
function renderOutputType(e) {
	if (e === void 0) return;
	let t = capped$1((t) => renderSchema(e, t), 1e3);
	return t === `unknown` ? void 0 : t;
}
function isIdentifier(e) {
	return IDENTIFIER.test(e);
}
function capped$1(e, t) {
	let n = e(!0);
	if (n.length <= t) return n;
	let r = e(!1);
	return r.length > t ? `${r.slice(0, t - 3)}...` : r;
}
function renderSignature(e, t, n) {
	let r = e.inputSchema === void 0 ? `{}` : renderSchema(e.inputSchema, t);
	return `${e.name}(input: ${r}): Promise<${n}>`;
}
function renderSchema(e, t) {
	return renderType(e, {
		budget: { remaining: 1e3 },
		depth: 0,
		descriptions: t,
		refs: /* @__PURE__ */ new Set(),
		root: e
	});
}
function renderType(e, t) {
	if (e === !0 || !isObject$1(e) || t.depth > 6 || t.budget.remaining <= 0) return `unknown`;
	if (--t.budget.remaining, typeof e.$ref == `string`) {
		let n = resolveRef$1(e.$ref, t);
		return n === void 0 ? `unknown` : renderType(n, {
			...t,
			refs: /* @__PURE__ */ new Set([...t.refs, e.$ref])
		});
	}
	if (`const` in e) return literal(e.const);
	if (Array.isArray(e.enum)) return union$1(e.enum.map(literal));
	let n = Array.isArray(e.anyOf) ? e.anyOf : Array.isArray(e.oneOf) ? e.oneOf : void 0;
	if (n !== void 0) return union$1(n.map((e) => renderType(e, next(t))));
	if (Array.isArray(e.allOf)) return e.allOf.map((e) => wrap(renderType(e, next(t)))).join(` & `);
	let r = (Array.isArray(e.type) ? e.type : [e.type]).filter((e) => typeof e == `string`).map((n) => renderPrimitive(n, e, t));
	return r.length > 0 ? union$1(r) : isObject$1(e.properties) || e.additionalProperties !== void 0 ? renderObject(e, t) : e.items === void 0 ? `unknown` : renderPrimitive(`array`, e, t);
}
function renderPrimitive(e, t, n) {
	switch (e) {
		case `string`: return `string`;
		case `number`:
		case `integer`: return `number`;
		case `boolean`: return `boolean`;
		case `null`: return `null`;
		case `array`: return `${wrap(renderType(t.items, next(n)))}[]`;
		case `object`: return renderObject(t, n);
		default: return `unknown`;
	}
}
function renderObject(e, t) {
	let n = isObject$1(e.properties) ? e.properties : {};
	let r = new Set(Array.isArray(e.required) ? e.required.filter((e) => typeof e == `string`) : []);
	let i = Object.entries(n).map(([e, n]) => {
		let i = isIdentifier(e) ? e : JSON.stringify(e);
		let a = r.has(e) ? `` : `?`;
		let o = isObject$1(n) ? propertyComment(n, t) : ``;
		return `${i}${a}: ${renderType(n, next(t))}${o}`;
	});
	let a = e.additionalProperties;
	return isObject$1(a) && i.push(`[key: string]: ${renderType(a, next(t))}`), i.length === 0 ? a === !1 ? `{}` : `Record<string, unknown>` : `{ ${i.join(`; `)} }`;
}
function propertyComment(e, t) {
	let n = describedSchema(e, t);
	let r = [];
	let i = t.descriptions && typeof n.description == `string` ? n.description.replaceAll(/\s+/gu, ` `).replace(/[\s.;,:]+$/u, ``).trim() : ``;
	i.length > 0 && r.push(truncate(i));
	for (let e of CONSTRAINT_KEYS) n[e] !== void 0 && r.push(`${e}: ${JSON.stringify(n[e])}`);
	return r.length === 0 ? `` : ` /* ${r.join(`; `).replaceAll(`*/`, `* /`)} */`;
}
function describedSchema(e, t) {
	let n = e;
	let r = new Set(t.refs);
	for (let e = n.$ref; typeof e == `string` && !r.has(e); e = n.$ref) {
		r.add(e);
		let i = resolveRef$1(e, t);
		if (!isObject$1(i)) break;
		let { $ref: a, ...o } = n;
		n = {
			...i,
			...o
		};
	}
	return n;
}
function resolveRef$1(e, t) {
	if (t.refs.has(e) || !e.startsWith(`#`)) return;
	let n = t.root;
	for (let t of e.slice(1).split(`/`).filter(Boolean)) {
		if (!isObject$1(n)) return;
		n = n[t.replaceAll(`~1`, `/`).replaceAll(`~0`, `~`)];
	}
	return n;
}
function next(e) {
	return {
		...e,
		depth: e.depth + 1
	};
}
function literal(e) {
	return e === void 0 ? `undefined` : JSON.stringify(e);
}
function union$1(e) {
	let t = [...new Set(e)];
	return t.length === 0 ? `never` : t.join(` | `);
}
function wrap(e) {
	return e.includes(` | `) || e.includes(` & `) ? `(${e})` : e;
}
function truncate(e) {
	return e.length > 120 ? `${e.slice(0, 117)}...` : e;
}
function entrySignature(e, t = serializeInputSchema(e.inputSchema)) {
	return renderToolSignature({
		inputSchema: t,
		name: e.name,
		outputSchema: serializeOutputSchema(e.outputSchema)
	});
}
function connectionToolSignature(e, t) {
	return renderToolSignature({
		inputSchema: t.inputSchema,
		name: connectionToolName(e.connectionName, t.name),
		outputSchema: t.outputSchema
	});
}
function programOutputNote(e) {
	let t = renderOutputType(serializeOutputSchema(e.outputSchema));
	if (t === void 0) return;
	let { name: n } = e;
	return `In workflow programs, ${isIdentifier(n) ? `tools.${n}` : `tools[${JSON.stringify(n)}]`}(input) resolves to: ${t}`;
}
const APPROVAL = Symbol(`eve.connectionApproval`);
function withConnectionApproval(e, t, n) {
	if (t === void 0) return n();
	let r = createAuthorizationContext({ scope: e });
	let i = { responder: {
		...t,
		getToken: (e, n) => r.getResponderToken(t, e, n)
	} };
	return withContextScopeValue(APPROVAL, i, n);
}
function hasConnectionApproval() {
	return contextScopeValue(APPROVAL) !== void 0;
}
function buildConnectionCallbackContext() {
	let e = contextScopeValue(APPROVAL);
	return {
		...buildCallbackContext(),
		...e !== void 0 && { approval: e }
	};
}
function rank(e) {
	let t = normalizeApprovalStatus(e);
	let n = typeof t == `object` ? t.type : t;
	return n === `denied` ? 3 : n === `user-approval` ? 2 : +(n === `approved`);
}
function strictestApproval(e) {
	let combined = async (t) => {
		let n;
		for (let r of e) {
			let e = await r(t);
			if (rank(e) >= rank(n) && (n = e), rank(n) === 3) break;
		}
		return n;
	};
	return e.some(isSteeredApprovalPolicy) ? markSteeredApprovalPolicy(combined) : combined;
}
function withSteeredResponseGuard(e) {
	return (t) => {
		if (isTurnSteered()) {
			let e = requesterOnlyResponse(t);
			if (e.status === `rejected`) return e;
		}
		return e(t);
	};
}
function withAgentApproval(e, t) {
	if (e === void 0) return t;
	if (t === void 0) return e;
	let n = resolveApprovalPolicy(t);
	let r = strictestApproval([e, n]);
	if (typeof t == `function`) return r;
	let i = isSteeredApprovalPolicy(e) || isSteeredApprovalPolicy(n);
	return t.response === void 0 || !i ? {
		...t,
		request: r
	} : {
		...t,
		request: r,
		response: withSteeredResponseGuard(t.response)
	};
}
function withAgentApprovalOnEntries(e, t) {
	return t === void 0 ? new Map(e) : new Map([...e].map(([e, n]) => [e, n.agentApprovalIncluded === !0 || n.frameworkAction !== void 0 || n.interactionOnly === !0 ? n : {
		...n,
		approval: withAgentApproval(t, n.approval)
	}]));
}
function resolveAgentApproval(e) {
	let t = e.graph.nodesByNodeId.get("__root__")?.agent.config?.approval;
	if (e.nodeId === void 0 || e.nodeId === "__root__") return t;
	let n = e.resolvedAgent.config?.approval;
	return n === void 0 ? t : t === void 0 ? n : strictestApproval([t, n]);
}
const MCP_CONTENT_TYPES = /* @__PURE__ */ new Set([
	`text`,
	`image`,
	`audio`,
	`resource`,
	`resource_link`
]);
function toConnectionToolResult(e, t, n) {
	if (e === `openapi` || !isObject$1(n)) return {
		ok: !0,
		value: n ?? null
	};
	let r = Array.isArray(n.content) ? n.content.filter(isMcpContentBlock) : [];
	let i = r.filter((e) => e.type === `text` && typeof e.text == `string`).map((e) => e.text).join(`
`);
	return n.isError === !0 ? {
		ok: !1,
		error: i.length > 0 ? i : n.structuredContent === void 0 ? `The tool reported an error.` : JSON.stringify(n.structuredContent)
	} : r.some((e) => e.type !== `text`) ? {
		ok: !0,
		value: r
	} : n.structuredContent === void 0 ? t.outputSchema === void 0 ? {
		ok: !0,
		value: parseJsonText(i)
	} : {
		ok: !0,
		value: i
	} : {
		ok: !0,
		value: n.structuredContent
	};
}
function connectionToolModelOutput(e) {
	return isMcpContentBlockList(e) ? {
		type: `content`,
		value: e.flatMap(toModelOutputParts)
	} : typeof e == `string` ? {
		type: `text`,
		value: e
	} : {
		type: `json`,
		value: e ?? null
	};
}
function parseJsonText(e) {
	let t = e.trim();
	if (!t.startsWith(`{`) && !t.startsWith(`[`)) return e;
	try {
		return JSON.parse(t);
	} catch {
		return e;
	}
}
function isMcpContentBlock(e) {
	return isObject$1(e) && typeof e.type == `string` && MCP_CONTENT_TYPES.has(e.type);
}
function isMcpContentBlockList(e) {
	return Array.isArray(e) && e.length > 0 && e.every(isMcpContentBlock) && e.some((e) => e.type !== `text`);
}
function toModelOutputParts(e) {
	switch (e.type) {
		case `text`: return typeof e.text == `string` ? [{
			type: `text`,
			text: e.text
		}] : [];
		case `image`:
		case `audio`: return typeof e.data == `string` && typeof e.mimeType == `string` ? [fileBlockPart(e.data, e.mimeType)] : [];
		case `resource`: {
			let t = isObject$1(e.resource) ? e.resource : {};
			let n = typeof t.uri == `string` ? t.uri : void 0;
			if (typeof t.blob == `string`) {
				let e = typeof t.mimeType == `string` ? t.mimeType : `application/octet-stream`;
				return [fileBlockPart(t.blob, e, n)];
			}
			return typeof t.text == `string` ? [{
				type: `text`,
				text: n === void 0 ? t.text : `${n}\n${t.text}`
			}] : [];
		}
		case `resource_link`: return [{
			type: `text`,
			text: `Resource link: ${typeof e.name == `string` ? e.name : `resource`} ${typeof e.uri == `string` ? e.uri : ``}`.trim()
		}];
		default: return [];
	}
}
function fileBlockPart(e, t, n) {
	let r = {
		type: `file`,
		data: {
			type: `data`,
			data: e
		},
		mediaType: t
	};
	return n !== void 0 && (r.filename = n), r;
}
const CONNECTION_CHANGED_MESSAGE = `The connection for this tool call changed or is unavailable. Request a new tool call and approval.`;
const ConnectionApprovalPinsKey = new ContextKey(`eve.connectionApprovalPins`);
function instanceKey(e) {
	return e.instanceId ?? ``;
}
async function connectionToolOutputSchema(e, t, n) {
	for (let r of t) {
		let t = connectionToolName(r.connectionName, ``);
		if (n.length <= t.length || !n.startsWith(t)) continue;
		let i = n.slice(t.length);
		let a = e.getClient(r.connectionName);
		let o;
		try {
			o = await listToolMetadata(r, a);
		} catch {
			return;
		}
		let s = o.find((e) => e.name === i);
		return s?.outputSchema === void 0 ? void 0 : {
			protocol: r.protocol,
			schema: s.outputSchema
		};
	}
}
function connectionEntry(e, t, n, r) {
	let i = `${displayProperName(t.connectionName)}: ${displayTitle(n)}`;
	let a = withAgentApproval(r, t.approval);
	return {
		approval: connectionApproval(t, a, () => toolAnnotations(e, t, n)),
		deferred: !0,
		description: ``,
		execute: (r, i) => callConnectionTool(e, t, n, r, i, a !== void 0),
		inputSchema: refineJsonSchema({}, (r) => checkInput(e, t, n, r)),
		label: { start: () => i },
		name: connectionToolName(t.connectionName, n),
		prewarm: () => prewarmConnection(e, t),
		prewarmKey: `connection:${t.connectionName}`,
		toModelOutput: connectionModelOutput(t)
	};
}
async function prewarmConnection(e, t) {
	isTurnSteered() || hasPendingAuthorizationResult(t.connectionName, t.instanceId) || await withModelCall(() => listToolMetadata(t, e.getClient(t.connectionName)));
}
function connectionModelOutput(e) {
	let t = e.toolCall?.toModelOutput;
	return t === void 0 ? connectionToolModelOutput : (e, n) => t(e, {
		...n,
		defaultModelOutput: connectionToolModelOutput
	});
}
function connectionEventActionApproval(e, t) {
	return connectionApproval(e, withAgentApproval(t, e.approval), async () => void 0);
}
async function runConnectionEventAction(e, t, n, r, i, a) {
	releaseApprovalPin(i.toolCallId, t);
	let o = await completeConnectionSignIn(e, t);
	let s = o.client.eventActions;
	if (s === void 0) throw Error(`Unknown subscription for this caller.`);
	try {
		return await withConnectionApproval(t.connectionName, i.approval?.responder, () => s.execute(n, r, {
			abortSignal: i.abortSignal,
			callId: i.toolCallId
		}));
	} catch (e) {
		if (!isConnectionAuthorizationRequiredError(e)) throw e;
		let n = authorizationRequired(t.connectionName, o, e);
		if (`failure` in n) throw Error(n.failure);
		let r = await o.auth.handleError(n.error, n.authorization);
		return (t.approval !== void 0 || a !== void 0) && isAuthorizationSignal(r) && pinApprovedInstance(i.toolCallId, t), r;
	}
}
function connectionSignInEntry(e, t) {
	let n = displayProperName(t.connectionName);
	let r = `Sign in to use the ${n} tools`;
	return {
		deferred: !0,
		description: t.description === `` ? `${r}.` : `${r}: ${t.description}`,
		execute: () => connect(e, t),
		inputSchema: defineJsonSchema({
			type: `object`,
			properties: {},
			additionalProperties: !1
		}),
		label: { start: () => `Sign in to ${n}` },
		name: t.connectionName
	};
}
async function connect(e, t) {
	let n = await completeConnectionSignIn(e, t);
	let r = await listConnectionTools(t, n, { refresh: !0 });
	if (`failure` in r) throw Error(r.failure);
	if (`authorization` in r) return await n.auth.handleError(r.error, r.authorization);
	let i = displayProperName(t.connectionName);
	let a = `eve__search({ query: "${t.connectionName}__" })`;
	return n.scoped !== void 0 && n.auth.isJustAuthorized(n.scoped) ? `Signed in to ${i}. Find the ${i} tools with ${a}.` : `The ${i} tools are available. Find them with ${a}.`;
}
async function callConnectionTool(e, t, n, r, i, a) {
	releaseApprovalPin(i.toolCallId, t);
	let o = await runConnectionTool(e, t, n, r, i);
	return a && isAuthorizationSignal(o) && pinApprovedInstance(i.toolCallId, t), o;
}
async function runConnectionTool(e, t, n, r, i) {
	let a = await completeConnectionSignIn(e, t);
	let { auth: o, client: s, scoped: c } = a;
	let l = withoutProvidedArguments(t, r);
	let u;
	for (let e = 0;; e += 1) {
		let r = await listConnectionTools(t, a, { refresh: e > 0 && s.toolMetadataFromCache === !0 });
		let i = s.toolMetadataFromCache === !0;
		if (`failure` in r) throw isConnectionAuthorizationFailedError(r.error) ? r.error : Error(r.failure);
		if (`authorization` in r) return await o.handleError(r.error, r.authorization);
		let c = await checkCall(t, r.tools, n, l);
		if (!(`issues` in c)) {
			u = c;
			break;
		}
		if (e > 0 || !i) throw Error(issuesMessage(c.issues));
	}
	let { input: d, tool: f } = u;
	let p;
	try {
		p = await ((e) => withConnectionApproval(t.connectionName, i.approval?.responder, e))(() => executeWithDeadline(t.connectionName, s, f.name, d, i));
	} catch (e) {
		if (isConnectionAuthorizationRequiredError(e)) return await o.handleError(e, c);
		throw e;
	}
	let m = toConnectionToolResult(t.protocol, f, p);
	if (!m.ok) throw Error(m.error);
	return m.value;
}
const CALL_TIMEOUT_MS = 3e5;
async function executeWithDeadline(e, t, n, r, i) {
	let a = i.abortSignal;
	let o = new AbortController();
	let s = setTimeout(() => o.abort(), CALL_TIMEOUT_MS);
	try {
		return await t.executeTool(n, r, {
			abortSignal: a === void 0 ? o.signal : AbortSignal.any([a, o.signal]),
			callId: i.toolCallId
		});
	} catch (t) {
		throw !o.signal.aborted || a?.aborted === !0 ? t : Error(`"${e}" did not answer ${n} within ${CALL_TIMEOUT_MS / 6e4} minutes. It may still have run, so check before you retry.`, { cause: t });
	} finally {
		clearTimeout(s);
	}
}
async function checkInput(e, t, n, r) {
	let i = e.getClient(t.connectionName);
	let a = withoutProvidedArguments(t, r);
	for (let e = 0;; e += 1) {
		let o;
		try {
			o = await listToolMetadata(t, i, { refresh: e > 0 && i.toolMetadataFromCache === !0 });
		} catch (e) {
			return isConnectionAuthorizationRequiredError(e) ? { value: r } : { issues: [{ message: listingFailureMessage(t.connectionName, e) }] };
		}
		let s = i.toolMetadataFromCache === !0;
		let c = await checkCall(t, o, n, a);
		if (!(`issues` in c)) return { value: a };
		if (e > 0 || !s) return { issues: c.issues };
	}
}
function withoutProvidedArguments(e, t) {
	let n = e.toolCall?.providedArguments ?? {};
	return Object.fromEntries(Object.entries(isObject$1(t) ? t : {}).filter(([e]) => !Object.hasOwn(n, e)));
}
async function checkCall(e, t, n, r) {
	let i = t.find((e) => e.name === n);
	if (i === void 0) return { issues: [{ message: unknownToolMessage(e, n, t) }] };
	let a = await defineJsonSchema(i.inputSchema)[`~standard`].validate(r);
	return a.issues === void 0 ? {
		input: a.value,
		tool: i
	} : { issues: [...a.issues, { message: `Signature: ${connectionToolSignature(e, i)}` }] };
}
function issuesMessage(e) {
	return e.map(({ message: e, path: t = [] }) => {
		let n = t.map((e) => String(typeof e == `object` ? e.key : e)).join(`.`);
		return n.length > 0 ? `${n}: ${e}` : e;
	}).join(` `);
}
function unknownToolMessage(e, t, n) {
	let { connectionName: r } = e;
	let i = closestNames(t, n).map((e) => connectionToolName(r, e));
	return `Connection "${r}" has no tool named "${t}".${i.length > 0 ? ` Closest tools: ${i.join(`, `)}.` : ` Find its tools with eve__search({ query: "${r}__" }).`}`;
}
function connectionApproval(e, t, n) {
	if (t === void 0) return;
	let r = resolveApprovalPolicy(t);
	let request = async (t) => requestApproval(e, r, withToolAnnotations(t, await n()));
	if (typeof t == `function`) return request;
	let i = t.response;
	return {
		request,
		prompt: t.prompt,
		response: i === void 0 ? void 0 : (t) => authorizeApprovalResponse(e, i, t)
	};
}
async function requestApproval(e, t, n) {
	isApprovalRecheck(n) && !matchesApprovalPin(n.callId, e) && markApprovalPinChanged(n.callId);
	let r = await t(n);
	return !isApprovalRecheck(n) && approvalDecision(r).awaitsPerson === !0 && pinApprovedInstance(n.callId, e), r;
}
async function toolAnnotations(e, t, n) {
	try {
		return (await listToolMetadata(t, e.getClient(t.connectionName))).find((e) => e.name === n)?.annotations;
	} catch {
		return;
	}
}
function withToolAnnotations(e, t) {
	return t === void 0 ? e : inheritApprovalContext(e, {
		...e,
		toolAnnotations: t
	});
}
async function authorizeApprovalResponse(e, t, n) {
	return matchesApprovalPin(n.request.callId, e) ? await t(n) : {
		reason: CONNECTION_CHANGED_MESSAGE,
		status: `rejected`
	};
}
function pinApprovedInstance(e, t) {
	let n = loadContext();
	n.get(ConnectionApprovalPinsKey)?.[e] === void 0 && n.set(ConnectionApprovalPinsKey, (n = {}) => Object.fromEntries([...Object.entries(n).slice(-49), [e, instanceKey(t)]]));
}
function matchesApprovalPin(e, t) {
	let n = loadContext().get(ConnectionApprovalPinsKey)?.[e];
	return n !== void 0 && n === instanceKey(t);
}
function markApprovalPinChanged(e) {
	loadContext().set(ConnectionApprovalPinsKey, (t = {}) => ({
		...t,
		[e]: `\0changed`
	}));
}
function releaseApprovalPin(e, t) {
	let n = loadContext();
	let r = n.get(ConnectionApprovalPinsKey);
	if (r?.[e] === void 0) return;
	let { [e]: i, ...a } = r;
	if (n.set(ConnectionApprovalPinsKey, a), i !== instanceKey(t)) throw Error(CONNECTION_CHANGED_MESSAGE);
}
const SKILL_LOAD_PROVENANCE = Symbol.for(`eve.skill-load-provenance`);
const SKILL_LOAD_LABEL = {
	start: (e) => `Load skill${skillName(e)}`,
	complete: (e) => `Loaded skill${skillName(e)}`
};
function skillName(e) {
	let t = skillTarget(e);
	return t === void 0 ? `` : ` ${t}`;
}
function createSkillLoader(e) {
	return {
		description: `Loads a skill's instructions.`,
		execute: (t, n) => {
			let r = e.get(t.name);
			if (r === void 0) throw Error(`No skill named "${t.name}".`);
			return r.source === void 0 && r.provenance !== void 0 && Object.defineProperty(n, SKILL_LOAD_PROVENANCE, {
				configurable: !0,
				value: r.provenance
			}), r.markdown;
		},
		frameworkTool: !0,
		inputSchema: SKILL_INPUT_SCHEMA,
		label: SKILL_LOAD_LABEL,
		name: "eve:load-skill"
	};
}
function unknownSkillMessage(e, t, n, r) {
	let i = closestNames(e, [...t.values()]);
	let a = i.length > 0 ? ` Closest skills: ${i.join(`, `)}.` : r ? ` Find skills with eve__search.` : ``;
	let o = n.find((t) => t.toLowerCase() === e.toLowerCase());
	return `No skill named "${e}".${a}${o === void 0 ? `` : ` "${o}" is a connection, not a skill. Find its tools with eve__search({ query: "${o}__" }).`}`;
}
const SKILL_INPUT_SCHEMA = toInputSchema({
	type: `object`,
	properties: { name: { type: `string` } },
	required: [`name`],
	additionalProperties: !1
});
function continuationKey(e, t) {
	return `${e}:continue:${t}`;
}
function pendingSessionEnd(e) {
	return e["eve.reactions"]?.sessionEnd;
}
function latestTurn(e) {
	let t = e.session.latestTurnId;
	let n = t === void 0 ? void 0 : e.turns[t];
	return n === void 0 ? null : {
		id: n.turnId,
		input: turnInput(e, n),
		status: n.status
	};
}
function turnInput(e, t) {
	let n = `deliveryId` in t.cause ? t.cause.deliveryId : void 0;
	return Object.values(e.deliveries).filter((e) => e.turnId === t.turnId && e.parts !== void 0 && (e.deliveryId === n || e.introducedAt < t.introducedAt)).sort((e, t) => e.introducedAt - t.introducedAt).flatMap((e) => e.parts ?? []);
}
const getAdapterKind = (e) => e.kind ?? `unknown`;
function channelOf$1(e) {
	let t = resolveKey("eve.channel");
	let n = t === void 0 ? void 0 : e.get(t);
	let r = e.get(ChannelInstrumentationKey);
	return {
		continuationToken: e.get(ContinuationTokenKey),
		kind: normalizeInstrumentationChannelKind(r?.kind ?? (n === void 0 ? void 0 : getAdapterKind(n))),
		metadata: r?.metadata ?? {}
	};
}
function sessionFrameOf(e, t = {}) {
	let n = e.get(SessionIdKey);
	if (!isNonEmptyString(n)) throw Error(`Reaction state requires a session ID.`);
	let r = e.get(ConversationContextKey);
	let i = e.get(ParentSessionKey);
	let a = t.view ?? currentView(e);
	let o = resolveKey(`eve.reactions`);
	let s = t.at ?? (o === void 0 ? void 0 : e.get(o)?.at) ?? a.session.startedAt;
	return {
		channel: channelOf$1(e),
		...r !== void 0 && { conversation: r },
		now: new Date(s ?? 0),
		session: {
			auth: sessionAuthSummary(e),
			id: n,
			...i !== void 0 && { parent: i },
			predecessor: e.get(SessionPredecessorKey),
			schedule: readSessionSchedule(e)
		},
		turn: latestTurn(a),
		view: snapshotOf(a)
	};
}
function memoBytes(e) {
	return utf8ByteLength(JSON.stringify(e));
}
function canonicalJson(e) {
	if (typeof e != `object` || !e) return JSON.stringify(e);
	if (Array.isArray(e)) return `[${e.map(canonicalJson).join(`,`)}]`;
	let t = e;
	return `{${Object.keys(t).sort().map((e) => `${JSON.stringify(e)}:${canonicalJson(t[e])}`).join(`,`)}}`;
}
function digestOf(e) {
	return sha256Base64Url(canonicalJson(e)).slice(0, 22);
}
function declarationVersionFor(e) {
	return digestOf(e ?? null);
}
function overrideDeclarationVersion(e, t) {
	return digestOf({
		base: e ?? null,
		...t
	});
}
const TOOL_BRAND = Symbol.for(`eve:tool-brand`);
function harnessContext(e, t) {
	let n = sessionFrameOf(e, { view: t.view ?? currentView(e) });
	let r = n.turn?.status === `settled` ? void 0 : n.turn?.id;
	let i = r === void 0 ? [] : t.history.filter((e) => e.role === `user` && e.kind === `user` && turnAnchorOf(e) === r);
	let a = r === void 0 ? `` : i.length > 0 ? i.map((e) => typeof e.content == `string` ? e.content : e.content.flatMap((e) => e.type === `text` ? [e.text] : []).join(``)).join(`
`) : (n.turn?.input ?? []).flatMap((e) => e.kind === `text` ? [e.text ?? ``] : []).join(`
`);
	return {
		...n,
		harness: {
			instructions: async () => partsOf(await t.system()),
			tools: async () => toPublicTools(await t.tools())
		},
		history: t.history,
		input: a
	};
}
function toPublicTools(e) {
	let t = {};
	for (let [n, { definition: r }] of e.entries) t[n] = {
		deferred: r.deferred === !0,
		description: r.description,
		name: n
	};
	for (let { connectionName: n, description: r = `` } of e.connections) t[n] ??= {
		deferred: !0,
		description: r,
		name: n
	};
	return t;
}
function fromPublicTools(e, t, n) {
	let r = /* @__PURE__ */ new Map();
	let i = [];
	let a = new Map(e.connections.map((e) => [e.connectionName, e]));
	for (let [o, s] of Object.entries(t)) {
		if (s === void 0) continue;
		if (typeof s != `object` || !s) throw Error(`"${n}" returned an invalid tool entry for "${o}". Pass a tool from below() or a defineTool() definition.`);
		if (s[TOOL_BRAND] === !0) {
			if (e.entries.has(o) || a.has(o)) throw Error(`"${n}" added a tool "${o}" that collides with a tool from the layers below. Rename the new tool or keep the existing entry from below().`);
			r.set(o, {
				definition: coreToolDefinition(o, s),
				source: n
			});
			continue;
		}
		let t = s;
		let c = e.entries.get(o);
		if (c !== void 0 && t.name === o) {
			let e = t.description !== c.definition.description;
			let n = t.deferred !== (c.definition.deferred === !0);
			r.set(o, !e && !n ? c : {
				...c,
				definition: {
					...c.definition,
					deferred: t.deferred,
					description: t.description,
					...e && { version: overrideDeclarationVersion(c.definition.version, { description: t.description }) }
				}
			});
			continue;
		}
		let l = a.get(o);
		if (l !== void 0 && t.name === o) i.push(t.description === (l.description ?? ``) ? l : {
			...l,
			description: t.description
		});
		else throw Error(`"${n}" offered a tool "${t.name}" the layers below don't have. Pass a defineTool() definition to add a new tool.`);
	}
	return {
		...e,
		connections: i,
		entries: r
	};
}
const partsOf = (e) => orderedSections(e).map((e) => e.text).filter((e) => e !== ``);
function sectionsOf(e, t, n) {
	let r = orderedSections(e);
	let i = /* @__PURE__ */ new Map();
	for (let e of r) (i.get(e.text) ?? (i.set(e.text, []), i.get(e.text))).push(e);
	return t.map((e, a) => {
		let o = i.get(e)?.shift();
		if (o !== void 0) return {
			...o,
			order: a
		};
		let s = r[a];
		return s !== void 0 && s.part === `own` && !t.includes(s.text) ? section(s.key, e, {
			order: a,
			part: `own`
		}) : section(n, e, {
			order: a,
			part: `base`
		});
	});
}
const BUILTIN_DURABLE_BODY = Symbol.for(`eve:builtin-durable-body`);
const BUILTIN_DURABLE_TOOL = Symbol.for(`eve:builtin-durable-tool`);
function coreToolDefinition(e, t) {
	let n = serializeInputSchema(t.inputSchema) ?? null;
	let r = toInputSchema(t.inputSchema);
	let i = toOutputSchema(t.outputSchema);
	let a = t.execute;
	let o = Reflect.get(t, BUILTIN_DURABLE_TOOL);
	let s = Reflect.get(t, BUILTIN_DURABLE_BODY);
	let deny = (t) => () => {
		throw Error(`Tool "${e}" requested ${t} without a host.`);
	};
	return {
		...t.approval !== void 0 && { approval: t.approval },
		...t.availableInSubagents !== void 0 && { availableInSubagents: t.availableInSubagents },
		...t.deferred !== void 0 && { deferred: t.deferred },
		description: t.description,
		...t.endsTurn !== void 0 && { endsTurn: t.endsTurn },
		...a !== void 0 && { execute: (t, n) => a(t, {
			...buildBaseToolContext({
				options: n,
				toolName: e
			}),
			channel: {
				kind: `unknown`,
				metadata: {}
			},
			emitData: deny(`custom data emission`),
			getToken: async () => deny(`OAuth token`)(),
			messages: n.messages,
			requireAuth: deny(`OAuth authorization`),
			to: deny(`channel messaging`)
		}) },
		inputSchema: r,
		...t.label !== void 0 && { label: t.label },
		name: e,
		...i !== void 0 && { outputSchema: i },
		...t.toModelOutput !== void 0 && { toModelOutput: t.toModelOutput },
		...o === !0 && { [BUILTIN_DURABLE_TOOL]: !0 },
		...typeof s == `function` && { [BUILTIN_DURABLE_BODY]: s },
		version: declarationVersionFor({
			description: t.description,
			inputSchema: n,
			name: e
		})
	};
}
function normalizeProviderToolHistory(e) {
	let t = findProviderToolCallsToNormalize(e);
	if (e.providerExecutedOutcomeIds.size === 0) return {
		messages: [...e.messages],
		outcomeEndsResponse: !1
	};
	let n = [];
	let r = -1;
	let i = -1;
	let a = 0;
	for (let o of e.messages) {
		if (o.role !== `assistant` || !Array.isArray(o.content)) {
			n.push(o), o.role === `assistant` && typeof o.content == `string` && o.content.trim().length > 0 && (i = a), a += 1;
			continue;
		}
		let s = [];
		let c = [];
		let l = !1;
		let u = e.profile?.gateway !== !1;
		let d = [];
		let f = o.content.some((e) => e.type === `tool-result` && t.has(e.toolCallId));
		let flushAssistant = () => {
			s.length !== 0 && (n.push({
				...o,
				content: s
			}), s = []);
		};
		let flushTool = () => {
			c.length !== 0 && (n.push({
				role: `tool`,
				content: c
			}), c = []);
		};
		for (let n of o.content) {
			let o = n.type === `tool-call` && n.providerExecuted !== !0 && !e.providerExecutedOutcomeIds.has(n.toolCallId);
			n.type === `tool-result` && t.has(n.toolCallId) ? (flushAssistant(), c.push(n)) : f && o ? d.push(n) : (flushTool(), u && l && n.type !== `tool-result` && flushAssistant(), l = n.type === `tool-result`, o && (u = !1), s.push(n.type === `tool-call` && t.has(n.toolCallId) ? {
				...n,
				providerExecuted: !1
			} : n)), n.type === `tool-result` && e.providerExecutedOutcomeIds.has(n.toolCallId) ? r = a : n.type === `text` && n.text.trim().length > 0 && (i = a), a += 1;
		}
		flushTool(), s.push(...d), flushAssistant();
	}
	return {
		messages: n,
		outcomeEndsResponse: r >= 0 && r > i
	};
}
function awaitsProviderToolResult(e) {
	return awaitedProviderToolCallIds(e).size > 0;
}
function awaitedProviderToolCallIndex(e) {
	if (awaitedProviderToolCallIds(e).size === 0) return;
	let t = e.length;
	for (; t > 0 && e[t - 1].role === `tool`;) --t;
	return t - 1;
}
function awaitedProviderToolCallIds(e) {
	let t = e.length;
	for (; t > 0 && e[t - 1].role === `tool`;) --t;
	let n = t;
	for (; n > 0 && e[n - 1].role === `assistant`;) --n;
	if (t === e.length || n === t) return /* @__PURE__ */ new Set();
	let r = e.slice(n, t).flatMap(contentParts);
	let i = /* @__PURE__ */ new Set();
	for (let t of e.slice(n).flatMap(contentParts)) t.type === `tool-result` && i.add(t.toolCallId);
	return new Set(r.flatMap((e) => e.type === `tool-call` && e.providerExecuted === !0 && !i.has(e.toolCallId) ? [e.toolCallId] : []));
}
function contentParts(e) {
	return Array.isArray(e.content) ? e.content : [];
}
function findProviderToolCallsToNormalize(e) {
	let t = /* @__PURE__ */ new Set();
	let n = e.profile?.provider !== `anthropic`;
	for (let r of e.messages) {
		if (r.role !== `assistant` || !Array.isArray(r.content)) continue;
		let i = n && r.content.some((t) => t.type === `tool-call` && t.providerExecuted !== !0 && !e.providerExecutedOutcomeIds.has(t.toolCallId));
		for (let n of r.content) n.type === `tool-call` && e.providerExecutedOutcomeIds.has(n.toolCallId) && (n.providerExecuted !== !0 || i) && t.add(n.toolCallId);
	}
	return t;
}
function announce(e, t, n) {
	if (awaitsProviderToolResult(e.record)) return e;
	let r = [];
	let i = e.historyState.announcements;
	let a = e.historyState.messages;
	let o = !1;
	for (let [e, t] of Object.entries(n)) {
		let n = i?.[e];
		if ((n ?? t.initial) === t.value) continue;
		let s = t.render(n);
		let { [e]: c, ...l } = a ?? {};
		if (a = l, s !== void 0) {
			let n = createFrameworkUserMessage(t.kind ?? `context.state`, s, t.metadata);
			r.push(n), a = {
				...a,
				[e]: announcementDigest(n.kind, n.content)
			};
		}
		i = {
			...i,
			[e]: t.value
		}, o = !0;
	}
	if (!o) return e;
	let s = e.record.findIndex((e) => t.has(e));
	let c = s === -1 ? e.record.length : s;
	return {
		...e,
		historyState: {
			...e.historyState,
			announcements: i,
			messages: a
		},
		record: [
			...e.record.slice(0, c),
			...r,
			...e.record.slice(c)
		]
	};
}
function placeAnchored(e, t) {
	if (t.length === 0) return [...e];
	let n = /* @__PURE__ */ new Map();
	e.forEach((e, t) => {
		let r = turnAnchorOf(e);
		r !== void 0 && !n.has(r) && n.set(r, t);
	});
	let r = checkpointLength(e);
	let i = t.map(({ turnId: e }) => n.get(e) ?? r);
	let a = [];
	for (let n = 0; n <= e.length; n += 1) t.forEach((e, t) => {
		i[t] === n && a.push(e.message);
	}), n < e.length && a.push(e[n]);
	return a;
}
function checkpointLength(e) {
	let [t, n] = e;
	return t?.role === `user` && t.kind === `context.compaction` && n?.role === `assistant` ? 2 : 0;
}
var SessionStreamWriteError = class extends Error {
	constructor(e) {
		super(`A session stream write failed: ${e instanceof Error ? e.message : String(e)}`, { cause: e }), this.name = e instanceof Error && e.name === `AbortError` ? `AbortError` : `SessionStreamWriteError`;
	}
};
function throwIfSessionStreamDead(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n = e; typeof n == `object` && n;) {
		if (n instanceof SessionStreamWriteError) throw n;
		if (t.has(n)) return;
		t.add(n), n = n.cause;
	}
}
const MIN_MAX_OUTPUT_TOKENS = 4096;
function resolveMaxOutputTokens(e, t, n, r = 32768) {
	if (n === null) return;
	let i = Math.max(1, Math.min(n === void 0 || Number.isNaN(n) ? r : n, r));
	if (e === void 0 || !(e > 0)) return i;
	let a = Math.max(MIN_MAX_OUTPUT_TOKENS, Math.floor(e / 4));
	let o = e - t;
	if (!(o > 0)) return Math.max(1, Math.min(i, MIN_MAX_OUTPUT_TOKENS, e));
	let s = o - 4096;
	return Math.max(1, Math.min(i, a, s >= MIN_MAX_OUTPUT_TOKENS ? s : Math.min(MIN_MAX_OUTPUT_TOKENS, o), e));
}
function nextMaxOutputTokensOverride(e, t, n) {
	if (t === null) return;
	let r = extractMaxOutputTokensRejection(e);
	if (r === void 0) return;
	let { maxAllowed: i } = r;
	return {
		next: i !== void 0 && (n === void 0 || i < n) && i !== t ? i : null,
		...i !== void 0 && { maxAllowed: i }
	};
}
const recoveryRules = /* @__PURE__ */ new WeakMap();
function recoveryLayer(e) {
	let t = defineHarness({ name: e.name });
	return recoveryRules.set(t.layers[0], e), t;
}
function recoveryRuleOf(e) {
	return recoveryRules.get(e);
}
async function recoverCall(e, t, n, r, i) {
	let a = r;
	for (let t of e.rules) {
		let e = t.initial?.({
			...n,
			request: a
		});
		e !== void 0 && (a = {
			...a,
			...e
		});
	}
	let o = {
		...a,
		...e.overrides
	};
	for (;;) {
		n.abortSignal?.throwIfAborted();
		try {
			return await i(o);
		} catch (r) {
			throwIfSessionStreamDead(r), n.abortSignal?.throwIfAborted();
			let i = {
				...n,
				request: o
			};
			let s = !1;
			for (let n of e.rules) {
				let c = await n.recover(i, r, t);
				if (c !== void 0) {
					t.counts.set(n.name, (t.counts.get(n.name) ?? 0) + 1), s = !0, n.transport !== !0 && (t.lastRule = n.name, n.once !== !0 && (e.overrides = {
						...e.overrides,
						...c
					}), o = {
						...a,
						...e.overrides,
						...c
					});
					break;
				}
			}
			if (!s) throw r;
		}
	}
}
const log$11 = createLogger(`harness.step`);
const ChosenModelKey = new ContextKey(`eve.model`);
function once(e) {
	let t;
	return () => t ??= Promise.resolve().then(e);
}
const EMPTY_TOOLS = {
	connections: [],
	entries: /* @__PURE__ */ new Map(),
	skills: /* @__PURE__ */ new Map()
};
const SECTION_ORDER = {
	instructions: 10,
	workspace: 20,
	skills: 40,
	dynamicInstructions: 100,
	approvals: 300
};
const section = (e, t, n) => ({
	key: e,
	order: n.order,
	part: n.part ?? `base`,
	text: t
});
function orderedSections(e) {
	let t = e.map((e, t) => ({
		index: t,
		entry: e
	})).sort((e, t) => e.entry.order - t.entry.order || e.index - t.index).map(({ entry: e }) => e);
	return [...t.filter((e) => e.part === `base`), ...t.filter((e) => e.part === `own`)];
}
function renderSystem(e) {
	let t = orderedSections(e);
	let n = t.filter((e) => e.part === `base` && e.text !== ``).map((e) => e.text).join(`

`);
	let r = t.filter((e) => e.part === `own`).map((e) => e.text);
	return r.length === 0 ? n : [n, ...r];
}
var DefinitionFailedError = class extends Error {
	name = `DefinitionFailedError`;
	definition;
	constructor(e, t) {
		super(toErrorMessage(t), { cause: t }), this.definition = e;
	}
};
const DYNAMIC_MODEL_ERROR_CODE = `EVE_DYNAMIC_MODEL_SELECTION_FAILED`;
var DynamicModelSelectionError = class extends Error {
	code = DYNAMIC_MODEL_ERROR_CODE;
	name = `DynamicModelSelectionError`;
	constructor(e) {
		super(toErrorMessage(e), { cause: e });
	}
};
const isDynamicModelSelectionError = (e) => e instanceof DynamicModelSelectionError || typeof e == `object` && !!e && e.code === DYNAMIC_MODEL_ERROR_CODE;
const EMPTY_STACK = {
	layers: [],
	naked: !1
};
const ContextCacheKey = new ContextKey(`eve.harness.context`);
const ModelCacheKey = new ContextKey(`eve.harness.model`);
const StackShapeKey = new ContextKey(`eve.harness.stackShape`);
const stackShapes = /* @__PURE__ */ new WeakMap();
const liveModels = /* @__PURE__ */ new Map();
function invalidateHarnessCaches(e, t, n) {
	let r = stackShapes.get(t);
	r === void 0 && (r = digestOf([t.naked, t.layers.map(({ id: e, label: t, slotIds: n, definition: r }) => [
		e ?? null,
		t,
		n ?? [],
		r === void 0 ? null : Object.keys(r).sort()
	])]), stackShapes.set(t, r));
	let i = e.get(StackShapeKey);
	let a = n ?? i?.revision;
	if (i !== void 0 && i.shape === r && i.revision === a) return !1;
	e.set(StackShapeKey, {
		shape: r,
		...a !== void 0 && { revision: a }
	}), e.delete(ContextCacheKey), e.delete(ModelCacheKey), e.delete(ChosenModelKey);
	let o = e.get(SessionIdKey);
	return o !== void 0 && forgetHarnessLive(o), !0;
}
function touchLiveSession(e, t, n) {
	e.delete(t), e.set(t, n), e.size > 1024 && e.delete(e.keys().next().value);
}
const forgetHarnessLive = (e) => {
	liveModels.delete(e);
};
const ctxFor = (e, t) => harnessContext(e.container, {
	history: e.where.history ?? e.where.call?.record ?? [],
	...e.where.step?.view !== void 0 && { view: e.where.step.view().projection.view },
	system: t?.system ?? e.system,
	tools: t?.tools ?? e.tools
});
function publicLayer(e, t, n, r) {
	let i = e.name ?? `harness:${t}:${n}`;
	let { tools: a, instructions: o, context: s, model: c } = e;
	return {
		definition: e,
		id: i,
		label: t,
		...a !== void 0 && { resolveTools: async (e, n) => {
			if (typeof a != `function`) {
				let e = await n();
				return fromPublicTools(e, {
					...toPublicTools(e),
					...a
				}, t);
			}
			let r;
			let i = once(async () => r = await n());
			let o = await a(ctxFor(e, { tools: i }), once(async () => toPublicTools(await i())));
			return fromPublicTools(r ?? EMPTY_TOOLS, o, t);
		} },
		...o !== void 0 && { resolveSystem: async (e, n) => {
			if (typeof o == `string`) return [...await n(), section(t, o, { order: SECTION_ORDER.dynamicInstructions + 1 })];
			let r;
			let i = once(async () => r = await n());
			let a = await o(ctxFor(e, { system: i }), once(async () => partsOf(await i())));
			return sectionsOf(r ?? [], a, t);
		} },
		...typeof s == `function` && { resolveContext: (e, n) => layerContext(i, t, e, s, n) },
		...typeof c == `function` && { resolveModel: (e, n) => layerModel(`${i}:model`, `${t}#model`, e, c, n, r) }
	};
}
const hasActiveStage = (e) => e.model !== void 0 || e.tools !== void 0 || e.instructions !== void 0 || e.context !== void 0 || e.request !== void 0 || e.compact !== void 0 || e.next !== void 0 || e.on !== void 0 || internalStagesOf(e).call !== void 0 || internalStagesOf(e).intake !== void 0;
function stackOf(e, t = resolveCoreModel) {
	let tree = (e, t) => e.layers.map((e) => ({
		definition: e,
		label: t,
		children: e.use?.flatMap((e) => tree(e, t)) ?? []
	}));
	let n = e.flatMap(({ harness: e, label: t }) => tree(e, t));
	let r = /* @__PURE__ */ new Set();
	let findNames = (e) => {
		for (let { children: t, definition: n } of e) n.name !== void 0 && r.add(n.name), findNames(t);
	};
	findNames(n);
	let matchingSlots = (e, t) => {
		let n = [];
		let find = (e) => {
			for (let r of e) {
				if (r.definition.name === t && r.moved !== !0) n.push({
					entry: r,
					siblings: e
				});
				else if (find(r.children)) return !0;
				if (r.definition.extends === !1) return !0;
			}
			return !1;
		};
		for (let t of e) if (find(t)) break;
		return n;
	};
	let relocated = (e) => e.flatMap((e) => e.moved ? [e] : relocated(e.children));
	let i = [];
	let a = !1;
	for (; n.length > 0;) {
		let e = n.shift();
		let { children: t, definition: o, moved: s } = e;
		let c = o.extends === !1 ? [t] : [t, n];
		for (let e of s ? [] : o.disable ?? []) {
			if (!r.has(e)) {
				let t = [...r].sort().join(`, `) || `(none)`;
				throw Error(`Unknown harness layer "${e}" in disable. Valid layer names: ${t}.`);
			}
			for (let t of matchingSlots(c, e)) t.siblings.splice(t.siblings.indexOf(t.entry), 1, ...relocated(t.entry.children));
		}
		let l = s || o.name === void 0 || o.extends === !1 ? [] : matchingSlots([n], o.name);
		if (l.length > 0) {
			let t = l.at(-1);
			for (let n of l) n.siblings.splice(n.siblings.indexOf(n.entry), 1, ...relocated(n.entry.children), ...n === t ? [{
				...e,
				moved: !0
			}] : []);
		} else (o.name !== void 0 || hasActiveStage(o)) && i.push(e), n.unshift(...t), o.extends === !1 && (a = !0, n.splice(t.length));
	}
	return {
		layers: i.map(({ definition: e, label: n }, r) => publicLayer(e, n, i.length - 1 - r, t)),
		naked: a
	};
}
const sessionHarness = async (e) => await e.get(SessionAgentKey)?.harness() ?? EMPTY_STACK;
async function runHarnessObservers(e, t, n = []) {
	if (t.length === 0) return;
	let r = await sessionHarness(e);
	let i;
	for (let a of r.layers.toReversed()) {
		let r = a.definition?.on;
		if (r !== void 0) for (let o of t) {
			let t = r[o.type];
			if (typeof t == `function`) try {
				if (i === void 0) {
					let { harness: t, ...r } = harnessContext(e, {
						history: n,
						system: async () => [],
						tools: async () => EMPTY_TOOLS
					});
					i = r;
				}
				await t(o, i);
			} catch (e) {
				log$11.warn(`Harness event observer failed.`, {
					error: toErrorMessage(e),
					event: o.type,
					layer: a.label
				});
			}
		}
	}
}
const hasStage = (e, t) => e.layers.some((e) => typeof e.definition?.[t] == `function`);
function onion(e, t, n, r = !0) {
	let i = r ? /* @__PURE__ */ new Map() : void 0;
	let runAt = (r, a) => {
		let o = i?.get(r);
		if (o !== void 0) return o;
		let s = Promise.resolve().then(() => r >= e.length ? n(a) : t(e[r], a, (e) => runAt(r + 1, e === void 0 ? a : e), r));
		return i?.set(r, s), s;
	};
	return runAt;
}
const runOnion = (e, t, n, r, i = !0) => onion(e, n, r, i)(0, t);
const runIntakeStage = (e, t, n) => runOnion(e.layers.flatMap(({ definition: e }) => {
	let { intake: t } = e === void 0 ? {} : internalStagesOf(e);
	return t === void 0 ? [] : [t];
}), t, (e, t, n) => e(t, (e) => n(e === void 0 ? t : {
	...t,
	...e
})), n, !1);
const blockingFailures = /* @__PURE__ */ new WeakMap();
function recordBlockingFailure(e, t) {
	blockingFailures.has(e) || blockingFailures.set(e, t);
}
function takeBlockingFailure(e) {
	if (!blockingFailures.has(e)) return;
	let t = blockingFailures.get(e);
	return blockingFailures.delete(e), t ?? Error(`A blocking effect failed.`);
}
function runStage(e, t, n, r) {
	let i;
	return runOnion(e.layers.flatMap(({ definition: e }) => e?.[t] === void 0 ? [] : [e[t]]), void 0, (e, t, r) => e(i ??= n(), () => r()), r);
}
const runCallStage = (e, t, n) => {
	let r = [];
	for (let { definition: t } of e.layers) {
		if (t === void 0) continue;
		let e = recoveryRuleOf(t);
		if (e !== void 0) {
			let t = r.at(-1);
			t !== void 0 && typeof t != `function` ? t.rules.push(e) : r.push({
				overrides: {},
				rules: [e]
			});
		} else {
			let { call: e } = internalStagesOf(t);
			e !== void 0 && r.push(e);
		}
	}
	let i = { counts: /* @__PURE__ */ new Map() };
	let a = `ready`;
	let { retryPolicies: o, store: s, ...c } = t;
	return runOnion(r, t.request, (e, n, r) => typeof e == `function` ? e({
		...c,
		request: n
	}, (e) => r(e === void 0 ? n : {
		...n,
		...e
	})) : recoverCall(e, i, t, n, r), async (e) => {
		if (a !== `ready`) throw Error(`Harness "call" cannot invoke below() during or after a successful model attempt.`);
		a = `running`;
		try {
			let t = await n(e);
			return a = `succeeded`, t;
		} catch (e) {
			throw a = `ready`, e;
		}
	}, !1);
};
const makeWhere = (e, t = {}) => ({
	call: t.call,
	history: t.run?.conversation ?? t.call?.record ?? e.session.history,
	signal: t.run?.abortSignal ?? e.config.abortSignal,
	step: {
		agentTools: e.config.tools,
		endsTurn: e.endsTurn ?? !1,
		finalReplyOnly: e.finalReplyOnly,
		session: e.session,
		...e.view !== void 0 && { view: () => e.view() }
	}
});
function harnessStepDraft(e, t) {
	t.container instanceof ContextContainer && invalidateHarnessCaches(t.container, e);
	let chain = (i, a) => {
		let o = onion(e.layers, (e, i, o, s) => {
			let c = e[a];
			return c === void 0 ? o() : c({
				...t,
				system: () => r(s + 1),
				tools: () => n(s + 1)
			}, () => o());
		}, () => i);
		return (e) => o(e, void 0);
	};
	let n = chain(EMPTY_TOOLS, `resolveTools`);
	let r = chain([], `resolveSystem`);
	let i = chain([], `resolveContext`);
	let a = chain({}, `resolveAnnouncements`);
	return {
		announcements: () => a(0),
		context: () => i(0),
		system: () => r(0),
		tools: () => n(0)
	};
}
async function chooseModel(e, t, n) {
	t instanceof ContextContainer && invalidateHarnessCaches(t, e);
	let r = await runOnion(e.layers.flatMap((e) => e.resolveModel === void 0 ? [] : [e.resolveModel]), void 0, (e, t, r) => e({
		...n,
		system: async () => [],
		tools: async () => EMPTY_TOOLS
	}, () => r()), () => void 0);
	return r !== void 0 && t.set(ChosenModelKey, { reference: r.reference }), r;
}
const givenModel = (e) => e.get(AgentSessionRuntimeOverridesKey)?.model ?? e.get(DynamicSubagentAgentConfigKey)?.model;
const currentModel = (e) => e.get(ChosenModelKey)?.reference ?? givenModel(e) ?? compiledBundleOf(e)?.turnAgent.model;
const effectiveModelId = (e) => currentModel(e)?.id;
const stepDraft = async (e, t) => harnessStepDraft(await sessionHarness(e.ctx), {
	container: e.ctx,
	mode: `read`,
	where: makeWhere(e, { call: t })
});
async function evaluateStepValues(e, t, n) {
	let r = e.ctx;
	let i = await sessionHarness(r);
	let a = {
		container: r,
		mode: `evaluate`,
		where: makeWhere(e, { run: t })
	};
	n?.keepModel !== !0 && await chooseModel(i, r, a);
	let o = harnessStepDraft(i, a);
	await o.tools();
	for (let e of await Promise.allSettled([
		o.system(),
		o.context(),
		o.announcements()
	])) if (e.status === `rejected`) throw e.reason;
}
const runStepModel = async (e, t, n) => chooseModel(await sessionHarness(e.ctx), e.ctx, {
	container: e.ctx,
	mode: t,
	where: makeWhere(e, { run: n })
});
const evaluateStepModel = (e, t) => runStepModel(e, `evaluate`, t);
const stepModel = (e) => runStepModel(e, `read`);
async function stepCatalog(e) {
	let t = await (await stepDraft(e)).tools();
	if (t.catalog !== void 0) return t.catalog;
	let n = e.session.rootSessionId !== void 0;
	return buildCoreStepCatalog(new Map([...t.entries].filter(([, e]) => !n || e.definition.rootOnly !== !0 && e.definition.availableInSubagents !== !1 && e.definition.behavior?.availability.includes(`root-session`) !== !0).map(([e, t]) => [e, t.definition])));
}
function buildCoreStepCatalog(e) {
	let t = /* @__PURE__ */ new Map();
	let n = /* @__PURE__ */ new Map();
	for (let [r, i] of e) (i.deferred === !0 ? t : n).set(r, i);
	let r = {
		agentApproval: void 0,
		channels: [],
		connections: [],
		deferred: t,
		describe: (e) => e.description,
		entries: e,
		get: (t) => e.get(t),
		registry: void 0,
		skills: /* @__PURE__ */ new Map(),
		subagent: !1
	};
	return {
		...r,
		advertised: n,
		callable: r,
		narrow: (t) => buildCoreStepCatalog(new Map([...e].filter(([e]) => !t.has(e)))),
		resolve: (t) => {
			let n = e.get(t.toolName);
			return n === void 0 ? void 0 : {
				call: t,
				definition: n,
				input: t.input
			};
		}
	};
}
const stepSystem = async (e, t) => renderSystem(await (t ?? await stepDraft(e)).system());
async function stepMessages(e, t) {
	let n = { ...await e.announcements() };
	for (let { announcements: t } of (await e.tools()).entries.values()) for (let [e, r] of Object.entries(t ?? {})) n[e] ??= r;
	let r = announce({
		historyState: t.call.historyState,
		record: t.call.record
	}, t.call.currentInput, n);
	return {
		...r,
		view: placeAnchored(t.project(r.record), await e.context())
	};
}
async function layerContext(e, t, n, r, i) {
	let a = ctxFor(n);
	let o = once(i);
	let s = n.where.call?.record ?? n.where.history;
	let c = s === void 0 ? void 0 : new Set(s.map((e) => turnAnchorOf(e)).filter((e) => e !== void 0));
	let l = a.turn?.status === `settled` ? void 0 : a.turn?.id;
	let u = resolveKey(`eve.reactions`);
	let d = (u === void 0 ? void 0 : n.container.get(u))?.latest?.[`context.settled:clear`] ?? null;
	let f = (n.container.get(ContextCacheKey) ?? {})[e];
	let p = (f?.cleared === d ? f.turns : []).filter((e) => e.turnId === l || c === void 0 || c.has(e.turnId));
	if (n.mode === `evaluate`) {
		let i = f !== void 0 && (f.cleared !== d || p.length !== f.turns.length);
		if (l !== void 0 && !p.some((e) => e.turnId === l)) try {
			let e = await r(a, once(async () => (await o()).filter((e) => e.turnId === l).map((e) => e.message)));
			let t = parseJsonValue(JSON.parse(JSON.stringify(e, (e, t) => t instanceof Uint8Array ? bytesToBase64(t) : t instanceof ArrayBuffer ? bytesToBase64(new Uint8Array(t)) : t instanceof URL ? t.href : t)));
			p = [...p, {
				messages: t,
				turnId: l
			}], i = !0;
		} catch (e) {
			throw log$11.error(`Harness context "${t}" failed; the turn fails.`, { error: toErrorMessage(e) }), new DefinitionFailedError(t, e);
		}
		i && n.container.get(SessionIdKey) !== void 0 && n.container.set(ContextCacheKey, {
			...n.container.get(ContextCacheKey),
			[e]: {
				cleared: d,
				turns: p
			}
		});
	}
	let m = new Set(p.map((e) => e.turnId));
	return [...c !== void 0 && [...c].every((e) => m.has(e)) ? [] : (await o()).filter((e) => !m.has(e.turnId)), ...p.flatMap(({ messages: e, turnId: t }) => e.map((e) => {
		let n = e;
		return {
			message: n.role !== `user` || isUserModelMessage(n) ? n : createFrameworkUserMessage(`context.instruction`, n.content),
			turnId: t
		};
	}))];
}
const isSelection = (e) => typeof e == `object` && !!e && `model` in e;
function definedModelOptions({ gatewayAgentTag: e, providerOptions: t, promptCache: n }) {
	return {
		...e !== void 0 && { gatewayAgentTag: e },
		...t !== void 0 && { providerOptions: t },
		...n !== void 0 && { promptCache: n }
	};
}
function modelResultOf(e) {
	if (e === void 0) return;
	let { reasoning: t, contextWindowTokens: n, id: r } = e.reference;
	let i = e.model ?? r;
	let a = definedModelOptions(e.reference);
	let o = Object.keys(a).length > 0;
	return t === void 0 && n === void 0 && !o ? i : {
		model: i,
		...t !== void 0 && { reasoning: t },
		...n !== void 0 && { modelContextWindowTokens: n },
		...o && { modelOptions: a }
	};
}
function mergeModelOptions(e, t) {
	let n = {
		...e.reference,
		...t.reasoning !== void 0 && { reasoning: t.reasoning },
		...t.modelContextWindowTokens !== void 0 && { contextWindowTokens: t.modelContextWindowTokens },
		...definedModelOptions(t.modelOptions ?? {})
	};
	return e.model === void 0 ? { reference: n } : {
		model: e.model,
		reference: n
	};
}
function resolveCoreModel(e) {
	if (typeof e == `string`) return { choice: { reference: { id: e } } };
	if (typeof e == `object` && e && `modelId` in e) {
		let t = {
			model: e,
			reference: { id: String(e.modelId) }
		};
		return {
			choice: t,
			live: t
		};
	}
	if (isSelection(e)) {
		let t = mergeModelOptions(resolveCoreModel(e.model).choice, e);
		return t.model === void 0 ? { choice: t } : {
			choice: t,
			live: t
		};
	}
	throw Error(`An embedded harness model must return a model ID, a language model, or options for one.`);
}
async function layerModel(e, t, n, r, i, a) {
	let o = once(i);
	let s = n.container.get(SessionIdKey);
	if (s === void 0) return await o();
	let c = (n.container.get(ModelCacheKey) ?? {})[e];
	if (n.mode === `read`) {
		if (c?.reference == null) return await o();
		if (c.live !== !0) return { reference: c.reference };
		let t = liveModels.get(s);
		let n = t?.get(e);
		if (t !== void 0 && n !== void 0) return touchLiveSession(liveModels, s, t), n;
	}
	try {
		let t;
		let i = !1;
		let c = once(async () => (i = !0, modelResultOf(t = await o())));
		let { harness: l, ...u } = ctxFor(n);
		let d = await r(u, c);
		let f;
		let p;
		if (d !== void 0 && !(i && d === await c()) && ({choice: f, live: p} = i && t !== void 0 && isSelection(d) && d.model === (t.model ?? t.reference.id) ? {
			choice: mergeModelOptions(t, d),
			live: mergeModelOptions(t, d)
		} : await a(d)), n.container.set(ModelCacheKey, {
			...n.container.get(ModelCacheKey),
			[e]: {
				...p !== void 0 && { live: !0 },
				reference: f?.reference ?? null
			}
		}), p === void 0) liveModels.get(s)?.delete(e);
		else {
			let t = liveModels.get(s) ?? /* @__PURE__ */ new Map();
			touchLiveSession(liveModels, s, t), t.set(e, p);
		}
		return f ?? await o();
	} catch (e) {
		if (n.mode === `evaluate`) throw log$11.error(`Harness model "${t}" failed; the turn fails.`, { error: toErrorMessage(e) }), new DefinitionFailedError(t, e);
		return log$11.warn(`Harness model "${t}" didn't evaluate for this step.`, { error: toErrorMessage(e) }), c?.reference == null ? await o() : { reference: c.reference };
	}
}
const log$10 = createLogger(`definitions.memos`);
const RUNNING_GLOBAL_KEY = Symbol.for(`eve.reactions.memo-running`);
function openMemos(e) {
	let t = {};
	let n = {};
	let r = /* @__PURE__ */ new Set();
	let i = 0;
	let a = !1;
	let use = (t, r) => {
		if (i += memoBytes({ [t]: r }), i > 4194304) throw Error(`"${e.label}": ctx.memo (key ${t}) brought this evaluation's memos to ${Math.ceil(i / 1024)} KB of JSON; one definition or hook keeps at most 4 MB, and every step of the session carries it. Memo once per collection rather than once per row or user-supplied value, and keep IDs rather than whole records.`);
		n[t] = r;
	};
	return {
		close: () => void (a = !0),
		memo: (async (n, i) => {
			if (contextScopeValue(RUNNING_GLOBAL_KEY) === t) throw Error(`"${e.label}" called ctx.memo inside a memo. Memos don't nest: call ctx.memo from the definition, and pass what the inner one needs from outside.`);
			if (a) throw Error(`"${e.label}" called ctx.memo after its evaluation settled. Await every ctx.memo before the function returns.`);
			let o = toJson(n ?? null, `"${e.label}": ctx.memo key`, !0);
			let s = new TextEncoder().encode(canonicalJson(o)).byteLength;
			if (s > 65536) throw Error(`"${e.label}": ctx.memo received a ${Math.ceil(s / 1024)} KB key; a key is at most 64 KB. Key on an ID, such as a tenant or turn ID.`);
			let c = digestOf(o);
			if (r.has(c)) throw Error(`"${e.label}" called ctx.memo twice with the same key (${c}) in one evaluation. Give each memo a distinct key, such as ["tables", ctx.session.id] and ["flags", ctx.turn?.id ?? null].`);
			r.add(c);
			let l = e.kept?.[c];
			if (l !== void 0) return use(c, l), structuredClone(l);
			if (e.restoring !== void 0) throw Error(`"${e.label}": ${e.restoring} (memo key ${c}).`);
			let u = Date.now();
			let d = toJson(await withContextScopeValue(RUNNING_GLOBAL_KEY, t, () => i({
				abortSignal: e.abortSignal,
				idempotencyKey: `${e.sessionId}:${e.scope}:memo:${c}`
			})) ?? null, `"${e.label}": ctx.memo (key ${c}) returned`);
			let f = memoBytes(d);
			if (f > 1048576) throw Error(`"${e.label}": ctx.memo (key ${c}) returned ${Math.ceil(f / 1024)} KB of JSON; a memo result is at most 1 MB. Keep IDs or summaries rather than whole records.`);
			return use(c, d), log$10.debug(`Ran a memo`, {
				durationMs: Date.now() - u,
				file: e.label,
				key: c,
				reason: e.afterDeployment === !0 ? `deployment change` : `new key`
			}), structuredClone(d);
		}),
		used: () => n
	};
}
function toJson(e, t, n = !1) {
	let fail = (e, n) => Error(`${t} ${e} at ${n}. Memo keys and results must be JSON: return plain data, and build tools, clients, or dates from it outside the memo.`);
	let visit = (e, r) => {
		if (e === null || typeof e == `string` || typeof e == `boolean`) return e;
		if (typeof e == `number`) {
			if (Number.isFinite(e)) return e;
			throw fail(String(e), r);
		}
		if (typeof e != `object`) throw fail(typeof e, r);
		if (Array.isArray(e)) return e.map((e, t) => {
			if (e === void 0) throw fail(`undefined`, `${r}[${t}]`);
			return visit(e, `${r}[${t}]`);
		});
		let i = Object.getPrototypeOf(e);
		if (i !== Object.prototype && i !== null) throw fail(e.constructor?.name ?? `object`, r);
		let a = {};
		for (let [i, o] of Object.entries(e)) {
			let e = /^[A-Za-z_$][\w$]*$/.test(i) ? `${r}.${i}` : `${r}[${JSON.stringify(i)}]`;
			if (o === void 0) {
				if (!n) continue;
				throw Error(`${t} has undefined at ${e}, which would share a memo with a key that leaves it out. Pass null for a missing value, such as \`tenantId ?? null\`.`);
			}
			a[i] = visit(o, e);
		}
		return a;
	};
	return visit(e, `$`);
}
function coalesceDeliveries(e) {
	let [t, ...n] = e;
	if (t === void 0) throw Error(`Cannot coalesce an empty delivery batch.`);
	let r = t.auth;
	let i = t.caller;
	let a = t.steeredBy;
	let o = [...t.payloads];
	let s = [...t.deliveryMetadata ?? []];
	for (let e of n) {
		let t = o.length;
		if (e.auth !== void 0 && (r = e.auth), e.caller !== void 0) {
			if (i !== void 0 && i.callId !== e.caller.callId) throw Error(`Cannot coalesce deliveries from different turns.`);
			i = e.caller;
		}
		a = e.steeredBy, o.push(...e.payloads), s.push(...(e.deliveryMetadata ?? []).map((e) => ({
			...e,
			payloadIndex: e.payloadIndex + t
		})));
	}
	let c = {
		...t,
		auth: r,
		caller: i,
		deliveryMetadata: s.length === 0 ? void 0 : s,
		payloads: o
	};
	let l = c;
	return a === void 0 ? delete l.steeredBy : l.steeredBy = a, c;
}
function selectDeliveryPayloads(e, t) {
	let n = t.flatMap(({ index: t }, n) => (e.deliveryMetadata ?? []).filter((e) => e.payloadIndex === t).map((e) => ({
		...e,
		payloadIndex: n
	})));
	return {
		...e,
		payloads: t.map(({ payload: e }) => e),
		deliveryMetadata: n.length === 0 ? void 0 : n
	};
}
const log$9 = createLogger(`hooks`);
function queueCommands(e, t, n, r) {
	if (r.length === 0) return;
	let i = readDefinitionsState(e);
	let a = [...i.intents ?? []];
	let { continuation: o, sessionEnd: s } = i;
	let c = activeTurnIdOf(currentProjection(e));
	let l = !1;
	let queueTurnCancel = (e) => {
		c !== void 0 && i.cancelledTurnId !== c && (a.some((e) => e.type === `cancel` && e.turnId === c) || (a.push({
			occurrence: n,
			reactionId: t.id,
			type: `cancel`,
			...e !== void 0 && { reason: e },
			turnId: c
		}), l = !0));
	};
	for (let e of r) if (e.type === `end`) s === void 0 && (s = { hook: e.hook }, l = !0), o !== void 0 && (o = void 0, l = !0), queueTurnCancel(e.reason);
	else if (e.type === `continue`) {
		if (s !== void 0) continue;
		let t = o?.turnId === e.turnId ? o : void 0;
		o = {
			delivery: t === void 0 ? e.delivery : coalesceDeliveries([t.delivery, e.delivery]),
			turnId: e.turnId
		}, l = !0;
	} else queueTurnCancel(e.reason);
	if (l) {
		let { continuation: t, ...n } = i;
		writeDefinitionsState(e, {
			...n,
			intents: a,
			...o !== void 0 && { continuation: o },
			...s !== void 0 && { sessionEnd: s }
		});
	}
}
function takeIntents(e, t) {
	let n = readDefinitionsState(e);
	let r = (n.intents ?? []).filter(t);
	if (r.length === 0) return r;
	let i = (n.intents ?? []).filter((e) => !t(e));
	return writeDefinitionsState(e, {
		...n,
		intents: i
	}), r;
}
function reportEffectFailure(e, t, n, r) {
	let i = activeTurnIdOf(currentProjection(e));
	let a = toErrorMessage(n);
	let o = `${t.id.startsWith(`memory:`) ? `Memory` : `Hook`} "${t.label}"`;
	if (log$9.error(`${o} failed.`, {
		error: a,
		occurrence: r,
		turnId: i
	}), i === void 0) return;
	let s = readDefinitionsState(e);
	let c = s.intents ?? [];
	c.some((e) => e.type === `fail` && e.turnId === i) || writeDefinitionsState(e, {
		...s,
		intents: [...c, {
			occurrence: r ?? `fail:${i}`,
			reactionId: t.id,
			reason: `${o} failed: ${a}`,
			turnId: i,
			type: `fail`
		}]
	});
}
const HOOK_CONTINUE_KEYS = {
	"*": !0,
	"call.input": !1,
	"call.progress": !1,
	"call.requested": !1,
	"call.settled": !1,
	"call.started": !1,
	"child.opened": !1,
	"content.completed": !1,
	"content.delta": !1,
	"context.settled": !1,
	"context.started": !1,
	"delivery.admitted": !1,
	"delivery.consumed": !1,
	"delivery.settled": !1,
	"interaction.opened": !1,
	"interaction.settled": !1,
	"model.requested": !1,
	"model.retried": !1,
	"model.settled": !1,
	"model.started": !1,
	"response.admitted": !1,
	"response.settled": !1,
	"response.submitted": !1,
	"session.ended": !1,
	"session.started": !1,
	"task.ended": !1,
	"task.started": !1,
	"turn.paused": !1,
	"turn.settled": !0,
	"turn.started": !1,
	"usage.recorded": !1
};
function assertHookForm(e, t) {
	if (typeof e != `object` || !e) throw Error(`${t} takes an object with events handlers.`);
	let { events: n, ...r } = e;
	let i = Object.keys(r).filter((e) => e !== `kind`);
	if (i.length > 0) throw Error(`${t} takes only events handlers; unknown key(s): ${i.join(`, `)}. A hook acts on a condition from a handler, such as "*", with ctx.cancel.`);
	if (typeof n != `object` || !n) throw Error(`${t} requires events: an object of handlers keyed by event type.`);
}
function resolveTurnPrincipal(e, t) {
	let n = e?.delivery?.auth;
	return principalOf$1(n === void 0 ? t[AuthKey.name] : n);
}
const neverAborted$2 = new AbortController().signal;
function hookLayer(e) {
	let t = {
		id: `hook:${e.slug}`,
		label: e.logicalPath
	};
	return {
		...t,
		resolveEffects: (n, r, i) => r.written.flatMap(({ event: a, position: o, progress: s, view: c }) => {
			let { meta: l, ...u } = a;
			return u.type === `data.emitted` ? [] : (s ? [u.type] : [u.type, `*`]).flatMap((a) => {
				let s = e.events[a];
				return s === void 0 ? [] : [{
					id: t.id,
					label: t.label,
					run: () => runHandler({
						at: l?.at,
						commit: r,
						ctx: n,
						event: u,
						handler: s,
						key: a,
						occurrence: `${o.line}.${o.index}`,
						position: o,
						definition: t,
						signal: i.signal ?? neverAborted$2,
						slug: e.slug,
						view: c
					})
				}];
			});
		})
	};
}
async function runHandler(e) {
	let { ctx: t, signal: n } = e;
	let { id: r, label: i } = e.definition;
	let a = buildCallbackContext();
	let o = sessionFrameOf(t, {
		at: e.at,
		view: e.view
	});
	let s = a.session.id;
	let c = `${s}:${r}:${e.occurrence}:${e.key}`;
	let l = `${r}#${e.key}`;
	let u = !1;
	let d = openMemos({
		abortSignal: n,
		afterDeployment: discardedByDeployment(t, l),
		kept: readDefinitionsState(t).memos?.[l],
		label: i,
		scope: l,
		sessionId: s
	});
	let f = [];
	let p = [];
	let assertOpen = (e) => {
		if (u) throw Error(`Hook "${i}" called ctx.${e}() after its handler settled. Await the work that calls it before the handler returns.`);
	};
	let emitData = (t, n, r) => {
		if (assertOpen(`emitData`), e.event.type === `session.ended`) return;
		let a = validateCustomDataPayload(t, n, r);
		let o = e.event.type.startsWith(`delivery.`) || e.event.type.startsWith(`session.`);
		let s;
		if (r?.scope !== `session` && (!o || r?.scope === `turn`)) {
			let t = `scope` in e.event && e.event.scope !== void 0 ? e.event.scope : void 0;
			let n = `turnId` in e.event.data && typeof e.event.data.turnId == `string` ? e.event.data.turnId : void 0;
			let a = t?.turnId ?? n ?? (e.event.type === `delivery.settled` ? void 0 : activeTurn$1(e.view)?.turnId);
			if (s = a === void 0 ? t : {
				...t,
				turnId: a
			}, r?.scope === `turn` && s?.turnId === void 0) throw Error(`Hook "${i}" called ctx.emitData() with { scope: "turn" } while no turn is active. Omit scope or pass { scope: "session" }.`);
		}
		p.push({
			data: a,
			scope: s
		});
	};
	let cancel = (e) => {
		assertOpen(`cancel`), f.push(e === void 0 ? { type: `cancel` } : {
			reason: e,
			type: `cancel`
		});
	};
	let end = (t) => {
		assertOpen(`end`), e.event.type !== `session.ended` && f.push(t === void 0 ? {
			hook: e.slug,
			type: `end`
		} : {
			hook: e.slug,
			reason: t,
			type: `end`
		});
	};
	let continueTurn = (n, a = {}) => {
		if (assertOpen(`continue`), normalizeMessage(n) === void 0) throw TypeError(`Hook "${i}" called ctx.continue() without a message.`);
		if (e.event.type !== `turn.settled`) return {
			queued: !1,
			reason: `not-settled`
		};
		let o = e.event.data;
		let c = readDefinitionsState(t);
		let l = o.outcome === `cancelled` && c.cancelledTurnId === o.turnId && c.cancelledBy === r;
		if (o.outcome !== `completed` && !l) return {
			queued: !1,
			reason: `not-completed`
		};
		let { turnId: u } = o;
		let d = [...f.flatMap((e) => e.type === `continue` && e.turnId === u ? [e.delivery] : []), ...c.continuation?.turnId === u ? [c.continuation.delivery] : []];
		return d.some(({ deliveryMetadata: t }) => t?.some((t) => t.hook === e.slug)) ? {
			queued: !1,
			reason: `already-queued`
		} : d.length > 0 && actsFor(t, d[0].auth) !== actsFor(t, a.auth) ? {
			queued: !1,
			reason: `auth-conflict`
		} : (f.push({
			delivery: hookDelivery(t, {
				...a,
				idempotencyKey: continuationKey(s, u),
				message: n,
				slug: e.slug
			}),
			turnId: u,
			type: `continue`
		}), { queued: !0 });
	};
	let m = {
		...a,
		...o,
		agent: agentOf(t),
		cancel,
		emitData,
		end,
		memo: d.memo,
		occurrence: {
			abortSignal: n,
			idempotencyKey: c
		},
		position: e.position,
		session: {
			...a.session,
			...o.session
		},
		...HOOK_CONTINUE_KEYS[e.key] === !0 && { continue: continueTurn }
	};
	try {
		if (await e.handler(e.event, m), keepMemos(t, l, d.used()), u = !0, p.length > 0) {
			let e = t.get(PendingDataPublicationsKey) ?? [];
			e.push(...p), t.setVirtualContext(PendingDataPublicationsKey, e);
		}
		let n = (e.event.type === `delivery.admitted` || e.event.type === `session.started`) && activeTurnIdOf(currentProjection(t)) === void 0 ? e.commit.cancelBeforeTurn : void 0;
		if (n === void 0) queueCommands(t, e.definition, c, f);
		else {
			let a = f.find((e) => e.type === `end`);
			if (a !== void 0) queueCommands(t, e.definition, c, [a]), n({
				hook: i,
				...a.reason !== void 0 && { reason: a.reason }
			});
			else if (e.event.type === `delivery.admitted`) {
				for (let a of f) if (a.type === `cancel`) {
					let o = e.commit.written.flatMap(({ event: e }) => e.type === `delivery.admitted` ? [e.data.deliveryId] : []);
					writeDefinitionsState(t, {
						...readDefinitionsState(t),
						cancelledOpening: {
							by: r,
							deliveryIds: o
						}
					}), n({
						hook: i,
						...a.reason !== void 0 && { reason: a.reason }
					});
				}
			}
		}
	} catch (n) {
		mergeMemos(t, l, d.used()), reportEffectFailure(t, e.definition, n, c);
	} finally {
		u = !0, d.close();
	}
}
function actsFor(e, t) {
	return principalOf$1(t === void 0 ? e.get(AuthKey) : t);
}
function agentOf(e) {
	let t = sessionAgent(e);
	return {
		name: t.id,
		nodeId: t.nodeId
	};
}
function hookDelivery(e, t) {
	let n = e.get(ChannelDeliveryKey);
	let r = n?.channelKind ?? e.get(ChannelInstrumentationKey)?.kind ?? getAdapterKind$1(e.require(ChannelKey));
	return {
		...t.auth !== void 0 && { auth: t.auth },
		deliveryMetadata: [{
			channelKind: r,
			channelName: n?.channelName ?? r,
			deliveryId: crypto.randomUUID(),
			hook: t.slug,
			payloadIndex: 0
		}],
		idempotencyKey: t.idempotencyKey,
		kind: `deliver`,
		payloads: [{
			...t.context !== void 0 && { context: t.context },
			message: serializeFilePartsInMessage(t.message)
		}],
		turnPolicy: `queue`
	};
}
function settleHookCommands(e, t, n) {
	actOnCancels(e, t, n.cancelTurn), dropYieldedContinuations(e, n.written);
}
function actOnCancels(e, t, n) {
	let r = activeTurnIdOf(currentProjection(e));
	takeIntents(e, (e) => (e.type === `cancel` || e.type === `fail`) && e.turnId !== r);
	let [i] = (readDefinitionsState(e).intents ?? []).filter((e) => e.type === `cancel`);
	if (i === void 0 || n === void 0) return;
	let a = t.find(({ id: e }) => e === i.reactionId)?.label ?? i.reactionId;
	takeIntents(e, (e) => e.type === `cancel`), writeDefinitionsState(e, {
		...readDefinitionsState(e),
		cancelledBy: i.reactionId,
		cancelledTurnId: i.turnId
	}), n({
		hook: a,
		...i.reason !== void 0 && { reason: i.reason }
	});
}
function dropYieldedContinuations(e, t) {
	let { continuation: n, ...r } = readDefinitionsState(e);
	if (n === void 0) return;
	let i = latestTurnIdOf(currentProjection(e));
	(r.sessionEnd !== void 0 || n.turnId !== i || t.some(({ event: e }) => stopsContinuations(e))) && writeDefinitionsState(e, r);
}
function stopsContinuations(e) {
	if (e.type === `context.settled`) return e.data.kind === `clear` && e.data.outcome === `completed`;
	if (e.type !== `delivery.admitted`) return !1;
	let { source: t } = e.data;
	return t !== void 0 && `control` in t && (t.control === `cancel` || t.control === `reset`);
}
function bindOpeningCancel(e, t) {
	let { cancelledOpening: n, ...r } = e;
	if (n === void 0) return e;
	let i = t.find(({ event: e }) => e.type === `turn.started`)?.event;
	if (i?.type !== `turn.started`) return e;
	let { cause: a, turnId: o } = i.data;
	return `deliveryId` in a && n.deliveryIds.includes(a.deliveryId) ? {
		...r,
		cancelledBy: n.by,
		cancelledTurnId: o
	} : r;
}
function agentInstructionsOf(e) {
	let t = (e ?? []).filter((e) => e.role === `system` && e.content.trim().length > 0);
	if (t.length === 0) return;
	let n = t.length === 1 ? t[0] : void 0;
	let r = n !== void 0 && n.owner.kind !== `extension` ? n.name : `instructions`;
	return {
		content: t.map((e) => e.content).join(`

`).trim(),
		name: r
	};
}
function renderInstructionsBlock(e) {
	return `Instructions (${e.name})\n${e.content}`;
}
function stripSkillFrontmatter(e) {
	return e.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, ``);
}
function skillPackageRevision(e) {
	let t = createHash(`sha256`);
	for (let n of e.files) t.update(`${n.relativePath}\0${n.content.byteLength}\0`).update(n.content);
	return t.digest(`hex`);
}
function normalizeSkillPackage(e) {
	assertSafeSkillPackageName(e.name);
	let t = [{
		content: Buffer$1.from(e.content, `utf8`),
		relativePath: `SKILL.md`
	}];
	for (let [n, r] of Object.entries(e.files ?? {})) assertSafeSkillPackageFilePath(n), t.push({
		content: contentToBuffer(r),
		relativePath: n
	});
	return t.sort((e, t) => comparePaths(e.relativePath, t.relativePath)), {
		deferred: e.deferred,
		description: e.description,
		files: t,
		license: e.license,
		content: e.content,
		metadata: e.metadata === void 0 ? void 0 : { ...e.metadata },
		name: e.name
	};
}
async function writeSkillPackagesToSandbox(e) {
	if (e.skills.length === 0) return;
	let t = (await Promise.all(e.skills.map(async (t) => await Promise.all(t.files.map(async (n) => ({
		content: n.content,
		path: await resolveSandboxSkillWritePath({
			name: t.name,
			relativePath: n.relativePath,
			sandbox: e.sandbox
		})
	})))))).flat();
	t.length !== 0 && await e.sandbox.writeFiles({ files: t });
}
async function removeSkillPackageFromSandbox(e) {
	assertSafeSkillPackageName(e.name);
	let t = await resolveSandboxSkillRoot({ sandbox: e.sandbox });
	await e.sandbox.removePath({
		force: !0,
		path: `${t}/${e.name}`,
		recursive: !0
	});
}
function assertSafeSkillPackageName(e) {
	if (e.length === 0 || e.startsWith(`.`) || e.includes(`/`) || e.includes(`\\`) || e.includes(`..`) || !/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(e) || /^[A-Za-z]:/.test(e)) throw Error(`Expected skill name to be a non-empty shell-safe path segment starting with an alphanumeric character and containing only alphanumerics, ".", "_", or "-".`);
}
function assertSafeSkillPackageFilePath(e) {
	if (e === `SKILL.md`) throw Error(`Skill package files must not include "SKILL.md"; eve generates it.`);
	if (e.length === 0 || e.startsWith(`/`) || e.includes(`\\`) || /^[A-Za-z]:/.test(e) || e.split(`/`).some((e) => e.length === 0 || e === `.` || e === `..`)) throw Error(`Expected skill package file paths to be relative POSIX paths.`);
}
function contentToBuffer(e) {
	return typeof e == `string` ? Buffer$1.from(e, `utf8`) : Buffer$1.from(e);
}
function comparePaths(e, t) {
	return e < t ? -1 : +(e > t);
}
const SKILL_BRAND = Symbol.for(`eve:skill-brand`);
function isBrandedSkillEntry(e) {
	return typeof e == `object` && !!e && e[SKILL_BRAND] === !0;
}
const SKILL_RELOAD_KEY = `eve.skill-reload`;
const NO_SKILLS = `Available skills: none`;
function formatAvailableSkillsSection(e, t = {}) {
	if (e.length === 0) return null;
	let n = t.skillRoot ?? "$HOME/.agents/skills";
	return [
		`Available skills`,
		`Load the minimal matching skills with eve__skill({ name }) when named by the user or clearly matching the task, then follow their instructions. Do not claim a listed skill is inaccessible unless loading fails.`,
		`Files live under \`${n}/<skill>/\`${n === "$HOME/.agents/skills" ? " (fallback `skills/<skill>/` when `$HOME` is unavailable)" : ``}; resolve sibling references relative to that \`SKILL.md\`. Later dynamic announcements replace earlier dynamic entries and override same-named static skills; omitted static skills stay available.`,
		...e.map((e) => formatAvailableSkillLine(e, n))
	].join(`
`);
}
function dynamicSkillAnnouncements(e, t = {}) {
	let n = formatAvailableSkillsSection(e.filter((e) => !e.deferred).map(({ description: e, name: t, path: n }) => ({
		description: e,
		hasFiles: n !== void 0,
		name: t
	})), t) ?? NO_SKILLS;
	return { skills: {
		initial: NO_SKILLS,
		value: n,
		render: () => n
	} };
}
function changedSkillAnnouncements(e, t) {
	return Object.fromEntries([...loadedSkills(t)].flatMap(([t, n]) => {
		let r = staticSkillProvenance(e.get(t));
		if (r === void 0) return [];
		let i = skillSourceKey(r);
		if (i !== skillSourceKey(n)) return [];
		let a = n.revision !== r.revision;
		return [[`skills.loaded:${i}`, {
			initial: ``,
			kind: `context.instruction`,
			metadata: { [SKILL_RELOAD_KEY]: {
				name: t,
				source: i
			} },
			render: () => a ? `Skill \`${t}\` changed since you loaded it. Load it again with eve__skill({ name: "${t}" }) before relying on it.` : void 0,
			value: a ? r.revision : ``
		}]];
	}));
}
function staticSkillProvenance(e) {
	return e?.source === void 0 ? e?.provenance : void 0;
}
function skillSourceKey(e) {
	return JSON.stringify([e.scope, e.identity]);
}
function loadedSkills(e) {
	let t = /* @__PURE__ */ new Map();
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		if (r.role === `assistant` && typeof r.content != `string`) for (let e of r.content) {
			if (e.type !== `tool-call` || e.toolName !== "eve__skill") continue;
			let n = skillTarget(e.input);
			n !== void 0 && t.set(e.toolCallId, n);
		}
		if (r.role === `tool`) for (let e of r.content) {
			if (e.type !== `tool-result` || e.toolName !== "eve__skill" || e.output.type !== `text`) continue;
			let r = t.get(e.toolCallId);
			if (r === void 0) continue;
			let i = `skillLoad` in e ? e.skillLoad : void 0;
			isObject$1(i) && typeof i.identity == `string` && typeof i.scope == `string` && typeof i.revision == `string` ? n.set(r, {
				identity: i.identity,
				scope: i.scope,
				revision: i.revision
			}) : n.delete(r);
		}
	}
	return n;
}
function formatAvailableSkillLine(e, t) {
	let n = `- ${e.name}: ${e.description}`;
	return e.hasFiles === !1 ? n : `${n} (path: ${skillFilePath(e.name, t)})`;
}
function skillFilePath(e, t = "$HOME/.agents/skills") {
	return `${t}/${e}/SKILL.md`;
}
const TOOL_SLUG_PATTERN = /^[a-zA-Z][a-zA-Z0-9_-]{0,63}$/;
const SKILL_NAME_PATTERN = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/;
const CONNECTION_SLUG_PATTERN = /^[a-z][a-z0-9-]{0,63}$/;
function namedEntries(e, t, n) {
	let fail = (t) => {
		throw Error(`The defineDynamic() in "${e.logicalPath}" ${t}`);
	};
	if (t == null) return [];
	let r = e.extensionNamespace === void 0 ? `` : `${e.extensionNamespace}__`;
	let i = n.is(t);
	return !i && (typeof t != `object` || Array.isArray(t)) && fail(`must return ${n.made}, a map of ${n.made} values, or null.`), (i ? [[e.slug, t]] : Object.entries(t)).map(([e, t]) => {
		n.is(t) || fail(`returned "${e}" without ${n.made}.`), !i && !n.pattern.test(e) && fail(`returned illegal ${n.noun} name "${e}". ${n.rule}`);
		let a = i ? e : `${r}${e}`;
		n.qualifiedPattern !== void 0 && !n.qualifiedPattern.test(a) && fail(`returned illegal ${n.noun} name "${a}". ${n.rule}`);
		let o = eveNamespaceReservation(a);
		return o !== void 0 && fail(`returned the reserved ${n.noun} name "${a}". ${o}; rename it.`), {
			entry: t,
			name: a
		};
	});
}
function owningSandboxProviderOf(e) {
	let t = compiledBundleOf(e);
	if (t === void 0) return;
	let n = t.graph?.root?.sandboxRegistry?.sandbox;
	let r = n == null ? t.resolvedAgent?.sandbox : owningSandboxDefinition(n);
	return r?.kind === `independent` ? r.environment.provider : void 0;
}
function modelSkillRootOf(e) {
	return owningSandboxProviderOf(e) === `host` ? "$EVE_SKILLS_DIR" : "$HOME/.agents/skills";
}
const skillsLayer = {
	id: `eve.skills`,
	label: `the agent's skills`,
	resolveSystem: async (e, t) => {
		let n = await t();
		let r = compiledBundleOf(e.container)?.resolvedAgent.skills ?? [];
		let i = modelSkillRootOf(e.container);
		let a = await e.tools();
		let o = skillsSection(r.map((e) => a.skills.get(e.name) ?? e), i);
		return o === void 0 ? n : [...n, o];
	},
	resolveTools: async (e, t) => {
		let n = await t();
		let r = compiledBundleOf(e.container);
		let i = r?.resolvedAgent.skills ?? [];
		let a = r?.nodeId ?? null;
		let o = modelSkillRootOf(e.container);
		let s = new Map(i.map((e) => [e.name, {
			deferred: e.deferred === !0,
			description: e.description,
			markdown: e.content,
			name: e.name,
			path: skillFilePath(e.name, o),
			provenance: e.owner === void 0 ? void 0 : {
				identity: e.sourceId,
				revision: announcementDigest(`skill`, e.content),
				scope: staticSkillScope(e.owner, a)
			}
		}]));
		return {
			...n,
			skills: mergeSkills(n.skills, s)
		};
	}
};
function staticSkillScope(e, t) {
	switch (e.kind) {
		case `application`: return JSON.stringify([e.kind, t]);
		case `extension`: return JSON.stringify([
			e.kind,
			t,
			e.mountId,
			e.packageName
		]);
		case `framework`: return JSON.stringify([
			e.kind,
			t,
			e.feature
		]);
	}
}
function skillsSection(e, t) {
	let n = formatAvailableSkillsSection(e.filter((e) => e.deferred !== !0).map(({ description: e, name: t }) => ({
		description: e,
		name: t
	})), { skillRoot: t });
	return n === null ? void 0 : section(`eve.skills`, n, { order: SECTION_ORDER.skills });
}
function skillLayer(e) {
	let t = skillId(e);
	let n = authoredEvaluate(e.evaluate);
	return dynamicSlotLayer({
		id: t,
		install: syncDynamicSkillFiles,
		label: e.logicalPath
	}, async (t) => {
		let r = namedEntries(e, await n(t), SKILLS).map(({ entry: e, name: t }) => normalizeSkillPackage({
			...e,
			name: t
		}));
		if (r.length === 0) return null;
		let i = r.filter((e) => e.files.length > 1);
		return {
			value: parseJsonValue(r.map(toDurableSkill)),
			...i.length > 0 && { live: i }
		};
	}, { tools: (e, n, r) => {
		let i = modelSkillRootOf(r.container);
		let a = slotValueOf(n?.value ?? null);
		let o = new Map((a ?? []).map((e) => [e.name, {
			deferred: e.deferred === !0,
			description: e.description,
			markdown: stripSkillFrontmatter(e.markdown),
			name: e.name,
			path: e.revision === void 0 ? void 0 : skillFilePath(e.name, i),
			source: t
		}]));
		return {
			...e,
			skills: mergeSkills(e.skills, o)
		};
	} });
}
function ownedSkills(e) {
	let t = compiledBundleOf(e);
	if (t === void 0) return [];
	let n = /* @__PURE__ */ new Set();
	let r = new Map(slotsOf(e, `skill`).map((e) => [e.id, e]));
	return declared(t.resolvedAgent, `skill`).flatMap((e) => {
		let t = r.get(skillId(e));
		if (t === void 0) return [];
		let { id: i, live: a, slot: o } = t;
		return [{
			id: i,
			live: a,
			skills: (slotValueOf(o.value) ?? []).filter((e) => !n.has(e.name) && (n.add(e.name), !0))
		}];
	});
}
async function syncDynamicSkillFiles(e) {
	let t = e.get(SandboxKey);
	if (t === void 0) return;
	let n = /* @__PURE__ */ new Set();
	let r = /* @__PURE__ */ new Map();
	let i = /* @__PURE__ */ new Map();
	for (let { live: t, skills: a } of ownedSkills(e)) {
		let e = new Map((t ?? []).map((e) => [e.name, e]));
		for (let t of a) {
			if (n.add(t.name), t.revision === void 0) continue;
			r.set(t.name, t.revision);
			let a = e.get(t.name)?.files;
			a !== void 0 && i.set(t.name, {
				description: t.description,
				files: a,
				content: t.markdown,
				name: t.name
			});
		}
	}
	(r.size !== 0 || Object.keys(e.get(DynamicSkillSandboxKey) ?? {}).length !== 0) && t.prepare(async (a) => {
		let o = e.get(DynamicSkillSandboxKey) ?? {};
		let s = sandboxIdentity(await t.captureState());
		let mark = (e) => `${s}#${r.get(e) ?? ``}`;
		let c = Object.keys(o).filter((e) => !n.has(e));
		let l = c.filter((e) => s !== null && o[e]?.startsWith(`${s}#`) === !0);
		let u = [...r.keys()].filter((e) => i.has(e) && (s === null || o[e] !== mark(e)));
		if (c.length === 0 && u.length === 0) return;
		let d = { ...o };
		for (let e of c) l.includes(e) || delete d[e];
		if (l.length === 0 && u.length === 0) {
			e.set(DynamicSkillSandboxKey, d);
			return;
		}
		let f = await a();
		let p = u.map((e) => i.get(e)).filter((e) => e !== void 0);
		for (let { name: e } of p) delete d[e];
		p.length > 0 && e.set(DynamicSkillSandboxKey, { ...d }), await removeSkillPackages([...l, ...p.map((e) => e.name)], f);
		for (let e of l) delete d[e];
		if (p.length > 0) {
			await writeSkillPackagesToSandbox({
				sandbox: f,
				skills: p
			});
			let e = sandboxIdentity(await t.captureState());
			if (e !== null) for (let { name: t } of p) d[t] = `${e}#${r.get(t)}`;
		}
		e.set(DynamicSkillSandboxKey, d);
	});
}
async function removeSkillPackages(e, t) {
	let n;
	let r = !1;
	for (let i = 0; i < e.length; i += 8) {
		let a = await Promise.allSettled(e.slice(i, i + 8).map((e) => removeSkillPackageFromSandbox({
			name: e,
			sandbox: t
		})));
		for (let e of a) e.status === `rejected` && !r && (n = e.reason, r = !0);
		if (r) break;
	}
	if (r) throw n;
}
function skillId(e) {
	return `skill:${e.extensionNamespace ?? ``}:${e.slug}`;
}
const SKILLS = {
	is: isBrandedSkillEntry,
	made: `defineSkill()`,
	noun: `skill`,
	pattern: SKILL_NAME_PATTERN,
	qualifiedPattern: SKILL_NAME_PATTERN,
	rule: "Expected ASCII letters, digits, underscores, and dashes only, starting with a letter or digit, up to 64 characters."
};
function toDurableSkill(e) {
	let t = {
		markdown: e.content,
		description: e.description,
		name: e.name
	};
	return e.deferred === !0 && (t.deferred = !0), e.files.length > 1 && (t.revision = skillPackageRevision(e)), t;
}
function sandboxIdentity(e) {
	return e.session === null ? null : JSON.stringify(e.session);
}
const INSTRUCTIONS_BRAND = Symbol.for(`eve:instructions-brand`);
function isBrandedInstructionsEntry(e) {
	return typeof e == `object` && !!e && e[INSTRUCTIONS_BRAND] === !0;
}
const ANTHROPIC_PROMPT_CACHE_TTLS = [`5m`, `1h`];
function isDynamicModelDefinition(e) {
	return hasDynamicSentinel(e);
}
const AGENT_WORKFLOW_RETENTION_VALUES = [0, `default`];
const TASK_ID_INPUT = `taskId`;
function assertNoOwnTaskIdInput(e, t) {
	let n = e?.properties;
	if (isObject$1(n) && TASK_ID_INPUT in n) throw Error(`${t} inputSchema declares "${TASK_ID_INPUT}", which eve adds to a serve tool's model input to send a call to a running task. Rename the field.`);
}
function normalizeInstructionsDefinition(e, t) {
	let n = expectObjectRecord(e, t);
	expectOnlyKnownKeys(n, [`content`, `role`], t);
	let r = n.role === void 0 ? `system` : expectString(n.role, t);
	if (r !== `system` && r !== `user`) throw Error(`${t} Expected "role" to be one of: system, user.`);
	return {
		content: expectString(n.content, t),
		role: r
	};
}
function normalizeAgentPromptCache(e, t) {
	let n = expectObjectRecord(e, `${t} "modelOptions.promptCache" must be an object.`);
	if (expectOnlyKnownKeys(n, [`anthropic`], `${t} In "modelOptions.promptCache":`), n.anthropic === void 0) return {};
	let r = expectObjectRecord(n.anthropic, `${t} "modelOptions.promptCache.anthropic" must be an object.`);
	expectOnlyKnownKeys(r, [`ttl`], `${t} In "modelOptions.promptCache.anthropic":`);
	let i = r.ttl;
	if (i === void 0) return { anthropic: {} };
	if (!ANTHROPIC_PROMPT_CACHE_TTLS.includes(i)) throw Error(`${t} "modelOptions.promptCache.anthropic.ttl" must be "5m" or "1h"; received ${JSON.stringify(i)}.`);
	return { anthropic: { ttl: i } };
}
function createWorkspacePromptSection(e) {
	return e.rootEntries.length === 0 ? void 0 : [
		`Workspace`,
		`- You have access to authored files mounted at the workspace root for this run.`,
		"- The workspace root is the directory where `bash` commands start; `pwd` prints its absolute path.",
		`- Root entries under the workspace root:`,
		...e.rootEntries.map((e) => `  - ${e}`),
		"- For questions about workspace paths or file availability, verify with `bash` first using commands like `pwd`, `ls`, and `find`.",
		"- If the required `bash` verification fails, report that failure directly instead of answering from this overview.",
		"- Use the `bash` tool with `ls`, `find`, and `rg` to inspect deeper contents when needed.",
		`- Do not claim these files are unavailable unless a workspace or tool call actually fails.`
	].join(`
`);
}
const SANDBOX_TOOL_NAMES = /* @__PURE__ */ new Set([
	`bash`,
	`read_file`,
	`write_file`,
	`edit_file`,
	`glob`,
	`grep`
]);
const STATIC_WORKSPACE_ROOT_PROVIDERS = /* @__PURE__ */ new Set([
	`default`,
	`docker`,
	`just-bash`,
	`vercel`
]);
const instructionsLayer = {
	id: `eve.instructions`,
	label: `the agent's instructions`,
	resolveAnnouncements: async (e, t) => mergeAnnouncements(await t(), Object.fromEntries(staticUserInstructions(e.container).map(({ content: e, key: t }) => [t, userInstruction(e, digestOf(e))]))),
	resolveSystem: async (e, t) => {
		let n = await t();
		let r = agentInstructionsOf(compiledBundleOf(e.container)?.resolvedAgent.instructions);
		return [...n, section(`eve.instructions`, r === void 0 ? `` : renderInstructionsBlock(r), { order: SECTION_ORDER.instructions })];
	}
};
const WORKSPACE_SPEC = {
	id: `eve.workspace`,
	label: `the agent's workspace`
};
const workspaceLayer = {
	...WORKSPACE_SPEC,
	resolveSystem: async (e, t) => {
		let n = await t();
		let r = compiledBundleOf(e.container)?.turnAgent?.workspaceSpec;
		let i = r === void 0 ? void 0 : createWorkspacePromptSection(r);
		let a = [...(await e.tools()).entries.keys()].some((e) => SANDBOX_TOOL_NAMES.has(e)) ? await resolveWorkingDirectory(e) : void 0;
		let o = [...a === void 0 ? [] : [`Current working directory: ${a}`], ...i === void 0 ? [] : [i]];
		return o.length === 0 ? n : [...n, section(`eve.workspace`, o.join(`

`), { order: SECTION_ORDER.workspace })];
	}
};
async function resolveWorkingDirectory(e) {
	let t = owningSandboxProviderOf(e.container);
	if (t === void 0) return;
	if (STATIC_WORKSPACE_ROOT_PROVIDERS.has(t)) return "/workspace";
	if (t !== `host`) return;
	let n = await cachedSlot(e, WORKSPACE_SPEC, async (t, n) => {
		if (typeof n == `string`) return { value: n };
		try {
			let t = await e.container.get(SandboxKey)?.get();
			return t == null ? null : { value: t.resolvePath(`.`) };
		} catch {
			return null;
		}
	});
	return typeof n?.value == `string` ? n.value : void 0;
}
function dynamicInstructionsLayer(e) {
	let t = `instructions:${e.slug}`;
	let n = authoredEvaluate(e.evaluate);
	return dynamicSlotLayer({
		id: t,
		label: e.logicalPath
	}, async (t) => ({ value: instructionOf(e, await n(t)) }), {
		announcements: (e, n) => {
			let r = n?.value;
			if (r === void 0) return e;
			let i = r;
			return mergeAnnouncements(e, { [t]: userInstruction(i?.role === `user` ? i.content : void 0, digestOf(r)) });
		},
		system: (e, n) => {
			let r = n?.value;
			return r?.role === `system` && r.content !== `` ? [...e, section(t, r.content, {
				order: SECTION_ORDER.dynamicInstructions,
				part: `own`
			})] : e;
		}
	});
}
function instructionOf(e, t) {
	if (t == null) return null;
	if (!isBrandedInstructionsEntry(t)) throw Error(`The dynamic instructions "${e.slug}" returned an unbranded value — wrap with defineInstructions().`);
	let n = normalizeInstructionsDefinition(t, `Expected dynamic instructions to match the public eve shape.`);
	let r = n.content.trim();
	return r.length === 0 ? null : {
		content: r,
		role: n.role ?? `system`
	};
}
function userInstruction(e, t) {
	return {
		initial: ``,
		kind: `context.instruction`,
		render: () => e,
		value: e === void 0 ? `` : t
	};
}
function staticUserInstructions(e) {
	return (compiledBundleOf(e)?.resolvedAgent.instructions ?? []).flatMap((e) => {
		let t = e.content.trim();
		return e.role === `user` && t.length > 0 ? [{
			content: t,
			key: `eve.instructions:${e.name}`
		}] : [];
	});
}
const log$8 = createLogger(`definitions`);
const neverAborted$1 = new AbortController().signal;
const DefinitionsStateKey = new ContextKey("eve.reactions");
const EMPTY_STATE = {
	latest: {},
	slots: {}
};
const liveSessions = /* @__PURE__ */ new Map();
const stepSlotMemo = /* @__PURE__ */ new WeakMap();
const readDefinitionsState = (e) => e.get(DefinitionsStateKey) ?? EMPTY_STATE;
const writeDefinitionsState = (e, t) => void e.set(DefinitionsStateKey, t);
const discardedByDeployment = (e, t) => readDefinitionsState(e).discarded?.includes(t) === !0;
const slotValueOf = (e) => e;
const readSlot = (e, t) => readDefinitionsState(e).slots[t];
const writeSlot = (e, t, n) => {
	let r = readDefinitionsState(e);
	writeDefinitionsState(e, {
		...r,
		slots: {
			...r.slots,
			[t]: n
		}
	});
};
function keepMemos(e, t, n) {
	let r = readDefinitionsState(e);
	let i = r.discarded?.filter((e) => e !== t);
	let a = r.memos?.[t] !== void 0;
	let o = Object.keys(n).length === 0;
	if (!a && o && i?.length === r.discarded?.length) return;
	let { discarded: s, ...c } = r;
	let l = a || !o ? { ...r.memos } : void 0;
	l !== void 0 && (o ? delete l[t] : l[t] = n);
	let u = { ...c };
	writeDefinitionsState(e, {
		...u,
		...i !== void 0 && i.length > 0 && { discarded: i },
		...l !== void 0 && { memos: l }
	});
}
function mergeMemos(e, t, n) {
	if (Object.keys(n).length === 0) return;
	let r = readDefinitionsState(e);
	let i = {
		...r.memos?.[t],
		...n
	};
	memoBytes(i) <= 4194304 && writeDefinitionsState(e, {
		...r,
		memos: {
			...r.memos,
			[t]: i
		}
	});
}
function sessionIdOf(e) {
	let t = e.get(SessionIdKey);
	if (!isNonEmptyString(t)) throw Error(`Reaction state requires a session ID.`);
	return t;
}
function readLive(e, t, n) {
	let r = sessionIdOf(e);
	let i = liveSessions.get(r);
	let a = i?.get(t);
	if (i !== void 0 && a !== void 0 && a.digest === n.digest) return touchLiveSession(liveSessions, r, i), { live: a.live };
}
function writeLive(e, t, n, r) {
	let i = sessionIdOf(e);
	let a = liveSessions.get(i) ?? /* @__PURE__ */ new Map();
	touchLiveSession(liveSessions, i, a), a.set(t, {
		digest: n.digest,
		live: r
	});
}
function clearLive(e, t) {
	let n = sessionIdOf(e);
	let r = liveSessions.get(n);
	r !== void 0 && (r.delete(t), r.size === 0 && liveSessions.delete(n));
}
function forgetSessionLive(e) {
	liveSessions.delete(e), forgetHarnessLive(e);
}
const slotsOf = (e, t) => Object.entries(readDefinitionsState(e).slots).filter(([e]) => e.startsWith(`${t}:`)).map(([t, n]) => {
	let r = n.live === !0 ? readLive(e, t, n) : void 0;
	return r === void 0 ? {
		id: t,
		slot: n
	} : {
		id: t,
		live: r.live,
		slot: n
	};
});
const entryVersions = (e, t) => {
	let n = digestOf(readDefinitionsState(e).memos?.[t] ?? {});
	return (e) => digestOf({
		memos: n,
		offered: e
	});
};
const connectionEntries = (e) => Array.isArray(e.value) ? e.value : [];
function dynamicConnectionVersions(e) {
	let t = /* @__PURE__ */ new Map();
	for (let { id: n, slot: r } of slotsOf(e, `connection`)) {
		let i = entryVersions(e, n);
		for (let e of connectionEntries(r)) typeof e?.name == `string` && !t.has(e.name) && t.set(e.name, i(e));
	}
	return t;
}
function sessionConnectionNames(e) {
	let t = e.get(ConnectionRegistryKey);
	let n = new Set(t?.getStaticConnectionNames?.() ?? t?.getConnectionNames() ?? []);
	for (let { slot: t } of slotsOf(e, `connection`)) for (let e of connectionEntries(t)) isNonEmptyString(e?.name) && n.add(e.name);
	return [...n];
}
function authoredEvaluate(e) {
	let t = e;
	return (e) => {
		let n = Object.getOwnPropertyDescriptors(e);
		return delete n.abortSignal, delete n.ctx, delete n.history, t(Object.defineProperties({}, n));
	};
}
function requireHistory(e, t) {
	if (e !== void 0) return e;
	throw Error(`"${t}" read the conversation where the step doesn't hold it: steps that settle background work between turns don't carry it. Read it in a turn, or keep what a turn read in a memo.`);
}
const committed = (e, t) => (e?.written ?? []).flatMap(({ event: e }) => e.type === t ? [e] : []);
function dynamicSlotLayer(e, t, { announcements: n, choosesModel: r, model: i, system: a, tools: o }) {
	let read = (n) => cachedSlot(n, e, t, r ? { choosesModel: r } : void 0);
	return {
		...e,
		...n && { resolveAnnouncements: async (e, t) => n(await t(), await read(e)) },
		...i && { resolveModel: async (e, t) => i(t, await read(e)) },
		...a && { resolveSystem: async (e, t) => a(await t(), await read(e)) },
		...o && { resolveTools: async (e, t) => o(await t(), await read(e), e) }
	};
}
function cachedSlot(e, t, n, r) {
	let i = stepSlotMemo.get(e.where);
	i === void 0 && stepSlotMemo.set(e.where, i = /* @__PURE__ */ new Map());
	let a = `${e.mode}:${t.id}`;
	let o = i.get(a);
	if (o !== void 0) return o;
	let s = r?.choosesModel === !0;
	let c = (async () => {
		if (e.container.get(SessionIdKey) === void 0) return;
		let r = e.container;
		let i = e.mode === `read` ? `restore` : `evaluate`;
		let a = readSlot(r, t.id);
		if (i === `restore`) {
			if (a === void 0) return;
			if (a.live !== !0) return { value: a.value };
			let e = readLive(r, t.id, a);
			if (e !== void 0) return {
				live: e.live,
				value: a.value
			};
		}
		let o = Date.now();
		let c = e.where.signal ?? neverAborted$1;
		let l = e.where.history;
		let u = openMemos({
			abortSignal: c,
			afterDeployment: discardedByDeployment(r, t.id),
			kept: readDefinitionsState(r).memos?.[t.id],
			label: t.label,
			scope: t.id,
			sessionId: sessionIdOf(r)
		});
		let d = Object.defineProperties({
			...sessionFrameOf(r),
			abortSignal: c,
			ctx: r,
			getSandbox: s ? () => {
				throw Error(`"${t.label}" called ctx.getSandbox() while choosing the model. Choose the model from the session, and read the sandbox in the definitions that use it.`);
			} : i === `restore` ? () => {
				throw Error(`"${t.label}" called ctx.getSandbox() while eve rebuilt it in a fresh process, before the step opened its sandbox. eve evaluates it again, with the sandbox, before the next model call.`);
			} : sandboxOf(r),
			history: l,
			memo: u.memo,
			messages: async () => requireHistory(l, t.label)
		}, { model: {
			enumerable: !0,
			get() {
				if (s) throw Error(`"${t.label}" read ctx.model while choosing the model. The model field's function runs before the model is chosen.`);
				let e = effectiveModelId(r);
				if (e === void 0) throw Error(`"${t.label}" read ctx.model before the session chose one.`);
				return { id: e };
			}
		} });
		let f;
		try {
			f = await n(d, a?.value) ?? { value: null };
		} catch (e) {
			if (mergeMemos(r, t.id, u.used()), i === `evaluate`) throw log$8.error(`Dynamic value "${t.label}" failed; the turn fails.`, { error: toErrorMessage(e) }), new DefinitionFailedError(t.label, e);
			return log$8.warn(`Dynamic value "${t.label}" didn't evaluate for this step.`, { error: toErrorMessage(e) }), { value: a.value };
		} finally {
			u.close();
		}
		keepMemos(r, t.id, u.used());
		let p = parseJsonValue(f.value ?? null);
		let m = digestOf(p);
		let h = !1;
		if (p !== null || a !== void 0 || f.live !== void 0) {
			let e = a?.digest === m;
			!e && a !== void 0 && i === `restore` && log$8.warn(`Dynamic value "${t.label}" offers something other than what the session was offered after a restart: code outside its memos answered differently. eve offers the new value from the next model call.`);
			let n = {
				digest: m,
				since: e ? a.since : readDefinitionsState(r).latest[`*`] ?? 0,
				value: p,
				...f.live !== void 0 && { live: !0 }
			};
			writeSlot(r, t.id, n), f.live === void 0 ? clearLive(r, t.id) : writeLive(r, t.id, n, f.live), h = !e || f.live !== void 0;
		}
		return log$8.debug(`Evaluated a dynamic value`, {
			changed: h,
			definition: t.label,
			durationMs: Date.now() - o
		}), h && await t.install?.(r), {
			value: p,
			...f.live !== void 0 && { live: f.live }
		};
	})();
	return i.set(a, c), c;
}
async function runEffects(e, t) {
	if (t.written.length === 0) return;
	let n = await sessionHarness(e);
	writeDefinitionsState(e, bindOpeningCancel(withLatest(readDefinitionsState(e), t.written), t.written));
	let cancelBeforeTurn;
	let r = t.cancelBeforeTurn;
	let i = {
		...r !== void 0 && { cancelBeforeTurn: (e) => cancelBeforeTurn ??= () => r(e) },
		written: t.written
	};
	let a = [...n.layers].reverse();
	let runEffect = async (t) => {
		try {
			await withUsageInEffect(() => t.run());
		} catch (n) {
			t.blocking === !0 ? recordBlockingFailure(e, n) : reportEffectFailure(e, {
				id: t.id,
				label: t.label ?? t.id
			}, n);
		}
	};
	for (let n of a) for (let r of n.resolveEffects?.(e, i, {
		history: t.conversation,
		signal: t.abortSignal
	}) ?? []) await runEffect(r);
	settleHookCommands(e, a, t), cancelBeforeTurn?.();
}
async function restoreStack(e, t = {}) {
	announceHeldInstructions(e, t.conversation);
	let n = readDefinitionsState(e);
	if (t.revision !== void 0 && t.revision !== n.revision) {
		let r = n.revision !== void 0 && n.memos !== void 0;
		r && log$8.info(`The session moved to another deployment; its memos run again.`);
		let { memos: i, ...a } = n;
		writeDefinitionsState(e, {
			...r ? {
				...a,
				discarded: Object.keys(i ?? {})
			} : n,
			revision: t.revision
		});
	}
	let r = await sessionHarness(e);
	let i = invalidateHarnessCaches(e, r, t.revision ?? n.revision);
	let a = process.env.NODE_ENV !== `production` && process.env.EVE_DEFINITIONS_COLD === `1`;
	let o = e.get(SessionIdKey);
	if ((i || a) && o !== void 0 && forgetSessionLive(o), dropRemovedSlots(e, r), t.restoreLive === !1) return;
	let s = {
		history: t.conversation,
		signal: t.abortSignal
	};
	await chooseModel(r, e, {
		container: e,
		mode: `read`,
		where: s
	});
	let c = harnessStepDraft(r, {
		container: e,
		mode: `read`,
		where: s
	});
	await c.tools(), await c.system();
}
async function installStack(e) {
	let t = await sessionHarness(e);
	for (let n of new Set([...t.layers].reverse().map((e) => e.install))) await n?.(e);
}
function announceHeldInstructions(e, t) {
	let n = e.get(HistoryStateKey) ?? {};
	let r = staticUserInstructions(e).filter(({ key: e }) => n.announcements?.[e] === void 0);
	if (r.length === 0) return;
	let i = new Set((t ?? []).flatMap((e) => e.role === `user` && e.kind === `context.instruction` && typeof e.content == `string` ? [e.content] : []));
	let a = { ...n.announcements };
	let o = { ...n.messages };
	let s = !1;
	for (let { content: e, key: t } of r) i.has(e) && (a[t] = digestOf(e), o[t] = announcementDigest(`context.instruction`, e), s = !0);
	s && e.set(HistoryStateKey, {
		...n,
		announcements: a,
		messages: o
	});
}
function dropRemovedSlots(e, t) {
	let n = readDefinitionsState(e);
	let r = new Set(t.layers.flatMap((e) => [...e.id === void 0 ? [] : [e.id], ...e.slotIds ?? []]));
	let i = Object.keys(n.slots).filter((e) => !r.has(e));
	let a = Object.keys(n.memos ?? {}).filter((e) => !r.has(e.split(`#`)[0]));
	if (i.length === 0 && a.length === 0) return;
	let o = { ...n.slots };
	for (let t of i) delete o[t], clearLive(e, t);
	let s = { ...n.memos };
	for (let e of a) delete s[e];
	writeDefinitionsState(e, {
		...n,
		memos: s,
		slots: o
	});
}
function withLatest(e, t) {
	let n = { ...e.latest };
	let r = e.at;
	for (let { event: e, position: i, progress: a } of t) n[e.type] = i.line, a || (n[`*`] = i.line, r = e.meta?.at ?? r, (e.type === `context.started` || e.type === `context.settled`) && (n[`${e.type}:${e.data.kind ?? ``}`] = i.line));
	return {
		...e,
		latest: n,
		...r !== void 0 && { at: r }
	};
}
const mergeNamed = (e, t) => (n, r) => {
	let i = new Map(n);
	for (let [n, a] of r) {
		let r = i.get(n);
		r === void 0 ? i.set(n, a) : (t || a.source !== void 0) && log$8.error(`${e} "${n}" from "${a.source ?? ``}" collides with the one from "${r.source ?? ``}"; the first keeps it.`);
	}
	return i;
};
const mergeToolEntries = mergeNamed(`Tool`, !0);
const mergeSkills = mergeNamed(`Skill`, !1);
function mergeAnnouncements(e, t) {
	let n = { ...e };
	for (let [e, r] of Object.entries(t)) e in n ? log$8.error(`Two definitions make the announcement "${e}"; the first keeps it.`) : n[e] = r;
	return n;
}
function historyCallNames(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) if (n.role === `assistant` && Array.isArray(n.content)) for (let e of n.content) e.type === `tool-call` && t.set(e.toolCallId, e.toolName);
	return t;
}
function runEntryCall(e, t) {
	let { call: n, definition: r } = e;
	if (r.execute === void 0) throw Error(`"${n.toolName}" cannot run.`);
	return r.execute(n.input, t);
}
function toEntryStep(e, t, n) {
	return [{
		approvalRequests: e.approvalRequests,
		policyApprovals: e.policyApprovals,
		promotedTasks: e.promotedTasks,
		callId: e.callId,
		content: (e.content ?? []).map((e) => toEntryPart(e, n)),
		continuations: e.continuations,
		excludedTools: e.excludedTools,
		finishReason: e.finishReason,
		providerMetadata: e.providerMetadata,
		response: e.response,
		signIns: e.signIns,
		text: e.text,
		toolCalls: (e.toolCalls ?? []).map((e) => entryCallOf(e, n)),
		toolResults: (e.toolResults ?? []).map((e) => entryCallOf(e, n)),
		usage: e.usage,
		workflow: e.workflow
	}, [...t]];
}
function extractTopLevelStringField(e, t) {
	let n = 0;
	let r = !1;
	let i = !1;
	for (let a = 0; a < e.length; a += 1) {
		let o = e[a];
		if (o === `"`) {
			let o = a + 1;
			for (; o < e.length && e[o] !== `"`;) o += e[o] === `\\` ? 2 : 1;
			if (o >= e.length) return;
			if (n === 1 && (r || i)) try {
				let n = JSON.parse(e.slice(a, o + 1));
				if (typeof n != `string`) return;
				if (i) return n;
				i = n === t, r = !1;
			} catch {
				return;
			}
			a = o;
		} else if (o === `{` || o === `[`) n += 1, n === 1 && o === `{` ? r = !0 : i = !1;
		else if (o === `}` || o === `]`) {
			if (--n <= 0) return;
			i = !1;
		} else n === 1 && o === `,` ? (r = !0, i = !1) : n === 1 && o !== `:` && !/\s/u.test(o) && (i = !1);
	}
}
async function* toEntryStream(e, t, n) {
	let r = /* @__PURE__ */ new Set();
	let i = /* @__PURE__ */ new Map();
	for await (let a of e) {
		if (a.type === `tool-input-start`) {
			if (a.toolName === "eve__tool" || a.toolName === "eve__skill") {
				r.add(a.id), a.toolName === "eve__tool" && n !== void 0 && i.set(a.id, ``);
				continue;
			}
			a.providerExecuted !== !0 && n?.(a.toolName);
		}
		if (a.type === `tool-input-delta` && r.has(a.id)) {
			let e = i.get(a.id);
			if (e !== void 0 && e.length < 512) {
				let t = e + a.delta.slice(0, 512 - e.length);
				let r = extractTopLevelStringField(t, `name`);
				r === void 0 ? i.set(a.id, t) : (i.delete(a.id), n?.(r));
			}
		} else a.type === `tool-input-end` && r.delete(a.id) ? i.delete(a.id) : (a.type === `tool-call` && i.delete(a.toolCallId), yield toEntryPart(a, t));
	}
}
function entryCallOf(e, t) {
	return t(e)?.call ?? e;
}
function toEntryPart(e, t) {
	switch (e.type) {
		case `tool-call`:
		case `tool-result`:
		case `tool-error`: return entryCallOf(e, t);
		case `tool-approval-request`: {
			let n = e;
			return n.toolCall === void 0 ? e : {
				...n,
				toolCall: entryCallOf(n.toolCall, t)
			};
		}
		default: return e;
	}
}
async function checkToolCallInput(e, t, n) {
	let r;
	try {
		r = resolveToolCallInputObject(t, {
			callId: n,
			toolName: e.name
		});
	} catch (t) {
		return invalidInput(e.name, t);
	}
	let i;
	try {
		let t = asSchema(toModelSchema(e.inputSchema, `input`));
		if (t.validate === void 0) return {
			kind: `valid`,
			value: r
		};
		i = await t.validate(r);
	} catch (e) {
		return {
			error: e,
			kind: `threw`
		};
	}
	return i.success ? {
		kind: `valid`,
		value: i.value
	} : invalidInput(e.name, i.error);
}
function invalidInput(e, t) {
	return {
		issues: schemaIssues(t),
		kind: `invalid`,
		message: `Invalid input for tool "${e}": ${toErrorMessage(t)}`
	};
}
function schemaIssues(e) {
	let t = TypeValidationError.isInstance(e) ? e.cause : void 0;
	return Array.isArray(t) && t.every(isIssue) ? t : [{ message: toErrorMessage(e) }];
}
function isIssue(e) {
	return isObject$1(e) && typeof e.message == `string`;
}
async function toolCallModelOutput(e, t, n, r) {
	return isAuthorizationPendingModelOutput(t) ? {
		type: `text`,
		value: authorizationPendingModelText(t.connections)
	} : e.toModelOutput === void 0 ? typeof t == `string` ? {
		type: `text`,
		value: t
	} : normalizeToolModelOutput({
		output: defaultToolModelOutput(t),
		toolCallId: n,
		toolName: e.name
	}) : normalizeToolModelOutput({
		output: await e.toModelOutput(t, toolModelOutputContext(e.name, n, r)),
		toolCallId: n,
		toolName: e.name
	});
}
function callableOf(e) {
	let { connections: t, skills: n } = e.table;
	let r = compiledBundleOf(e.ctx);
	let i = r === void 0 ? void 0 : resolveAgentApproval(r);
	let wrapIfStubbed = (t) => e.ctx.get(ToolStubsKey) === void 0 ? t : withToolStub(t);
	let a = new Map([...e.table.entries].filter(([, t]) => t.route === void 0 && isVisible(t.definition, e.session)).map(([e, t]) => [e, wrapIfStubbed(t.definition)]));
	let o = withAgentApprovalOnEntries(a, i);
	if (i !== void 0) {
		let e = denyOnlyApproval(i);
		for (let [t, n] of a) isProgramTool(n) && o.has(t) && o.set(t, {
			...n,
			approval: withAgentApproval(e, n.approval)
		});
	}
	let s = e.ctx.get(ConnectionRegistryKey);
	let c = dynamicConnectionVersions(e.ctx);
	let l = [...o.values()].some((e) => isProgramTool(e));
	let u = {
		agentApproval: i,
		channels: r?.resolvedAgent.channels ?? [],
		connections: t,
		deferred: new Map([...o].filter(([, e]) => e.deferred === !0)),
		describe: (t) => describeEntry(t, e.endsTurn, l ? u : void 0),
		entries: o,
		get: (e) => {
			let n = o.get(e) ?? (s === void 0 ? void 0 : connectionEntryNamed(e, s, t, c, i));
			return n === void 0 ? void 0 : wrapIfStubbed(n);
		},
		registry: s,
		skills: n,
		subagent: e.session.rootSessionId !== void 0
	};
	return u;
}
function buildStepCatalog(e) {
	let t = callableOf(e);
	let n = createSkillLoader(t.skills);
	let get = (e) => e === "eve:load-skill" ? n : t.get(e);
	let r = new Map([...e.table.entries].flatMap(([e, { route: t }]) => t === void 0 ? [] : [[e, t]]));
	let i = /* @__PURE__ */ new Map();
	let a = {
		advertised: i,
		callable: t,
		channels: t.channels,
		connections: t.connections,
		deferred: t.deferred,
		describe: t.describe,
		entries: t.entries,
		get,
		narrow: (e) => narrowStepCatalog(a, e),
		resolve: (t) => {
			let n = r.get(t.toolName);
			if (n === void 0) {
				let n = i.get(t.toolName);
				return n === void 0 ? void 0 : {
					call: t,
					definition: e.ctx.get(ToolStubsKey) === void 0 ? n : withToolStub(n)
				};
			}
			let a = n.target(t.input);
			if (`issue` in a) return;
			let o = get(a.name);
			return o === void 0 ? void 0 : {
				call: {
					...t,
					input: a.input,
					toolName: a.name
				},
				definition: o
			};
		},
		skills: t.skills,
		subagent: t.subagent
	};
	for (let [n, r] of e.table.entries) if (r.route !== void 0) isVisible(r.definition, e.session) && i.set(n, routeTool(r.definition, r.route, a));
	else {
		let e = t.entries.get(n);
		e !== void 0 && e.deferred !== !0 && i.set(n, e);
	}
	return a;
}
function narrowStepCatalog(e, t) {
	if (t.size === 0) return e;
	let withoutExcluded = (e) => new Map([...e].filter(([e]) => !t.has(e)));
	let n = withoutExcluded(e.entries);
	let r = withoutExcluded(e.deferred);
	let i = new Map(withoutExcluded(e.advertised));
	let a = i.get("eve__tool");
	a !== void 0 && i.set("eve__tool", {
		...a,
		inputSchema: guardSchema(a.inputSchema, (e) => {
			if (typeof e == `object` && e && typeof e.name == `string` && t.has(e.name)) return failure([], `eve__tool reaches no entry named "${e.name}".`);
		})
	});
	let o = {
		...e.callable,
		deferred: r,
		entries: n,
		get: (n) => t.has(n) ? void 0 : e.callable.get(n)
	};
	let get = (n) => t.has(n) ? void 0 : e.get(n);
	let resolve = (n) => {
		if (t.has(n.toolName)) return;
		let r = e.resolve(n);
		if (!(r === void 0 || t.has(r.call.toolName))) return r;
	};
	let s = {
		...e,
		advertised: i,
		callable: o,
		deferred: r,
		entries: n,
		get,
		narrow: (e) => narrowStepCatalog(s, e),
		resolve
	};
	return s;
}
function routeTool(e, t, n) {
	let { name: r } = e;
	return {
		...e,
		execute: (e, t) => runResolved(n, {
			input: e,
			toolName: r
		}, t),
		inputSchema: refineJsonSchema(t.inputSchema, async (e) => {
			let i = t.target(e);
			if (`issue` in i) return failure([i.path], i.issue);
			let a = n.get(i.name);
			if (a === void 0) return failure([], `${r} reaches no entry named "${i.name}".`);
			let o = await checkToolCallInput(a, i.input, ``);
			if (o.kind === `threw`) throw o.error;
			if (o.kind === `invalid`) {
				let e = i.at === void 0 ? [] : [i.at];
				return { issues: (t.explain?.(a, o.issues) ?? o.issues).map(({ message: t, path: n = [] }) => ({
					message: t,
					path: [...e, ...n]
				})) };
			}
			return { value: i.at === void 0 ? e : {
				...e,
				[i.at]: o.value
			} };
		}),
		name: r
	};
}
function sessionOffersTasks(e) {
	return (compiledBundleOf(e.ctx)?.subagentRegistry.dynamicResolvers.length ?? 0) > 0 || e.tools.some((t) => isVisible(t, e.session) && (startsTasks(t) || t.promotesToTask === !0));
}
function runResolved(e, t, n) {
	let r = e.resolve(t);
	if (r === void 0) throw Error(`A ${t.toolName} call ran without a resolved entry.`);
	return runEntryCall(r, n);
}
function describeEntry(e, t, n) {
	let r = t && e.endsTurn === !0 ? `Calling this tool ends your turn once it succeeds, after any other tool calls in the same step finish: do not write a reply, and you will not see those calls' results. If it fails, you will see the error and can continue.` : n !== void 0 && e.deferred !== !0 && `entry` in programEntry(n, e.name) ? programOutputNote(e) : void 0;
	return r === void 0 ? e.description : `${e.description}\n\n${r}`.trimStart();
}
function isVisible(e, t) {
	return e.rootOnly !== !0 && e.availableInSubagents !== !1 && e.behavior?.availability.includes(`root-session`) !== !0 || t.rootSessionId === void 0;
}
function connectionEntryNamed(e, t, n, r, i) {
	for (let a of n) {
		let n = r.get(a.connectionName);
		let versioned = (e) => n === void 0 ? e : {
			...e,
			version: n
		};
		if (e === a.connectionName) return versioned(connectionSignInEntry(t, a));
		let o = connectionToolName(a.connectionName, ``);
		if (e.length > o.length && e.startsWith(o)) return versioned(connectionEntry(t, a, e.slice(o.length), i));
	}
}
function denyOnlyApproval(e) {
	return async (t) => {
		let n = normalizeApprovalStatus(await resolveApprovalPolicy(e)(t));
		return (typeof n == `object` ? n.type : n) === `denied` ? n : `approved`;
	};
}
function failure(e, t) {
	return { issues: [{
		message: t,
		path: [...e]
	}] };
}
const SPEC$1 = {
	id: `eve.builtins`,
	label: `eve's builtins`
};
function hasSessionTasks(e) {
	let t = e.view?.().projection.view.tasks ?? {};
	return Object.keys(t).length > 0;
}
async function hasTasks(e) {
	let t = e.where.step;
	if (t === void 0) return !1;
	let n = hasSessionTasks(t);
	let r = await cachedSlot(e, SPEC$1, (e, t) => t === !0 || n ? { value: !0 } : null);
	return n || r?.value === !0;
}
const builtinsLayer = {
	...SPEC$1,
	resolveAnnouncements: async (e, t) => {
		let n = await t();
		let r = e.where.step;
		if (r === void 0 || !await hasTasks(e)) return n;
		let i = r.finalReplyOnly ? `final-reply` : `root`;
		let a = r.finalReplyOnly ? FINAL_REPLY_TASK_SYSTEM_BLOCK : TASK_SYSTEM_BLOCK;
		return {
			...n,
			"eve.tasks": {
				initial: ``,
				kind: `context.state`,
				render: () => a,
				value: i
			}
		};
	},
	resolveTools: async (e, t) => {
		let n = await t();
		let r = e.where.step;
		if (r === void 0 || !(await hasTasks(e) || sessionOffersTasks({
			ctx: e.container,
			session: r.session,
			tools: [...n.entries.values()].map(({ definition: e }) => e)
		}))) return n;
		let i = new Map([...n.entries].map(([e, t]) => [e, t.definition]));
		let a = [...withTaskTools(i)].filter(([e]) => !n.entries.has(e));
		return {
			...n,
			entries: new Map([...n.entries, ...a.map(([e, t]) => [e, { definition: t }])])
		};
	}
};
function isObject(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
const MAX_MCP_TRACE_REQUEST_BYTES = 1048576;
const MAX_MCP_TRACE_CONTEXT_BYTES = 8192;
const utf8Encoder = new TextEncoder();
const traceContextSetter = { set(e, t, n) {
	e[t] = n;
} };
function createMcpTraceFetch$1(e) {
	let t = e.fetcher ?? ((e, t) => globalThis.fetch(e, t));
	let n = e.getActiveContext ?? (() => jt$1.active());
	let r = e.injectContext ?? injectOpenTelemetryTraceContext;
	return async (i, a) => {
		let o = readJsonRpcRequest(a?.body);
		if (o === void 0) return await t(i, a);
		let s = n();
		let c = injectMcpTraceContext(o, s, r, e.filterCarrier);
		let l = o.method === `tools/call` || (o.method === `tools/list` || o.method === `events/list`) && W$1(s)?.type === `mcp`;
		l && W$1(s)?.mcp?.update(mcpRequestMetadata({
			connectionName: e.connectionName,
			message: o,
			params: isObject(o.params) ? o.params : {},
			protocolVersion: headerValue(a?.headers, `mcp-protocol-version`) ?? e.getProtocolVersion()
		}));
		let u = await t(i, c === void 0 ? a : {
			...a,
			body: JSON.stringify(c)
		});
		if (l) {
			let e = u.headers.get(`mcp-session-id`);
			e !== null && W$1(s)?.mcp?.update({ sessionId: f$1(e, 512) });
		}
		return u;
	};
}
function injectMcpTraceContext(e, t, n = injectOpenTelemetryTraceContext, r) {
	if (!withinTraceRequestLimit(JSON.stringify(e)) || e.params !== void 0 && !isObject(e.params)) return;
	let i = {};
	if (n(t, i), !withinTraceContextLimit(i)) return;
	r?.(i);
	let a = isObject(e.params) ? e.params : {};
	let o = isObject(a._meta) ? a._meta : {};
	return {
		...e,
		params: {
			...a,
			_meta: {
				...o,
				...i
			}
		}
	};
}
const noContent = () => void 0;
const MCP_SERIALIZER = {
	json: h$1,
	text: noContent,
	inputMessages: noContent,
	instructions: noContent,
	toolDefinitions: noContent,
	outputMessages: noContent,
	toolResults: noContent
};
function createMcpTracing() {
	let e = Q$1({
		tracerName: `eve.mcp`,
		mapping: eveOutputMapping()
	});
	function start(t) {
		let n = e.startSpan({
			type: `mcp`,
			operationId: `${t.connectionName}:${t.method}`,
			name: t.method === `tools/call` ? `tools/call ${t.toolName ?? `unknown`}` : t.method,
			kind: `CLIENT`,
			parent: $$1.getSpan(t.executionContext)?.spanContext(),
			attributes: {
				"agent.connection.name": t.connectionName,
				"mcp.method.name": t.method,
				"network.protocol.name": `http`,
				"network.transport": `tcp`,
				"mcp.protocol.version": t.protocolVersion,
				"gen_ai.operation.name": t.method === `tools/call` ? `execute_tool` : void 0,
				"gen_ai.tool.name": t.toolName
			}
		}, { context: t.executionContext });
		let r = N$1({
			serializer: MCP_SERIALIZER,
			...t.capture,
			write(e) {
				for (let [t, r] of Object.entries(e)) r !== void 0 && n.setAttribute(t, r);
			},
			error: n.fail
		});
		return {
			...r,
			end: n.end,
			run(i) {
				return e.run({
					type: `mcp`,
					reference: n.reference,
					capture: t.capture,
					mcp: r
				}, i, t.executionContext);
			}
		};
	}
	return {
		async list(e) {
			let t = jt$1.active();
			let n = start({
				method: e.method ?? `tools/list`,
				connectionName: e.connectionName,
				protocolVersion: e.protocolVersion,
				executionContext: t,
				capture: W$1()?.capture ?? {
					emit: !0,
					recordInputs: !1,
					recordOutputs: !1
				}
			});
			try {
				return await n.run(async () => {
					try {
						return await e.execute();
					} catch (e) {
						let t = jsonRpcErrorCode(e);
						throw t !== void 0 && n.update({ statusCode: t }), n.error(e, errorType(e, t)), e;
					}
				});
			} finally {
				n.end();
			}
		},
		async call(e) {
			let t = jt$1.active();
			let n = W$1();
			if (n?.type === `tool` && n.mcp !== void 0) return n.mcp.update({
				...e,
				method: `tools/call`
			}), await runMcpToolCall(e, void 0);
			let r = start({
				method: `tools/call`,
				connectionName: e.connectionName,
				toolName: f$1(e.toolName, 128),
				protocolVersion: e.protocolVersion,
				executionContext: t,
				capture: n?.capture ?? {
					emit: !0,
					recordInputs: !1,
					recordOutputs: !1
				}
			});
			try {
				return await r.run(() => runMcpToolCall(e, r));
			} finally {
				r.end();
			}
		}
	};
}
function runMcpToolCall(e, t) {
	return t !== void 0 && t.arguments(e.arguments), e.execute().then((e) => (isToolErrorResult(e) && W$1()?.mcp?.error(void 0, `tool_error`), t !== void 0 && t.result(e), e)).catch((e) => {
		let n = jsonRpcErrorCode(e);
		throw n !== void 0 && W$1()?.mcp?.update({ statusCode: n }), t !== void 0 && W$1()?.mcp?.error(e, errorType(e, n)), e;
	});
}
function mcpRequestMetadata(e) {
	let t = e.method ?? e.message?.method;
	let n = e.params ?? (isObject(e.message?.params) ? e.message.params : {});
	let r = e.toolName ?? (typeof n.name == `string` ? n.name : void 0);
	let i = e.message?.id;
	let a = n._meta;
	let o = e.protocolVersion ?? (isObject(a) && typeof a[`io.modelcontextprotocol/protocolVersion`] == `string` ? a[`io.modelcontextprotocol/protocolVersion`] : void 0);
	return {
		connectionName: e.connectionName,
		method: t ?? `unknown`,
		toolName: r,
		protocolVersion: o,
		requestId: typeof i == `number` || typeof i == `string` ? String(i) : void 0
	};
}
function injectOpenTelemetryTraceContext(e, t) {
	Pt$1.inject(e, t, traceContextSetter);
}
function readJsonRpcRequest(e) {
	if (typeof e == `string` && withinTraceRequestLimit(e)) try {
		let t = JSON.parse(e);
		return isObject(t) && typeof t.method == `string` ? t : void 0;
	} catch {
		return;
	}
}
function withinTraceRequestLimit(e) {
	return e.length <= MAX_MCP_TRACE_REQUEST_BYTES && utf8Encoder.encode(e).byteLength <= MAX_MCP_TRACE_REQUEST_BYTES;
}
function withinTraceContextLimit(e) {
	let t = 0;
	for (let [n, r] of Object.entries(e)) if (n.length + r.length > MAX_MCP_TRACE_CONTEXT_BYTES || (t += utf8Encoder.encode(n).byteLength + utf8Encoder.encode(r).byteLength + 2, t > MAX_MCP_TRACE_CONTEXT_BYTES)) return !1;
	return t > 0;
}
function headerValue(e, t) {
	if (e !== void 0) try {
		return new Headers(e).get(t) ?? void 0;
	} catch {
		return;
	}
}
function isToolErrorResult(e) {
	return isObject(e) && e.isError === !0;
}
function jsonRpcErrorCode(e) {
	if (!isObject(e)) return;
	let t = e.code;
	return typeof t == `number` || typeof t == `string` ? String(t) : void 0;
}
function errorType(e, t) {
	return t === void 0 ? e instanceof Error ? e.name || `Error` : void 0 : t;
}
function createMcpTraceFetch(e) {
	return createMcpTraceFetch$1({
		...e,
		filterCarrier: stripEveTraceBaggage
	});
}
function withMcpToolsListSpan(e) {
	return createMcpTracing().list(e);
}
function withMcpToolCallSpan(e) {
	return createMcpTracing().call(e);
}
function digest$1(e) {
	return createHash(`sha256`).update(canonicalJson(e)).digest(`hex`);
}
function channelSubscriptionId(e) {
	return digest$1([
		e.channelName,
		e.key,
		e.sessionId,
		e.executionPrincipal
	]);
}
function connectionSubscriptionId(e) {
	return digest$1([
		e.sessionId,
		e.instanceId ?? null,
		e.connectionName,
		e.owner,
		e.executionPrincipal,
		e.event,
		e.arguments
	]);
}
function channelEventKey(e, t) {
	return digest$1([e, t]);
}
function openIdempotencyKey(e, t) {
	return digest$1([e, t]);
}
function deliveryIdempotencyKey(e, t) {
	return `eve:subscription:${digest$1([e, t])}`;
}
const SESSION_KEY_SOURCE = {
	kind: `session`,
	name: `session`
};
function heldByCaller(e, t) {
	return e.executionPrincipal === t.executionPrincipal && (e.executionPrincipal !== "anonymous" || e.sessionId === t.sessionId);
}
function joinAckNamespace(e) {
	return `eve.subscription.join.${e}`;
}
function subscriptionHookToken(e) {
	return `eve:subscription:${e}`;
}
function subscriptionKeyHookToken(e, t) {
	return `eve:subscription-key:${e.kind}:${encodeURIComponent(e.name)}:${encodeURIComponent(t)}`;
}
function sourceRef(e) {
	return {
		kind: e.kind,
		name: e.name
	};
}
const SUBSCRIBE_PREFIX = `events_subscribe_`;
function eventFilterNames(e) {
	return [`${SUBSCRIBE_PREFIX}${e}`, `${SUBSCRIBE_PREFIX}${createHash(`sha256`).update(e).digest(`hex`).slice(0, 24)}`];
}
function toolFilterMayOfferEvents(e) {
	return e === void 0 || !(`allow` in e) || e.allow.some((e) => e.startsWith(SUBSCRIBE_PREFIX));
}
const SUBSCRIBE_INPUT_SCHEMA = defineJsonSchema({
	type: `object`,
	additionalProperties: !1,
	required: [
		`event`,
		`arguments`,
		`ttlMs`
	],
	properties: {
		event: { type: `string` },
		arguments: { type: `object` },
		ttlMs: {
			type: [`integer`, `null`],
			minimum: 12e4,
			maximum: 31536e6
		}
	}
});
var ConnectionEventActions = class {
	connection;
	events;
	headers;
	transportFetch;
	constructor(e, t, n, r) {
		this.connection = e, this.events = t, this.headers = n, this.transportFetch = r;
	}
	scope(e) {
		let t = contextStorage.getStore();
		if (t === void 0) throw Error(`Event subscriptions require an active eve session.`);
		if (t.get(SessionAgentKey)?.nodeId !== void 0) throw Error(`Experimental event subscriptions currently require a root-agent connection.`);
		let { authorization: n, backend: r, connector: i } = this.events;
		let a = resolveConnectionPrincipal(this.connection.connectionName, n, t);
		e?.hold !== !1 && holdCallerIdentity(this.connection.connectionName, t);
		let o = t.require(SessionIdKey);
		let s = principalKey(a);
		let c = principalOf$1(t.get(AuthKey));
		return {
			ctx: t,
			principal: a,
			sessionId: o,
			owner: s,
			executionPrincipal: c,
			caller: {
				connectionName: this.connection.connectionName,
				instanceId: this.connection.instanceId,
				connector: i,
				principalKey: s,
				executionPrincipal: c
			},
			backend: r,
			connector: i
		};
	}
	async withClient(e, t) {
		this.scope(t);
		let n;
		let r = {
			transport: {
				type: `http`,
				fetch: createMcpTraceFetch({
					connectionName: this.connection.connectionName,
					fetcher: this.transportFetch,
					getProtocolVersion: () => n?.initializeResult?.protocolVersion
				}),
				url: this.connection.url,
				headers: await this.headers()
			},
			protocolVersionDiscovery: this.connection.protocolVersionDiscovery
		};
		let { createMCPClient: i } = await import("./_14.mjs");
		n = await i(r);
		try {
			return await e(n.experimental_events);
		} finally {
			await n.close();
		}
	}
	async catalog(e) {
		let t = [];
		let n = /* @__PURE__ */ new Set();
		let r;
		let i = 0;
		for (let a = 0; a < 20; a++) {
			let a = await withConnectionEventSpan({
				ctx: this.scope({ hold: !1 }).ctx,
				connectionName: this.connection.connectionName,
				operation: `catalog`
			}, () => createMcpTracing().list({
				connectionName: this.connection.connectionName,
				method: `events/list`,
				execute: () => e.list({
					params: { cursor: r },
					options: { timeout: this.connection.listingTimeoutMs ?? 15e3 }
				})
			}));
			if (i += a.events.length, i > 1e3) throw Error(`MCP event catalog exceeds the 1000-event limit.`);
			if (t.push(...a.events.filter((e) => e.delivery.includes(`webhook`) && passesToolFilter(eventFilterNames(e.name), this.connection.tools))), r = a.nextCursor ?? void 0, r === void 0) return t;
			if (n.has(r)) throw Error(`MCP event catalog returned a repeated cursor.`);
			n.add(r);
		}
		throw Error(`MCP event catalog exceeds the 20-page limit.`);
	}
	async getEvents() {
		return this.withClient(async (e) => (await this.catalog(e)).map((e) => ({
			name: e.name,
			description: e.description ?? ``,
			inputSchema: defineJsonSchema(objectSchema(e.inputSchema))
		})), { hold: !1 });
	}
	async execute(e, t, n) {
		let r = parseJsonObject(t);
		let { ctx: i, sessionId: a, owner: o, executionPrincipal: s, caller: c } = this.scope();
		let l = installedDurableHost()?.subscriptions ?? globalThis[Symbol.for(`eve.in-process-subscriptions`)];
		if (l === void 0) throw Error(`Subscriptions are not supported on this host. Run from a deployed agent.`);
		if (e === `events_unsubscribe`) {
			if (typeof r.id != `string`) throw Error(`id must be a subscription id.`);
			let e = r.id;
			let t = await l.find(e);
			if (t === void 0 || !heldBy(t.binding, c, a) || !await l.retire(e)) throw Error(`Unknown subscription for this caller and account.`);
			return {
				id: e,
				status: `stopping`
			};
		}
		if (e !== `events_subscribe`) throw Error(`Unknown event action "${e}".`);
		return this.withClient(async (e) => {
			let t = await SUBSCRIBE_INPUT_SCHEMA[`~standard`].validate(r);
			if (t.issues !== void 0) throw Error(`Invalid subscription input: ${t.issues.map(({ message: e }) => e).join(`; `)}`);
			let { event: u, arguments: d, ttlMs: f } = t.value;
			let p = await this.catalog(e);
			let m = p.find((e) => e.name === u);
			if (m === void 0) throw Error(unknownEventMessage(this.connection.connectionName, u, p.map((e) => ({
				name: e.name,
				description: e.description ?? ``
			}))));
			let h = await toInputSchema(objectSchema(m.inputSchema))[`~standard`].validate(parseJsonObject(d));
			if (h.issues !== void 0) throw Error(`Event arguments do not match the authorized catalog schema.`);
			let g = parseJsonObject(h.value);
			let _ = connectionSubscriptionId({
				sessionId: a,
				instanceId: this.connection.instanceId,
				connectionName: this.connection.connectionName,
				owner: o,
				executionPrincipal: s,
				event: m.name,
				arguments: g
			});
			let v = {
				id: _,
				source: {
					kind: `connection`,
					name: c.connectionName,
					instanceId: c.instanceId,
					connector: c.connector,
					principalKey: c.principalKey,
					request: {
						name: m.name,
						arguments: structuredClone(g),
						ttlMs: f,
						context: { eve: {
							version: 1,
							sessionId: a,
							bindingId: _
						} }
					}
				},
				sessionId: a,
				executionPrincipal: s,
				auth: structuredClone(i.get(AuthKey) ?? null),
				traceSeed: i.get(SessionTraceSeedKey)
			};
			let y = await l.start(v, requireCompiledBundle(i), n.abortSignal);
			return y?.upstream === void 0 ? pendingResult(v) : subscriptionResult(_, y.upstream);
		});
	}
};
function objectSchema(e) {
	return e === void 0 ? { type: `object` } : typeof e == `boolean` ? { allOf: [e] } : parseJsonObject(e);
}
function unknownEventMessage(e, t, n) {
	let r = closestNames(t, n);
	return `Connection "${e}" emits no event named "${t}".${r.length > 0 ? ` Closest events: ${r.join(`, `)}.` : ``} Find its events with eve__search({ query: "subscriptions__${e}__" }).`;
}
function subscriptionResult(e, t) {
	return {
		...t,
		id: e,
		subscriptionId: t.id
	};
}
function pendingResult(e) {
	let { name: t, arguments: n } = e.source.request;
	return {
		id: e.id,
		name: t,
		arguments: n,
		status: `pending`
	};
}
function heldBy(e, t, n) {
	let { source: r } = e;
	return r.kind === `connection` && r.name === t.connectionName && r.instanceId === t.instanceId && r.connector === t.connector && r.principalKey === t.principalKey && heldByCaller(e, {
		executionPrincipal: t.executionPrincipal,
		sessionId: n
	});
}
async function readEventCatalog(e) {
	return typeof e == `function` ? await e() : e;
}
function closestEventsHint(e, t) {
	let n = closestNames(e, t);
	return n.length > 0 ? ` Closest events: ${n.join(`, `)}.` : ``;
}
async function checkEventInput(e, t) {
	let n = await toInputSchema(e.inputSchema)[`~standard`].validate(t);
	if (n.issues !== void 0) throw Error(`Subscription input does not match the schema of "${e.name}": ${n.issues.map(({ message: e }) => e).join(`; `)}`);
	return parseJsonObject(n.value);
}
function ttlSchema() {
	return {
		type: [`integer`, `null`],
		minimum: 12e4,
		maximum: 31536e6,
		description: `How long to keep the subscription active, in milliseconds (120000 for 2 minutes up to 31536000000 for 365 days), or null until stopped.`
	};
}
function stopSubscriptionEntry(e) {
	return {
		name: "eve__subscription_stop",
		description: `Stop an active subscription by ID so future events are not delivered.`,
		approval: e.approval((e) => connectionOfSubscription(isObject$1(e) ? e.id : void 0), ({ input: e }) => `Stop subscription ${JSON.stringify(e.id)}?`, (e) => String(isObject$1(e) ? e.id : ``)),
		agentApprovalIncluded: !0,
		frameworkTool: !0,
		inputSchema: idSchema(),
		label: { start: () => `Stop subscription` },
		rootOnly: !0,
		execute: (t, n) => stopSubscription(t.id, n, e)
	};
}
async function connectionOfSubscription(e) {
	if (typeof e != `string`) return;
	let t = await (installedDurableHost()?.subscriptions ?? globalThis[Symbol.for(`eve.in-process-subscriptions`)])?.find(e);
	return t?.binding.source.kind === `connection` ? t.binding.source.name : void 0;
}
function offeredSubscriptions(e) {
	let t = /* @__PURE__ */ new Set();
	let n = [];
	for (let r of e) {
		if (r.definition?.onEvent === void 0 || t.has(r.name)) continue;
		let e = r.definition?.catalog;
		if (e === void 0) throw Error(`Channel "${r.name}" defines onEvent without catalog.`);
		t.add(r.name), n.push({
			channelName: r.name,
			catalog: e,
			onSubscribe: r.definition?.onSubscribe
		});
	}
	return n;
}
function idSchema() {
	return defineJsonSchema({
		type: `object`,
		properties: { id: { type: `string` } },
		required: [`id`],
		additionalProperties: !1
	});
}
function owners() {
	let e = installedDurableHost()?.subscriptions ?? globalThis[Symbol.for(`eve.in-process-subscriptions`)];
	if (e === void 0) throw Error(`Subscriptions are not supported on this host. Run from a deployed agent.`);
	return e;
}
function scope() {
	let e = contextStorage.getStore();
	if (e === void 0) throw Error(`Subscriptions require an active eve session.`);
	if (e.get(SessionAgentKey)?.nodeId !== void 0) throw Error(`Subscriptions currently require a root-agent session.`);
	if (steeredModelCall(e)) throw Error(turnSteeredMessage(`channel subscriptions`));
	let t = e.get(AuthKey) ?? null;
	return {
		ctx: e,
		auth: t,
		sessionId: e.require(SessionIdKey),
		executionPrincipal: principalOf$1(t)
	};
}
async function subscribeToChannel(e, t, n) {
	let { ctx: r, auth: i, sessionId: a, executionPrincipal: o } = scope();
	let s = owners();
	let { source: c, event: l, input: u } = t;
	let d = e.find((e) => e.channelName === c);
	if (d === void 0) throw Error(`Channel "${c}" offers no subscriptions.`);
	let { catalog: f, onSubscribe: p } = d;
	let m = await readEventCatalog(f);
	let h = m.find((e) => e.name === l);
	if (h === void 0) throw Error(`Channel "${c}" emits no event named "${l}".${closestEventsHint(l, m)} Find its events with eve__search({ query: "subscriptions__${c}__" }).`);
	let checked = (e) => checkEventInput(h, e);
	let g = await checked(u);
	if (p !== void 0) {
		let e = await p({
			auth: i,
			sessionId: a,
			subscription: {
				channelName: c,
				event: l,
				input: structuredClone(g)
			}
		});
		e !== void 0 && (g = await checked(e.input));
	}
	let _ = channelEventKey(l, g);
	let v = {
		id: channelSubscriptionId({
			channelName: c,
			key: _,
			sessionId: a,
			executionPrincipal: o
		}),
		source: {
			kind: `channel`,
			name: c,
			event: l,
			key: _,
			input: structuredClone(g),
			ttlMs: t.ttlMs
		},
		sessionId: a,
		executionPrincipal: o,
		auth: structuredClone(i),
		traceSeed: r.get(SessionTraceSeedKey)
	};
	let y = await s.start(v, requireCompiledBundle(r), n);
	return y === void 0 ? pending(v) : active(v, y);
}
async function stopSubscription(e, t, n) {
	let r = await owners().find(e);
	if (r === void 0) throw unknownSubscription();
	let { binding: i } = r;
	if (i.source.kind === `connection`) return n.run(i.source.name, "events_unsubscribe", { id: i.id }, t);
	if (ownedByCaller(i), !await owners().retire(e)) throw unknownSubscription();
	return {
		id: e,
		status: `stopping`
	};
}
function ownedByCaller(e) {
	if (!heldByCaller(e, scope())) throw unknownSubscription();
}
function unknownSubscription() {
	return Error(`Unknown subscription for this caller.`);
}
function channelOf(e) {
	if (e.source.kind !== `channel`) throw unknownSubscription();
	return e.source;
}
function active(e, t) {
	let { name: n, event: r, input: i } = channelOf(e);
	return {
		id: e.id,
		source: n,
		event: r,
		input: i,
		status: `active`,
		expiresAt: t.expiresAt
	};
}
function pending(e) {
	let { name: t, event: n, input: r } = channelOf(e);
	return {
		id: e.id,
		source: t,
		event: n,
		input: r,
		status: `pending`
	};
}
function searchDescription({ connections: e, skills: t, subscriptions: n, tools: r }) {
	return [
		`Search your own catalog for tools, agents, skills, and connected services that aren't in your tool list. Use it when nothing in your tool list fits the request; it doesn't search the web.`,
		r ? `A result with \`tool\` has the exact name, description, and TypeScript signature: call it with eve__tool({ name, input }).` : void 0,
		t ? `A result with \`skill\` has the name and description: load it with eve__skill({ name }).` : void 0,
		n ? `A result with \`event\` is an event you can subscribe to: it has the \`source\`, the exact event name, and the signature of the eve__subscribe call. Find them with the prefix "subscriptions__<source>__" or with words such as "github check suite".` : void 0,
		"`searched` counts the entries the query covered, and `remaining` counts the matches past `limit`: when `remaining` is 0, nothing else the query covered matched. Connections under `unavailable` weren't searched.",
		`When you already know a name or connection, from the catalog listing, an earlier result, or an error, search it directly: the exact name, or "<connection>__", which is faster and returns only that connection's tools.`,
		e ? `A connection that needs sign-in appears as a tool named after the connection: calling it with eve__tool({ name }) asks the user to sign in. \`searched\` counts its tools only after sign-in.` : void 0
	].filter((e) => e !== void 0).join(` `);
}
const SEARCH_INPUT_SCHEMA = toInputSchema({
	type: `object`,
	properties: {
		query: {
			type: `string`,
			minLength: 1,
			description: `Words describing the capability, such as 'list open issues'; an exact name; or a namespace prefix such as 'linear__', which searches only that connection's tools.`
		},
		limit: {
			type: `integer`,
			minimum: 1,
			maximum: 50,
			description: `Maximum results, best matches first. Defaults to 10.`
		}
	},
	required: [`query`],
	additionalProperties: !1
});
const SEARCH_LABEL = {
	start: (e) => `Search tools${labelQuery(e)}`,
	complete: (e, t) => {
		let { results: n, unavailable: r = [] } = t;
		let i = `Searched tools${labelQuery(e)}, found ${n.length === 0 ? `nothing` : String(n.length)}`;
		if (n.length > 0 || r.length === 0) return i;
		let a = r.length === 1 ? `connection` : `connections`;
		return `${i}; ${String(r.length)} ${a} unavailable`;
	}
};
function labelQuery(e) {
	let t = e.query?.trim();
	return t ? ` for “${t}”` : ``;
}
function createSearchTool(e) {
	return {
		description: searchDescription(e.reach),
		execute: (t) => search(e, t),
		frameworkTool: !0,
		inputSchema: SEARCH_INPUT_SCHEMA,
		label: SEARCH_LABEL,
		name: "eve__search"
	};
}
async function search(e, t) {
	let n = t.query ?? ``;
	if (isEmptyQuery(n)) throw Error(`eve__search needs at least one word in query, such as a capability ("list open issues") or a name or connection prefix ("linear__").`);
	let r = parseNamespace(n);
	let inScope = (e) => r === void 0 || inNamespace(e, r);
	let i = await Promise.all(e.subscriptions.channels.filter(({ channelName: e }) => r === void 0 || mayOwnNamespace(subscriptionName(e), r)).map(searchChannelEvents));
	let a = [
		...e.deferred.map((t) => entryCandidate(t, e.describe)),
		...e.skills.map(skillCandidate),
		...i.flatMap((e) => `candidates` in e ? e.candidates : [])
	].filter((e) => inScope(e.fullName));
	let o = [];
	let reportUnavailable = (e) => {
		o.some(({ connection: t }) => t === e.connection) || o.push(e);
	};
	for (let e of i) `unavailable` in e && reportUnavailable(e.unavailable);
	let { registry: s } = e;
	let c = new Set(e.connections.map(({ connectionName: e }) => e));
	let l = s === void 0 ? [] : s.getConnections().filter(({ connectionName: e }) => c.has(e));
	if (s !== void 0) {
		let e = l.filter(({ connectionName: e }) => r === void 0 || mayOwnNamespace(e, r));
		let t = await Promise.all(e.map((e) => searchConnection(s, e)));
		for (let e of t) `unavailable` in e ? reportUnavailable(e.unavailable) : a.push(...e.candidates.filter((e) => inScope(e.fullName)));
	}
	if (s !== void 0) {
		let t = e.subscriptions.connections.filter(({ connectionName: e }) => r === void 0 || mayOwnNamespace(subscriptionName(e), r));
		let n = await Promise.all(t.map((e) => searchConnectionEvents(s, e)));
		for (let e of n) if (`unavailable` in e) reportUnavailable(e.unavailable);
		else {
			let t = new Set(a.map(({ fullName: e }) => e));
			a.push(...e.candidates.filter((n) => !t.has(n.fullName) && (e.signIn === n || inScope(n.fullName))));
		}
	}
	if (r !== void 0 && a.length === 0 && o.length === 0) throw Error(unknownNamespaceMessage(r, l, e.subscriptions));
	let u = clampInteger(t.limit, 1, 50, 10);
	let d = rankCandidates(n, a);
	let f = d.slice(0, u).map((e) => e.result());
	let p = {
		results: f,
		remaining: d.length - f.length,
		searched: a.length
	};
	return o.length > 0 ? {
		...p,
		unavailable: o
	} : p;
}
function parseNamespace(e) {
	let t = (e.trim().split(/\s+/u)[0] ?? ``).replace(/^[^A-Za-z0-9_-]+/u, ``);
	let n = t.slice(0, Math.max(0, t.lastIndexOf(`__`))).replace(/_+$/u, ``);
	return n === `` ? void 0 : n;
}
function inNamespace(e, t) {
	return e === t || e.startsWith(`${t}__`);
}
function mayOwnNamespace(e, t) {
	return inNamespace(e, t) || t.startsWith(`${e}__`);
}
function unknownNamespaceMessage(e, t, n) {
	if (t.some(({ connectionName: t }) => t === e)) return `Connection "${e}" has no tools.`;
	let r = [...n.channels.map(({ channelName: e }) => ({
		description: ``,
		name: e
	})), ...n.connections.map(({ connectionName: e, description: t }) => ({
		description: t,
		name: e
	}))].map(({ description: e, name: t }) => ({
		description: e,
		name: subscriptionName(t)
	}));
	if (r.some(({ name: t }) => t === e)) return `Subscription source "${e.slice(SUBSCRIPTION_PREFIX.length)}" has no events.`;
	let i = closestNames(e, t.map(({ connectionName: e, description: t }) => ({
		description: t,
		name: e
	})));
	let a = closestNames(e, r);
	let o = [...i.length > 0 ? [`Closest connections: ${i.join(`, `)}.`] : [], ...a.length > 0 ? [`Closest subscription sources: ${a.join(`, `)}.`] : []];
	return `No entries are named "${e}__…". ${o.length > 0 ? o.join(` `) : `Find names in the catalog listing or your tool list, or call eve__search with plain words.`}`;
}
async function searchConnection(e, t) {
	let n = t.connectionName;
	let r;
	try {
		r = await listConnectionTools(t, await completeConnectionSignIn(e, t));
	} catch (e) {
		return { unavailable: {
			connection: n,
			error: listingFailureMessage(n, e)
		} };
	}
	return `failure` in r ? { unavailable: {
		connection: n,
		error: r.failure
	} } : `authorization` in r ? { candidates: [signInCandidate(e, t)] } : { candidates: r.tools.map((e) => toolCandidate(t, e)) };
}
async function searchChannelEvents({ channelName: e, catalog: t }) {
	try {
		return { candidates: (await withListingDeadline(e, `events`, () => readEventCatalog(t))).map((t) => subscriptionCandidate(e, `channel`, t)) };
	} catch (t) {
		return { unavailable: {
			connection: e,
			error: t instanceof ListingTimeoutError ? t.message : `Failed to list the events of channel "${e}": ${toErrorMessage(t)}`
		} };
	}
}
async function searchConnectionEvents(e, t) {
	let n = t.connectionName;
	let r;
	try {
		r = await completeConnectionSignIn(e, t);
		let i = e.getClient(n).eventActions;
		return { candidates: (i === void 0 ? [] : await withListingDeadline(n, `events`, () => i.getEvents(), t.listingTimeoutMs)).map((e) => subscriptionCandidate(n, `connection`, e)) };
	} catch (i) {
		if (r !== void 0 && isConnectionAuthorizationRequiredError(i)) {
			let a = authorizationRequired(n, r, i);
			if (`failure` in a) return { unavailable: {
				connection: n,
				error: a.failure
			} };
			let o = signInCandidate(e, t);
			return {
				candidates: [o],
				signIn: o
			};
		}
		return { unavailable: {
			connection: n,
			error: listingFailureMessage(n, i)
		} };
	}
}
const SUBSCRIPTION_PREFIX = `subscriptions__`;
function subscriptionName(e) {
	return `${SUBSCRIPTION_PREFIX}${e}`;
}
function subscriptionCandidate(e, t, n) {
	let r = n.description === `` ? `A ${t} event of ${e}.` : n.description;
	let i = serializeInputSchema(n.inputSchema);
	return {
		connection: {
			description: `Events from the ${e} ${t}.`,
			name: e
		},
		description: r,
		inputSchema: i,
		name: n.name,
		result: () => ({
			description: r,
			event: n.name,
			signature: renderToolSignature({
				name: "eve__subscribe",
				inputSchema: {
					type: `object`,
					additionalProperties: !1,
					required: [
						`source`,
						`event`,
						`input`,
						`ttlMs`
					],
					properties: {
						source: { const: e },
						event: { const: n.name },
						input: i,
						ttlMs: { type: [`integer`, `null`] }
					}
				}
			}),
			source: e
		}),
		fullName: `${subscriptionName(e)}__${n.name}`
	};
}
function entryCandidate(e, t) {
	let n = serializeInputSchema(e.inputSchema);
	let r = t(e);
	return {
		description: r,
		inputSchema: n,
		name: e.name,
		result: () => ({
			description: r,
			signature: entrySignature(e, n),
			tool: e.name
		}),
		fullName: e.name
	};
}
function skillCandidate({ description: e, name: t, path: n }) {
	return {
		description: e,
		fullName: t,
		name: t,
		result: () => ({
			description: e,
			path: n,
			skill: t
		})
	};
}
function toolCandidate(e, t) {
	let n = connectionToolName(e.connectionName, t.name);
	return {
		connection: {
			description: e.description,
			name: e.connectionName
		},
		description: t.description,
		inputSchema: t.inputSchema,
		name: t.name,
		result: () => ({
			description: t.description,
			signature: connectionToolSignature(e, t),
			tool: n
		}),
		fullName: n
	};
}
function signInCandidate(e, t) {
	let n = connectionSignInEntry(e, t);
	return {
		description: t.description,
		name: t.connectionName,
		result: () => ({
			description: n.description,
			signature: entrySignature(n),
			tool: n.name
		}),
		fullName: n.name
	};
}
function clampInteger(e, t, n, r) {
	return typeof e != `number` || !Number.isFinite(e) ? r : Math.min(n, Math.max(t, Math.trunc(e)));
}
function subscriptionSources(e) {
	return e.subagent ? {
		channels: [],
		connections: []
	} : {
		channels: offeredSubscriptions(e.channels),
		connections: e.connections.filter((e) => e.experimental_events !== void 0 && toolFilterMayOfferEvents(e.tools))
	};
}
function subscriptionTools(e) {
	let { channels: t, connections: n } = subscriptionSources(e);
	if (t.length === 0 && n.length === 0) return /* @__PURE__ */ new Map();
	let r = new Set(t.map(({ channelName: e }) => e));
	let i = new Set(n.map(({ connectionName: e }) => e));
	let a = connectionGate(e);
	let o = {
		name: "eve__subscribe",
		description: subscribeDescription(),
		approval: a.approval((e) => {
			let t = isObject$1(e) ? e.source : void 0;
			return typeof t == `string` && i.has(t) ? t : void 0;
		}, (e) => {
			let t = typeof e.input.source == `string` ? e.input.source : void 0;
			return (i.has(t ?? ``) ? a.authoredPrompt(t) : void 0)?.(e) ?? defaultSubscribePrompt(e.input);
		}, (e) => String(isObject$1(e) ? e.event : ``)),
		agentApprovalIncluded: !0,
		frameworkTool: !0,
		rootOnly: !0,
		inputSchema: defineJsonSchema({
			type: `object`,
			additionalProperties: !1,
			required: [
				`source`,
				`event`,
				`input`,
				`ttlMs`
			],
			properties: {
				source: {
					type: `string`,
					description: `The channel or connection that emits the event, as eve__search returns it.`
				},
				event: {
					type: `string`,
					description: `The event's exact name, as eve__search returns it.`
				},
				input: {
					type: `object`,
					description: `The event's input, matching the signature eve__search returns.`
				},
				ttlMs: ttlSchema()
			}
		}),
		label: { start: () => `Subscribe` },
		execute: (e, n) => {
			if (r.has(e.source)) return subscribeToChannel(t, e, n.abortSignal);
			if (i.has(e.source)) return a.run(e.source, "events_subscribe", {
				event: e.event,
				arguments: e.input,
				ttlMs: e.ttlMs
			}, n);
			throw Error(`Unknown subscription source "${e.source}". Find sources and their events with eve__search.`);
		}
	};
	return new Map([o, stopSubscriptionEntry(a)].map((e) => [e.name, { definition: e }]));
}
function defaultSubscribePrompt(e) {
	let t = typeof e.ttlMs == `number` ? `for ${formatDuration(e.ttlMs)}` : `until stopped`;
	return `Subscribe to ${JSON.stringify(e.event)} events from ${JSON.stringify(e.source)} ${t}, with input ${JSON.stringify(e.input)}?`;
}
function connectionGate(e) {
	let { agentApproval: t } = e;
	let approvalOf = (n) => {
		let r = e.connections.find(({ connectionName: e }) => e === n);
		return r === void 0 || e.registry === void 0 ? void 0 : connectionEventActionApproval(r, t);
	};
	let gated = async (e) => approvalOf(await e());
	return {
		authoredPrompt: (e) => {
			let t = approvalOf(e);
			return typeof t == `object` ? t.prompt : void 0;
		},
		approval: (e, n, r) => ({
			prompt: n,
			request: async (n) => {
				let i = await e(n.toolInput);
				let a = approvalOf(i);
				return a === void 0 ? t === void 0 ? void 0 : t(n) : resolveApprovalPolicy(a)(scopeApprovalEvaluation(n, JSON.stringify([i, r(n.toolInput)])));
			},
			response: async (t) => {
				let n = await gated(() => e(t.request.toolInput));
				return typeof n == `object` && n.response !== void 0 ? n.response(t) : requesterOnlyResponse(t);
			}
		}),
		run: (n, r, i, a) => {
			let o = e.connections.find((e) => e.connectionName === n);
			if (o === void 0 || e.registry === void 0) throw Error(`Unknown subscription for this caller.`);
			return runConnectionEventAction(e.registry, o, r, i, a, t);
		}
	};
}
function subscribeDescription() {
	return [
		"Subscribe to future events from a channel or an MCP connection for `ttlMs` milliseconds, or pass `null` to keep the subscription until stopped.",
		`Find the source, the event name and the event's \`input\` with eve__search first, for example { query: "subscriptions__<source>__" } or words such as "check suite"; an event the source does not emit is rejected with the closest names.`,
		`Channel events arrive in this conversation as queued messages after the current turn.`,
		`Subscribing again from this session with the same source, event, and input returns the existing subscription.`
	].join(` `);
}
const CALL_TOOL_DESCRIPTION = `Call a tool that isn't in your tool list by its exact name from eve__search, with \`input\` matching its signature.`;
const SEARCHABLE_SKILL_DESCRIPTION = `Load a skill's instructions when the request clearly matches a listed skill or one eve__search found, or the user asks for it, then follow them.`;
function programInputIssue(e, t, n) {
	return isConnectionTool(t.name, e.connections) ? n : `${n}\nSignature: ${entrySignature(t)}`;
}
async function programSearch(e, t) {
	let n = [...e.skills.values()].filter((e) => e.deferred);
	return await createSearchTool({
		connections: e.connections,
		deferred: [...e.deferred.values()],
		describe: e.describe,
		reach: {
			connections: e.connections.length > 0,
			skills: n.length > 0,
			subscriptions: !1,
			tools: e.connections.length > 0 || e.deferred.size > 0
		},
		registry: e.registry,
		skills: n,
		subscriptions: {
			channels: [],
			connections: []
		}
	}).execute(t ?? {}, void 0);
}
function catalogReach(e) {
	let t = [...e.skills.values()];
	let n = e.connections.length > 0;
	let r = subscriptionSources(e);
	return {
		connections: n,
		searchableSkills: t.some((e) => e.deferred),
		skills: t.length > 0,
		subscriptions: r.channels.length > 0 || r.connections.length > 0,
		tools: n || e.deferred.size > 0
	};
}
function catalogTools(e, t, n) {
	let r = t.tools || t.searchableSkills || t.subscriptions;
	let i = subscriptionTools(e);
	let a = /* @__PURE__ */ new Set([
		...i.keys(),
		...r ? ["eve__search"] : [],
		...t.tools ? ["eve__tool"] : [],
		...t.skills ? ["eve__skill"] : []
	]);
	let o = /* @__PURE__ */ new Map();
	r && o.set("eve__search", {
		announcements: n.catalog,
		definition: createSearchTool({
			connections: e.connections,
			deferred: [...e.deferred.values()],
			describe: e.describe,
			reach: {
				connections: t.connections,
				skills: t.searchableSkills,
				subscriptions: t.subscriptions,
				tools: t.tools
			},
			registry: e.registry,
			skills: [...e.skills.values()].filter((e) => e.deferred),
			subscriptions: subscriptionSources(e)
		})
	}), t.tools && o.set("eve__tool", callRoute(e, a, t));
	for (let [e, t] of i) o.set(e, t);
	return t.skills && o.set("eve__skill", {
		...skillRoute(e, a, t),
		announcements: n.skills
	}), o;
}
function routeEntry(e, t, n) {
	return {
		definition: {
			description: t,
			frameworkTool: !0,
			inputSchema: defineJsonSchema(n.inputSchema),
			name: e
		},
		route: n
	};
}
function callRoute(e, t, n) {
	return routeEntry("eve__tool", n.connections ? `${CALL_TOOL_DESCRIPTION} Prefer connected services over web search or general knowledge when a request relates to them.` : CALL_TOOL_DESCRIPTION, {
		explain: (t, n) => isConnectionTool(t.name, e.connections) ? n : [...n, { message: `Signature: ${entrySignature(t)}` }],
		inputSchema: {
			type: `object`,
			properties: {
				name: {
					type: `string`,
					description: `The tool's exact name, as eve__search returns it.`
				},
				input: {
					type: `object`,
					description: `Arguments matching the tool's signature. Defaults to {}.`
				}
			},
			required: [`name`],
			additionalProperties: !1
		},
		target: (n) => {
			let r = targetName(n);
			if (r === void 0) return miss(`Name the tool to call.`);
			if (t.has(r)) return miss(`"${r}" is in your tool list; call it directly.`);
			let i = e.get(r);
			return i === void 0 ? miss(unknownEntryMessage(r, e)) : callableByName(i) ? {
				at: `input`,
				input: n.input ?? {},
				name: r
			} : miss(`"${r}" is in your tool list; call it directly.`);
		}
	});
}
function skillRoute(e, t, n) {
	let r = n.searchableSkills;
	return routeEntry("eve__skill", r ? SEARCHABLE_SKILL_DESCRIPTION : `Load a skill's instructions when the request clearly matches one of your listed skills or the user asks for it, then follow them.`, {
		inputSchema: {
			type: `object`,
			properties: { name: {
				type: `string`,
				description: r ? `The skill's name, from your listed skills or eve__search.` : `The skill's name, from your listed skills.`
			} },
			required: [`name`],
			additionalProperties: !1
		},
		target: (n) => {
			let i = targetName(n);
			if (i === void 0) return miss(`Name the skill to load.`);
			if (e.skills.has(i)) return {
				input: { name: i },
				name: "eve:load-skill"
			};
			let a = e.connections.map((e) => e.connectionName);
			if (t.has(i)) return miss(`"${i}" is a tool in your tool list, not a skill; call it directly.`);
			let o = a.includes(i) ? void 0 : e.get(i);
			return miss(o === void 0 ? unknownSkillMessage(i, e.skills, a, r) : o.deferred === !0 ? `"${i}" is a tool, not a skill; call it with eve__tool({ name: "${i}" }).` : `"${i}" is a tool in your tool list, not a skill; call it directly.`);
		}
	});
}
function targetName(e) {
	return isObject$1(e) && typeof e.name == `string` ? e.name : void 0;
}
function miss(e) {
	return {
		issue: e,
		path: `name`
	};
}
function isConnectionTool(e, t) {
	return t.some(({ connectionName: t }) => e.startsWith(connectionToolName(t, ``)));
}
const ANNOUNCEMENT_KEY = `dynamic-tools`;
function dynamicToolAnnouncements(e, t) {
	let n = t?.[ANNOUNCEMENT_KEY];
	let r = [...new Set(e)].sort(compareCodeUnits);
	if (r.length === 0 && n !== void 0) return {};
	let i = /* @__PURE__ */ new Set([...recordedNames(n), ...r]);
	return { [ANNOUNCEMENT_KEY]: {
		value: JSON.stringify([...i].sort(compareCodeUnits)),
		render: (e) => {
			if (e === void 0) return;
			let t = new Set(recordedNames(e));
			let n = r.filter((e) => !t.has(e));
			return n.length === 0 ? void 0 : renderAdded(n);
		}
	} };
}
function renderAdded(e) {
	let t = e.slice(0, 20);
	let n = e.length - t.length;
	return `New in your catalog: ${(n > 0 ? [...t, `and ${n} more`] : t).join(`, `)}. Search an exact name with eve__search for its description and signature.`;
}
function recordedNames(e) {
	if (e === void 0) return [];
	try {
		let t = JSON.parse(e);
		return Array.isArray(t) ? t.filter((e) => typeof e == `string`) : [];
	} catch {
		return [];
	}
}
function catalogAnnouncements(e) {
	let t = listCatalog(e);
	let n = reachableNames(e);
	let r = programToolName(e);
	return { catalog: {
		initial: EMPTY_LISTING,
		value: JSON.stringify(t),
		render: (e) => renderCatalogAnnouncement(parseListing(e), t, n, r)
	} };
}
function programToolName(e) {
	return [...e.entries.entries()].filter(([, e]) => e.workflowProgram?.tools === !0).map(([e]) => e).sort(compareCodeUnits)[0];
}
function listCatalog(e) {
	let t = [...e.deferred.values()];
	let n = [];
	t.some((e) => !isAgentTool(e)) && n.push(`tools`), t.some(isAgentTool) && n.push(`agents`), [...e.skills.values()].some(({ deferred: e }) => e) && n.push(`skills`);
	let r = capped([...namespaceCounts(e)].sort(([e, t], [n, r]) => r - t || compareCodeUnits(e, n)).map(([e]) => e), 20);
	let i = e.connections.map(({ connectionName: e, description: t }) => ({
		description: t,
		name: e
	})).sort((e, t) => compareCodeUnits(e.name, t.name));
	let a = subscriptionSources(e);
	let o = [...a.channels.map(({ channelName: e }) => e), ...a.connections.map(({ connectionName: e }) => e)].sort(compareCodeUnits);
	return {
		connections: capped(i, 20),
		hasUnnamespacedEntries: deferredNames(e).some((e) => namespaceOf(e) === ``) ? !0 : void 0,
		kinds: n,
		namespaces: {
			...r,
			items: [...r.items].sort(compareCodeUnits)
		},
		subscriptions: o.length > 0 ? capped(o, 20) : void 0
	};
}
const EMPTY_LISTING = JSON.stringify(listCatalog({
	channels: [],
	connections: [],
	deferred: /* @__PURE__ */ new Map(),
	entries: /* @__PURE__ */ new Map(),
	skills: /* @__PURE__ */ new Map(),
	subagent: !1
}));
function namespaceCounts(e) {
	let t = new Set(e.connections.map(({ connectionName: e }) => e));
	let n = /* @__PURE__ */ new Map();
	for (let r of deferredNames(e)) {
		let e = namespaceOf(r);
		e !== `` && !t.has(e) && n.set(e, (n.get(e) ?? 0) + 1);
	}
	return n;
}
function reachableNames(e) {
	return /* @__PURE__ */ new Set([...[...e.entries.keys(), ...e.skills.keys()].map(namespaceOf), ...e.connections.map(({ connectionName: e }) => e)]);
}
function namespaceOf(e) {
	return e.slice(0, Math.max(0, e.indexOf(`__`)));
}
function deferredNames(e) {
	return [...[...e.deferred.values()].map(({ name: e }) => e), ...[...e.skills.values()].filter(({ deferred: e }) => e).map(({ name: e }) => e)];
}
function capped(e, t) {
	return {
		items: e.slice(0, t),
		more: e.length > t
	};
}
function renderCatalogAnnouncement(e, t, n, r) {
	if (isEmpty(t)) return `The catalog changed. It is empty now: eve__search finds nothing.`;
	if (e === void 0 || isEmpty(e)) return renderListing(t, r);
	let i = [...e.namespaces.items, ...e.connections.items.map(({ name: e }) => e)].filter((e) => !n.has(e));
	return [
		`The catalog changed.`,
		renderListing(t, r),
		...i.length > 0 ? [`No longer available: ${i.join(`, `)}`] : []
	].join(`
`);
}
function renderListing({ connections: e, hasUnnamespacedEntries: t, kinds: n, namespaces: r, subscriptions: i }, a) {
	let o = i === void 0 || i.items.length === 0 ? [] : [`Subscribable sources: ${[...i.items, ...i.more ? [`and more`] : []].join(`, `)}. Find their events with eve__search ("subscriptions__<source>__") before calling eve__subscribe.`];
	if (n.length === 0 && e.items.length === 0) return o.join(`
`);
	let s = n.length === 0 ? `Your connections have more tools` : `You have more ${joinWords(n)}`;
	let c = a === void 0 ? `` : `, or call several from ${a} as \`tools.<name>(input)\``;
	let u = [`${s} than are loaded here. Before saying you have no tool for a task, look for one with eve__search, which searches your own catalog, not the web. ${n.includes(`skills`) ? n.length === 1 && e.items.length === 0 ? `Load them with eve__skill({ name }).` : `Call tools with eve__tool({ name, input })${c}${a === void 0 ? `` : `,`} and load skills with eve__skill({ name }).` : `Call them with eve__tool({ name, input })${c}.`}`];
	if (r.items.length > 0) {
		let e = [...r.items, ...r.more ? [`and more`] : []];
		u.push(`Namespaces, whose entries are named <namespace>__<name>; search one with "<namespace>__": ${e.join(`, `)}`);
	}
	return t && u.push(`Some entries have no namespace; search with words describing the capability you need.`), e.items.length > 0 && u.push(`Connections, whose tools are named <connection>__<tool>; search one connection's tools with "<connection>__":`, ...e.items.map(formatConnection), ...e.more ? [`- and more`] : []), [...u, ...o].join(`
`);
}
function joinWords(e) {
	return e.length <= 2 ? e.join(` and `) : `${e.slice(0, -1).join(`, `)}, and ${e.at(-1)}`;
}
function formatConnection(e) {
	return e.description.length === 0 ? `- ${e.name}` : `- ${e.name}: ${e.description}`;
}
function isEmpty(e) {
	return e.kinds.length === 0 && e.connections.items.length === 0 && (e.subscriptions?.items ?? []).length === 0;
}
function parseListing(e) {
	if (e !== void 0) try {
		return JSON.parse(e);
	} catch {
		return;
	}
}
const SPEC = {
	id: `eve.catalog`,
	label: `eve's catalog tools`
};
function catalogLayerFor(e) {
	let t = e?.trackDynamicTools !== !1;
	let dynamicTools = (e, n, r) => t ? dynamicToolAnnouncements(dynamicDeferredNames(n, r), e.where.call?.historyState.announcements) : {};
	return {
		...SPEC,
		resolveAnnouncements: async (e, n) => {
			let r = await n();
			let i = e.where.step;
			if (!t || i === void 0) return r;
			let a = await e.tools();
			let { callable: o, offered: s } = await reached(e, i, a);
			return s.tools || s.searchableSkills || s.subscriptions ? r : {
				...r,
				...dynamicTools(e, o, a)
			};
		},
		resolveTools: async (e, t) => {
			let n = await t();
			let r = e.where.step;
			if (r === void 0) return n;
			let { callable: i, offered: a } = await reached(e, r, n);
			let o = [...catalogTools(i, a, {
				catalog: {
					...catalogAnnouncements(i),
					...dynamicTools(e, i, n)
				},
				skills: {
					...dynamicSkillAnnouncements([...i.skills.values()].filter(({ source: e }) => e !== void 0), { skillRoot: modelSkillRootOf(e.container) }),
					...e.where.call?.skillCatalog === void 0 ? {} : changedSkillAnnouncements(e.where.call.skillCatalog, e.where.call.record)
				}
			})].filter(([e]) => !n.entries.has(e));
			let s = {
				...n,
				entries: new Map([...n.entries, ...o])
			};
			let c = buildStepCatalog({
				ctx: e.container,
				endsTurn: r.endsTurn,
				session: r.session,
				table: s
			});
			return {
				...s,
				catalog: c
			};
		}
	};
}
catalogLayerFor();
async function reached(e, t, n) {
	let r = callableOf({
		ctx: e.container,
		endsTurn: t.endsTurn,
		session: t.session,
		table: n
	});
	return {
		callable: r,
		offered: await offered(e, r)
	};
}
function dynamicDeferredNames(e, t) {
	return [...e.deferred.keys()].filter((e) => {
		let n = t.entries.get(e)?.source;
		return n !== void 0 && (n.startsWith(`tool:`) || n.startsWith(`subagent:`));
	});
}
async function offered(e, t) {
	let n = catalogReach(t);
	return union(n, (await cachedSlot(e, SPEC, (e, t) => {
		let r = union(n, t);
		return Object.values(r).includes(!0) ? { value: { ...r } } : null;
	}))?.value);
}
function union(e, t) {
	return {
		connections: e.connections || t?.connections === !0,
		searchableSkills: e.searchableSkills || t?.searchableSkills === !0,
		skills: e.skills || t?.skills === !0,
		subscriptions: e.subscriptions || t?.subscriptions === !0,
		tools: e.tools || t?.tools === !0
	};
}
const codeWorkflows = eveGlobal(`eve.in-process.code-workflows`, () => /* @__PURE__ */ new Map());
function registerCodeWorkflow(e, t) {
	codeWorkflows.set(e, t);
}
const agentToolServeWorkflowReference = { workflowId: `workflow//eve//agentToolServeWorkflow` };
function workflowIdForHandling(e) {
	if (e?.kind === `dispatch`) switch (e.target.kind) {
		case `workflow-tool-call`: return e.target.workflowId;
		case `remote-agent-call`:
		case `self-agent-call`:
		case `subagent-call`: return agentToolServeWorkflowReference.workflowId;
	}
}
function createWorkflowToolHarnessDefinition(e) {
	let t = entryPointOf(e.definition);
	return {
		...t === `serve` ? withTaskIdInput(e.definition) : t === `task` ? withTaskDescription(e.definition) : e.definition,
		execute: void 0,
		executeInput: e.executeInput,
		workflowId: e.workflowId
	};
}
function withTaskDescription(e) {
	let t = e.description?.trim();
	return t?.includes("Runs asynchronously as a task (start independent calls together).") ? e : {
		...e,
		description: t ? `${t}\n\nRuns asynchronously as a task (start independent calls together).` : "Runs asynchronously as a task (start independent calls together)."
	};
}
function createPreparedWorkflowToolHarnessDefinition(e) {
	let t = workflowIdForHandling(e.behavior?.handling);
	if (t === void 0) throw Error(`Prepared tool "${e.name}" is not backed by a workflow.`);
	return createWorkflowToolHarnessDefinition({
		definition: {
			frameworkTool: e.kind !== `authored-tool` || e.owner.kind === `framework`,
			behavior: e.behavior,
			deferred: e.deferred,
			description: e.description,
			inputSchema: toInputSchema(e.inputSchema) ?? UNSPECIFIED_INPUT_SCHEMA,
			name: e.name,
			outputSchema: toOutputSchema(e.outputSchema),
			rootOnly: e.rootOnly,
			...e.kind === `authored-tool` && e.workflowProgram !== void 0 && { workflowProgram: e.workflowProgram }
		},
		workflowId: t
	});
}
const WORKFLOW_PROGRAM_OPTIONS = Symbol.for(`eve.workflow-program-options`);
function readWorkflowProgramOptions(e) {
	if (typeof e == `object` && e) return e[WORKFLOW_PROGRAM_OPTIONS];
}
function createWorkflowProgramExecuteInput(e, t) {
	let n = t?.js;
	if (typeof n != `string`) throw TypeError(`workflow requires a "js" string.`);
	return {
		js: n,
		maxSubagents: e.maxSubagents
	};
}
const makeStaticToolsLayer = (e) => ({
	id: `eve.tools`,
	label: `the agent's tools`,
	resolveTools: async (t, n) => {
		let r = await n();
		let i = [...t.where.step?.agentTools.values() ?? []];
		let a = toolEntries(e ? i.filter((e) => e.frameworkTool !== !0) : i, `eve.tools`);
		return {
			...r,
			entries: mergeToolEntries(r.entries, a)
		};
	}
});
const staticToolsLayer = makeStaticToolsLayer(!1);
const authoredStaticToolsLayer = makeStaticToolsLayer(!0);
function toolLayer(e) {
	return toolsLayer(e, authoredEvaluate(e.evaluate));
}
function toolsLayer(e, t) {
	let n = `tool:${e.extensionNamespace ?? ``}:${e.slug}`;
	return dynamicSlotLayer({
		id: n,
		label: e.logicalPath
	}, async (n) => contributeTools(e, await t(n), n.ctx), { tools: (e, t, r) => {
		let i = Array.isArray(t?.value) ? t.value : [];
		let a = entryVersions(r.container, n);
		let o = t?.live ?? [];
		let s = new Map(o.map((e, t) => [e.name, {
			definition: {
				...e,
				version: a(i[t] ?? null)
			},
			source: n
		}]));
		return {
			...e,
			entries: mergeToolEntries(e.entries, s)
		};
	} });
}
function dynamicToolNames(e) {
	return slotsOf(e, `tool`).flatMap(({ slot: e }) => Array.isArray(e.value) ? e.value.map((e) => e.name) : []);
}
function toolEntries(e, t) {
	return new Map(e.map((e) => [e.name, t === void 0 ? { definition: e } : {
		definition: e,
		source: t
	}]));
}
function contributeTools(e, t, n) {
	let r = namedTools(e, t).map(({ entry: t, name: r }) => {
		assertToolNameAvailable$1(n, e, r);
		let i = liveTool(e, r, t);
		return {
			declaration: declaration(i),
			entry: t,
			name: r,
			tool: i
		};
	});
	if (r.length === 0) return { value: null };
	let i = compiledBundleOf(n)?.toolRegistry.toolsByName;
	for (let { entry: t, name: n } of r) i?.has(n) !== !0 && registerDynamicDefinitionSource(t, {
		kind: `tool`,
		logicalPath: e.logicalPath,
		name: n
	});
	return {
		live: r.map(({ tool: e }) => e),
		value: r.map(({ declaration: e }) => e)
	};
}
const TOOLS = {
	is: (e) => isBrandedToolEntry(e) || isWebSearchToolDefinition(e),
	made: `defineTool()`,
	noun: `tool`,
	pattern: TOOL_SLUG_PATTERN,
	qualifiedPattern: TOOL_SLUG_PATTERN,
	rule: "Expected ASCII letters, digits, underscores, and dashes only, starting with a letter, up to 64 characters."
};
function namedTools(e, t) {
	return namedEntries(e, t, TOOLS);
}
function compiledWorkflow(e, t, n) {
	if (isFrameworkTool(n)) throw Error(`The defineDynamic() in "${e.logicalPath}" returned eve's built-in workflow tool "${t}", which only works as a static tool. Export it from its own file under agent/tools/ instead.`);
	let [r] = readWorkflowToolEntryPoints(n);
	let i = r === void 0 ? void 0 : Reflect.get(n, r);
	let a = typeof i == `function` ? readWorkflowFunctionId(i) : void 0;
	if (a === void 0 && typeof i == `function` && process.env.EVE_DEV === `1` && (a = `code-workflow:${e.logicalPath}:${t}:${r}:${randomUUID()}`, Object.defineProperty(i, "workflowId", {
		configurable: !0,
		value: a
	}), registerCodeWorkflow(a, i)), r === void 0 || a === void 0) throw Error(`The defineDynamic() in "${e.logicalPath}" returned workflow tool "${t}" whose entry point isn't a compiled workflow. Declare it as a top-level async function that starts with "use workflow", and pass that function to defineWorkflowTool() as execute, task, or serve.`);
	if (Reflect.get(n, `endsTurn`) !== void 0 && r !== `execute`) throw Error(`The defineDynamic() in "${e.logicalPath}" returned workflow tool "${t}" with "endsTurn", which applies only to execute().`);
	return r === `serve` && assertNoOwnTaskIdInput(serializeInputSchema(Reflect.get(n, `inputSchema`)), `The defineDynamic() in "${e.logicalPath}" returned workflow tool "${t}" whose`), {
		entryPoint: r,
		workflowId: a
	};
}
function assertToolNameAvailable$1(e, t, n) {
	assertNotConnectionOwned({
		connectionNames: sessionConnectionNames(e),
		name: n,
		remedy: `Rename the map key.`,
		subject: `Dynamic tool`
	});
	let r = compiledBundleOf(e);
	if (r === void 0) return;
	let { subagentRegistry: i, toolRegistry: a } = r;
	if ((/* @__PURE__ */ new Set([
		...[...a.toolsByName.values()].filter(({ prepared: e }) => workflowIdForHandling(e.behavior?.handling) !== void 0).map(({ prepared: e }) => e.name),
		...i.preparedTools.map((e) => e.name),
		...i.dynamicResolvers.map((e) => e.name)
	])).has(n)) throw Error(`Dynamic tool "${n}" from "${t.logicalPath}" collides with the workflow tool or agent "${n}". Rename the map key.`);
}
function liveTool(e, t, n) {
	if (isWebSearchToolDefinition(n)) return {
		behavior: {
			availability: [],
			handling: {
				kind: `provider-tool`,
				provider: n.provider
			}
		},
		description: n.description,
		frameworkTool: !0,
		inputSchema: UNSPECIFIED_INPUT_SCHEMA,
		label: { start: resolveWebSearchActivityLabel },
		name: t
	};
	let r = n;
	let i = r;
	let a = {
		approval: r.approval,
		availableInSubagents: r.availableInSubagents,
		deferred: r.deferred,
		description: r.description,
		endsTurn: r.endsTurn,
		frameworkTool: isFrameworkTool(r) || void 0,
		inputSchema: toInputSchema(r.inputSchema),
		label: i.label,
		name: t,
		outputSchema: r.outputSchema === void 0 ? void 0 : toOutputSchema(r.outputSchema),
		toModelOutput: r.toModelOutput
	};
	if (isWorkflowToolDefinition(r)) {
		let { entryPoint: n, workflowId: i } = compiledWorkflow(e, t, r);
		let o = readWorkflowProgramOptions(r);
		return createWorkflowToolHarnessDefinition({
			definition: {
				...a,
				...o !== void 0 && { workflowProgram: o },
				behavior: {
					availability: [],
					handling: {
						kind: `dispatch`,
						target: {
							entryPoint: n,
							kind: `workflow-tool-call`,
							workflowId: i
						}
					}
				}
			},
			workflowId: i
		});
	}
	let o = readToolPrewarm(r);
	return {
		...a,
		...isPromotesToTask(r.execute) && { promotesToTask: !0 },
		execute: createToolExecuteWithAuth({
			execute: (e, t) => r.execute(e, t),
			scope: t
		}),
		...o !== void 0 && { prewarm: createToolPrewarmWithAuth({
			prewarm: o,
			scope: t
		}) }
	};
}
function declaration(e) {
	let t = {
		description: e.description,
		inputSchema: serializeInputSchema(e.inputSchema),
		name: e.name
	};
	return e.outputSchema !== void 0 && (t.outputSchema = serializeOutputSchema(e.outputSchema)), e.deferred === !0 && (t.deferred = !0), e.endsTurn === !0 && (t.endsTurn = !0), e.availableInSubagents === !1 && (t.availableInSubagents = !1), t;
}
function normalizeLogicalPath(e) {
	return e.replaceAll(sep, `/`).replace(/^\.\//, ``).replace(/^\/+/, ``);
}
function stripLogicalPathExtension(e) {
	let t = normalizeLogicalPath(e);
	let n = t.lastIndexOf(`/`);
	let r = t.lastIndexOf(`.`);
	return r === -1 || r < n ? t : t.slice(0, r);
}
function compactionStrategy(e, t) {
	if (typeof e != `function`) throw Error(`"${t}" must be a compaction strategy: a function.`);
	return e;
}
const INTERNALS = /* @__PURE__ */ new WeakMap();
function withCompactionInternals(e, t) {
	let n = t.estimateRatio ?? 1;
	return INTERNALS.set(e, {
		...t.defaultOptions !== void 0 && { defaultOptions: t.defaultOptions },
		estimateRatio: n,
		nativeCompaction: t.nativeCompaction,
		recompacting: t.recompacting,
		summaryRatio: t.summaryRatio ?? n
	}), e;
}
function defaultCompactionOptionsOf(e) {
	return INTERNALS.get(e)?.defaultOptions;
}
function nativeCompactionOf(e) {
	return INTERNALS.get(e)?.nativeCompaction;
}
function isRecompacting(e) {
	return INTERNALS.get(e)?.recompacting === !0;
}
function estimateRatioOf(e) {
	return INTERNALS.get(e)?.estimateRatio ?? 1;
}
var CompactionOverflowError = class extends Error {
	name = `CompactionOverflowError`;
	constructor(e) {
		super(`The compaction request is longer than the model's context window.`, e);
	}
};
function summaryRatioOf(e) {
	return INTERNALS.get(e)?.summaryRatio ?? 1;
}
function normalizeApproval(e, t) {
	if (typeof e == `function`) return e;
	let n = expectObjectRecord(e, t);
	return expectOnlyKnownKeys(n, [
		`request`,
		`prompt`,
		`response`
	], t), {
		request: expectFunction(n.request, t),
		prompt: n.prompt === void 0 ? void 0 : expectFunction(n.prompt, t),
		response: n.response === void 0 ? void 0 : expectFunction(n.response, t)
	};
}
function normalizeAgentApproval(e, t) {
	return expectFunction(e, t);
}
function normalizeAgentDefinition(e, t) {
	if (isDynamicSentinel(e)) throw Error(`${t} agent.ts exports defineAgent(). To choose the model per session, make the model field dynamic: model: defineDynamic(async (ctx) => model) from "eve/models", or model: auto({ ... }).`);
	let n = expectObjectRecord(e, t);
	if (expectOnlyKnownKeys(n, [
		`approval`,
		`build`,
		`compaction`,
		`defaultTools`,
		`description`,
		`experimental`,
		`limits`,
		`model`,
		`modelContextWindowTokens`,
		`modelOptions`,
		`reasoning`,
		`tool`
	], t), n.model === void 0) throw Error(`${t} The "model" field is required.`);
	let r = { model: normalizeAgentModel(n.model, t) };
	if (isDynamicSentinel(r.model) && (n.modelContextWindowTokens !== void 0 || n.modelOptions !== void 0)) throw Error(`${t} A dynamic model returns its "modelContextWindowTokens" and "modelOptions" with the model they describe: return { model, modelContextWindowTokens, modelOptions } from its function.`);
	return n.description !== void 0 && (r.description = expectString(n.description, t)), n.defaultTools !== void 0 && (r.defaultTools = expectBoolean(n.defaultTools, t)), n.build !== void 0 && (r.build = normalizeAgentBuildDefinition(n.build, t)), n.compaction !== void 0 && (r.compaction = normalizeAgentCompactionDefinition(n.compaction, t)), n.experimental !== void 0 && (r.experimental = normalizeAgentExperimentalDefinition(n.experimental, t)), n.modelOptions !== void 0 && (r.modelOptions = normalizeAgentModelOptions(n.modelOptions, t)), n.modelContextWindowTokens !== void 0 && (r.modelContextWindowTokens = expectPositiveInteger(n.modelContextWindowTokens, t)), n.reasoning !== void 0 && (r.reasoning = normalizeAgentReasoningDefinition(n.reasoning, t)), n.tool !== void 0 && (r.tool = expectAgentToolExposure(n.tool, t)), n.limits !== void 0 && (r.limits = normalizeAgentLimitsDefinition(n.limits, t)), n.approval !== void 0 && (r.approval = normalizeAgentApproval(n.approval, t)), r;
}
function normalizeAgentModel(e, t) {
	return isDynamicSentinel(e) && assertDynamicSentinelKeys(e, `${t} The dynamic "model":`), e;
}
function normalizeAgentReasoningDefinition(e, t) {
	if (!isAgentReasoningDefinition(e)) throw Error(t);
	return e;
}
function expectPositiveIntegerOrFalse(e, t) {
	return e !== !1 && expectPositiveInteger(e, t);
}
function normalizeAgentLimitsDefinition(e, t) {
	let n = expectObjectRecord(e, t);
	expectOnlyKnownKeys(n, [`sessionTimeoutMs`, `sessionUsage`], t);
	let r = {};
	return n.sessionTimeoutMs !== void 0 && (r.sessionTimeoutMs = expectPositiveIntegerOrFalse(n.sessionTimeoutMs, t)), n.sessionUsage !== void 0 && (r.sessionUsage = n.sessionUsage !== !1 && expectFunction(n.sessionUsage, t)), r;
}
function normalizeAgentBuildDefinition(e, t) {
	let n = expectObjectRecord(e, t);
	expectOnlyKnownKeys(n, [`externalDependencies`], t);
	let r = {};
	if (n.externalDependencies !== void 0) {
		if (!Array.isArray(n.externalDependencies)) throw Error(t);
		r.externalDependencies = Object.freeze(n.externalDependencies.map((e) => expectString(e, t)));
	}
	return r;
}
function normalizeAgentWorkflowDefinition(e, t) {
	let n = expectObjectRecord(e, t);
	expectOnlyKnownKeys(n, [
		`modelCallsPerStep`,
		`retention`,
		`world`
	], t);
	let r = {};
	return n.modelCallsPerStep !== void 0 && (r.modelCallsPerStep = expectPositiveInteger(n.modelCallsPerStep, t)), n.retention !== void 0 && (r.retention = normalizeAgentWorkflowRetentionDefinition(n.retention, t)), n.world !== void 0 && (r.world = normalizeAgentWorkflowWorldDefinition(n.world, t)), r;
}
function normalizeAgentWorkflowRetentionDefinition(e, t) {
	let n = AGENT_WORKFLOW_RETENTION_VALUES.find((t) => t === e);
	if (n === void 0) {
		let e = AGENT_WORKFLOW_RETENTION_VALUES.map((e) => JSON.stringify(e)).join(` or `);
		throw Error(`${t} "experimental.workflow.retention" must be ${e}.`);
	}
	return n;
}
function normalizeAgentWorkflowWorldDefinition(e, t) {
	let n = expectString(e, t);
	if (n.trim() === ``) throw Error(`${t} "experimental.workflow.world" must be a non-empty package name.`);
	return n;
}
function normalizeAgentExperimentalDefinition(e, t) {
	let n = expectObjectRecord(e, t);
	expectOnlyKnownKeys(n, [`compaction`, `workflow`], t);
	let r = {};
	if (n.compaction !== void 0) try {
		r.compaction = compactionStrategy(n.compaction, `experimental.compaction`);
	} catch (e) {
		throw Error(`${t} ${e.message}`, { cause: e });
	}
	return n.workflow !== void 0 && (r.workflow = normalizeAgentWorkflowDefinition(n.workflow, t)), r;
}
function normalizeAgentModelOptions(e, t) {
	let n = expectObjectRecord(e, t);
	expectOnlyKnownKeys(n, [
		`gatewayAgentTag`,
		`promptCache`,
		`providerOptions`
	], t);
	let r = {};
	return n.providerOptions !== void 0 && (r.providerOptions = expectProviderOptions(n.providerOptions, t)), n.promptCache !== void 0 && (r.promptCache = normalizeAgentPromptCache(n.promptCache, t)), n.gatewayAgentTag !== void 0 && (r.gatewayAgentTag = expectBoolean(n.gatewayAgentTag, t)), r;
}
function normalizeAgentCompactionDefinition(e, t) {
	let n = expectObjectRecord(e, t);
	if (`thresholdPercent` in n) throw Error(`${t} Rename "compaction.thresholdPercent" to "compaction.threshold" (a fraction from 0 to 1).`);
	expectOnlyKnownKeys(n, [
		`model`,
		`modelContextWindowTokens`,
		`threshold`
	], t);
	let r = {};
	if (n.model !== void 0) {
		if (isDynamicSentinel(n.model)) throw Error(`${t} "compaction.model" does not support defineDynamic — provide a static model.`);
		if (isDefinedModel(n.model)) throw Error(`${t} "compaction.model" takes a model ID or a model instance. A defineModel value needs a credential, and the summary call can't hold the turn for a sign-in.`);
		r.model = n.model;
	}
	if (n.modelContextWindowTokens !== void 0 && (r.modelContextWindowTokens = expectPositiveInteger(n.modelContextWindowTokens, t)), n.threshold !== void 0) {
		let e = n.threshold;
		if (typeof e != `number` || !Number.isFinite(e) || e < 0 || e > 1) throw Error(t);
		r.threshold = e;
	}
	return r;
}
function normalizeSkillDefinition(e, t) {
	let n = expectObjectRecord(e, t);
	expectOnlyKnownKeys(n, [
		`deferred`,
		`description`,
		`files`,
		`license`,
		`content`,
		`metadata`
	], t);
	let r = {
		description: expectString(n.description, t),
		content: expectString(n.content, t)
	};
	n.deferred !== void 0 && (r.deferred = expectBoolean(n.deferred, t));
	let i = n.license;
	let a = getOptionalStringRecordProperty(n, `metadata`, t);
	return i !== void 0 && (r.license = expectString(i, t)), a !== void 0 && (r.metadata = a), n.files !== void 0 && (r.files = normalizeSkillFiles(n.files, t)), r;
}
function normalizeSkillFiles(e, t) {
	let n = expectObjectRecord(e, t);
	let r = {};
	for (let [e, i] of Object.entries(n)) if (typeof i == `string` || i instanceof Uint8Array) r[e] = i;
	else throw Error(`${t} Expected skill file "${e}" to be a string or Uint8Array.`);
	return r;
}
function normalizeScheduleDefinition(e, t) {
	let n = expectObjectRecord(e, t);
	expectOnlyKnownKeys(n, [
		`cron`,
		`timezone`,
		`content`,
		`run`
	], t);
	let r = expectString(n.cron, t);
	let i = n.content !== void 0;
	let a = n.run !== void 0;
	if (i && a) throw Error(`${t} Pass either "content" (fire-and-forget) or "run" (handler) — not both.`);
	if (!i && !a) throw Error(`${t} Must provide either "content" (fire-and-forget) or "run" (handler).`);
	let o = { cron: r };
	if (n.timezone !== void 0) try {
		if (typeof n.timezone != `string`) throw Error(`Expected "timezone" to be an IANA timezone string.`);
		o.timezone = validateScheduleTimezone(n.timezone);
	} catch (e) {
		throw Error(`${t} ${e instanceof Error ? e.message : String(e)}`);
	}
	return i ? o.content = expectString(n.content, t) : o.run = expectFunction(n.run, t), o;
}
function disabledToolNames(e) {
	return e.entries.flatMap((e) => e.kind !== `disabled` || !e.source.logicalPath.startsWith(`tools/`) ? [] : [stripLogicalPathExtension(e.source.logicalPath).replace(/^tools\//, ``).replaceAll(`/`, `-`)]);
}
const MOCK_MODEL = Symbol.for(`eve:mock-model`);
function isMockModel(e) {
	return typeof e == `object` && !!e && Reflect.get(e, MOCK_MODEL) === !0;
}
function selectionModel(e) {
	return isSelectionObject(e) ? e.model : e;
}
function isSelectionObject(e) {
	return typeof e != `string` && !isRuntimeLanguageModel(e) && !isDefinedModel(e);
}
const bootstrapRuntimeModels = /* @__PURE__ */ new Map();
function resolveBootstrapRuntimeModel(e) {
	if (e.id !== "eve-bootstrap-model") return null;
	let t = bootstrapRuntimeModels.get(e.id);
	if (t !== void 0) return t;
	let n = new MockLanguageModelV3({
		doGenerate: async (t) => createBootstrapModelResult(t.prompt, e.id),
		doStream: async (t) => createBootstrapStreamResult(createBootstrapModelResult(t.prompt, e.id)),
		modelId: e.id,
		provider: `eve-bootstrap`
	});
	return bootstrapRuntimeModels.set(e.id, n), n;
}
function createBootstrapModelResult(e, t) {
	let n = `Bootstrap reply: ${getLastUserPromptText(e) ?? `Hello from eve`}`;
	return createBootstrapGenerateResult({
		inputTokens: estimateTokenCount(getPromptText(e)),
		modelId: t,
		outputTokens: estimateTokenCount(n),
		text: n
	});
}
function shouldMockAuthoredRuntimeModels() {
	return process.env.NODE_ENV === `test` || process.env.EVE_MOCK_AUTHORED_MODELS === `1`;
}
var InvalidRuntimeModelSelectionError = class extends Error {
	constructor(e, t) {
		super(e, t), this.name = `InvalidRuntimeModelSelectionError`;
	}
};
const liveRuntimeModels = eveGlobal(`eve.runtime.live-models`, () => /* @__PURE__ */ new Map());
new FinalizationRegistry((e) => {
	for (let t of e) liveRuntimeModels.delete(t);
});
function registerLiveRuntimeModel(e) {
	let t = `live-model:${randomUUID()}`;
	return liveRuntimeModels.set(t, e), t;
}
async function resolveRuntimeModelReference(e, t) {
	if (e.liveModelId !== void 0) {
		let t = liveRuntimeModels.get(e.liveModelId);
		if (t === void 0) throw Error(`Live runtime model "${e.id}" (${e.liveModelId}) is no longer registered in this process.`);
		if (isMockModel(t) || !shouldMockAuthoredRuntimeModels()) return isDefinedModel(t) ? t : toAiSdkLanguageModel(t);
	}
	let n = resolveBootstrapRuntimeModel(e);
	if (n !== null) return n;
	if (shouldMockAuthoredRuntimeModels()) {
		let { resolveMockAuthoredRuntimeModel: t } = await import("./_54.mjs");
		let n = t(e);
		if (n !== null) return n;
	}
	if (isSourceBackedRuntimeModelReference(e)) return await loadSourceBackedRuntimeModelReference(e, t);
	if (e.credentialed === !0) throw Error(`The dynamic model function failed, and the "${e.id}" model needs it to run on the caller's credential.`);
	return localGatewayModel(e.id) ?? e.id;
}
async function loadSourceBackedRuntimeModelReference(e, t) {
	let n = t?.graph;
	if (n === void 0) throw Error(`Expected a resolved agent graph scope to resolve the authored runtime model "${e.id}".`);
	let r = e.sourceNodeId ?? t?.nodeId ?? "__root__";
	let i = n.nodesByNodeId.get(r);
	if (i === void 0) throw Error(`Missing resolved agent node "${r}" while resolving runtime model "${e.id}".`);
	if (e.sourceModelOption !== void 0) {
		let t = i.agent.tools.find((t) => t.sourceId === e.source.sourceId)?.agentToolModels;
		let n = t?.kind === `static` ? t.options.get(e.sourceModelOption) : void 0;
		if (n === void 0) throw Error(`The model option "${e.sourceModelOption}" this session chose is no longer one of the agent({ models }) options in "${e.source.logicalPath}".`);
		let r = selectionModel(n.selection);
		if (typeof r == `string`) throw Error(`Expected the agent({ models }) option "${e.sourceModelOption}" in "${e.source.logicalPath}" to hold a provider model.`);
		return isDefinedModel(r) ? r : toAiSdkLanguageModel(r);
	}
	if (e.sourceModelResolver === !0) throw Error(`The agent({ models }) resolver for "${e.id}" in "${e.source.logicalPath}" must evaluate before the model is called.`);
	let a = e.sourceField === `compaction.model` ? i.agent.config?.compaction?.model : i.agent.config?.model;
	if (a?.liveModelId !== void 0) {
		let e = liveRuntimeModels.get(a.liveModelId);
		if (e !== void 0) return isDefinedModel(e) ? e : toAiSdkLanguageModel(e);
	}
	throw Error(`Expected the authored agent config export "${e.source.exportName ?? `default`}" from "${e.source.logicalPath}" to provide a runtime model at "${e.sourceField ?? `model`}".`);
}
function isSourceBackedRuntimeModelReference(e) {
	return e.source !== void 0;
}
async function loadDynamicRuntimeModelDefinition(e) {
	if (e.dynamicModel.definition !== void 0) return e.dynamicModel.definition;
	let t = e.scope?.nodeId ?? "__root__";
	let n = e.scope?.graph?.nodesByNodeId.get(t)?.agent.config?.dynamicModel?.definition;
	if (n !== void 0) return n;
	throw Error(`Expected dynamic runtime model "${e.dynamicModel.logicalPath}" to carry a resolved definition.`);
}
async function resolveRuntimeModelSelection(e) {
	if (e.selection === null || e.selection === void 0) throw new InvalidRuntimeModelSelectionError(`The dynamic model returned no model. Return a model ID, a provider model, or { model, reasoning?, modelContextWindowTokens?, modelOptions? }.`);
	let t;
	let n;
	let r;
	try {
		t = normalizeDynamicModelSelection(e.selection), validateDynamicModelSelection(t), n = t.modelOptions?.providerOptions === void 0 ? void 0 : parseProviderOptionsRecord(t.modelOptions.providerOptions), r = t.modelOptions?.promptCache === void 0 ? void 0 : normalizeAgentPromptCache(t.modelOptions.promptCache, `Dynamic model resolver returned an invalid selection.`);
	} catch (e) {
		throw invalidSelectionError(e);
	}
	let i = {
		promptCache: r,
		providerOptions: n,
		gatewayAgentTag: t.modelOptions?.gatewayAgentTag,
		reasoning: t.reasoning ?? e.defaults?.reasoning
	};
	let defaultContextWindow = (t) => e.defaults?.id === t ? e.defaults.contextWindowTokens : void 0;
	let a = t.model;
	if (typeof a == `string`) {
		let n = formatLanguageModelGatewayId(a);
		if (r !== void 0 && !isAnthropicGatewayId(n)) throw gatewayPromptCacheError(n);
		let o = t.modelContextWindowTokens ?? defaultContextWindow(n);
		let s = o === void 0 ? await lookupModelMetadata(e.modelMetadata, n, (e) => lookupCatalogModelBySlug(e, n)) : void 0;
		return { reference: {
			id: n,
			contextWindowTokens: o ?? s.contextWindowTokens,
			maxOutputTokens: s?.maxOutputTokens,
			...i
		} };
	}
	if (isDefinedModel(a) || validateRuntimeLanguageModel(a), e.durability === `durable`) throw new InvalidRuntimeModelSelectionError(`Dynamic model selection returned a model object, but durable model selections must be serializable. Return a model id string.`);
	if (isDefinedModel(a)) {
		let n = t.modelContextWindowTokens ?? defaultContextWindow(a.id) ?? (await lookupModelMetadata(e.modelMetadata, a.id, (e) => lookupCatalogModelBySlug(e, a.id))).contextWindowTokens;
		return {
			model: a,
			reference: {
				id: a.id,
				contextWindowTokens: n,
				credentialed: !0,
				...i
			}
		};
	}
	let o = formatLanguageModelGatewayId(a);
	let s = a.provider.split(`.`)[0] === `gateway`;
	if (r !== void 0 && s && !isAnthropicGatewayId(a.modelId)) throw gatewayPromptCacheError(o);
	let c = s ? a.modelId : o;
	let l = t.modelContextWindowTokens ?? defaultContextWindow(c);
	let u;
	if (l === void 0) {
		let t = await lookupModelMetadata(e.modelMetadata, c, (e) => s ? lookupCatalogModelBySlug(e, a.modelId) : lookupCatalogModelByProviderModelId(e, a.provider, a.modelId));
		s || (c = t.slug), l = t.contextWindowTokens, u = t.maxOutputTokens;
	}
	return {
		model: a,
		reference: {
			id: c,
			contextWindowTokens: l,
			maxOutputTokens: u,
			...i
		}
	};
}
function invalidSelectionError(e) {
	return e instanceof InvalidRuntimeModelSelectionError ? e : new InvalidRuntimeModelSelectionError(e instanceof Error ? e.message : String(e), { cause: e });
}
function isAnthropicGatewayId(e) {
	return e.split(`/`)[0] === `anthropic`;
}
function gatewayPromptCacheError(e) {
	return new InvalidRuntimeModelSelectionError(`Dynamic model resolver returned modelOptions.promptCache for "${e}", which routes through AI Gateway. promptCache applies to Anthropic models and to models eve calls directly; Gateway manages its own prompt caching for other models through providerOptions.gateway.caching.`);
}
async function lookupModelMetadata(e, t, n) {
	let r = await e();
	let i = n(r);
	if (i !== null) return i;
	throw new InvalidRuntimeModelSelectionError(r.fetchedAt === null ? `Cannot select model "${t}" because this build couldn't read the AI Gateway model catalog, so it has no context window for the model. Return modelContextWindowTokens with this selection, or rebuild with network access to ai-gateway.vercel.sh.` : `Cannot select model "${t}" because the AI Gateway model catalog this build read at ${r.fetchedAt} has no context window for it. Return modelContextWindowTokens with this selection for an unlisted or custom model, or rebuild to pick up a newly published one.`);
}
const DYNAMIC_MODEL_SELECTION_KEYS = /* @__PURE__ */ new Set([
	`model`,
	`modelContextWindowTokens`,
	`modelOptions`,
	`reasoning`
]);
function validateDynamicModelSelection(e) {
	let t = Object.keys(e).filter((e) => !DYNAMIC_MODEL_SELECTION_KEYS.has(e));
	if (t.length > 0) throw Error(`A dynamic model returns only runtime settings: model, reasoning, modelContextWindowTokens, and modelOptions. It returned ${t.map((e) => `"${e}"`).join(`, `)}, which can't vary per session; declare ${t.length === 1 ? `it` : `them`} on defineAgent() instead.`);
	if (e.reasoning !== void 0 && !isAgentReasoningDefinition(e.reasoning)) throw Error(`Dynamic model resolver returned an invalid reasoning effort. Expected provider-default, none, minimal, low, medium, high, or xhigh.`);
	let n = e.modelContextWindowTokens;
	if (n !== void 0 && (!Number.isInteger(n) || n <= 0)) throw Error(`Dynamic model resolver returned an invalid modelContextWindowTokens value. Expected a positive integer.`);
	if (typeof e.model == `string` && e.model.trim() === ``) throw Error(`Dynamic model resolver returned an empty model id.`);
}
function normalizeDynamicModelSelection(e) {
	return isModelSelectionDefinition(e) ? e : { model: e };
}
function isModelSelectionDefinition(e) {
	return typeof e == `object` && !!e && `model` in e && !isRuntimeLanguageModel(e);
}
function validateRuntimeLanguageModel(e) {
	if (!isRuntimeLanguageModel(e)) throw new InvalidRuntimeModelSelectionError(`Dynamic model resolver returned an invalid model. Return an AI Gateway model id string, an AI SDK language model, a defineModel value, or { model, modelContextWindowTokens?, modelOptions? }.`);
}
function parseProviderOptionsRecord(e) {
	if (e === void 0) return;
	let t = {};
	for (let [n, r] of Object.entries(e)) t[n] = parseJsonObject(r);
	return t;
}
const discoverDiagnosticSeveritySchema = Fc.union([Fc.literal(`error`), Fc.literal(`warning`)]);
Fc.object({
	code: Fc.string(),
	message: Fc.string(),
	severity: discoverDiagnosticSeveritySchema,
	sourcePath: Fc.string()
}).strict();
Fc.object({
	errors: Fc.number().finite(),
	warnings: Fc.number().finite()
}).strict();
const PROTOCOL_KEY = Symbol.for(`eve.connection-protocol`);
function readStampedConnectionProtocol(e) {
	if (typeof e == `object` && e && PROTOCOL_KEY in e) return e[PROTOCOL_KEY];
}
function workflowCallbackErrorMessage(e) {
	return `"use workflow" is not supported on ${e} callbacks. Use defineWorkflowTool() from "eve/tools" to author a workflow tool.`;
}
const WEB_SEARCH_FALLBACK_PROVIDERS = [
	`exa`,
	`parallel`,
	`browserbase`,
	`tako`
];
const WEB_SEARCH_PROVIDERS = [...WEB_SEARCH_FALLBACK_PROVIDERS, `native`];
function inMemoryScheduleProvider(e = {}) {
	let t = /* @__PURE__ */ new Map();
	let n = /* @__PURE__ */ new Map();
	let r = /* @__PURE__ */ new Map();
	let i = /* @__PURE__ */ new Set();
	let a = /* @__PURE__ */ new Set();
	let o = e.now ?? (() => /* @__PURE__ */ new Date());
	return {
		kind: `in-memory`,
		async create(e, a) {
			return withOperationResult(n, e.operationId, () => {
				let n = scheduleKey(e, a.name);
				if (t.has(n)) throw Error(`Schedule ${JSON.stringify(a.name)} already exists.`);
				let s = o().getTime();
				let c = {
					createdAt: s,
					expression: normalizeExpression(a.expression),
					payload: a.payload,
					name: a.name,
					scheduleId: allocateScheduleId(e, a.name, r, i),
					state: a.expression.type === `single` && parseScheduleLocalDateTime(a.expression.at, a.expression.timezone) <= s ? `completed` : `active`,
					target: e.target,
					updatedAt: s
				};
				return t.set(n, c), publicRecord(c);
			});
		},
		async list(e, n) {
			let r = [...t.entries()].filter(([t]) => t.startsWith(collectionPrefix(e))).map(([, e]) => publicRecord(e)).sort((e, t) => e.name.localeCompare(t.name));
			let i = decodeCursor(n.cursor);
			let a = normalizeLimit(n.limit);
			let o = r.slice(i, i + a);
			let s = i + o.length;
			return {
				cursor: s < r.length ? String(s) : null,
				data: o
			};
		},
		async get(e, n) {
			let r = t.get(scheduleKey(e, n));
			return r === void 0 ? null : publicRecord(r);
		},
		async update(e, r, i) {
			return withOperationResult(n, e.operationId, () => {
				let n = scheduleKey(e, r);
				let a = requireSchedule(t, n, r);
				let s = {
					...a,
					expression: i.expression === void 0 ? a.expression : normalizeExpression(i.expression),
					payload: i.payload === void 0 ? a.payload : i.payload,
					updatedAt: o().getTime()
				};
				return t.set(n, s), publicRecord(s);
			});
		},
		async enable(e, r) {
			return setState(t, n, e, r, `active`, o);
		},
		async disable(e, r) {
			return setState(t, n, e, r, `inactive`, o);
		},
		async invoke(e, r) {
			let i = n.get(e.operationId);
			if (i !== void 0) {
				e.target.deliver !== void 0 && await e.target.deliver(i);
				return;
			}
			let s = requireSchedule(t, scheduleKey(e, r), r);
			if (s.state === `completed`) throw Error(`Completed schedule ${JSON.stringify(r)} cannot be invoked.`);
			let c = o().toISOString();
			let l = {
				payload: s.payload,
				occurrence: {
					executionId: allocateOccurrenceId(e.operationId, a),
					name: s.name,
					scheduleId: s.scheduleId,
					scheduledAt: c
				}
			};
			n.set(e.operationId, l), s.target.deliver !== void 0 && await s.target.deliver(l);
		},
		async delete(e, i) {
			return withOperationResult(n, e.operationId, () => {
				let n = scheduleKey(e, i);
				let a = t.delete(n);
				return a && r.delete(n), a;
			});
		}
	};
}
async function setState(e, t, n, r, i, a) {
	return withOperationResult(t, n.operationId, () => {
		let t = scheduleKey(n, r);
		let o = {
			...requireSchedule(e, t, r),
			state: i,
			updatedAt: a().getTime()
		};
		return e.set(t, o), publicRecord(o);
	});
}
function requireSchedule(e, t, n) {
	let r = e.get(t);
	if (r === void 0) throw Error(`Schedule ${JSON.stringify(n)} was not found.`);
	return r;
}
function withOperationResult(e, t, n) {
	if (e.has(t)) return e.get(t);
	let r = n();
	return e.set(t, r), r;
}
function allocateOccurrenceId(e, t) {
	let n = `manual_${createHash(`sha256`).update(e).digest(`base64url`)}`;
	let r = n;
	let i = 0;
	for (; t.has(r);) r = `${n}_${++i}`;
	return t.add(r), r;
}
function normalizeExpression(e) {
	if (e.type === `cron`) {
		let t = {
			type: `cron`,
			cron: e.cron.trim().replace(/\s+/gu, ` `)
		};
		return e.timezone !== void 0 && (t.timezone = e.timezone), e.jitter !== void 0 && (t.jitter = e.jitter), t;
	}
	let t = {
		type: `single`,
		at: e.at
	};
	return e.timezone !== void 0 && (t.timezone = e.timezone), t;
}
function publicRecord(e) {
	return {
		createdAt: e.createdAt,
		expression: e.expression,
		name: e.name,
		scheduleId: e.scheduleId,
		state: e.state,
		updatedAt: e.updatedAt
	};
}
function collectionPrefix(e) {
	return `${e.collection}\0${e.namespace}\0`;
}
function scheduleKey(e, t) {
	return `${collectionPrefix(e)}${t}`;
}
function allocateScheduleId(e, t, n, r) {
	let i = scheduleKey(e, t);
	let a = n.get(i);
	if (a !== void 0) return a;
	let o;
	do
		o = `mem_${createHash(`sha256`).update(`${i}:${randomUUID()}`).digest(`hex`)}`;
	while (r.has(o));
	return n.set(i, o), r.add(o), o;
}
function normalizeLimit(e) {
	if (e === void 0) return 20;
	if (!Number.isSafeInteger(e) || e < 1 || e > 100) throw Error(`Schedule list limit must be an integer from 1 through 100.`);
	return e;
}
function decodeCursor(e) {
	if (e === void 0) return 0;
	let t = Number(e);
	if (!Number.isSafeInteger(t) || t < 0) throw Error(`Invalid schedule cursor.`);
	return t;
}
({ ...inMemoryScheduleProvider() });
function normalizeChannelDefinition(e, t) {
	if (!isCompiledChannel(e)) throw Error(`${t} Use \`defineChannel({ routes, ... })\` (or a wrapper like \`slackChannel\` / \`eveChannel\`) — bare \`{ fetch, receive? }\` channel objects are no longer supported.`);
	return e;
}
const KNOWN_TOP_LEVEL_KEYS = [
	`approval`,
	`auth`,
	`description`,
	`forwardPrincipal`,
	`experimental`,
	`headers`,
	`instanceKey`,
	`listingTimeoutMs`,
	`protocolVersionDiscovery`,
	`toolCall`,
	`tools`,
	`url`
];
const KNOWN_OPENAPI_TOP_LEVEL_KEYS = [
	`approval`,
	`auth`,
	`baseUrl`,
	`description`,
	`headers`,
	`instanceKey`,
	`operations`,
	`spec`,
	`toolCall`
];
const KNOWN_AUTHORIZATION_KEYS = [
	`completeAuthorization`,
	`credentialOwner`,
	`displayName`,
	`evict`,
	`getToken`,
	`principalType`,
	`startAuthorization`,
	`vercelConnect`
];
const KNOWN_TOOL_CALL_KEYS = [`providedArguments`, `toModelOutput`];
const MAX_LISTING_TIMEOUT_MS = 12e4;
function normalizeMcpClientConnectionDefinition(e, t) {
	let n = expectObjectRecord(e, t);
	expectOnlyKnownKeys(n, KNOWN_TOP_LEVEL_KEYS, t), validateUrl(n, t), validateDescription(n, t), validateInstanceKey(n, t);
	let r = normalizeAuthorization(n, t);
	let i = normalizeHeaders(n, t);
	let a = normalizeConnectionToolCall(n, t);
	let o = normalizeToolFilter(n, t);
	if (r !== void 0 && i !== void 0 && typeof i != `function` && Object.keys(i).some((e) => e.toLowerCase() === `authorization`)) throw Error(`${t} "headers" must not include an "Authorization" key when "auth" is also provided.`);
	let s = {
		description: n.description,
		url: n.url
	};
	let c = n.experimental === void 0 ? void 0 : expectObjectRecord(n.experimental, `${t} experimental must be an object.`);
	if (c !== void 0 && expectOnlyKnownKeys(c, [`events`], t), c?.events !== void 0) {
		let e = expectObjectRecord(c.events, `${t} experimental.events must be an object.`);
		if (expectOnlyKnownKeys(e, [
			`onEvent`,
			`onGap`,
			`onTerminated`
		], t), typeof e.onEvent != `function` || e.onGap !== void 0 && typeof e.onGap != `function` || e.onTerminated !== void 0 && typeof e.onTerminated != `function`) throw Error(`${t} experimental.events requires onEvent; onGap and onTerminated must be functions when provided.`);
		if (r === void 0 || typeof r == `function` || r.vercelConnect?.experimental_events === void 0) throw Error(`${t} experimental.events requires a static Connect auth provider with the events bridge.`);
		s.experimental = { events: {
			onEvent: e.onEvent,
			onGap: e.onGap,
			onTerminated: e.onTerminated
		} };
	}
	if (n.protocolVersionDiscovery !== void 0) {
		if (typeof n.protocolVersionDiscovery != `boolean`) throw Error(`${t} "protocolVersionDiscovery" must be a boolean.`);
		s.protocolVersionDiscovery = n.protocolVersionDiscovery;
	}
	if (n.forwardPrincipal !== void 0) {
		if (typeof n.forwardPrincipal != `boolean`) throw Error(`${t} "forwardPrincipal" must be a boolean.`);
		s.forwardPrincipal = n.forwardPrincipal;
	}
	return n.listingTimeoutMs !== void 0 && (s.listingTimeoutMs = normalizeListingTimeoutMs(n.listingTimeoutMs, t)), n.instanceKey !== void 0 && (s.instanceKey = n.instanceKey), r !== void 0 && (s.auth = r), i !== void 0 && (s.headers = i), a !== void 0 && (s.toolCall = a), o !== void 0 && (s.tools = o), n.approval !== void 0 && (s.approval = normalizeApproval(n.approval, t)), s;
}
function normalizeListingTimeoutMs(e, t) {
	if (typeof e != `number` || !Number.isInteger(e) || e <= 0 || e > MAX_LISTING_TIMEOUT_MS) throw Error(`${t} "listingTimeoutMs" must be a positive integer of at most ${MAX_LISTING_TIMEOUT_MS}.`);
	return e;
}
function normalizeConnectionToolCall(e, t) {
	if (e.toolCall === void 0) return;
	let n = expectObjectRecord(e.toolCall, `${t} The "toolCall" field must be a plain object.`);
	expectOnlyKnownKeys(n, KNOWN_TOOL_CALL_KEYS, `${t} The "toolCall" field`);
	let r = {};
	if (n.providedArguments !== void 0 && (r.providedArguments = normalizeProvidedArguments(n.providedArguments, t)), n.toModelOutput !== void 0) {
		if (typeof n.toModelOutput != `function`) throw Error(`${t} The "toolCall.toModelOutput" field must be a function.`);
		r.toModelOutput = n.toModelOutput;
	}
	return r;
}
function normalizeProvidedArguments(e, t) {
	let n = expectObjectRecord(e, `${t} The "toolCall.providedArguments" field must be a plain object.`);
	for (let [e, r] of Object.entries(n)) if (typeof r != `function` && !(typeof r == `object` && r && typeof r.then == `function`)) try {
		parseJsonValue(r);
	} catch {
		throw Error(`${t} The "toolCall.providedArguments.${e}" value must be JSON-serializable, a Promise, or a function.`);
	}
	return n;
}
function normalizeOpenApiConnectionDefinition(e, t) {
	let n = expectObjectRecord(e, t);
	expectOnlyKnownKeys(n, KNOWN_OPENAPI_TOP_LEVEL_KEYS, t), validateSpec(n, t), validateBaseUrl(n, t), validateDescription(n, t), validateInstanceKey(n, t);
	let r = normalizeAuthorization(n, t);
	let i = normalizeHeaders(n, t);
	let a = normalizeFilterField(n, `operations`, t);
	let o = normalizeConnectionToolCall(n, t);
	if (r !== void 0 && i !== void 0 && typeof i != `function` && Object.keys(i).some((e) => e.toLowerCase() === `authorization`)) throw Error(`${t} "headers" must not include an "Authorization" key when "auth" is also provided.`);
	let s = {
		description: n.description,
		spec: n.spec
	};
	return n.baseUrl !== void 0 && (s.baseUrl = n.baseUrl), n.instanceKey !== void 0 && (s.instanceKey = n.instanceKey), r !== void 0 && (s.auth = r), i !== void 0 && (s.headers = i), o !== void 0 && (s.toolCall = o), a !== void 0 && (s.operations = a), n.approval !== void 0 && (s.approval = normalizeApproval(n.approval, t)), s;
}
function validateSpec(e, t) {
	let n = e.spec;
	if (typeof n == `string`) {
		if (!URL.canParse(n)) throw Error(`${t} The "spec" field must be a valid URL when provided as a string.`);
		let e = new URL(n);
		if (e.protocol !== `https:` && e.protocol !== `http:`) throw Error(`${t} The "spec" URL must use the http or https protocol, got "${e.protocol}".`);
	} else if (typeof n != `object` || !n || Array.isArray(n)) throw Error(`${t} The "spec" field must be a URL string or an inline OpenAPI document object.`);
}
function validateBaseUrl(e, t) {
	if (e.baseUrl === void 0) return;
	if (typeof e.baseUrl != `string` || !URL.canParse(e.baseUrl)) throw Error(`${t} The "baseUrl" field must be a valid URL when provided.`);
	let n = new URL(e.baseUrl);
	if (n.protocol !== `https:` && n.protocol !== `http:`) throw Error(`${t} The "baseUrl" field must use the http or https protocol, got "${n.protocol}".`);
}
function validateUrl(e, t) {
	if (typeof e.url != `string` || !URL.canParse(e.url)) throw Error(`${t} The "url" field must be a valid URL.`);
	let n = new URL(e.url);
	if (n.protocol !== `https:` && n.protocol !== `http:`) throw Error(`${t} The "url" field must use the http or https protocol, got "${n.protocol}".`);
}
function validateDescription(e, t) {
	if (typeof e.description != `string` || e.description.length === 0) throw Error(`${t} The "description" field must be a non-empty string.`);
}
function validateInstanceKey(e, t) {
	if (e.instanceKey !== void 0 && (typeof e.instanceKey != `string` || e.instanceKey.length === 0)) throw Error(`${t} The "instanceKey" field must be a non-empty string.`);
}
function normalizeAuthorization(e, t) {
	if (e.auth === void 0) return;
	if (typeof e.auth == `function`) return e.auth;
	let n = expectObjectRecord(e.auth, `${t} The "auth" field must be an object with a "getToken" method or a function.`);
	return expectOnlyKnownKeys(n, KNOWN_AUTHORIZATION_KEYS, `${t} The "auth" field`), normalizeAuthorizationSpec(n, t);
}
function normalizeHeaders(e, t) {
	if (e.headers === void 0) return;
	if (typeof e.headers == `function`) return e.headers;
	if (typeof e.headers != `object` || e.headers === null || Array.isArray(e.headers)) throw Error(`${t} The "headers" field must be a plain object or a function.`);
	let n = e.headers;
	for (let [e, r] of Object.entries(n)) {
		let n = typeof r;
		if (n !== `string` && n !== `function` && n !== `object` || n === `object` && (r === null || typeof r.then != `function`)) throw Error(`${t} The "headers.${e}" value must be a string, Promise, or function.`);
	}
	return n;
}
function normalizeToolFilter(e, t) {
	return normalizeFilterField(e, `tools`, t);
}
function normalizeFilterField(e, t, n) {
	let r = e[t];
	if (r === void 0) return;
	if (typeof r != `object` || !r || Array.isArray(r)) throw Error(`${n} The "${t}" field must specify either "allow" or "block".`);
	let i = r;
	let a = `allow` in i;
	let o = `block` in i;
	if (a && o) throw Error(`${n} The "${t}" field must specify either "allow" or "block", not both.`);
	if (!a && !o) throw Error(`${n} The "${t}" field must specify either "allow" or "block".`);
	return a ? (validateStringArray(i.allow, `${n} The "${t}.allow"`), { allow: i.allow }) : (validateStringArray(i.block, `${n} The "${t}.block"`), { block: i.block });
}
function validateStringArray(e, t) {
	if (!Array.isArray(e)) throw Error(`${t} field must be an array of strings.`);
	for (let n = 0; n < e.length; n++) if (typeof e[n] != `string`) throw Error(`${t}[${n}] must be a string.`);
}
function normalizeHookHandlers(e, t) {
	let n = `the hook export "${t.exportName ?? `default`}" from "${t.logicalPath}"`;
	let r = expectObjectRecord(e, `Expected ${n} to return an object.`);
	assertHookForm(r, `The hook export "${t.exportName ?? `default`}" from "${t.logicalPath}"`);
	let i = r.events === void 0 ? {} : expectObjectRecord(r.events, `Expected ${n} to expose \`events\` as an object.`);
	let a = {};
	for (let [e, r] of Object.entries(i)) {
		if (r === void 0) continue;
		let i = removedEventKeyMessage(e);
		if (i !== void 0) throw Error(`Hook "${t.logicalPath}" handles ${i}`);
		a[e] = expectFunction(r, `Expected ${n} to provide a function for "events.${e}".`);
	}
	return a;
}
const MEMORY_DEFINITION_BRAND = Symbol.for(`eve:memory-definition`);
function isMemoryDefinition(e) {
	return typeof e == `object` && !!e && Reflect.get(e, MEMORY_DEFINITION_BRAND) === !0;
}
function memoryMismatch(e) {
	return `Expected the memory export "${e.exportName ?? `default`}" from "${e.logicalPath}" to be created with defineMemory().`;
}
function normalizeMemoryDefinition(e, t) {
	if (!isMemoryDefinition(e)) throw Error(t);
	let n = expectObjectRecord(e, t);
	if (expectOnlyKnownKeys(n, [
		`description`,
		`namespace`,
		`provider`,
		`scope`,
		`supersede`
	], t), n.description !== void 0 && (typeof n.description != `string` || n.description.trim().length === 0)) throw Error(`${t} "description" must be a non-empty string when provided.`);
	if (n.namespace !== void 0 && n.namespace !== null && typeof n.namespace != `string` && typeof n.namespace != `function`) throw Error(`${t} "namespace" must be a string, null, or resolver.`);
	if (n.scope !== null && typeof n.scope != `string` && typeof n.scope != `function`) throw Error(`${t} "scope" must be a string, null, or resolver.`);
	if (n.supersede !== void 0 && n.supersede !== `hide` && n.supersede !== `append`) throw Error(`${t} "supersede" must be "hide" or "append".`);
	let r = expectObjectRecord(n.provider, `${t} "provider" must be an object.`);
	expectOnlyKnownKeys(r, [
		`recall`,
		`capture`,
		`tools`
	], `${t} "provider"`);
	let i = expectObjectRecord(r.recall, `${t} "provider.recall" must be an object.`);
	if (expectOnlyKnownKeys(i, [`turn.started`], `${t} "provider.recall"`), typeof i[`turn.started`] != `function`) throw Error(`${t} provider.recall["turn.started"] must be a function.`);
	if (r.capture !== void 0) {
		let e = expectObjectRecord(r.capture, `${t} "provider.capture" must be an object when provided.`);
		expectOnlyKnownKeys(e, [`compaction.requested`, `turn.completed`], `${t} "provider.capture"`);
		for (let n of [`compaction.requested`, `turn.completed`]) if (e[n] !== void 0 && typeof e[n] != `function`) throw Error(`${t} provider.capture[${JSON.stringify(n)}] must be a function when provided.`);
	}
	if (r.tools !== void 0 && typeof r.tools != `function`) throw Error(`${t} "provider.tools" must be a function when provided.`);
	return e;
}
const IN_PROCESS_COMPILE_KEY = Symbol.for(`eve.in-process-compile`);
function isInProcessCompile() {
	return contextScopeValue(IN_PROCESS_COMPILE_KEY) === !0;
}
function normalizeToolDefinition(e, t) {
	if (isDynamicSentinel(e)) return assertDynamicSentinelKeys(e, t), { kind: `dynamic-tool` };
	if (isDisabledToolSentinel(e)) return { kind: `disabled` };
	if (isWebSearchToolDefinition(e)) {
		let n = expectObjectRecord(e, t);
		if (n.deferred !== void 0) throw Error(`${t} Provider tools can't be deferred: the provider has to see their definition. Remove "deferred".`);
		expectOnlyKnownKeys(n, [
			`fallback`,
			`kind`,
			`provider`
		], t);
		let r = expectOneOf(n.provider, WEB_SEARCH_PROVIDERS, `provider`, t);
		if (n.fallback === void 0) return {
			kind: `web-search-tool`,
			selection: { provider: r }
		};
		if (r !== `native`) throw Error(`${t} "fallback" applies only to provider "native"; provider "${r}" serves every AI Gateway model.`);
		return {
			kind: `web-search-tool`,
			selection: {
				fallback: expectOneOf(n.fallback, WEB_SEARCH_FALLBACK_PROVIDERS, `fallback`, t),
				provider: r
			}
		};
	}
	let n = expectObjectRecord(e, t);
	let r = isWorkflowToolDefinition(e) ? readCompiledWorkflowEntry(n, t) : void 0;
	if (r === void 0 && readWorkflowFunctionId(n.execute) !== void 0) throw Error(`${t} Workflow executors require defineWorkflowTool() from "eve/tools". Replace defineTool() or the bare tool object with defineWorkflowTool().`);
	if (r !== void 0 && r.entryPoint !== `execute` && n.endsTurn !== void 0) throw Error(`${t} "endsTurn" applies only to execute(); task() calls return a receipt and serve() calls settle later, so they can't end the turn.`);
	expectOnlyKnownKeys(n, [
		`availableInSubagents`,
		`deferred`,
		`endsTurn`,
		`label`,
		`auth`,
		`description`,
		`execute`,
		`inputSchema`,
		`approval`,
		`outputSchema`,
		`toModelOutput`,
		...r === void 0 ? [] : [r.entryPoint]
	], t);
	let i = n.inputSchema === void 0 ? null : serializeInputSchema(n.inputSchema);
	r?.entryPoint === `serve` && assertNoOwnTaskIdInput(i, t);
	let a = serializeOutputSchema(n.outputSchema);
	let o = readToolBehavior(e);
	let s = readWorkflowProgramOptions(e);
	let c = r !== void 0 || n.execute !== void 0;
	!c && o?.handling?.kind !== `dispatch` && expectFunction(n.execute, t);
	let l = {
		availableInSubagents: n.availableInSubagents === void 0 ? void 0 : expectBoolean(n.availableInSubagents, t),
		deferred: n.deferred === void 0 ? void 0 : expectBoolean(n.deferred, t),
		description: expectString(n.description, t),
		endsTurn: n.endsTurn === void 0 || typeof n.endsTurn == `boolean` ? n.endsTurn : expectFunction(n.endsTurn, t),
		hasApproval: n.approval !== void 0,
		hasExecute: c,
		hasModelOutputProjection: n.toModelOutput !== void 0,
		inputSchema: i,
		modelInputSchema: modelInputSchemaOf(n.inputSchema, r?.entryPoint === `serve` || o?.handling?.kind === `dispatch`)
	};
	if (o !== void 0 && (l.behavior = o), s !== void 0 && (l.workflowProgram = s), r === void 0 ? c && (l.execute = expectFunction(n.execute, t)) : l.workflow = r, a !== void 0 && (l.outputSchema = a), n.label !== void 0 && n.label !== !1) {
		let e = expectObjectRecord(n.label, t);
		expectOnlyKnownKeys(e, [
			`start`,
			`complete`,
			`delta`
		], t), expectFunction(e.start, t), e.complete !== void 0 && expectFunction(e.complete, t), e.delta !== void 0 && expectFunction(e.delta, t);
	}
	if (n.approval !== void 0 && normalizeApproval(n.approval, t), n.toModelOutput !== void 0 && expectFunction(n.toModelOutput, t), n.auth !== void 0) {
		let e = expectObjectRecord(n.auth, t);
		expectFunction(e.getToken, t);
	}
	return {
		kind: `tool`,
		definition: l
	};
}
function readCompiledWorkflowEntry(e, t) {
	let [n] = readWorkflowToolEntryPoints(e);
	let r = n === void 0 ? void 0 : e[n];
	let i = typeof r == `function` ? readWorkflowFunctionId(r) : void 0;
	if (i === void 0 && typeof r == `function` && isInProcessCompile() && (i = `in-process-workflow:${n}:${randomUUID()}`), n === void 0 || i === void 0) throw Error(`${t} defineWorkflowTool() requires a compiled workflow executor. Start execute, task, or serve with "use workflow" and export defineWorkflowTool() as the default export of a static tool module.`);
	return {
		entryPoint: n,
		workflowId: i
	};
}
function modelInputSchemaOf(e, t) {
	let n = toInputSchema(e) ?? UNSPECIFIED_INPUT_SCHEMA;
	return serializeModelInputSchema(t ? withTaskIdSchema(n) : n);
}
function expectOneOf(e, t, n, r) {
	let i = expectString(e, r);
	if (!t.includes(i)) throw Error(`${r} Expected "${n}" to be one of: ${t.join(`, `)}.`);
	return i;
}
function createConnectionInstanceId(e) {
	return `connection:${createHash(`sha256`).update(JSON.stringify([
		e.sourceId,
		e.connectionName,
		e.protocol,
		e.url,
		e.instanceKey ?? ``
	])).digest(`base64url`)}`;
}
const AGENT_TOOL_MODELS = Symbol.for(`eve.agent-tool-models`);
function readAgentToolModels(e) {
	if (typeof e == `object` && e) return e[AGENT_TOOL_MODELS];
}
const SANDBOX_PARENT = Symbol.for(`eve.sandbox-parent-definition`);
const SANDBOX_SELECTOR = Symbol.for(`eve.sandbox-selector`);
var ResolveAgentError = class extends Error {
	logicalPath;
	nodeId;
	sourceId;
	constructor(e, t = {}) {
		super(e), this.name = `ResolveAgentError`, t.logicalPath !== void 0 && (this.logicalPath = t.logicalPath), t.nodeId !== void 0 && (this.nodeId = t.nodeId), t.sourceId !== void 0 && (this.sourceId = t.sourceId);
	}
};
const sourceRefOf = (e) => ({
	...e.exportName !== void 0 && { exportName: e.exportName },
	logicalPath: e.logicalPath,
	sourceId: e.sourceId,
	sourceKind: `module`
});
const toRuntimeNodeId = (e) => e === "__root__" ? "__root__" : e;
const omitUndefined = (e) => Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
const deriveMemorySlot = (e) => {
	let t = stripLogicalPathExtension(e);
	return t === `memory` ? `memory` : t.slice(7);
};
function resolveDynamicSourceFromValue(e, t, n) {
	let r = `the ${n} export "${e.exportName ?? `default`}" from "${e.logicalPath}"`;
	if (!isDynamicSentinel(t)) throw Error(`Expected ${r} to be created by defineDynamic().`);
	return assertDynamicSentinelKeys(t, `The ${r.slice(4)}:`), { evaluate: dynamicEvaluate(t) };
}
function tryDynamic(e, t, n, r, i) {
	if (isDynamicSentinel(n)) return assertDynamicSentinelKeys(n, `Expected the ${e} export "${t.exportName ?? `default`}" from "${t.logicalPath}" to match the public eve shape.`), {
		...sourceRefOf(t),
		evaluate: dynamicEvaluate(n),
		...i.kind === `extension` && { extensionNamespace: i.namespace },
		kind: e,
		slug: r
	};
}
function extractToolOptionalHooks(e, t) {
	let optFn = (e, t) => e === void 0 ? void 0 : expectFunction(e, t);
	let n;
	if (e.label === !1) n = !1;
	else if (e.label !== void 0) {
		let r = expectObjectRecord(e.label, `Expected tool "${t}" to provide a valid label definition.`);
		n = {
			complete: optFn(r.complete, `Expected tool "${t}" to provide a valid label.complete function.`),
			delta: optFn(r.delta, `Expected tool "${t}" to provide a valid label.delta function.`),
			start: expectFunction(r.start, `Expected tool "${t}" to provide a valid label.start callback function.`)
		};
	}
	return {
		...n !== void 0 && { label: n },
		...e.approval !== void 0 && { approval: normalizeApproval(e.approval, `Expected tool "${t}" to provide a valid approval definition.`) },
		...e.endsTurn !== void 0 && { endsTurn: typeof e.endsTurn == `boolean` ? e.endsTurn : expectFunction(e.endsTurn, `Expected tool "${t}" to provide endsTurn as a boolean or a function.`) },
		...e.toModelOutput !== void 0 && { toModelOutput: expectFunction(e.toModelOutput, `Expected tool "${t}" to provide a toModelOutput function.`) }
	};
}
function createWebSearchToolDefinition(e, t, n) {
	return frameworkTool({
		behavior: {
			availability: [],
			handling: {
				kind: `provider-tool`,
				...t
			}
		},
		description: "Search the web for real-time information. Use this to find up-to-date information about current events, recent developments, or topics that may have changed since the knowledge cutoff.",
		hasModelOutputProjection: !1,
		inputSchema: null,
		name: `web_search`,
		owner: n,
		...sourceRefOf(e)
	});
}
function resolveToolValue(e, t, n) {
	let r = normalizeToolDefinition(t, `Expected the tool export "${e.exportName ?? `default`}" from "${e.logicalPath}" to match the public eve shape.`);
	let i = stripLogicalPathExtension(e.logicalPath).replace(/^tools\//, ``).replaceAll(`/`, `-`);
	let a = eveNamespaceReservation(i);
	if (a !== void 0) throw Error(`Tool "${e.logicalPath}" uses the reserved name "${i}". Rename its path; ${a}.`);
	if (r.kind === `disabled`) return {
		kind: `disabled`,
		name: i
	};
	if (r.kind === `web-search-tool`) {
		if (i !== `web_search`) throw Error(`The webSearch() definition must be exported from "tools/web_search.ts", not "${e.logicalPath}".`);
		return {
			definition: createWebSearchToolDefinition(e, r.selection, n),
			hasExecute: !1,
			kind: `web-search-tool`
		};
	}
	if (r.kind === `dynamic-tool`) return {
		definition: tryDynamic(`tool`, e, t, i, n),
		kind: `dynamic`
	};
	let o = r.definition;
	let s = { suspend: o.workflow === void 0 ? `none` : `workflow` };
	let c = o.workflow === void 0 ? o.behavior === void 0 ? {
		availability: [],
		shape: s
	} : {
		...o.behavior,
		shape: s
	} : {
		availability: [],
		handling: {
			kind: `workflow-tool`,
			...o.workflow
		},
		shape: s
	};
	let l = {
		availableInSubagents: o.availableInSubagents,
		behavior: c,
		deferred: o.deferred,
		description: o.description,
		hasModelOutputProjection: o.hasModelOutputProjection,
		...o.modelInputSchema !== void 0 && { modelInputSchema: o.modelInputSchema },
		name: i,
		owner: n,
		...sourceRefOf(e)
	};
	if (!o.hasExecute) return {
		definition: {
			...l,
			inputSchema: toInputSchema(o.inputSchema ?? null),
			outputSchema: toOutputSchema(o.outputSchema)
		},
		hasExecute: !1,
		kind: `tool`
	};
	let u = expectObjectRecord(t, `Expected the tool export "${e.exportName ?? `default`}" from "${e.logicalPath}" to return an object.`);
	registerDefinitionSource(u, {
		kind: `tool`,
		logicalPath: e.logicalPath,
		name: i
	}, `tool:${u.description}`);
	let d = c.handling;
	let f = d?.kind === `workflow-tool` || d?.kind === `dispatch` ? void 0 : expectFunction(u.execute, `Expected the tool export "${e.exportName ?? `default`}" from "${e.logicalPath}" to provide an execute function.`);
	let p = readAgentToolModels(u);
	let m = o.workflowProgram;
	let h = d?.kind === `workflow-tool` || d?.kind === `dispatch` && isWorkflowToolDefinition(u);
	let g = {
		...l,
		...p !== void 0 && { agentToolModels: p },
		execute: f,
		executeInput: m === void 0 ? void 0 : (e) => createWorkflowProgramExecuteInput(m, e),
		inputSchema: isToolSchema(u.inputSchema) ? u.inputSchema : toInputSchema(o.inputSchema ?? null),
		outputSchema: isToolSchema(u.outputSchema) ? u.outputSchema : toOutputSchema(o.outputSchema),
		...h && { workflowDefinition: u },
		...m !== void 0 && { workflowProgram: m },
		...extractToolOptionalHooks(u, e.logicalPath)
	};
	let _ = isFrameworkTool(u) ? frameworkTool(g) : g;
	let v = isInteractionOnly(u.execute) ? markInteractionOnly(_) : _;
	return {
		definition: isPromotesToTask(u.execute) ? markPromotesToTask(v) : v,
		hasExecute: !0,
		kind: `tool`
	};
}
function buildConnectionFromProtocol(e, t, n, r) {
	let { dynamic: i, message: a } = r;
	let o = i ? void 0 : expectObjectRecord(t, a);
	let s = o?.auth;
	let c = s === void 0 ? void 0 : typeof s == `function` ? s : normalizeAuthorizationSpec(s, `Connection "${n.connectionName}" at "${n.logicalPath}":`);
	let l = i ? void 0 : extractVercelConnectMetadata(typeof s == `object` && s ? s.vercelConnect : void 0);
	let u = e === `openapi`;
	let d = u ? normalizeOpenApiConnectionDefinition(t, a) : void 0;
	let f = u ? void 0 : normalizeMcpClientConnectionDefinition(t, a);
	let p = d ?? f;
	let m = d ? d.baseUrl ?? `` : f.url;
	if (registerDefinitionSource(t, {
		kind: `connection`,
		logicalPath: n.logicalPath,
		name: n.connectionName
	}, i ? void 0 : connectionDefinitionKey(m, p.description)), i && p.auth !== void 0 && p.instanceKey === void 0) throw Error(`${a} Authenticated dynamic connections must set "instanceKey" so eve can isolate their cached schemas and auth state across principals.`);
	if (i && f?.experimental?.events !== void 0) throw Error(`${a} experimental_events requires a statically authored connection so eve can mount its receiver at build time.`);
	let h = i ? p.auth : c;
	let g;
	if (!i && f?.experimental?.events !== void 0) {
		let e = typeof h == `object` ? h : void 0;
		if (e?.vercelConnect?.experimental_events === void 0) throw new ResolveAgentError(`Connection "${n.connectionName}": experimental.events requires a static Connect auth provider with the events bridge.`, {
			logicalPath: n.logicalPath,
			sourceId: n.sourceId
		});
		g = {
			authorization: e,
			backend: e.vercelConnect.experimental_events,
			callbacks: f.experimental.events,
			connector: e.vercelConnect.connector
		};
	}
	return omitUndefined({
		approval: p.approval,
		authorization: h,
		connectionName: n.connectionName,
		description: p.description,
		experimental_events: g,
		exportName: n.exportName,
		forwardPrincipal: f?.forwardPrincipal,
		headers: i ? p.headers : o.headers,
		instanceId: createConnectionInstanceId({
			connectionName: n.connectionName,
			instanceKey: p.instanceKey,
			protocol: e,
			sourceId: n.sourceId,
			url: m
		}),
		listingTimeoutMs: f?.listingTimeoutMs,
		logicalPath: n.logicalPath,
		protocol: e,
		protocolVersionDiscovery: f?.protocolVersionDiscovery,
		sourceId: n.sourceId,
		sourceKind: `module`,
		spec: u ? i ? d.spec : o.spec : void 0,
		toolCall: i ? p.toolCall : o.toolCall,
		tools: i ? u ? d.operations : f.tools : u ? o.operations : o.tools,
		url: m,
		vercelConnect: l
	});
}
function resolveConnectionValue(e, t, n) {
	let r = `Expected the connection export "${e.exportName ?? `default`}" from "${e.logicalPath}" to match the public eve shape.`;
	let i = tryDynamic(`connection`, e, t, e.connectionName, n);
	if (i !== void 0) return {
		definition: i,
		kind: `dynamic`
	};
	let a = eveNamespaceReservation(e.connectionName);
	if (a !== void 0) throw Error(`Connection "${e.logicalPath}" uses the reserved name "${e.connectionName}". Rename its path; ${a}.`);
	let o = readStampedConnectionProtocol(t);
	if (o === void 0) throw Error(`Connection "${e.logicalPath}" exports a plain object. Wrap it in defineMcpClientConnection({...}) or defineOpenAPIConnection({...}) from "eve/connections"; plain objects no longer default to MCP.`);
	return {
		definition: buildConnectionFromProtocol(o, t, e, {
			dynamic: !1,
			message: r
		}),
		kind: `connection`
	};
}
function resolveDynamicConnectionValue(e, t) {
	let n = readStampedConnectionProtocol(e);
	let r = `Dynamic connection "${t.connectionName}" from "${t.logicalPath}" must be created by defineMcpClientConnection() or defineOpenAPIConnection().`;
	if (n === void 0) throw Error(r);
	return buildConnectionFromProtocol(n, e, t, {
		dynamic: !0,
		message: r
	});
}
function channelRouteFromNormalized(e, t) {
	let n = t.routes.find((t) => t.method.toUpperCase() === e.method.toUpperCase() && t.path === e.urlPath);
	let r = `channel:${e.name}`;
	setChannelInstrumentationKind(t, r), t.adapter && t.adapter.kind !== "http" && (t.adapter.kind = r);
	let i = n !== void 0 && e.method !== `WEBSOCKET` && isHttpRouteDefinition(n) ? n : void 0;
	let a = n !== void 0 && e.method === `WEBSOCKET` && isWebSocketRouteDefinition(n) ? n : void 0;
	return {
		adapter: t.adapter,
		...e.adapterKind !== void 0 && { adapterKind: e.adapterKind },
		cors: e.cors,
		definition: t,
		fetch: async (e, t) => i ? i.handler(e, t) : Response.json({
			error: `No matching route handler.`,
			ok: !1
		}, { status: 404 }),
		handler: i?.handler,
		...e.manifest !== void 0 && { manifest: e.manifest },
		method: e.method,
		name: e.name,
		receive: t.receive,
		turnPolicy: t.turnPolicy,
		urlPath: e.urlPath,
		...e.vercelConnect !== void 0 && { vercelConnect: e.vercelConnect },
		websocket: a?.handler,
		...sourceRefOf(e)
	};
}
function resolveChannelValue(e, t) {
	let n = stripLogicalPathExtension(e.logicalPath).replace(/^channels\//, ``);
	if (isDisabledRouteSentinel(t)) return {
		kind: `disabled`,
		name: n
	};
	let r = normalizeChannelDefinition(t, `Expected the channel export "${e.exportName ?? `default`}" from "${e.logicalPath}" to match the public eve shape.`);
	let i = getChannelBuildMetadata(r, n);
	for (let t of r.routes) if (readWorkflowFunctionId(t.handler) !== void 0) throw Error(`${e.logicalPath} (${t.method} ${t.path}): ${workflowCallbackErrorMessage(`channel`)}`);
	let a = r.adapter?.kind;
	let o = typeof a == `string` && a.length > 0 ? a : void 0;
	let s = extractVercelConnectMetadata(i?.externalCredentials);
	let c = r.routes.map((t) => ({
		...o !== void 0 && { adapterKind: o },
		...r.cors !== void 0 && { cors: r.cors },
		...sourceRefOf(e),
		kind: `channel`,
		...i?.manifest !== void 0 && { manifest: i.manifest },
		method: t.method.toUpperCase(),
		name: n,
		urlPath: t.path,
		...s !== void 0 && { vercelConnect: s }
	}));
	let l = new Map(c.map((e) => [`${e.sourceId}\0${e.method}\0${e.urlPath}`, channelRouteFromNormalized(e, r)]));
	return {
		descriptors: c,
		kind: `channel`,
		name: n,
		offersSubscriptions: r.onEvent !== void 0,
		resolved: l
	};
}
function resolveSandboxNamespace(e, t, n, r) {
	if (r === !0) return {
		...sourceRefOf(e),
		kind: `parent`,
		revisionHash: n,
		selector: defineParentSandbox()
	};
	let i = expectObjectRecord(t, `Missing sandbox module "${e.logicalPath}".`);
	let a = getAuthoredModuleExport(i, e);
	if (typeof a != `function` || Reflect.get(a, SANDBOX_SELECTOR) !== !0) throw Error(`Expected sandbox "${e.logicalPath}" to default-export defineSandbox().`);
	if (Reflect.get(a, SANDBOX_PARENT) === !0) return {
		...sourceRefOf(e),
		kind: `parent`,
		revisionHash: n,
		selector: defineParentSandbox()
	};
	let o = isSandboxEnvironment(i.environment);
	let s = o ? i.environment : getBoundSandboxEnvironment(a);
	if (!isSandboxEnvironment(s)) throw Error(`Sandbox "${e.logicalPath}" must export an environment. Add \`export const environment = DefaultSandbox.environment();\` (or another provider's environment) and open it in the selector.`);
	return {
		...sourceRefOf(e),
		environment: s,
		...o && { environmentExportName: `environment` },
		kind: `independent`,
		providerName: s.provider,
		revisionHash: n,
		selector: a
	};
}
function resolveInstructionsValue(e, t, n) {
	if (e.sourceKind === `module`) {
		let r = tryDynamic(`instructions`, e, t, stripLogicalPathExtension(e.logicalPath).replace(/^instructions\//, ``), n);
		if (r !== void 0) return {
			definition: r,
			kind: `dynamic`
		};
	}
	let r = normalizeInstructionsDefinition(t, e.sourceKind === `markdown` ? `Expected the compiled instructions definition at "${e.logicalPath}" to match the public eve shape.` : `Expected the instructions export "${e.exportName ?? `default`}" from "${e.logicalPath}" to match the public eve shape.`);
	return {
		definition: {
			content: r.content,
			logicalPath: e.logicalPath,
			name: stripLogicalPathExtension(e.logicalPath),
			owner: n,
			role: r.role,
			sourceId: e.sourceId,
			sourceKind: e.sourceKind,
			...e.sourceKind === `module` && e.exportName !== void 0 && { exportName: e.exportName }
		},
		kind: `instructions`
	};
}
function resolveSkillValue(e, t, n) {
	if (e.sourceKind === `skill-package`) return assertSkillName(e), {
		definition: {
			...e,
			metadata: e.metadata === void 0 ? void 0 : { ...e.metadata },
			owner: n
		},
		kind: `skill`
	};
	let r = stripLogicalPathExtension(e.logicalPath).replace(/^skills\//, ``);
	if (e.sourceKind === `module`) {
		let i = tryDynamic(`skill`, e, t, r, n);
		if (i !== void 0) return {
			definition: i,
			kind: `dynamic`
		};
	}
	let i = normalizeSkillDefinition(t, e.sourceKind === `markdown` ? `Expected the compiled skill definition at "${e.logicalPath}" to match the public eve shape.` : `Expected the skill export "${e.exportName ?? `default`}" from "${e.logicalPath}" to match the public eve shape.`);
	let a = {
		content: i.content,
		deferred: i.deferred,
		description: i.description,
		files: i.files,
		license: i.license,
		logicalPath: e.logicalPath,
		metadata: i.metadata === void 0 ? void 0 : { ...i.metadata },
		name: r,
		owner: n,
		sourceId: e.sourceId,
		sourceKind: e.sourceKind,
		...e.sourceKind === `module` && e.exportName !== void 0 && { exportName: e.exportName }
	};
	return assertSkillName(a), {
		definition: a,
		kind: `skill`
	};
}
function assertSkillName(e) {
	let t = eveNamespaceReservation(e.name);
	if (t !== void 0) throw Error(`Skill "${e.logicalPath}" uses the reserved name "${e.name}". Rename its path; ${t}.`);
}
function resolveScheduleValue(e, t, n) {
	let r = normalizeScheduleDefinition(t, e.sourceKind === `markdown` ? `Expected the compiled schedule definition at "${e.logicalPath}" to match the public eve shape.` : `Expected the schedule export "${e.exportName ?? `default`}" from "${e.logicalPath}" to match the public eve shape.`);
	if (readWorkflowFunctionId(r.run) !== void 0) throw Error(`${e.logicalPath}: ${workflowCallbackErrorMessage(`schedule`)}`);
	return {
		cron: r.cron,
		...r.timezone !== void 0 && { timezone: r.timezone },
		hasRun: r.run !== void 0,
		logicalPath: e.logicalPath,
		...r.content !== void 0 && { markdown: r.content.trim() },
		name: stripLogicalPathExtension(e.logicalPath).replace(/^schedules\//, ``),
		owner: n,
		...r.run !== void 0 && { run: r.run },
		sourceId: e.sourceId,
		sourceKind: e.sourceKind,
		...e.sourceKind === `module` && e.exportName !== void 0 && { exportName: e.exportName }
	};
}
function resolveScheduleCollectionValues(e, t, n, r) {
	let i = normalizeScheduleCollectionDefinition(t, `Expected the schedule collection export "${e.exportName ?? `default`}" from "${e.logicalPath}" to match the public eve shape.`);
	let a = i.id ?? stripLogicalPathExtension(e.logicalPath).replace(/^schedules\//u, ``);
	let make = (t, i, a) => {
		stampScheduleCollectionSource(i, {
			application: n,
			collection: t,
			logicalPath: e.logicalPath,
			sourceId: e.sourceId
		});
		let o = i.tool !== !1 && !r.has(scheduleCollectionToolSlot({
			name: t,
			namedScope: a
		}));
		return {
			...sourceRefOf(e),
			definition: i,
			kind: `schedules`,
			name: t,
			...a !== void 0 && { namedScope: a },
			...o && { offersTools: !0 }
		};
	};
	return i.scopes === void 0 ? [make(a, i)] : Object.entries(i.scopes).map(([e, t]) => {
		let n = typeof t == `object` ? t.description : void 0;
		return make(namedScopeCollectionName(a, e, t), namedScopeDefinition(i, e), {
			definition: a,
			name: e,
			...n !== void 0 && { description: n }
		});
	});
}
function resolveHookValue(e, t) {
	return {
		...sourceRefOf(e),
		events: normalizeHookHandlers(t, e),
		kind: `hook`,
		slug: stripLogicalPathExtension(e.logicalPath).replace(/^hooks\//, ``)
	};
}
function resolveMemoryValue(e, t, n) {
	let r = deriveMemorySlot(e.logicalPath);
	return {
		...normalizeMemoryDefinition(t, memoryMismatch(e)),
		...sourceRefOf(e),
		kind: `memory`,
		...!n.has(r) && { offersTools: !0 },
		slot: r
	};
}
async function resolveRemoteAgentValue(e, t, n = {}) {
	let r = expectObjectRecord(t, `Expected remote agent source "${e.logicalPath}" to export an object.`);
	let i;
	if (typeof r.url == `function`) {
		if (n.deferUrl) i = ``;
		else {
			let t = await r.url();
			if (typeof t != `string` || t.trim().length === 0) throw new ResolveAgentError(`Remote agent "${e.logicalPath}" url() must return a non-empty string.`, { logicalPath: e.logicalPath });
			i = t.trim();
		}
	} else if (typeof e.url == `string` && e.url.length > 0) i = e.url;
	else throw new ResolveAgentError(`Remote agent "${e.logicalPath}" has no url.`, { logicalPath: e.logicalPath });
	let a = typeof r.headers == `function` ? r.headers : typeof r.headers == `object` && r.headers !== null && !Array.isArray(r.headers) ? Object.fromEntries(Object.entries(r.headers).filter((e) => typeof e[1] == `string`)) : void 0;
	return {
		...typeof r.auth == `function` && { auth: r.auth },
		description: e.description,
		...r.forwardPrincipal === !0 && { forwardPrincipal: !0 },
		...a !== void 0 && { headers: a },
		kind: `remote`,
		...sourceRefOf(e),
		name: e.name,
		nodeId: toRuntimeNodeId(e.nodeId),
		path: e.path,
		tool: e.tool,
		url: i
	};
}
function resolveAgentConfig(e, t) {
	let n;
	let r;
	let i;
	let a;
	let o;
	let s = e.limits === void 0 ? void 0 : { ...e.limits };
	if (t !== void 0) {
		let c = e.source.logicalPath;
		let l = normalizeAgentDefinition(t, `Expected the authored agent config export "${e.source.exportName ?? `default`}" from "${c}" to match the public eve shape.`);
		n = l.approval, r = l.experimental?.compaction;
		let toLive = (e) => isDefinedModel(e) || isRuntimeLanguageModel(e) ? registerLiveRuntimeModel(e) : void 0;
		e.model?.source !== void 0 && (i = toLive(l.model)), e.compaction.model?.source !== void 0 && (a = toLive(l.compaction?.model)), e.dynamicModel !== void 0 && isDynamicModelDefinition(l.model) && (o = l.model), l.limits !== void 0 && (s = { ...l.limits });
	}
	let withLive = (e, t) => ({
		...e,
		...t !== void 0 && { liveModelId: t },
		...e.source !== void 0 && { source: sourceRefOf(e.source) }
	});
	let c = e.experimental !== void 0 || r !== void 0 ? {
		...r !== void 0 && { compaction: r },
		...e.experimental?.workflow !== void 0 && { workflow: { ...e.experimental.workflow } }
	} : void 0;
	let l = {
		...n !== void 0 && { approval: n },
		...e.build !== void 0 && { build: e.build },
		compaction: {
			...e.compaction.model !== void 0 && { model: withLive(e.compaction.model, a) },
			...e.compaction.thresholdPercent !== void 0 && { thresholdPercent: e.compaction.thresholdPercent }
		},
		...e.defaultTools !== void 0 && { defaultTools: e.defaultTools },
		...e.description !== void 0 && { description: e.description },
		...c !== void 0 && { experimental: c },
		...s !== void 0 && { limits: s },
		...e.modelRouting !== void 0 && { modelRouting: e.modelRouting },
		name: e.name,
		...e.reasoning !== void 0 && { reasoning: e.reasoning },
		source: sourceRefOf(e.source),
		...e.tool !== void 0 && { tool: e.tool }
	};
	return e.dynamicModel === void 0 ? {
		...l,
		model: withLive(e.model, i)
	} : {
		...l,
		dynamicModel: {
			...sourceRefOf(e.dynamicModel),
			...o !== void 0 && { definition: o }
		}
	};
}
function assertScheduleCollectionNameAvailable(e, t) {
	for (let n of e) {
		if (n.name === t.name) throw Error(`Schedule collections "${n.logicalPath}" and "${t.logicalPath}" both resolve to the name "${t.name}". Set a different "id" on one of them, or rename its file.`);
		let e = scheduleCollectionToolSlot(t);
		if (scheduleCollectionToolSlot(n) === e && (t.namedScope === void 0 || n.namedScope?.definition !== t.namedScope.definition || n.sourceId !== t.sourceId)) throw Error(`Schedule collections "${n.logicalPath}" ("${n.name}") and "${t.logicalPath}" ("${t.name}") both name their tools "${e}". Set a different "id" on one of them, or rename its file.`);
	}
}
const DESCRIPTORS_KEY = Symbol.for(`eve.bundled-node-descriptors`);
const descriptors = () => globalThis[DESCRIPTORS_KEY] ??= /* @__PURE__ */ new WeakMap();
const setBundledNodeDescriptor = (e, t) => void descriptors().set(e, t);
const collectToolFileSlots = (e, t, n) => /* @__PURE__ */ new Set([
	...e.flatMap((e) => e.owner.kind === `framework` ? [] : [e.name]),
	...t.flatMap((e) => e.kind === `tool` && e.extensionNamespace === void 0 ? [e.slug] : []),
	...n
]);
async function resolveNodeFromModules(e, t) {
	let n = [];
	let r = [];
	let i = [];
	let a = [];
	let o = [];
	let s = [];
	let c = [];
	let l = [];
	let u = [];
	let d = [];
	let f = /* @__PURE__ */ new Map();
	let p = /* @__PURE__ */ new Map();
	let m = /* @__PURE__ */ new Set();
	let h = [];
	let g;
	let _ = e.config?.name ?? e.agentId ?? `agent`;
	let v = [...e.resources.filter((e) => e.kind === `schedule`), ...e.resources.filter((e) => e.kind !== `schedule`)];
	for (let y of v) {
		let keepModule = () => h.push({
			kind: y.kind,
			owner: y.owner,
			source: sourceRefOf(y.source)
		});
		let keepStatic = (e) => h.push({
			kind: y.kind,
			owner: y.owner,
			source: {
				logicalPath: y.source.logicalPath,
				sourceId: y.source.sourceId
			},
			staticValue: e
		});
		try {
			switch (y.kind) {
				case `channel`: {
					let e = resolveChannelValue(y.source, await t.loadExport(y.source, `channel`));
					if (e.kind === `disabled`) t.onDisabledChannel?.(y.source.sourceId);
					else {
						f.set(y.source.sourceId, y.owner), d.push(...e.descriptors);
						for (let [t, n] of e.resolved) p.set(t, n);
						e.offersSubscriptions && m.add(e.name);
					}
					break;
				}
				case `connection`: {
					let n = resolveConnectionValue(y.source, await t.loadExport(y.source, `connection`), y.owner);
					if (n.kind === `connection`) {
						if (n.definition.experimental_events !== void 0 && e.nodeId !== "__root__") throw Error(`experimental_events currently requires a root-agent connection.`);
						l.push(n.definition);
					} else r.push(n.definition);
					h.push({
						kind: `connection`,
						owner: y.owner,
						source: {
							...sourceRefOf(y.source),
							connectionName: y.source.connectionName
						}
					}), t.onRequireRuntimeEntry?.(y.source.sourceId);
					break;
				}
				case `hook`:
					r.push(resolveHookValue(y.source, await t.loadExport(y.source, `hook`))), keepModule(), t.onRequireRuntimeEntry?.(y.source.sourceId);
					break;
				case `instructions`: {
					if (y.staticValue !== void 0) {
						c.push(y.staticValue), h.push(y);
						break;
					}
					let e = y.source.sourceKind === `markdown` ? y.source.definition : await t.loadExport(y.source, `instructions`);
					let n = resolveInstructionsValue(y.source, e, y.owner);
					n.kind === `instructions` ? (c.push(n.definition), keepStatic(n.definition)) : (r.push(n.definition), keepModule(), t.onRequireRuntimeEntry?.(y.source.sourceId));
					break;
				}
				case `memory`: {
					let e = await t.loadExport(y.source, `memory`);
					resolveMemoryValue(y.source, e, /* @__PURE__ */ new Set()), i.push({
						source: y.source,
						value: e
					}), keepModule(), t.onRequireRuntimeEntry?.(y.source.sourceId);
					break;
				}
				case `sandbox`: {
					let e = y.revisionHash ?? await t.resolveSandboxRevisionHash(y.source);
					let n = y.inheritsParent ? void 0 : await t.loadNamespace(y.source, `sandbox`);
					g = resolveSandboxNamespace(y.source, n, e, y.inheritsParent), h.push({
						...g.kind === `parent` && { inheritsParent: !0 },
						kind: `sandbox`,
						owner: y.owner,
						revisionHash: g.revisionHash,
						source: sourceRefOf(y.source)
					}), g.kind !== `parent` && t.onRequireRuntimeEntry?.(y.source.sourceId);
					break;
				}
				case `schedule`: {
					if (y.staticValue !== void 0) {
						u.push(y.staticValue), h.push(y);
						break;
					}
					let e = y.source.sourceKind === `module` ? await t.loadExport(y.source, `schedule`) : y.source.definition;
					if (isScheduleCollectionDefinition(e)) {
						if (y.source.sourceKind !== `module`) throw Error(`Schedule collections must be authored as modules: "${y.source.logicalPath}".`);
						let n = resolveScheduleCollectionValues(y.source, e, _, /* @__PURE__ */ new Set());
						for (let e of n) assertScheduleCollectionNameAvailable(a, e), a.push(e);
						o.push({
							source: y.source,
							value: e
						}), keepModule(), t.onRequireRuntimeEntry?.(y.source.sourceId);
						break;
					}
					let n = resolveScheduleValue(y.source, e, y.owner);
					if (u.push(n), n.sourceKind === `module` && n.hasRun) keepModule(), t.onRequireRuntimeEntry?.(y.source.sourceId);
					else {
						let { run: e, ...t } = n;
						keepStatic(t);
					}
					break;
				}
				case `skill`: {
					if (y.staticValue !== void 0) {
						s.push(y.staticValue), h.push(y);
						break;
					}
					let e = y.source.sourceKind === `skill-package` ? void 0 : y.source.sourceKind === `markdown` ? y.source.definition : await t.loadExport(y.source, `skill`);
					let n = resolveSkillValue(y.source, e, y.owner);
					n.kind === `skill` ? (s.push(n.definition), keepStatic(n.definition)) : (r.push(n.definition), keepModule(), t.onRequireRuntimeEntry?.(y.source.sourceId));
					break;
				}
				case `tool`: {
					if (y.staticWebSearch !== void 0) {
						n.push(createWebSearchToolDefinition(y.source, y.staticWebSearch, y.owner)), h.push(y);
						break;
					}
					let e = resolveToolValue(y.source, await t.loadExport(y.source, `tool`), y.owner);
					if (e.kind === `disabled`) t.onDisabledTool?.(y.source.sourceId, e.name, a);
					else if (e.kind === `dynamic`) r.push(e.definition), keepModule(), t.onRequireRuntimeEntry?.(y.source.sourceId);
					else {
						if (e.kind === `web-search-tool` && y.owner.kind === `extension`) throw Error(`Web search cannot be configured by an extension source.`);
						if (n.push(e.definition), e.definition.behavior?.handling?.kind === `provider-tool`) {
							let { kind: t, ...n } = e.definition.behavior.handling;
							h.push({
								kind: `tool`,
								owner: y.owner,
								source: sourceRefOf(y.source),
								staticWebSearch: n
							});
						} else keepModule();
						(e.hasExecute || e.definition.behavior?.handling?.kind === `dispatch`) && t.onRequireRuntimeEntry?.(y.source.sourceId);
					}
					break;
				}
			}
		} catch (e) {
			throw !t.wrapErrors || e instanceof ResolveAgentError ? e : new ResolveAgentError(`Failed to resolve ${y.kind} from "${y.source.logicalPath}": ${toErrorMessage(e)}`, {
				logicalPath: y.source.logicalPath,
				sourceId: y.source.sourceId
			});
		}
	}
	if (g === void 0) throw Error(`Agent node "${e.nodeId}" has no selected sandbox source.`);
	for (let e of a) {
		let t = u.find((t) => t.name === e.name);
		if (t !== void 0) throw Error(`Schedule collection "${e.logicalPath}" and schedule "${t.logicalPath}" both resolve to the name "${e.name}". Set a different "id" on the collection, or rename one of the files.`);
	}
	e.subagentNames !== void 0 && assertStaticConnectionOwnership({
		connectionNames: l.map((e) => e.connectionName),
		subagentNames: e.subagentNames,
		toolNames: n.map((e) => e.name)
	}), assertSubscriptionSourceNamesDistinct({
		channelNames: m,
		connectionNames: l.filter((e) => e.experimental_events !== void 0).map((e) => e.connectionName)
	});
	let y = t.getDisabledTools?.() ?? e.disabledTools ?? [];
	let b = collectToolFileSlots(n, r, y);
	for (let e of i) r.push(resolveMemoryValue(e.source, e.value, b));
	for (let e of o) r.push(...resolveScheduleCollectionValues(e.source, e.value, _, b));
	assertUniqueResourceNames(s.map((e) => e.name), `skill`), assertUniqueResourceNames(c.map((e) => e.name), `instructions`), assertUniqueResourceNames(l.map((e) => e.connectionName), `connection`), assertUniqueResourceNames(u.map((e) => e.name), `schedule`), assertUniqueResourceNames(r.map((e) => `${e.kind} ${`slug` in e ? e.slug : `slot` in e ? e.slot : e.name}`), `definition`);
	let x = t.planChannelRoutes?.(d);
	let S = x?.effective ?? e.effectiveChannelRoutes ?? [];
	if (x !== void 0) for (let e of x.effective) t.onRequireRuntimeEntry?.(e.sourceId);
	let C = /* @__PURE__ */ new Set();
	for (let e of S) C.has(e.sourceId) || (C.add(e.sourceId), h.push({
		kind: `channel`,
		owner: f.get(e.sourceId) ?? { kind: `application` },
		source: sourceRefOf(e)
	}));
	let w = S.map((t) => {
		let n = p.get(`${t.sourceId}\0${t.method}\0${t.urlPath}`);
		if (n === void 0) throw new ResolveAgentError(`Missing resolved channel route ${t.method} ${t.urlPath} from "${t.logicalPath}".`, {
			logicalPath: t.logicalPath,
			nodeId: e.nodeId,
			sourceId: t.sourceId
		});
		return n;
	});
	let T = t.resolvedConfig;
	if (T === void 0 && e.config !== void 0) {
		let n = t.hasConfigModule ? await t.loadExport(e.config.source, `agent config`) : void 0;
		T = resolveAgentConfig(e.config, n);
	}
	return {
		agent: {
			channels: w,
			...T !== void 0 && { config: T },
			connections: l,
			definitions: r,
			instructions: c,
			metadata: {
				agentRoot: e.agentRoot,
				appRoot: e.appRoot,
				diagnosticsSummary: { ...e.diagnosticsSummary }
			},
			sandbox: g,
			...u.length > 0 && { schedules: u },
			skills: s,
			tools: n,
			workspaceResourceRoot: e.workspaceResourceRoot,
			workspaceSpec: { rootEntries: [...e.workspaceResourceRoot.rootEntries] }
		},
		bundledResources: h,
		...x !== void 0 && { channelRoutes: x }
	};
}
function getModuleNamespace(e, t, n, r) {
	let i = e[n.sourceId];
	let a = `Missing compiled module namespace for ${r} source "${n.sourceId}" in node "${t}".`;
	if (i === void 0) throw new ResolveAgentError(a, {
		logicalPath: n.logicalPath,
		sourceId: n.sourceId
	});
	return expectObjectRecord(i, a);
}
async function loadFromModules(e, t, n, r) {
	return await materializeAuthoredModuleExport(getAuthoredModuleExport(getModuleNamespace(e, t, n, r), n));
}
function createBundledAgentEntry(e) {
	return {
		agentName: e.hostMetadata.agentName,
		buildGraph: async () => {
			let t = /* @__PURE__ */ new Map();
			let n = new Map(e.hostMetadata.subagents.map((e) => [e.nodeId, e]));
			let r = /* @__PURE__ */ new Map();
			let i = /* @__PURE__ */ new Map();
			for (let t of e.hostMetadata.subagents) {
				i.set(t.nodeId, t.parentNodeId);
				let e = r.get(t.parentNodeId);
				e === void 0 ? r.set(t.parentNodeId, [t]) : e.push(t);
			}
			let resolveNode = async (i) => {
				let a = e.nodes[i];
				let o = e.hostMetadata.nodes[i];
				if (a === void 0 || o === void 0) throw new ResolveAgentError(`Missing bundled agent node "${i}".`, { nodeId: i });
				let s = toRuntimeNodeId(i);
				let c = disabledToolNames(o.sourceComposition);
				let l = n.get(i);
				let u = r.get(i) ?? [];
				let { agent: d } = await resolveNodeFromModules({
					agentId: l?.name,
					agentRoot: o.agentRoot,
					appRoot: o.appRoot,
					config: a.config,
					diagnosticsSummary: e.hostMetadata.diagnosticsSummary,
					disabledTools: c,
					effectiveChannelRoutes: o.channelRoutes.effective,
					nodeId: i,
					resources: a.resources,
					subagentNames: [...u.map((e) => e.name), ...o.remoteAgents.map((e) => e.name)],
					workspaceResourceRoot: o.workspaceResourceRoot
				}, {
					hasConfigModule: a.config !== void 0 && a.modules[a.config.source.sourceId] !== void 0,
					loadExport: (e, t) => loadFromModules(a.modules, i, e, t),
					loadNamespace: async (e, t) => getModuleNamespace(a.modules, i, e, t),
					wrapErrors: !0
				});
				let f = [];
				for (let t of u) {
					let n = e.nodes[t.nodeId];
					if (n === void 0) throw new ResolveAgentError(`Missing bundled subagent node "${t.nodeId}".`, {
						nodeId: s,
						sourceId: t.nodeId
					});
					let r = await resolveNode(t.nodeId);
					let i = t.configResolver === void 0 ? {
						description: t.description,
						...r.agent.config?.tool !== void 0 && { tool: r.agent.config.tool }
					} : { dynamic: {
						...t.configResolver,
						...resolveDynamicSourceFromValue(t.configResolver, await loadFromModules(n.modules, t.nodeId, t.configResolver, `dynamic subagent`), `dynamic subagent`)
					} };
					f.push({
						...i,
						kind: `subagent`,
						...sourceRefOf(t),
						name: t.name,
						nodeId: toRuntimeNodeId(t.nodeId)
					});
				}
				for (let e of o.remoteAgents) f.push(await resolveRemoteAgentValue(e, await loadFromModules(a.modules, i, e, `remote agent`)));
				let p = await assembleRuntimeAgentNode({
					agent: d,
					agentId: l?.name,
					disabledToolNames: c,
					nodeId: s,
					sourceId: l?.sourceId,
					subagents: f
				});
				return setBundledNodeDescriptor(p, {
					...a.config !== void 0 && { config: a.config },
					resources: a.resources
				}), t.set(s, p), p;
			};
			let a = await resolveNode("__root__");
			return attachInheritedSandboxWorkspaceResources({
				nodesByNodeId: t,
				parentNodeIdByChildNodeId: i,
				toNodeId: toRuntimeNodeId,
				wrapError: (e, t) => new ResolveAgentError(e, { nodeId: t })
			}), {
				nodesByNodeId: t,
				root: a
			};
		},
		extensionMounts: e.hostMetadata.extensionMounts,
		hostMetadata: e.hostMetadata
	};
}
function assertUniqueResourceNames(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r of e) {
		if (n.has(r)) throw Error(`Duplicate ${t} name "${r}" in agent node.`);
		n.add(r);
	}
}
var e = Symbol(`NOT_RESOLVED`);
function t(e, t) {
	return {
		tagName: e,
		nodeKind: `scalar`,
		implicit: t.implicit ?? !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		implicitFirstChars: t.implicitFirstChars ?? null,
		resolve: t.resolve,
		identify: t.identify,
		represent: t.represent ?? ((e) => String(e)),
		representTagName: t.representTagName ?? (() => e)
	};
}
function n(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: `sequence`,
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addItem: t.addItem,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
function r(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: `mapping`,
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addPair: t.addPair,
		has: t.has,
		keys: t.keys,
		get: t.get,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
var i = t(`tag:yaml.org,2002:str`, {
	resolve: (e) => e,
	identify: (e) => typeof e == `string`
});
var a = [
	``,
	`~`,
	`null`,
	`Null`,
	`NULL`
];
var o = t(`tag:yaml.org,2002:null`, {
	implicit: !0,
	implicitFirstChars: [
		``,
		`~`,
		`n`,
		`N`
	],
	resolve: (t) => a.indexOf(t) === -1 ? e : null,
	identify: (e) => e === null,
	represent: () => `null`
});
var s = t(`tag:yaml.org,2002:null`, {
	implicit: !0,
	implicitFirstChars: [`n`],
	resolve: (t, n) => t === `null` || n && t === `` ? null : e,
	identify: (e) => e === null,
	represent: () => `null`
});
var c = [
	``,
	`~`,
	`null`,
	`Null`,
	`NULL`
];
var l = t(`tag:yaml.org,2002:null`, {
	implicit: !0,
	implicitFirstChars: [
		``,
		`~`,
		`n`,
		`N`
	],
	resolve: (t) => c.indexOf(t) === -1 ? e : null,
	identify: (e) => e === null,
	represent: () => `null`
});
var u = [
	`true`,
	`True`,
	`TRUE`
];
var d = [
	`false`,
	`False`,
	`FALSE`
];
var f = t(`tag:yaml.org,2002:bool`, {
	implicit: !0,
	implicitFirstChars: [
		`t`,
		`T`,
		`f`,
		`F`
	],
	resolve: (t) => u.indexOf(t) !== -1 || d.indexOf(t) === -1 && e,
	identify: (e) => Object.prototype.toString.call(e) === `[object Boolean]`,
	represent: (e) => e ? `true` : `false`
});
var p = [`true`];
var ee = [`false`];
var te = t(`tag:yaml.org,2002:bool`, {
	implicit: !0,
	implicitFirstChars: [`t`, `f`],
	resolve: (t) => p.indexOf(t) !== -1 || ee.indexOf(t) === -1 && e,
	identify: (e) => Object.prototype.toString.call(e) === `[object Boolean]`,
	represent: (e) => e ? `true` : `false`
});
var ne = [
	`true`,
	`True`,
	`TRUE`,
	`y`,
	`Y`,
	`yes`,
	`Yes`,
	`YES`,
	`on`,
	`On`,
	`ON`
];
var re = [
	`false`,
	`False`,
	`FALSE`,
	`n`,
	`N`,
	`no`,
	`No`,
	`NO`,
	`off`,
	`Off`,
	`OFF`
];
var ie = t(`tag:yaml.org,2002:bool`, {
	implicit: !0,
	implicitFirstChars: [
		`y`,
		`Y`,
		`n`,
		`N`,
		`t`,
		`T`,
		`f`,
		`F`,
		`o`,
		`O`
	],
	resolve: (t) => ne.indexOf(t) !== -1 || re.indexOf(t) === -1 && e,
	identify: (e) => Object.prototype.toString.call(e) === `[object Boolean]`,
	represent: (e) => e ? `true` : `false`
});
var ae = RegExp(`^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$`);
var oe = RegExp(`^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$`);
function se(e) {
	let t = e, n = 1;
	return (t[0] === `-` || t[0] === `+`) && (t[0] === `-` && (n = -1), t = t.slice(1)), t.startsWith(`0b`) ? n * parseInt(t.slice(2), 2) : t.startsWith(`0o`) ? n * parseInt(t.slice(2), 8) : t.startsWith(`0x`) ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function ce(t, n) {
	if (n) {
		if (!oe.test(t)) return e;
	} else if (!ae.test(t)) return e;
	let r = se(t);
	return Number.isFinite(r) ? r : e;
}
var le = t(`tag:yaml.org,2002:int`, {
	implicit: !0,
	implicitFirstChars: [
		`-`,
		`+`,
		...`0123456789`
	],
	resolve: ce,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf(`e`) < 0,
	represent: (e) => e.toString(10)
});
var ue = RegExp(`^-?(?:0|[1-9][0-9]*)$`);
var de = RegExp(`^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$`);
function fe(e) {
	let t = e, n = 1;
	return (t[0] === `-` || t[0] === `+`) && (t[0] === `-` && (n = -1), t = t.slice(1)), t.startsWith(`0b`) ? n * parseInt(t.slice(2), 2) : t.startsWith(`0o`) ? n * parseInt(t.slice(2), 8) : t.startsWith(`0x`) ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function pe(t, n) {
	if (n) {
		if (!de.test(t)) return e;
	} else if (!ue.test(t)) return e;
	let r = fe(t);
	return Number.isFinite(r) ? r : e;
}
var me = t(`tag:yaml.org,2002:int`, {
	implicit: !0,
	implicitFirstChars: [`-`, ...`0123456789`],
	resolve: pe,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf(`e`) < 0,
	represent: (e) => e.toString(10)
});
var he = RegExp(`^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$`);
function ge(e) {
	let t = e.replace(/_/g, ``), n = 1;
	if ((t[0] === `-` || t[0] === `+`) && (t[0] === `-` && (n = -1), t = t.slice(1)), t.startsWith(`0b`)) return n * parseInt(t.slice(2), 2);
	if (t.startsWith(`0x`)) return n * parseInt(t.slice(2), 16);
	if (t.includes(`:`)) {
		let e = 0;
		for (let n of t.split(`:`)) e = e * 60 + Number(n);
		return n * e;
	}
	return t !== `0` && t[0] === `0` ? n * parseInt(t, 8) : n * parseInt(t, 10);
}
function _e(t) {
	if (!he.test(t)) return e;
	let n = ge(t);
	return Number.isFinite(n) ? n : e;
}
var m = t(`tag:yaml.org,2002:int`, {
	implicit: !0,
	implicitFirstChars: [
		`-`,
		`+`,
		...`0123456789`
	],
	resolve: _e,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf(`e`) < 0,
	represent: (e) => e.toString(10)
});
var ve = RegExp(`^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`);
var ye = RegExp(`^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`);
function be(t) {
	if (!ve.test(t)) return e;
	let n = t.toLowerCase(), r = n[0] === `-` ? -1 : 1;
	if (`+-`.includes(n[0]) && (n = n.slice(1)), n === `.inf`) return r === 1 ? 1 / 0 : -1 / 0;
	if (n === `.nan`) return NaN;
	let i = r * parseFloat(n);
	return Number.isFinite(i) || ye.test(t) ? i : e;
}
function xe(e) {
	if (isNaN(e)) return `.nan`;
	if (e === 1 / 0) return `.inf`;
	if (e === -1 / 0) return `-.inf`;
	if (Object.is(e, -0)) return `-0.0`;
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace(`e`, `.e`) : t;
}
var Se = t(`tag:yaml.org,2002:float`, {
	implicit: !0,
	implicitFirstChars: [
		`-`,
		`+`,
		`.`,
		...`0123456789`
	],
	resolve: be,
	identify: (e) => typeof e == `number` && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf(`e`) >= 0),
	represent: xe
});
var Ce = RegExp(`^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$`);
var we = RegExp(`^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`);
function Te(t, n) {
	if (n) {
		if (!we.test(t)) return e;
		let n = t.toLowerCase(), r = n[0] === `-` ? -1 : 1;
		if (`+-`.includes(n[0]) && (n = n.slice(1)), n === `.inf`) return r === 1 ? 1 / 0 : -1 / 0;
		if (n === `.nan`) return NaN;
		let i = r * parseFloat(n);
		return Number.isFinite(i) ? i : e;
	}
	if (!Ce.test(t)) return e;
	let r = Number(t);
	return Number.isFinite(r) ? r : e;
}
function Ee(e) {
	if (isNaN(e)) return `.nan`;
	if (e === 1 / 0) return `.inf`;
	if (e === -1 / 0) return `-.inf`;
	if (Object.is(e, -0)) return `-0.0`;
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace(`e`, `.e`) : t;
}
var De = t(`tag:yaml.org,2002:float`, {
	implicit: !0,
	implicitFirstChars: [`-`, ...`0123456789`],
	resolve: Te,
	identify: (e) => typeof e == `number` && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf(`e`) >= 0),
	represent: Ee
});
var Oe = RegExp(`^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`);
var ke = RegExp(`^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`);
function Ae(t) {
	if (!Oe.test(t)) return e;
	let n = t.toLowerCase().replace(/_/g, ``), r = n[0] === `-` ? -1 : 1;
	if (`+-`.includes(n[0]) && (n = n.slice(1)), n === `.inf`) return r === 1 ? 1 / 0 : -1 / 0;
	if (n === `.nan`) return NaN;
	let i = 0;
	if (n.includes(`:`)) {
		for (let e of n.split(`:`)) i = i * 60 + Number(e);
		i *= r;
	} else i = r * parseFloat(n);
	return Number.isFinite(i) || ke.test(t) ? i : e;
}
function je(e) {
	if (isNaN(e)) return `.nan`;
	if (e === 1 / 0) return `.inf`;
	if (e === -1 / 0) return `-.inf`;
	if (Object.is(e, -0)) return `-0.0`;
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace(`e`, `.e`) : t;
}
var h = t(`tag:yaml.org,2002:float`, {
	implicit: !0,
	implicitFirstChars: [
		`-`,
		`+`,
		`.`,
		...`0123456789`
	],
	resolve: Ae,
	identify: (e) => typeof e == `number` && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf(`e`) >= 0),
	represent: je
});
var Me = t(`tag:yaml.org,2002:merge`, {
	implicit: !0,
	implicitFirstChars: [`<`],
	resolve: (t, n) => t === `<<` || n && t === `` ? `<<` : e,
	identify: () => !1
});
var Ne = /^[A-Za-z0-9+/]*={0,2}$/;
function Pe(t) {
	let n = t.replace(/\s/g, ``);
	if (n.length % 4 != 0 || !Ne.test(n)) return e;
	let r = atob(n), i = new Uint8Array(r.length);
	for (let e = 0; e < r.length; e++) i[e] = r.charCodeAt(e);
	return i;
}
function Fe(e) {
	let t = ``;
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var Ie = t(`tag:yaml.org,2002:binary`, {
	resolve: Pe,
	identify: (e) => Object.prototype.toString.call(e) === `[object Uint8Array]`,
	represent: Fe
});
var Le = RegExp(`^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$`);
var Re = RegExp(`^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$`);
function ze(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function Be(t) {
	let n = Le.exec(t);
	if (n === null && (n = Re.exec(t)), n === null) return e;
	let r = +n[1], i = n[2] - 1, a = +n[3];
	if (!n[4]) {
		let t = ze(r, i, a);
		return t.getUTCFullYear() !== r || t.getUTCMonth() !== i || t.getUTCDate() !== a ? e : t;
	}
	let o = +n[4], s = +n[5], c = +n[6], l = 0;
	if (o > 23 || s > 59 || c > 59) return e;
	if (n[7]) {
		let e = n[7].slice(0, 3);
		for (; e.length < 3;) e += `0`;
		l = +e;
	}
	let u = ze(r, i, a, o, s, c, l);
	if (u.getUTCFullYear() !== r || u.getUTCMonth() !== i || u.getUTCDate() !== a) return e;
	if (n[9]) {
		let t = +n[10], r = +(n[11] || 0);
		if (t > 23 || r > 59) return e;
		let i = (t * 60 + r) * 6e4;
		u.setTime(u.getTime() - (n[9] === `-` ? -i : i));
	}
	return u;
}
var Ve = t(`tag:yaml.org,2002:timestamp`, {
	implicit: !0,
	implicitFirstChars: [...`0123456789`],
	resolve: Be,
	identify: (e) => e instanceof Date,
	represent: (e) => e.toISOString()
});
var He = n(`tag:yaml.org,2002:seq`, {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function g(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
function Ue(e, t) {
	let n = {};
	for (let r of t) e[r] !== void 0 && (n[r] = e[r]);
	return n;
}
var We = n(`tag:yaml.org,2002:omap`, {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return `cannot resolve an ordered map item`;
			n = t.keys().next().value;
		} else if (g(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return `cannot resolve an ordered map item`;
			n = e[0];
		} else return `cannot resolve an ordered map item`;
		return e.seen.has(n) ? `duplicate key in ordered map` : (e.seen.add(n), e.list.push(t), ``);
	},
	finalize: (e) => e.list,
	identify: () => !1
});
var Ge = n(`tag:yaml.org,2002:pairs`, {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), ``) : `cannot resolve a pairs item`;
		if (Object.prototype.toString.call(t) !== `[object Object]`) return `cannot resolve a pairs item`;
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), ``) : `cannot resolve a pairs item`;
	},
	identify: () => !1
});
var Ke = r(`tag:yaml.org,2002:map`, {
	create: () => ({}),
	identify: g,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		if (typeof t == `object` && t) return `object-based map does not support complex keys`;
		let r = String(t);
		return r === `__proto__` ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, ``;
	},
	has: (e, t) => typeof t == `object` && t ? !1 : Object.prototype.hasOwnProperty.call(e, String(t)),
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var qe = r(`tag:yaml.org,2002:set`, {
	create: () => /* @__PURE__ */ new Set(),
	identify: (e) => e instanceof Set,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) t.set(n, null);
		return t;
	},
	addPair: (e, t, n) => n === null ? (e.add(t), ``) : `cannot resolve a set item`,
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: () => null
});
function Je() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function Ye() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function Xe(e) {
	let t = [];
	for (let n of e) {
		let e = t.length;
		for (let r = 0; r < t.length; r++) {
			let i = t[r];
			if (i.nodeKind === n.nodeKind && i.tagName === n.tagName && i.matchByTagPrefix === n.matchByTagPrefix) {
				e = r;
				break;
			}
		}
		t[e] = n;
	}
	return t;
}
var _ = class t {
	tags;
	implicitScalarTags;
	implicitScalarByFirstChar;
	implicitScalarAnyFirstChar;
	defaultScalarTag;
	defaultSequenceTag;
	defaultMappingTag;
	exact;
	prefix;
	constructor(e) {
		let t = Xe(e), n = [], r = Je(), i = Ye();
		for (let e of t) {
			if (e.nodeKind === `scalar` && e.implicit) {
				if (e.matchByTagPrefix) throw Error(`Implicit scalar tags cannot match by tag prefix`);
				n.push(e);
			}
			switch (e.nodeKind) {
				case `scalar`:
					e.matchByTagPrefix ? i.scalar.push(e) : r.scalar[e.tagName] = e;
					break;
				case `sequence`:
					e.matchByTagPrefix ? i.sequence.push(e) : r.sequence[e.tagName] = e;
					break;
				case `mapping`: e.matchByTagPrefix ? i.mapping.push(e) : r.mapping[e.tagName] = e;
			}
		}
		let a = n.filter((e) => e.implicitFirstChars === null), o = /* @__PURE__ */ new Set();
		for (let e of n) if (e.implicitFirstChars !== null) for (let t of e.implicitFirstChars) o.add(t);
		let s = /* @__PURE__ */ new Map();
		for (let e of o) s.set(e, n.filter((t) => t.implicitFirstChars === null || t.implicitFirstChars.indexOf(e) !== -1));
		let c = r.scalar[`tag:yaml.org,2002:str`];
		if (!c) throw Error(`schema does not define the default scalar tag (tag:yaml.org,2002:str)`);
		this.tags = t, this.implicitScalarTags = n, this.implicitScalarByFirstChar = s, this.implicitScalarAnyFirstChar = a, this.defaultScalarTag = c, this.defaultSequenceTag = r.sequence[`tag:yaml.org,2002:seq`], this.defaultMappingTag = r.mapping[`tag:yaml.org,2002:map`], this.exact = r, this.prefix = i;
	}
	lookupScalarTag(e) {
		let t = this.exact.scalar[e];
		if (t) return t;
		for (let t of this.prefix.scalar) if (e.startsWith(t.tagName)) return t;
	}
	lookupSequenceTag(e) {
		let t = this.exact.sequence[e];
		if (t) return t;
		for (let t of this.prefix.sequence) if (e.startsWith(t.tagName)) return t;
	}
	lookupMappingTag(e) {
		let t = this.exact.mapping[e];
		if (t) return t;
		for (let t of this.prefix.mapping) if (e.startsWith(t.tagName)) return t;
	}
	resolveImplicitScalarTag(t) {
		let n = this.implicitScalarByFirstChar.get(t.charAt(0)) ?? this.implicitScalarAnyFirstChar;
		for (let r of n) {
			let n = r.resolve(t, !1, r.tagName);
			if (n !== e) return {
				value: n,
				tag: r
			};
		}
		let r = this.defaultScalarTag;
		return {
			value: r.resolve(t, !1, r.tagName),
			tag: r
		};
	}
	withTags(...e) {
		let n = [];
		for (let t of e) n = n.concat(t);
		return new t([...this.tags, ...n]);
	}
};
var Ze = new _([
	i,
	He,
	Ke
]);
new _([
	...Ze.tags,
	s,
	te,
	me,
	De
]);
var Qe = new _([
	...Ze.tags,
	o,
	f,
	le,
	Se
]);
new _([
	...Ze.tags,
	l,
	ie,
	m,
	h,
	Ve,
	Me,
	Ie,
	We,
	Ge,
	qe
]).withTags({
	...m,
	resolve: (t, n, r) => {
		let i = m.resolve(t, n, r);
		return i === e ? le.resolve(t, n, r) : i;
	}
}, {
	...h,
	resolve: (t, n, r) => {
		let i = h.resolve(t, n, r);
		return i === e ? Se.resolve(t, n, r) : i;
	}
}), r(`tag:yaml.org,2002:map`, {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ``),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || g(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
function $e(e) {
	if (Array.isArray(e)) {
		let t = Array.prototype.slice.call(e);
		for (let e = 0; e < t.length; e++) {
			if (Array.isArray(t[e])) return null;
			typeof t[e] == `object` && Object.prototype.toString.call(t[e]) === `[object Object]` && (t[e] = `[object Object]`);
		}
		return String(t);
	}
	return typeof e == `object` && Object.prototype.toString.call(e) === `[object Object]` ? `[object Object]` : String(e);
}
r(`tag:yaml.org,2002:map`, {
	create: () => ({}),
	identify: g,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = $e(t);
		return r === null ? `nested arrays are not supported inside keys` : (r === `__proto__` ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, ``);
	},
	has: (e, t) => {
		let n = $e(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var et = {
	maxLength: 79,
	indent: 1,
	linesBefore: 3,
	linesAfter: 2
};
function v(e, t, n, r, i) {
	let a = ``, o = ``, s = Math.floor(i / 2) - 1;
	return r - t > s && (a = ` ... `, t = r - s + a.length), n - r > s && (o = ` ...`, n = r + s - o.length), {
		str: a + e.slice(t, n).replace(/\t/g, `→`) + o,
		pos: r - t + a.length
	};
}
function y(e, t) {
	return ` `.repeat(Math.max(t - e.length, 0)) + e;
}
function tt(e, t) {
	if (!e.buffer) return null;
	let n = {
		...et,
		...t
	}, r = /\r?\n|\r|\0/g, i = [0], a = [], o, s = -1;
	for (; o = r.exec(e.buffer);) a.push(o.index), i.push(o.index + o[0].length), e.position <= o.index && s < 0 && (s = i.length - 2);
	s < 0 && (s = i.length - 1);
	let c = ``, l = Math.min(e.line + n.linesAfter, a.length).toString().length, u = n.maxLength - (n.indent + l + 3);
	for (let t = 1; t <= n.linesBefore && !(s - t < 0); t++) {
		let r = v(e.buffer, i[s - t], a[s - t], e.position - (i[s] - i[s - t]), u);
		c = `${` `.repeat(n.indent)}${y((e.line - t + 1).toString(), l)} | ${r.str}\n${c}`;
	}
	let d = v(e.buffer, i[s], a[s], e.position, u);
	c += `${` `.repeat(n.indent)}${y((e.line + 1).toString(), l)} | ${d.str}\n`, c += `${`-`.repeat(n.indent + l + 3 + d.pos)}^\n`;
	for (let t = 1; t <= n.linesAfter && !(s + t >= a.length); t++) {
		let r = v(e.buffer, i[s + t], a[s + t], e.position - (i[s] - i[s + t]), u);
		c += `${` `.repeat(n.indent)}${y((e.line + t + 1).toString(), l)} | ${r.str}\n`;
	}
	return c.replace(/\n$/, ``);
}
function nt(e, t) {
	let n = ``;
	return e.mark ? (e.mark.name && (n += `in "${e.mark.name}" `), n += `(${e.mark.line + 1}:${e.mark.column + 1})`, !t && e.mark.snippet && (n += `\n\n${e.mark.snippet}`), `${e.reason} ${n}`) : e.reason;
}
var b = class e extends Error {
	reason;
	mark;
	constructor(e, t) {
		super(), this.name = `YAMLException`, this.reason = e, this.mark = t, this.message = nt(this, !1), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
	}
	toString(e) {
		return `${this.name}: ${nt(this, e)}`;
	}
	static throwAt(t, n, r, i = ``) {
		let a = 0, o = 0;
		for (let e = 0; e < n; e++) {
			let n = t.charCodeAt(e);
			n === 10 ? (a++, o = e + 1) : n === 13 && (a++, t.charCodeAt(e + 1) === 10 && e++, o = e + 1);
		}
		let s = {
			name: i,
			buffer: t,
			position: n,
			line: a,
			column: n - o
		};
		throw s.snippet = tt(s), new e(r, s);
	}
};
var x = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
};
var S = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
};
var C = {
	BLOCK: 1,
	FLOW: 2
};
var w = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
};
var rt = -1;
function it(e) {
	switch (e) {
		case 48: return `\0`;
		case 97: return `\x07`;
		case 98: return `\b`;
		case 116: return `	`;
		case 9: return `	`;
		case 110: return `
`;
		case 118: return `\v`;
		case 102: return `\f`;
		case 114: return `\r`;
		case 101: return `\x1B`;
		case 32: return ` `;
		case 34: return `"`;
		case 47: return `/`;
		case 92: return `\\`;
		case 78: return ``;
		case 95: return `\xA0`;
		case 76: return `\u2028`;
		case 80: return `\u2029`;
		default: return ``;
	}
}
var at = Array(256);
var ot = Array(256);
for (let e = 0; e < 256; e++) at[e] = +!!it(e), ot[e] = it(e);
function st(e) {
	return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
}
function ct(e) {
	return e >= 48 && e <= 57 ? e - 48 : (e | 32) - 97 + 10;
}
function lt(e) {
	return e === 120 ? 2 : e === 117 ? 4 : 8;
}
function T(e, t, n) {
	let r = 0;
	for (; t < n;) {
		let n = e.charCodeAt(t);
		if (n === 10) r++, t++;
		else if (n === 13) r++, t++, e.charCodeAt(t) === 10 && t++;
		else if (n === 32 || n === 9) t++;
		else break;
	}
	return {
		position: t,
		breaks: r
	};
}
function ut(e) {
	return e === 1 ? ` ` : `
`.repeat(e - 1);
}
function dt(e, t, n) {
	let r = ``, i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = T(e, i, n);
			r += ut(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, o);
}
function ft(e, t, n) {
	let r = ``, i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 39) r += e.slice(a, i) + `'`, i += 2, a = o = i;
		else if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = T(e, i, n);
			r += ut(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, n);
}
function pt(e, t, n) {
	let r = ``, i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 92) {
			r += e.slice(a, i), i++;
			let t = e.charCodeAt(i);
			if (t === 10 || t === 13) i = T(e, i, n).position;
			else if (t < 256 && at[t]) r += ot[t], i++;
			else {
				let n = lt(t), a = 0;
				for (; n > 0; n--) {
					i++;
					let t = ct(e.charCodeAt(i));
					a = (a << 4) + t;
				}
				r += st(a), i++;
			}
			a = o = i;
		} else if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = T(e, i, n);
			r += ut(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, n);
}
function mt(e, t, n, r, i, a) {
	let o = r < 0 ? 0 : r, s = e.slice(t, n).replace(/\r\n?/g, `
`), c = s === `` ? [] : (s.endsWith(`
`) ? s.slice(0, -1) : s).split(`
`), l = ``, u = !1, d = 0, f = !1;
	for (let e of c) {
		let t = 0;
		for (; t < o && e.charCodeAt(t) === 32;) t++;
		if (r < 0 || t >= e.length) {
			d++;
			continue;
		}
		let n = e.slice(o), i = n.charCodeAt(0);
		a ? i === 32 || i === 9 ? (f = !0, l += `
`.repeat(u ? 1 + d : d)) : f ? (f = !1, l += `
`.repeat(d + 1)) : d === 0 ? u && (l += ` `) : l += `
`.repeat(d) : l += `
`.repeat(u ? 1 + d : d), l += n, u = !0, d = 0;
	}
	return i === w.KEEP ? l += `
`.repeat(u ? 1 + d : d) : i !== w.STRIP && u && (l += `
`), l;
}
function ht(e, t) {
	if (t.valueStart === rt) return ``;
	let { valueStart: n, valueEnd: r } = t;
	if (t.fast) return e.slice(n, r);
	switch (t.style) {
		case S.SINGLE_QUOTED: return ft(e, n, r);
		case S.DOUBLE_QUOTED: return pt(e, n, r);
		case S.LITERAL_BLOCK: return mt(e, n, r, t.indent, t.chomping, !1);
		case S.FOLDED_BLOCK: return mt(e, n, r, t.indent, t.chomping, !0);
		default: return dt(e, n, r);
	}
}
var gt = Object.assign(Object.create(null), {
	"!": `!`,
	"!!": `tag:yaml.org,2002:`
});
function _t(e) {
	let t = ``, n = 0;
	for (; n < e.length;) {
		if (e.charCodeAt(n) !== 37) {
			t += e[n++];
			continue;
		}
		let r = parseInt(e.slice(n + 1, n + 3), 16);
		if (n += 3, r >= 192) {
			let t = r < 224 ? 1 : r < 240 ? 2 : 3;
			for (r &= (1 << 6 - t) - 1; t-- > 0;) r = r << 6 | parseInt(e.slice(n + 1, n + 3), 16) & 63, n += 3;
		}
		r < 65536 ? t += String.fromCharCode(r) : (r -= 65536, t += String.fromCharCode(55296 | r >> 10, 56320 | r & 1023));
	}
	return t;
}
function vt(e, t) {
	if (e.startsWith(`!<`) && e.endsWith(`>`)) return _t(e.slice(2, -1));
	let n = e.indexOf(`!`, 1), r = n === -1 ? `!` : e.slice(0, n + 1);
	return _t(t?.[r] ?? gt[r] ?? r) + _t(e.slice(r.length));
}
var E = -1;
var yt = `tag:yaml.org,2002:merge`;
var bt = {
	filename: ``,
	schema: Qe,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
};
function xt(e) {
	return `tagStart` in e && e.tagStart !== E ? e.tagStart : `anchorStart` in e && e.anchorStart !== E ? e.anchorStart : `valueStart` in e && e.valueStart !== E ? e.valueStart : `start` in e ? e.start : 0;
}
function D(e, t) {
	b.throwAt(e.source, e.position, t, e.filename);
}
function St(e, t, n, r) {
	try {
		return n.finalize(r);
	} catch (n) {
		if (n instanceof b) throw n;
		b.throwAt(e.source, t, n instanceof Error ? n.message : String(n), e.filename);
	}
}
function Ct(t, n) {
	let r = ht(t.source, n), i = n.tagStart === E ? `` : t.source.slice(n.tagStart, n.tagEnd), a = t.schema.defaultScalarTag;
	if (i !== ``) {
		if (i === `!`) return {
			value: r,
			tag: a
		};
		let n = vt(i, t.tagHandlers), o = t.schema.lookupScalarTag(n);
		if (o) {
			let i = o.resolve(r, !0, n);
			return i === e && D(t, `cannot resolve a node with !<${n}> explicit tag`), {
				value: i,
				tag: o
			};
		}
		let s = t.schema.lookupMappingTag(n) ?? t.schema.lookupSequenceTag(n);
		if (s) {
			r !== `` && D(t, `cannot resolve a node with !<${n}> explicit tag`);
			let e = s.create(n);
			return {
				value: s.carrierIsResult ? e : St(t, t.position, s, e),
				tag: s
			};
		}
		D(t, `unknown scalar tag !<${n}>`);
	}
	return n.style === S.PLAIN ? t.schema.resolveImplicitScalarTag(r) : {
		value: a.resolve(r, !1, a.tagName),
		tag: a
	};
}
function wt(e, t, n) {
	let r = t.tagStart === E ? `` : e.source.slice(t.tagStart, t.tagEnd);
	return r === `` || r === `!` ? n : vt(r, e.tagHandlers);
}
function Tt(e) {
	return e.nodeKind === `mapping`;
}
function Et(e) {
	e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && D(e, `merge keys exceeded maxTotalMergeKeys (${e.maxTotalMergeKeys})`);
}
function Dt(e, t, n, r) {
	Et(e);
	for (let i of r.keys(n)) {
		if (Et(e), t.tag.has(t.value, i)) continue;
		let a = t.tag.addPair(t.value, i, r.get(n, i));
		a && D(e, a), t.overridable ??= /* @__PURE__ */ new Set(), t.overridable.add(i);
	}
}
function Ot(e, t, n, r) {
	if (e.position = t.keyPosition, Tt(r)) Dt(e, t, n, r);
	else if (r.nodeKind === `sequence` && Array.isArray(n)) {
		n.length > 100 && D(e, `abnormal merge sequence size`);
		for (let r of n) {
			let n = e.nodeTags.get(r);
			n || D(e, `cannot merge mappings; the provided source object is unacceptable`), Dt(e, t, r, n);
		}
	} else D(e, `cannot merge mappings; the provided source object is unacceptable`);
}
function kt(e, t, n, r, i) {
	if (e.position = t.keyPosition, t.keyIsMerge) {
		Ot(e, t, r, i);
		return;
	}
	!e.json && t.tag.has(t.value, n) && !t.overridable?.has(n) && D(e, `duplicated mapping key`);
	let a = t.tag.addPair(t.value, n, r);
	a && D(e, a), t.overridable?.delete(n);
}
function O(e, t, n) {
	let r = e.frames[e.frames.length - 1];
	if (r.kind === `document`) r.value = t, r.hasValue = !0;
	else if (r.kind === `sequence`) {
		Tt(n) && e.nodeTags.set(t, n);
		let i = r.tag.addItem(r.value, t, r.index++);
		i && D(e, i);
	} else if (r.hasKey) {
		let i = r.key;
		r.key = void 0, r.hasKey = !1, kt(e, r, i, t, n);
	} else r.key = t, r.keyPosition = e.position, r.hasKey = !0, r.keyIsMerge = n.tagName === yt;
}
function k(e, t, n, r, i) {
	if (t.anchorStart !== E) {
		let a = {
			value: n,
			tag: r,
			isValueFinal: i
		};
		return e.anchors.set(e.source.slice(t.anchorStart, t.anchorEnd), a), a;
	}
	return null;
}
function At(e, t) {
	let n = {
		...bt,
		...t,
		events: e,
		documents: [],
		eventIndex: 0,
		position: 0,
		frames: [],
		anchors: /* @__PURE__ */ new Map(),
		nodeTags: /* @__PURE__ */ new Map(),
		tagHandlers: Object.create(null),
		totalMergeKeys: 0,
		aliasCount: 0
	};
	for (; n.eventIndex < n.events.length;) {
		let e = n.events[n.eventIndex++];
		switch (n.position = xt(e), e.type) {
			case x.DOCUMENT:
				n.anchors = /* @__PURE__ */ new Map(), n.nodeTags = /* @__PURE__ */ new Map(), n.aliasCount = 0, n.tagHandlers = Object.create(null);
				for (let t of e.directives) t.kind === `tag` && (n.tagHandlers[t.handle] = t.prefix);
				n.frames.push({
					kind: `document`,
					position: n.position,
					value: void 0,
					hasValue: !1
				});
				break;
			case x.SCALAR: {
				let { value: t, tag: r } = Ct(n, e);
				k(n, e, t, r, !0), O(n, t, r);
				break;
			}
			case x.SEQUENCE: {
				let t = wt(n, e, `tag:yaml.org,2002:seq`), r = n.schema.lookupSequenceTag(t);
				r || D(n, `unknown sequence tag !<${t}>`);
				let i = r.create(t), a = k(n, e, i, r, r.carrierIsResult);
				n.frames.push({
					kind: `sequence`,
					position: n.position,
					value: i,
					tag: r,
					anchor: a,
					index: 0
				});
				break;
			}
			case x.MAPPING: {
				let t = wt(n, e, `tag:yaml.org,2002:map`), r = n.schema.lookupMappingTag(t);
				r || D(n, `unknown mapping tag !<${t}>`);
				let i = r.create(t), a = k(n, e, i, r, r.carrierIsResult);
				n.frames.push({
					kind: `mapping`,
					position: n.position,
					value: i,
					tag: r,
					anchor: a,
					key: void 0,
					keyPosition: n.position,
					hasKey: !1,
					keyIsMerge: !1,
					overridable: null
				});
				break;
			}
			case x.ALIAS: {
				n.maxAliases !== -1 && ++n.aliasCount > n.maxAliases && D(n, `aliases exceeded maxAliases (${n.maxAliases})`);
				let t = n.source.slice(e.anchorStart, e.anchorEnd), r = n.anchors.get(t);
				r || D(n, `unidentified alias "${t}"`), r.isValueFinal || D(n, `recursive alias "${t}" is not supported for tag ${r.tag.tagName} because it uses finalize()`), O(n, r.value, r.tag);
				break;
			}
			case x.POP: {
				let e = n.frames.pop();
				if (e.kind === `mapping` && e.hasKey && (n.position = e.keyPosition, D(n, `incomplete mapping pair in event stream`)), e.kind === `document`) n.documents.push(e.value);
				else {
					let t = e.tag.carrierIsResult ? e.value : St(n, e.position, e.tag, e.value);
					e.anchor && (e.anchor.value = t, e.anchor.isValueFinal = !0), O(n, t, e.tag);
				}
				break;
			}
		}
	}
	return n.documents;
}
var A = -1;
var jt = Object.prototype.hasOwnProperty;
var j = 1;
var Mt = 2;
var Nt = 3;
var M = 4;
var Pt = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/;
var Ft = /[,\[\]{}]/;
var It = /^(?:!|!!|![0-9A-Za-z-]+!)$/;
var Lt = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`;
var Rt = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`;
var zt = RegExp(`^(?:${Lt})*$`);
var Bt = RegExp(`^(?:${Rt})+$`);
var Vt = RegExp(`^(?:!(?:${Lt})*|${Rt}(?:${Lt})*)$`);
var Ht = {
	filename: ``,
	maxDepth: 100
};
function Ut(e, t, n) {
	e.events.push({
		type: x.DOCUMENT,
		explicitStart: t,
		explicitEnd: n,
		directives: e.directives
	});
}
function Wt(e, t, n, r, i, a, o) {
	e.events.push({
		type: x.SEQUENCE,
		start: t,
		anchorStart: n,
		anchorEnd: r,
		tagStart: i,
		tagEnd: a,
		style: o
	});
}
function Gt(e, t, n, r, i, a, o) {
	e.events.push({
		type: x.MAPPING,
		start: t,
		anchorStart: n,
		anchorEnd: r,
		tagStart: i,
		tagEnd: a,
		style: o
	});
}
function Kt(e, t) {
	e.events.splice(t.eventsLength, 0, {
		type: x.MAPPING,
		start: t.position,
		anchorStart: A,
		anchorEnd: A,
		tagStart: A,
		tagEnd: A,
		style: C.FLOW
	});
}
function N(e, t, n, r, i, a, o, s, c = w.CLIP, l = -1, u = !1) {
	e.events.push({
		type: x.SCALAR,
		valueStart: t,
		valueEnd: n,
		anchorStart: r,
		anchorEnd: i,
		tagStart: a,
		tagEnd: o,
		style: s,
		chomping: c,
		indent: l,
		fast: u
	});
}
function qt(e, t, n) {
	e.events.push({
		type: x.ALIAS,
		anchorStart: t,
		anchorEnd: n
	});
}
function P(e) {
	e.events.push({ type: x.POP });
}
function F(e) {
	N(e, A, A, A, A, A, A, S.PLAIN);
}
function Jt() {
	return {
		anchorStart: A,
		anchorEnd: A,
		tagStart: A,
		tagEnd: A
	};
}
function I(e) {
	return {
		position: e.position,
		line: e.line,
		lineStart: e.lineStart,
		lineIndent: e.lineIndent,
		firstTabInLine: e.firstTabInLine,
		eventsLength: e.events.length
	};
}
function L(e, t) {
	e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.events.length = t.eventsLength;
}
function R(e, t) {
	b.throwAt(e.input.slice(0, e.length), e.position, t, e.filename);
}
function z(e) {
	return e === 10 || e === 13;
}
function B(e) {
	return e === 9 || e === 32;
}
function V(e) {
	return B(e) || z(e);
}
function H(e) {
	return e === 0 || V(e);
}
function U(e) {
	return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
}
function Yt(e) {
	return e >= 48 && e <= 57 ? e - 48 : -1;
}
function Xt(e) {
	if (e >= 48 && e <= 57) return e - 48;
	let t = e | 32;
	return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
}
function Zt(e) {
	return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
}
function Qt(e) {
	return e === 48 || e === 97 || e === 98 || e === 116 || e === 9 || e === 110 || e === 118 || e === 102 || e === 114 || e === 101 || e === 32 || e === 34 || e === 47 || e === 92 || e === 78 || e === 95 || e === 76 || e === 80;
}
function W(e) {
	e.input.charCodeAt(e.position) === 10 ? e.position++ : (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++), e.line++, e.lineStart = e.position, e.lineIndent = 0, e.firstTabInLine = -1;
}
function G(e, t) {
	let n = 0, r = e.input.charCodeAt(e.position), i = e.position === e.lineStart || V(e.input.charCodeAt(e.position - 1));
	for (; r !== 0;) {
		for (; B(r);) i = !0, r === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), r = e.input.charCodeAt(++e.position);
		if (t && i && r === 35) do
			r = e.input.charCodeAt(++e.position);
		while (!z(r) && r !== 0);
		if (!z(r)) break;
		for (W(e), n++, i = !0, r = e.input.charCodeAt(e.position); r === 32;) e.lineIndent++, r = e.input.charCodeAt(++e.position);
	}
	return n;
}
function K(e, t = e.position) {
	let n = e.input.charCodeAt(t);
	if ((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2)) {
		let n = e.input.charCodeAt(t + 3);
		return n === 0 || V(n);
	}
	return !1;
}
function $t(e) {
	e.position === e.lineStart && e.input.charCodeAt(e.position) === 65279 && (e.position++, e.lineStart = e.position);
}
function q(e) {
	if (e.position !== e.lineStart) return !1;
	if (K(e)) return !0;
	if (e.input.charCodeAt(e.position) !== 65279) return !1;
	let t = I(e);
	$t(e), G(e, !0);
	let n = e.input.charCodeAt(e.position), r = e.position === e.lineStart && (n === 37 || n === 45 && K(e));
	return L(e, t), r;
}
function en(e) {
	let t = e.input.charCodeAt(e.position);
	for (; t !== 0 && !z(t);) t = e.input.charCodeAt(++e.position);
}
function tn(e, t, n) {
	let r = Pt.exec(e.input.slice(t, n));
	r !== null && (e.position = t + r.index + r[0].length - 1, R(e, `the stream contains non-printable characters`));
}
function nn(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 33) return !1;
	t.tagStart !== A && R(e, `duplication of a tag property`);
	let r = e.position, i = !1, a = !1, o = `!`, s = e.input.charCodeAt(++e.position);
	s === 60 ? (i = !0, s = e.input.charCodeAt(++e.position)) : s === 33 && (a = !0, o = `!!`, s = e.input.charCodeAt(++e.position));
	let c = e.position, l;
	if (i) {
		for (; s !== 0 && s !== 62;) s = e.input.charCodeAt(++e.position);
		s !== 62 && R(e, `unexpected end of the stream within a verbatim tag`), l = e.input.slice(c, e.position), e.position++;
	} else {
		for (; s !== 0 && !V(s) && !(n && U(s));) s === 33 && (a ? R(e, `tag suffix cannot contain exclamation marks`) : (o = e.input.slice(c - 1, e.position + 1), It.test(o) || R(e, `named tag handle cannot contain such characters`), a = !0, c = e.position + 1)), s = e.input.charCodeAt(++e.position);
		l = e.input.slice(c, e.position), Ft.test(l) && R(e, `tag suffix cannot contain flow indicator characters`);
	}
	return l && !(i ? zt.test(l) : Bt.test(l)) && R(e, `tag name cannot contain such characters: ${l}`), !i && o !== `!` && o !== `!!` && !jt.call(e.tagHandlers, o) && R(e, `undeclared tag handle "${o}"`), t.tagStart = r, t.tagEnd = e.position, !0;
}
function rn(e, t) {
	if (e.input.charCodeAt(e.position) !== 38) return !1;
	t.anchorStart !== A && R(e, `duplication of an anchor property`), e.position++;
	let n = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !V(e.input.charCodeAt(e.position)) && !U(e.input.charCodeAt(e.position));) e.position++;
	return e.position === n && R(e, `name of an anchor node must contain at least one character`), t.anchorStart = n, t.anchorEnd = e.position, !0;
}
function an(e, t) {
	if (e.input.charCodeAt(e.position) !== 42) return !1;
	(t.anchorStart !== A || t.tagStart !== A) && R(e, `alias node should not have any properties`), e.position++;
	let n = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !V(e.input.charCodeAt(e.position)) && !U(e.input.charCodeAt(e.position));) e.position++;
	return e.position === n && R(e, `name of an alias node must contain at least one character`), qt(e, n, e.position), !0;
}
function J(e, t) {
	G(e, !1), e.lineIndent < t && R(e, `deficient indentation`);
}
function on(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 39) return !1;
	e.position++;
	let r = e.position, i = !0;
	for (; e.input.charCodeAt(e.position) !== 0;) {
		let a = e.input.charCodeAt(e.position);
		if (a === 39) {
			if (e.input.charCodeAt(e.position + 1) === 39) {
				i = !1, e.position += 2;
				continue;
			}
			let t = e.position;
			return e.position++, N(e, r, t, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, S.SINGLE_QUOTED, w.CLIP, -1, i), !0;
		}
		z(a) ? (i = !1, J(e, t)) : e.position === e.lineStart && K(e) ? R(e, `unexpected end of the document within a single quoted scalar`) : a !== 9 && a < 32 ? R(e, `expected valid JSON character`) : e.position++;
	}
	R(e, `unexpected end of the stream within a single quoted scalar`);
}
function sn(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 34) return !1;
	e.position++;
	let r = e.position, i = !0;
	for (; e.input.charCodeAt(e.position) !== 0;) {
		let a = e.input.charCodeAt(e.position);
		if (a === 34) {
			let t = e.position;
			return e.position++, N(e, r, t, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, S.DOUBLE_QUOTED, w.CLIP, -1, i), !0;
		}
		if (a === 92) {
			i = !1;
			let n = e.input.charCodeAt(++e.position);
			if (z(n)) J(e, t);
			else if (Qt(n)) e.position++;
			else {
				let t = Zt(n);
				for (t === 0 && R(e, `unknown escape sequence`); t-- > 0;) e.position++, Xt(e.input.charCodeAt(e.position)) < 0 && R(e, `expected hexadecimal character`);
				e.position++;
			}
		} else z(a) ? (i = !1, J(e, t)) : e.position === e.lineStart && K(e) ? R(e, `unexpected end of the document within a double quoted scalar`) : a !== 9 && a < 32 ? R(e, `expected valid JSON character`) : e.position++;
	}
	R(e, `unexpected end of the stream within a double quoted scalar`);
}
function cn(e, t, n) {
	let r = e.input.charCodeAt(e.position), i = w.CLIP, a = -1, o = !1;
	if (r !== 124 && r !== 62) return !1;
	let s = r === 124 ? S.LITERAL_BLOCK : S.FOLDED_BLOCK;
	for (e.position++; e.input.charCodeAt(e.position) !== 0;) {
		let n = e.input.charCodeAt(e.position), r = Yt(n);
		if (n === 43 || n === 45) i !== w.CLIP && R(e, `repeat of a chomping mode identifier`), i = n === 43 ? w.KEEP : w.STRIP, e.position++;
		else if (r >= 0) r === 0 && R(e, `bad explicit indentation width of a block scalar; it cannot be less than one`), o && R(e, `repeat of an indentation width identifier`), a = t + r - 1, o = !0, e.position++;
		else break;
	}
	let c = !1;
	for (; B(e.input.charCodeAt(e.position));) c = !0, e.position++;
	c && e.input.charCodeAt(e.position) === 35 && en(e), z(e.input.charCodeAt(e.position)) ? W(e) : e.input.charCodeAt(e.position) !== 0 && R(e, `a line break is expected`);
	let l = o ? a : -1, u = 0, d = e.position, f = e.position;
	for (; e.input.charCodeAt(e.position) !== 0;) {
		let n = e.position, r = 0;
		for (; e.input.charCodeAt(n + r) === 32;) r++;
		let i = e.input.charCodeAt(n + r);
		if (i === 0) {
			l >= 0 ? r > l && (f = n + r) : r > 0 && (f = n + r);
			break;
		}
		if (q(e)) break;
		if (!o && l === -1 && z(i) && (u = Math.max(u, r)), !o && l === -1 && !z(i) && (i === 9 && r < t && (e.position = n + r, R(e, `tab characters must not be used in indentation`)), r >= t && r < u && (e.position = n + r, R(e, `bad indentation of a mapping entry`))), l === -1 && i !== 0 && !z(i) && r < t) {
			e.lineIndent = r, e.position = n + r;
			break;
		}
		!o && i !== 0 && !z(i) && l === -1 && (l = r);
		let a = l === -1 ? t + 1 : l;
		if (i !== 0 && !z(i) && r < a) {
			e.lineIndent = r, e.position = n + r;
			break;
		}
		en(e), f = e.position, z(e.input.charCodeAt(e.position)) && (W(e), f = e.position);
	}
	return tn(e, d, f), N(e, d, f, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, s, i, l), !0;
}
function ln(e, t) {
	let n = e.input.charCodeAt(e.position), r = t === j;
	if (n === 0 || V(n) || n === 35 || n === 38 || n === 42 || n === 33 || n === 124 || n === 62 || n === 39 || n === 34 || n === 37 || n === 64 || n === 96 || U(n)) return !1;
	if (n === 63 || n === 45) {
		let t = e.input.charCodeAt(e.position + 1);
		if (H(t) || r && U(t)) return !1;
	}
	return !0;
}
function un(e, t, n, r) {
	if (!ln(e, n)) return !1;
	let i = e.position, a = e.position, o = e.input.charCodeAt(e.position), s = n === j, c = !1;
	for (; o !== 0 && !q(e);) {
		if (o === 58) {
			let t = e.input.charCodeAt(e.position + 1);
			if (H(t) || s && U(t)) break;
		} else if (o === 35) {
			if (V(e.input.charCodeAt(e.position - 1))) break;
		} else if (s && U(o)) break;
		else if (z(o)) {
			let n = e.position, r = e.line, i = e.lineStart, a = e.lineIndent;
			if (G(e, !1), e.lineIndent >= t) {
				c = !0, o = e.input.charCodeAt(e.position);
				continue;
			}
			e.position = n, e.line = r, e.lineStart = i, e.lineIndent = a;
			break;
		}
		B(o) || (a = e.position + 1), o = e.input.charCodeAt(++e.position);
	}
	return a !== i && (tn(e, i, a), N(e, i, a, r.anchorStart, r.anchorEnd, r.tagStart, r.tagEnd, S.PLAIN, w.CLIP, -1, !c), !0);
}
function Y(e, t) {
	let n = e.line;
	G(e, !0), (e.line > n && e.lineIndent < t || e.firstTabInLine !== -1 && e.lineIndent < t) && R(e, `deficient indentation`);
}
function dn(e, t, n) {
	let r = e.input.charCodeAt(e.position), i = r === 123, a = e.position, o = !0;
	if (r !== 91 && r !== 123) return !1;
	let s = i ? 125 : 93;
	for (i ? Gt(e, a, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, C.FLOW) : Wt(e, a, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, C.FLOW), e.position++; e.input.charCodeAt(e.position) !== 0;) {
		Y(e, t);
		let n = e.input.charCodeAt(e.position);
		if (n === s) return e.position++, P(e), !0;
		o ? n === 44 && R(e, `expected the node content, but found ','`) : R(e, `missed comma between flow collection entries`);
		let r = !1, a = !1;
		n === 63 && V(e.input.charCodeAt(e.position + 1)) && (r = a = !0, e.position += 1, Y(e, t));
		let c = e.line, l = I(e), u = Z(e, t, j, !1, !0);
		Y(e, t), n = e.input.charCodeAt(e.position), (i || a || e.line === c) && n === 58 ? (r = !0, e.position++, Y(e, t), i || Kt(e, l), u || F(e), Z(e, t, j, !1, !0) || F(e), Y(e, t), i || P(e)) : i && r ? (u || F(e), F(e)) : i ? F(e) : r && (Kt(e, l), u || F(e), F(e), P(e)), n = e.input.charCodeAt(e.position), n === 44 ? (o = !0, e.position++) : o = !1;
	}
	R(e, `unexpected end of the stream within a flow collection`);
}
function fn(e, t, n) {
	if (e.firstTabInLine !== -1 || e.input.charCodeAt(e.position) !== 45 || !H(e.input.charCodeAt(e.position + 1))) return !1;
	for (Wt(e, e.position, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, C.BLOCK); e.input.charCodeAt(e.position) === 45 && H(e.input.charCodeAt(e.position + 1));) {
		e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, R(e, `tab characters must not be used in indentation`));
		let n = e.line;
		e.position++;
		let r = G(e, !0) > 0;
		if (e.firstTabInLine !== -1 && e.input.charCodeAt(e.position) === 45 && H(e.input.charCodeAt(e.position + 1)) && R(e, `bad indentation of a sequence entry`), r && e.lineIndent <= t ? F(e) : Z(e, t, Nt, !1, !0), G(e, !0), e.lineIndent < t || e.position >= e.length) break;
		e.lineIndent > t && R(e, `bad indentation of a sequence entry`), e.line === n && e.input.charCodeAt(e.position) === 45 && H(e.input.charCodeAt(e.position + 1)) && R(e, `bad indentation of a sequence entry`);
	}
	return P(e), !0;
}
function X(e, t, n, r) {
	let i = !1, a = !1, o = !1, s = !1;
	if (e.firstTabInLine !== -1) return !1;
	let c = e.input.charCodeAt(e.position);
	for (; c !== 0;) {
		!i && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, R(e, `tab characters must not be used in indentation`));
		let l = e.input.charCodeAt(e.position + 1), u = e.line;
		if ((c === 63 || c === 58) && H(l)) o ||= (Gt(e, e.position, r.anchorStart, r.anchorEnd, r.tagStart, r.tagEnd, C.BLOCK), !0), c === 63 ? (i && F(e), a = !0, i = !0) : (i || (F(e), a = !0), i = !1), e.position += 1, s = !0;
		else {
			i &&= (F(e), !1);
			let t = I(e);
			if (!Z(e, n, Mt, !1, !0)) break;
			if (e.line === u) {
				for (c = e.input.charCodeAt(e.position); B(c);) c = e.input.charCodeAt(++e.position);
				if (c === 58) c = e.input.charCodeAt(++e.position), H(c) || R(e, `a whitespace character is expected after the key-value separator within a block mapping`), o ||= (e.events.splice(t.eventsLength, 0, {
					type: x.MAPPING,
					start: t.position,
					anchorStart: r.anchorStart,
					anchorEnd: r.anchorEnd,
					tagStart: r.tagStart,
					tagEnd: r.tagEnd,
					style: C.BLOCK
				}), !0), a = !0, i = !1, s = !1;
				else if (a) R(e, `expected ':' after a mapping key`);
				else return r.anchorStart !== A || r.tagStart !== A ? (L(e, t), !1) : !0;
			} else if (a) R(e, `can not read a block mapping entry; a multiline key may not be an implicit key`);
			else return r.anchorStart !== A || r.tagStart !== A ? (L(e, t), !1) : !0;
		}
		if (Z(e, t, M, !0, s) && (s = !1), i || (s &&= (F(e), !1)), G(e, !0), c = e.input.charCodeAt(e.position), (e.line === u || e.lineIndent > t) && c !== 0) R(e, `bad indentation of a mapping entry`);
		else if (e.lineIndent < t) break;
	}
	return a ? (i && F(e), o && P(e), !0) : !1;
}
function Z(e, t, n, r, i, a = !0) {
	e.depth >= e.maxDepth && R(e, `nesting exceeded maxDepth (${e.maxDepth})`), e.depth++;
	let o = 1, s = !1, c = !1, l = null, u = Jt(), d = n === M || n === Nt, f = d, p = d;
	if (r && G(e, !0) && (s = !0, o = e.lineIndent > t ? 1 : e.lineIndent === t ? 0 : -1), o === 1) for (;;) {
		let r = e.input.charCodeAt(e.position), i = I(e);
		if (s && o !== 1 && (r === 33 || r === 38)) break;
		if (s && p && (u.tagStart !== A || u.anchorStart !== A) && (r === 33 || r === 38)) {
			let n = I(e), r = t + 1;
			if (X(e, e.position - e.lineStart, r, u) && e.events[n.eventsLength]?.type === x.MAPPING) return e.depth--, !0;
			L(e, n);
		}
		if (s && (r === 33 && u.tagStart !== A || r === 38 && u.anchorStart !== A) || !nn(e, u, n === j) && !rn(e, u)) break;
		l === null && (l = i), G(e, !0) ? (s = !0, f = p, o = e.lineIndent > t ? 1 : e.lineIndent === t ? 0 : -1) : f = !1;
	}
	if (f &&= s || i, o === 1 || n === M) {
		let r = n === j || n === Mt ? t : t + 1, i = e.position - e.lineStart;
		if (o === 1) {
			if (f && (fn(e, i, u) || X(e, i, r, u)) || dn(e, r, u)) c = !0;
			else {
				let t = e.input.charCodeAt(e.position);
				if (l !== null && a && p && !f && t !== 124 && t !== 62) {
					let t = I(e), n = l.position - l.lineStart;
					L(e, l), X(e, n, r, Jt()) && e.events[t.eventsLength]?.type === x.MAPPING ? c = !0 : L(e, t);
				}
				!c && (d && cn(e, r, u) || on(e, r, u) || sn(e, r, u) || an(e, u) || un(e, r, n, u)) && (c = !0);
			}
		} else o === 0 && (c = f && fn(e, i, u));
	}
	return d &&= !c, !c && (u.anchorStart !== A || u.tagStart !== A || d) && (N(e, A, A, u.anchorStart, u.anchorEnd, u.tagStart, u.tagEnd, S.PLAIN), c = !0), e.depth--, c || u.anchorStart !== A || u.tagStart !== A;
}
function pn(e) {
	if (e.lineIndent > 0 || e.input.charCodeAt(e.position) !== 37) return !1;
	e.position++;
	let t = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !V(e.input.charCodeAt(e.position));) e.position++;
	let n = e.input.slice(t, e.position), r = [];
	for (n.length === 0 && R(e, `directive name must not be less than one character in length`); e.input.charCodeAt(e.position) !== 0 && !z(e.input.charCodeAt(e.position));) {
		for (; B(e.input.charCodeAt(e.position));) e.position++;
		if (e.input.charCodeAt(e.position) === 35 || z(e.input.charCodeAt(e.position)) || e.input.charCodeAt(e.position) === 0) break;
		let t = e.position;
		for (; e.input.charCodeAt(e.position) !== 0 && !V(e.input.charCodeAt(e.position));) e.position++;
		r.push(e.input.slice(t, e.position));
	}
	if (z(e.input.charCodeAt(e.position)) && W(e), n === `YAML`) {
		e.directives.some((e) => e.kind === `yaml`) && R(e, `duplication of %YAML directive`), r.length !== 1 && R(e, `YAML directive accepts exactly one argument`);
		let t = /^([0-9]+)\.([0-9]+)$/.exec(r[0]);
		t === null && R(e, `ill-formed argument of the YAML directive`), parseInt(t[1], 10) !== 1 && R(e, `unacceptable YAML version of the document`), e.directives.push({
			kind: `yaml`,
			version: r[0]
		});
	} else if (n === `TAG`) {
		r.length !== 2 && R(e, `TAG directive accepts exactly two arguments`);
		let [t, n] = r;
		It.test(t) || R(e, `ill-formed tag handle (first argument) of the TAG directive`), jt.call(e.tagHandlers, t) && R(e, `there is a previously declared suffix for "${t}" tag handle`), Vt.test(n) || R(e, `ill-formed tag prefix (second argument) of the TAG directive`), e.tagHandlers[t] = n, e.directives.push({
			kind: `tag`,
			handle: t,
			prefix: n
		});
	}
	return !0;
}
function mn(e) {
	e.directives = [], e.tagHandlers = Object.create(null);
	let t = !1;
	for (G(e, !0); pn(e);) t = !0, G(e, !0);
	let n = !1, r = !1, i = !0;
	if (e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 && H(e.input.charCodeAt(e.position + 3))) {
		n = !0;
		let t = e.line;
		e.position += 3, G(e, !0), i = e.line > t;
	} else t && R(e, `directives end mark is expected`);
	let a = e.events.length;
	if (!n && e.position === e.lineStart && e.input.charCodeAt(e.position) === 46 && K(e)) {
		e.position += 3, G(e, !0);
		return;
	}
	if (Ut(e, n, !1), Z(e, e.lineIndent - 1, M, !1, i, i) || F(e), G(e, !0), e.position === e.lineStart && K(e) && (r = e.input.charCodeAt(e.position) === 46, r)) {
		let t = e.line;
		e.position += 3, G(e, !0), e.line === t && e.position < e.length && R(e, `end of the stream or a document separator is expected`);
	}
	let o = e.events[a];
	o?.type === x.DOCUMENT && (o.explicitEnd = r), P(e), !r && e.position < e.length && !q(e) && R(e, `end of the stream or a document separator is expected`);
}
function hn(e, t) {
	let n = e.length, r = {
		...Ht,
		...t,
		input: `${e}\0`,
		length: n,
		position: 0,
		line: 0,
		lineStart: 0,
		lineIndent: 0,
		firstTabInLine: -1,
		depth: 0,
		directives: [],
		tagHandlers: Object.create(null),
		events: []
	}, i = e.indexOf(`\0`);
	for (i !== -1 && b.throwAt(e, i, `null byte is not allowed in input`, r.filename); r.position < r.length && ($t(r), G(r, !0), !(r.position >= r.length));) {
		let e = r.position;
		mn(r), r.position === e && R(r, `can not read a document`);
	}
	return r.events;
}
var gn = {
	...Ht,
	...bt
};
function _n(e, t = {}) {
	let n = {
		...gn,
		...t
	}, r = String(e), i = Object.keys(Ht), a = Object.keys(bt);
	return At(hn(r, Ue(n, i)), {
		...Ue(n, a),
		source: r
	});
}
function vn(e, t, n) {
	let r = null;
	typeof t == `function` ? r = t : typeof t == `object` && t && (n = t);
	let i = _n(e, n);
	if (r === null) return i;
	for (let e of i) r(e);
}
function Q(e, t) {
	return !!(e & 1 << t);
}
var yn = {
	applyQuoteFlowKeysOption: xn,
	doubleQuoteForInvisibles: Sn,
	doubleQuoteWhitespaceOnly: Cn,
	applyForceQuotesOption: wn,
	tryLongOrMultilineAsBlock: Tn,
	quoteInvalidPlain: En,
	fallbackToDoubleQuoted: Dn
};
function bn(e) {
	return e.presenterOptions.quoteStyle === `single` && Q(e.allowedStylesMask, S.SINGLE_QUOTED) ? S.SINGLE_QUOTED : S.DOUBLE_QUOTED;
}
function xn(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === S.PLAIN && (e.style = S.DOUBLE_QUOTED);
}
function Sn(e) {
	e.style === S.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = S.DOUBLE_QUOTED);
}
function Cn(e) {
	e.style === S.PLAIN && /^\s+$/.test(e.node.value) && (e.style = S.DOUBLE_QUOTED);
}
function wn(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== S.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes(`
`) ? S.DOUBLE_QUOTED : bn(e)));
}
function Tn(e) {
	if (e.style !== S.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf(`
`) !== -1;
	if (!Q(e.allowedStylesMask, S.LITERAL_BLOCK)) {
		n && (e.style = S.DOUBLE_QUOTED);
		return;
	}
	let r = e.presenterOptions.lineWidth;
	if (r === -1) {
		n && (e.style = S.LITERAL_BLOCK);
		return;
	}
	let i = Math.max(Math.min(r, 40), r - e.shiftOfContent), a = 0, o = !1;
	for (; a <= t.length;) {
		let e = t.length, n = t.indexOf(`
`, a);
		n !== -1 && (e = n);
		let r = t.slice(a, e);
		if (r.length > i && r[0] !== ` ` && / [^ \t]/.test(r) && (o = !0), n === -1) break;
		a = n + 1;
	}
	o ? e.style = S.FOLDED_BLOCK : n && (e.style = S.LITERAL_BLOCK);
}
function En(e) {
	e.style === S.PLAIN && !Q(e.allowedStylesMask, S.PLAIN) && (e.style = bn(e));
}
function Dn(e) {
	Q(e.allowedStylesMask, e.style) || (e.style = S.DOUBLE_QUOTED);
}
var On = `[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]`;
var kn = `[\\n\\r]`;
var An = `\\uFEFF`;
var jn = `[ \\t]`;
var Mn = `(?:(?!(?:${kn}|${An}))${On})`;
var $ = `(?:(?!${jn})${Mn})`;
var Nn = `[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]`;
var Pn = `[-?:,\\[\\]{}#&*!|>'"%@\`]`;
var Fn = `[,\\[\\]{}]`;
var In = $;
var Ln = `(?:(?!${Fn})${$})`;
var Rn = `(?:(?:(?!${Pn})${$})|[?:-](?=${In}))`;
var zn = `(?:(?:(?!${Pn})${$})|[?:-](?=${Ln}))`;
var Bn = `(?:(?:(?![:#])${In})|:(?=${In}))#*`;
var Vn = `(?:(?:(?![:#])${Ln})|:(?=${Ln}))#*`;
var Hn = `(?:${jn}*${Bn})*`;
var Un = `(?:${jn}*${Vn})*`;
var Wn = `${Rn}#*${Hn}`;
var Gn = `${zn}#*${Un}`;
var Kn = Wn;
var qn = Gn;
var Jn = `\\n+${Bn}${Hn}`;
var Yn = `\\n+${Vn}${Un}`;
var Xn = `${Wn}(?:${Jn})*`;
var Zn = `${Gn}(?:${Yn})*`;
RegExp(`^(?:${Xn})$`, `u`), RegExp(`^(?:${Zn})$`, `u`), RegExp(`^(?:${Kn})$`, `u`), RegExp(`^(?:${qn})$`, `u`), RegExp(`^(?:${Nn})*$`, `u`), RegExp(`^(?:${Nn}|\\n)*$`, `u`), RegExp(`^(?:${Mn}|\\n)*$`, `u`), Object.keys(yn).map((e) => Reflect.get(yn, e)), x.DOCUMENT, x.SEQUENCE, x.MAPPING, x.SCALAR, x.ALIAS, x.POP, S.PLAIN, S.SINGLE_QUOTED, S.DOUBLE_QUOTED, S.LITERAL_BLOCK, S.FOLDED_BLOCK, C.BLOCK, C.FLOW, w.CLIP, w.STRIP, w.KEEP;
const schema = Qe.withTags(Me);
function loadDocument(e) {
	let t = vn(e, { schema });
	if (t.length > 1) throw Error(`Expected a single YAML document, but found more than one.`);
	return t[0] ?? {};
}
const OPENING_FENCE = /^\uFEFF?---(?!-)([^\r\n]*)(?:\r?\n|$)/;
const CLOSING_FENCE = /^---[ \t]*(?:\r?\n|$)/m;
function parseFrontmatter(e) {
	let t = OPENING_FENCE.exec(e);
	if (t === null) return;
	let n = t[1].trim();
	if (n !== `` && n.toLowerCase() !== `yaml`) throw Error(`Frontmatter language "${n}" is not supported. Use YAML frontmatter.`);
	let r = e.slice(t[0].length);
	let i = CLOSING_FENCE.exec(r);
	return i === null ? void 0 : {
		data: loadDocument(r.slice(0, i.index)),
		content: r.slice(i.index + i[0].length)
	};
}
function parseYaml(e) {
	let t = parseFrontmatter(e);
	return t === void 0 ? loadDocument(e) : t.data;
}
function encodeForwardedPrincipalHeader(e, t) {
	let n = Buffer.from(JSON.stringify(e), `utf8`).toString(`base64url`);
	if (n.length > 16384) throw Error(`Connection "${t}" cannot forward the caller's principal: the eve-forwarded-principal header would be ${n.length} bytes, over the 16384-byte limit. Trim the principal's attributes.`);
	return n;
}
function* walkErrorChain(e) {
	let t = e;
	let n = /* @__PURE__ */ new Set();
	for (; t != null && !n.has(t);) {
		if (n.add(t), yield t, !isObject$1(t) || !(`cause` in t)) return;
		t = t.cause;
	}
}
function readHttpStatus(e) {
	for (let t of walkErrorChain(e)) {
		if (!isObject$1(t)) continue;
		let e = readStatusField(t);
		if (e !== void 0) return e;
		let n = t.response;
		if (isObject$1(n)) {
			let e = readStatusField(n);
			if (e !== void 0) return e;
		}
		if (typeof t.message == `string`) {
			let e = /\bHTTP\s+(\d{3})\b/u.exec(t.message);
			if (e?.[1] !== void 0) return Number(e[1]);
			let n = /\bTransport Error:\s*(\d{3})\b/u.exec(t.message);
			if (n?.[1] !== void 0) return Number(n[1]);
		}
	}
}
function readStatusField(e) {
	if (typeof e.status == `number`) return e.status;
	if (typeof e.statusCode == `number`) return e.statusCode;
}
function readTurnPrincipals() {
	let e = contextStorage.getStore();
	let t = e?.get(SessionKey)?.auth;
	let n = identified(e?.get(AuthKey) ?? t?.current);
	if (n === void 0) return;
	let r = identified(e?.get(InitiatorAuthKey) ?? t?.initiator);
	return r === void 0 || r === n ? { current: n } : {
		current: n,
		initiator: r
	};
}
function identified(e) {
	return e == null || e.principalType === `anonymous` ? void 0 : e;
}
async function resolveProvidedArguments(e) {
	if (!isObject$1(e.args)) throw Error(`Tool "${e.toolName}" in connection "${e.connection.connectionName}" expected object arguments.`);
	let t = e.connection.toolCall?.providedArguments;
	if (t === void 0 || Object.keys(t).length === 0) return e.args;
	let n;
	let getContext = () => n ??= {
		...buildConnectionCallbackContext(),
		callId: e.callId,
		toolName: e.toolName
	};
	let r = {};
	for (let [n, i] of Object.entries(t)) {
		let t = typeof i == `function` ? await i(getContext()) : await i;
		try {
			r[n] = parseJsonValue(t);
		} catch {
			throw Error(`Connection "${e.connection.connectionName}" provided argument "${n}" must resolve to a JSON-serializable value.`);
		}
	}
	return {
		...e.args,
		...r
	};
}
function omitProvidedArgumentsFromSchema(e, t) {
	if (t.length === 0) return e;
	let n = new Set(t);
	let r = { ...e };
	return isObject$1(e.properties) && (r.properties = Object.fromEntries(Object.entries(e.properties).filter(([e]) => !n.has(e)))), Array.isArray(e.required) && (r.required = e.required.filter((e) => typeof e != `string` || !n.has(e))), r;
}
var McpUnauthorizedError = class extends Error {
	statusCode = 401;
	anonymous;
	constructor(e) {
		super(`MCP HTTP request failed (HTTP 401).`), this.anonymous = e;
	}
};
async function checkAuthorizationResponse(e, t) {
	if (e.status === 401) throw await e.body?.cancel(), new McpUnauthorizedError(t);
	return e;
}
var McpConnectionClient = class {
	#e;
	#t;
	#n;
	#r;
	#i = 0;
	#a = !1;
	#o;
	#s;
	#c = !1;
	#l = !1;
	eventActions;
	constructor(e, t) {
		if (this.#s = e, this.#o = t?.catalogCache, e.experimental_events !== void 0) {
			let t = new ConnectionEventActions(e, e.experimental_events, () => resolveHeaders(e), this.#f());
			this.eventActions = {
				getEvents: async () => {
					try {
						return await t.getEvents();
					} catch (e) {
						return await this.#C(e);
					}
				},
				execute: async (e, n, r) => {
					try {
						return await t.execute(e, n, r);
					} catch (e) {
						return await this.#C(e);
					}
				}
			};
		}
	}
	get reusable() {
		return !this.#c;
	}
	get toolMetadataFromCache() {
		return this.#r?.fromCache === !0;
	}
	async connect() {
		if (this.#t !== void 0) return this.#t;
		if (this.#e !== void 0) return this.#e;
		let e = this.#u().then(async (t) => {
			if (this.#e !== e) throw await t.close().catch(() => {}), Error(`Connection "${this.#s.connectionName}" was closed while connecting.`);
			return this.#t = t, t;
		}, (t) => {
			throw this.#e === e && (this.#e = void 0), t;
		});
		return this.#e = e, await e;
	}
	async #u() {
		let { anonymous: e, headers: t } = await resolveConnectionHeaders(this.#s, { anonymousWhenAuthorizationRequired: !0 });
		this.#a = e;
		let n = this.#s.url;
		let r = createMcpTraceFetch({
			connectionName: this.#s.connectionName,
			fetcher: this.#d(Object.keys(t)),
			getProtocolVersion: () => this.#t?.initializeResult?.protocolVersion
		});
		let { createMCPClient: i } = await import("./_14.mjs");
		try {
			return await i({
				protocolVersionDiscovery: this.#s.protocolVersionDiscovery,
				transport: {
					fetch: r,
					headers: t,
					type: `http`,
					url: n
				}
			});
		} catch (e) {
			if (!isMcpHttpFallbackRetryableError(e)) throw e;
			try {
				return await i({
					protocolVersionDiscovery: this.#s.protocolVersionDiscovery,
					transport: {
						fetch: r,
						headers: t,
						type: `sse`,
						url: n
					}
				});
			} catch (t) {
				throw isMcpSseTransportUnsupportedError(t) ? e : t;
			}
		}
	}
	#d(e) {
		let t = this.#f() ?? globalThis.fetch;
		return async (n, r) => {
			let resolve = () => resolveConnectionHeaders(this.#s, { anonymousWhenAuthorizationRequired: !0 });
			let send = async (i) => {
				this.#a = i.anonymous;
				let a = new Headers(r?.headers);
				for (let t of e) a.delete(t);
				for (let [e, t] of Object.entries(i.headers)) a.set(e, t);
				let o = await t(n, {
					...r,
					headers: a
				});
				return o.status === 404 && a.has(`mcp-session-id`) && (this.#l = !0), o;
			};
			let i = await resolve();
			let a = await send(i);
			if (a.status !== 401 || i.anonymous || this.#s.authorization === void 0 || r?.signal?.aborted) return await checkAuthorizationResponse(a, i.anonymous);
			await this.#T();
			let o = await resolve();
			return o.anonymous ? await checkAuthorizationResponse(a, !0) : (await a.body?.cancel(), await checkAuthorizationResponse(await send(o), o.anonymous));
		};
	}
	#f() {
		if (this.#s.forwardPrincipal !== !0) return;
		let e = this.#s.connectionName;
		return async (t, n) => {
			let r = readTurnPrincipals();
			if (r === void 0) return await globalThis.fetch(t, n);
			holdCallerIdentity(e);
			let i = new Headers(n?.headers);
			return i.set("eve-forwarded-principal", encodeForwardedPrincipalHeader(r, e)), await globalThis.fetch(t, {
				...n,
				headers: i,
				redirect: `error`
			});
		};
	}
	async getToolMetadata(e) {
		return (e?.refresh === !0 ? await this.#_(!0) : await this.#p()).metadata;
	}
	async invalidateToolMetadata() {
		this.#i += 1, this.#r = void 0, await this.#o?.invalidate(this.#s);
	}
	async executeTool(e, t, n) {
		this.#s.forwardPrincipal === !0 && holdCallerIdentity(this.#s.connectionName);
		let r;
		try {
			let i = await this.#m(e);
			let a = await resolveProvidedArguments({
				args: t,
				callId: n.callId,
				connection: this.#s,
				toolName: e
			});
			r = await this.#g(async () => {
				let r = i;
				i = void 0;
				let o = await this.#h(e, r);
				return await withMcpToolCallSpan({
					arguments: t,
					connectionName: this.#s.connectionName,
					execute: async () => await o(a, { abortSignal: n.abortSignal }),
					protocolVersion: this.#t?.initializeResult?.protocolVersion,
					toolName: e
				});
			});
		} catch (e) {
			if (this.#r?.fromCache === !0) {
				let t = readJsonRpcErrorCode(e);
				t === -32601 || t === -32602 && hasConnectionApproval() ? await this.invalidateToolMetadata() : t === -32602 && await this.#y(this.#r.metadata);
			}
			return await this.#C(e, n.abortSignal?.aborted === !0);
		}
		return isMcpAuthChallengeResult(r) ? await this.#w(`the server asked for sign-in to call "${e}"`) : r;
	}
	async #p() {
		if (this.#r !== void 0) return this.#r;
		if (this.#n !== void 0) return await this.#n;
		let e = this.#i;
		let t = await this.#o?.read(this.#s);
		if (this.#n !== void 0) return await this.#n;
		if (t !== void 0) {
			let n = {
				fromCache: !0,
				metadata: t
			};
			return this.#i === e ? this.#r ??= n : this.#r ?? n;
		}
		return await this.#_();
	}
	async #m(e) {
		let t = await this.#p();
		if (!t.metadata.some((t) => t.name === e) && t.fromCache && (t = await this.#_(!0)), !t.metadata.some((t) => t.name === e)) throw Error(`Tool "${e}" not found in connection "${this.#s.connectionName}".`);
		return t;
	}
	async #h(e, t) {
		let n = t ?? await this.#m(e);
		for (n.tools !== void 0 && n.client !== this.#t && (n = await this.#m(e)); n.tools === void 0 || n.client !== this.#t;) {
			let t = await this.connect();
			this.#r === n ? (n.client = t, n.tools = t.toolsFromDefinitions({ tools: n.metadata })) : n = await this.#m(e);
		}
		let r = n.tools[e]?.execute;
		if (r === void 0) throw Error(`Tool "${e}" not found in connection "${this.#s.connectionName}".`);
		return r;
	}
	async #g(e, t) {
		try {
			return await e();
		} catch (n) {
			if (!this.#l) throw n;
			return t?.preserveToolsPromise === !0 ? await this.#S() : await this.close(), await e();
		}
	}
	async #_(e = !1) {
		if (hasConnectionApproval()) return e && await this.invalidateToolMetadata(), await this.#v({ writeCache: !1 });
		if (!e && this.#r !== void 0 && !this.#r.fromCache) return this.#r;
		if (this.#n !== void 0) return await this.#n;
		e && (this.#i += 1, this.#r = void 0);
		let t = this.#i;
		let n = (async () => (e && await this.#o?.invalidate(this.#s), await this.#v({ writeCache: !0 })))();
		this.#n = n;
		try {
			let e = await n;
			return this.#i === t && (this.#r = e), e;
		} finally {
			this.#n === n && (this.#n = void 0);
		}
	}
	async #v(e) {
		try {
			return await this.#g(() => this.#b(e), { preserveToolsPromise: !0 });
		} catch (e) {
			return await this.#C(e);
		}
	}
	async #y(e) {
		let t = this.#i;
		try {
			let n = await this.#b({ writeCache: !1 });
			if (this.#i !== t) return;
			this.#r = n, !this.#a && JSON.stringify(n.metadata) !== JSON.stringify(e) && await this.#o?.write(this.#s, n.metadata);
		} catch {}
	}
	async #b(e) {
		let t = await this.connect();
		let n = await this.#x(t);
		let r = Object.keys(this.#s.toolCall?.providedArguments ?? {});
		let i = n.map((e) => ({
			...e,
			inputSchema: omitProvidedArgumentsFromSchema(e.inputSchema, r)
		}));
		let a = t.toolsFromDefinitions({ tools: i });
		let o = i.map((e) => ({
			...e.annotations !== void 0 && { annotations: e.annotations },
			description: e.description ?? ``,
			inputSchema: e.inputSchema ?? {},
			name: e.name,
			...`outputSchema` in e && e.outputSchema !== void 0 && { outputSchema: e.outputSchema }
		}));
		return e.writeCache && !this.#a && !hasConnectionApproval() && await this.#o?.write(this.#s, o), {
			client: t,
			fromCache: !1,
			metadata: o,
			tools: a
		};
	}
	async #x(e) {
		let t = /* @__PURE__ */ new Map();
		let n = /* @__PURE__ */ new Set();
		let r;
		for (let i = 0; i < 100; i += 1) {
			let i = r;
			let a = await withMcpToolsListSpan({
				connectionName: this.#s.connectionName,
				execute: () => i === void 0 ? e.listTools() : e.listTools({ params: { cursor: i } }),
				protocolVersion: e.initializeResult?.protocolVersion
			});
			for (let e of a.tools) t.set(e.name, e);
			if (r = a.nextCursor, !r) return [...t.values()];
			if (n.has(r)) throw Error(`MCP connection "${this.#s.connectionName}" returned a repeated tools/list pagination cursor.`);
			n.add(r);
		}
		throw Error(`MCP connection "${this.#s.connectionName}" exceeded the 100-page tools/list pagination limit.`);
	}
	async #S() {
		try {
			await this.#t?.close();
		} finally {
			this.#t = void 0, this.#e = void 0, this.#a = !1, this.#c = !1, this.#l = !1;
		}
	}
	async close() {
		this.#i += 1, this.#n = void 0, this.#r = void 0, await this.#S();
	}
	async #C(e, t = !1) {
		if (isMcpResponseParseError(e)) {
			let t = formatSanitizedMcpEndpoint(this.#s.url);
			let n = t === void 0 ? `MCP connection "${this.#s.connectionName}"` : `MCP connection "${this.#s.connectionName}" (${t})`;
			throw Error(`Couldn't parse the response from ${n}. Check the MCP server response and try again.`, { cause: e });
		}
		if (!isMcpAuthRequiredError(e)) throw (this.#l || !t && isTransportFailure(e)) && (this.#c = !0), e;
		let n = [...walkErrorChain(e)].find((e) => e instanceof McpUnauthorizedError)?.anonymous ?? (await resolveConnectionHeaders(this.#s, { anonymousWhenAuthorizationRequired: !0 })).anonymous;
		return await this.#w(n ? `the server requires sign-in` : `the server rejected the token`, n);
	}
	async #w(e, t) {
		throw t ??= (await resolveConnectionHeaders(this.#s, { anonymousWhenAuthorizationRequired: !0 })).anonymous, t || await this.#T(), await this.invalidateToolMetadata(), await this.close(), new ConnectionAuthorizationRequiredError(this.#s.connectionName, { message: `Connection "${this.#s.connectionName}" requires authorization (${e}).` });
	}
	async #T() {
		let e = await resolveConnectionAuthorization(this.#s);
		e !== void 0 && await evictScopedToken({
			authorization: e,
			connection: { url: this.#s.url },
			instanceId: this.#s.instanceId,
			scope: this.#s.connectionName
		});
	}
};
function isMcpResponseParseError(e) {
	for (let t of walkErrorChain(e)) if (isObject$1(t) && t.message === `Failed to parse server response`) return !0;
	return !1;
}
function formatSanitizedMcpEndpoint(e) {
	let t = URL.parse(e);
	if (t !== null && t.origin !== `null`) return t.origin;
}
function isMcpAuthRequiredError(e) {
	return readHttpStatus(e) === 401;
}
function isMcpAuthChallengeResult(e) {
	if (!isObject$1(e) || e.isError !== !0 || !isObject$1(e._meta)) return !1;
	let t = e._meta["mcp/www_authenticate"];
	return (typeof t == `string` || Array.isArray(t)) && t.length > 0;
}
function isTransportFailure(e) {
	return e instanceof TypeError || readHttpStatus(e) !== void 0 || isObject$1(e) && e.name === `MCPClientError` && e.code === void 0;
}
function readJsonRpcErrorCode(e) {
	for (let t of walkErrorChain(e)) if (isObject$1(t) && typeof t.code == `number`) return t.code;
}
function isMcpHttpFallbackRetryableError(e) {
	let t = readHttpStatus(e);
	return t === 400 || t === 404 || t === 405;
}
function isMcpSseTransportUnsupportedError(e) {
	let t = readHttpStatus(e);
	return t === 404 || t === 405;
}
async function resolveHeaders(e) {
	let { headers: t } = await resolveConnectionHeaders(e, { anonymousWhenAuthorizationRequired: !1 });
	return t;
}
async function resolveConnectionHeaders(e, t) {
	let n = {};
	let r = !1;
	let i = await resolveConnectionAuthorization(e);
	if (i !== void 0) try {
		n.Authorization = `Bearer ${(await resolveToken(e, i)).token}`;
	} catch (e) {
		if (!t.anonymousWhenAuthorizationRequired || !isConnectionAuthorizationRequiredError(e)) throw e;
		r = !0;
	}
	if (e.headers !== void 0) {
		let t;
		let r = await resolveHeadersDefinition(e.headers, () => t ??= buildConnectionCallbackContext());
		for (let [t, a] of Object.entries(r)) {
			if (i !== void 0 && t.toLowerCase() === `authorization`) throw Error(`Connection "${e.connectionName}" headers must not include an "Authorization" key when "authorization" is also provided.`);
			n[t] = a;
		}
	}
	return {
		anonymous: r,
		headers: n
	};
}
async function resolveToken(e, t) {
	return await resolveScopedToken({
		authorization: t,
		connection: { url: e.url },
		instanceId: e.instanceId,
		scope: e.connectionName
	});
}
async function resolveHeadersDefinition(e, t) {
	if (typeof e == `function`) return { ...await e(t()) };
	let n = {};
	let r = Object.entries(e);
	for (let [e, i] of r) n[e] = await resolveHeaderValue(i, t);
	return n;
}
async function resolveHeaderValue(e, t) {
	return typeof e == `function` ? await e(t()) : await e;
}
function buildInputSchema(e, t, n) {
	let r = {};
	let i = [];
	for (let t of e) r[t.name] = t.description === void 0 ? t.schema : {
		...t.schema,
		description: t.description
	}, t.required && i.push(t.name);
	t !== void 0 && (r.body = t.schema, t.required && i.push(`body`));
	let a = {
		type: `object`,
		properties: r
	};
	return i.length > 0 && (a.required = i), Object.keys(n).length > 0 && (a.$defs = n), a;
}
function buildOutputSchema(e, t) {
	let n = {
		type: `object`,
		properties: {
			status: { type: `integer` },
			statusText: { type: `string` },
			body: e,
			location: { type: `string` }
		},
		required: [
			`status`,
			`statusText`,
			`body`
		]
	};
	return Object.keys(t).length > 0 && (n.$defs = t), n;
}
function deref(e, t) {
	return typeof t.$ref == `string` ? resolveRef(e, t.$ref) ?? {} : t;
}
const SCHEMA_MAP_KEYWORDS = /* @__PURE__ */ new Set([
	`properties`,
	`patternProperties`,
	`$defs`,
	`definitions`
]);
const BASE_URI_KEYWORDS = /* @__PURE__ */ new Set([
	`$id`,
	`$anchor`,
	`$dynamicAnchor`,
	`$schema`
]);
function createSchemaConverter(e) {
	let t = {};
	let n = /* @__PURE__ */ new Map();
	let r = [];
	let define = (i) => {
		if (n.has(i)) return n.get(i);
		let a = resolveRef(e, i);
		let o = a === void 0 ? void 0 : uniqueKey(i, t);
		return n.set(i, o), o !== void 0 && (t[o] = {}, isAliasCycle(e, i) || r.push([o, a])), o;
	};
	let walk = (e) => {
		if (isArray(e)) return e.map(walk);
		if (!isObject$1(e)) return e;
		if (typeof e.$ref == `string`) {
			let t = define(e.$ref);
			return t === void 0 ? {} : { $ref: `#/$defs/${t}` };
		}
		let t = {};
		for (let [n, r] of Object.entries(e)) n === "default" || n === `example` ? t[n] = r : SCHEMA_MAP_KEYWORDS.has(n) && isObject$1(r) ? t[n] = Object.fromEntries(Object.entries(r).map(([e, t]) => [e, walk(t)])) : BASE_URI_KEYWORDS.has(n) || (t[n] = walk(r));
		return normalizeSchemaType(t), normalizeNullable(t), normalizeSchemaAnnotations(t), t;
	};
	return {
		convert: (e) => {
			let n = walk(e);
			for (let e = r.pop(); e !== void 0; e = r.pop()) t[e[0]] = walk(e[1]);
			return n;
		},
		defs: t
	};
}
function isAliasCycle(e, t) {
	let n = /* @__PURE__ */ new Set();
	for (let r = t; typeof r == `string`;) {
		if (n.has(r)) return !0;
		n.add(r);
		let t = resolveRef(e, r);
		r = isObject$1(t) ? t.$ref : void 0;
	}
	return !1;
}
function uniqueKey(e, t) {
	let n = (e.slice(e.lastIndexOf(`/`) + 1) || `schema`).replace(/[^\w.-]/g, `_`);
	let r = n;
	for (let e = 2; Object.hasOwn(t, r) || r === `__proto__`; e += 1) r = `${n}_${e}`;
	return r;
}
const VALID_JSON_SCHEMA_TYPES = /* @__PURE__ */ new Set([
	`string`,
	`number`,
	`integer`,
	`boolean`,
	`object`,
	`array`,
	`null`
]);
function normalizeSchemaType(e) {
	let t = e.type;
	if (typeof t == `string` && !VALID_JSON_SCHEMA_TYPES.has(t)) delete e.type;
	else if (isArray(t)) {
		let n = t.filter((e) => typeof e == `string` && VALID_JSON_SCHEMA_TYPES.has(e));
		n.length === 0 ? delete e.type : e.type = n;
	}
}
function normalizeNullable(e) {
	if (!(`nullable` in e)) return;
	let t = e.nullable === !0;
	if (delete e.nullable, !t) return;
	let n = e.type;
	typeof n == `string` ? n !== `null` && (e.type = [n, `null`]) : isArray(n) ? n.includes(`null`) || (e.type = [...n, `null`]) : isArray(e.enum) && !e.enum.includes(null) && (e.enum = [...e.enum, null]);
}
function normalizeSchemaAnnotations(e) {
	let t = e.type;
	if (typeof t == `string` || isArray(t)) for (let n of [`default`, `example`]) n in e && !matchesSchemaType(e[n], t) && delete e[n];
}
function matchesSchemaType(e, t) {
	return (typeof t == `string` ? [t] : t).some((t) => {
		switch (t) {
			case `string`: return typeof e == `string`;
			case `number`: return typeof e == `number` && Number.isFinite(e);
			case `integer`: return typeof e == `number` && Number.isInteger(e);
			case `boolean`: return typeof e == `boolean`;
			case `object`: return isObject$1(e);
			case `array`: return isArray(e);
			case `null`: return e === null;
			default: return !1;
		}
	});
}
function resolveRef(e, t) {
	if (!t.startsWith(`#/`)) return;
	let n = t.slice(2).split(`/`).map((e) => e.replace(/~1/g, `/`).replace(/~0/g, `~`));
	let r = e;
	for (let e of n) {
		if (!isObject$1(r)) return;
		r = r[e];
	}
	return r;
}
function isArray(e) {
	return Array.isArray(e);
}
const HTTP_METHODS = [
	`get`,
	`put`,
	`post`,
	`delete`,
	`patch`,
	`head`,
	`options`
];
function successResponseSchema(e, t) {
	let { responses: n } = t;
	if (!isObject$1(n)) return;
	let r = Object.keys(n).filter((e) => /^2(\d\d|XX)$/iu.test(e));
	for (let i of r.length > 0 ? r : [`default`]) {
		let r = jsonResponseSchema(e, t, n[i]);
		if (r !== void 0) return r;
	}
}
function jsonResponseSchema(e, t, n) {
	let r = isObject$1(n) ? deref(e, n) : void 0;
	if (isObject$1(r)) {
		if (isObject$1(r.content)) {
			let e = jsonContentEntry(r.content);
			return isObject$1(e) && isObject$1(e.schema) ? e.schema : void 0;
		}
		if (swaggerProducesJson(e, t)) return isObject$1(r.schema) ? r.schema : void 0;
	}
}
function jsonContentEntry(e) {
	if (`application/json` in e) return e[`application/json`];
	for (let [t, n] of Object.entries(e)) if (isJsonMediaType(t)) return n;
}
function swaggerProducesJson(e, t) {
	let n = Array.isArray(t.produces) ? t.produces : Array.isArray(e.produces) ? e.produces : void 0;
	return n === void 0 || n.length === 0 || n.some((e) => typeof e == `string` && isJsonMediaType(e));
}
function isJsonMediaType(e) {
	return e.split(`;`, 1)[0]?.trim().toLowerCase() === `application/json`;
}
function operationName(e, t, n) {
	let r = declaredOperationId(e);
	if (r !== void 0) {
		let e = sanitizeToolName(r);
		if (e.length > 0) return e;
	}
	return sanitizeToolName(`${t}_${n.replace(/[{}]/g, ``).replace(/[^a-zA-Z0-9]+/g, `_`).replace(/^_+|_+$/g, ``)}`);
}
function declaredOperationId(e) {
	return typeof e.operationId == `string` && e.operationId.length > 0 ? e.operationId : void 0;
}
function sanitizeToolName(e) {
	return e.replace(/[^a-zA-Z0-9_-]+/g, `_`).replace(/^[_-]+|[_-]+$/g, ``).slice(0, 64);
}
function uniqueName(e, t) {
	let n = e;
	let r = 2;
	for (; t.has(n);) {
		let t = `_${r}`;
		n = `${e.slice(0, 64 - t.length)}${t}`, r += 1;
	}
	return t.add(n), n;
}
function operationDescription(e) {
	return typeof e.summary == `string` && e.summary.length > 0 ? e.summary : typeof e.description == `string` ? e.description : ``;
}
function resolveSecurity(e, t) {
	let n = isArray(t.security) ? t.security : isArray(e.security) ? e.security : void 0;
	if (n === void 0 || n.length === 0) return;
	let r = getSecuritySchemes(e);
	if (r !== void 0) for (let t of n) {
		if (!isObject$1(t)) continue;
		let n = Object.keys(t)[0];
		if (n === void 0) continue;
		let i = r[n];
		let a = isObject$1(i) ? deref(e, i) : void 0;
		if (!isObject$1(a)) continue;
		let o = mapSecurityScheme(a);
		if (o !== void 0) return o;
	}
}
function getSecuritySchemes(e) {
	let t = isObject$1(e.components) ? e.components : void 0;
	return t !== void 0 && isObject$1(t.securitySchemes) ? t.securitySchemes : isObject$1(e.securityDefinitions) ? e.securityDefinitions : void 0;
}
function mapSecurityScheme(e) {
	if (e.type === `apiKey`) {
		let t = e.in;
		return (t === `header` || t === `query` || t === `cookie`) && typeof e.name == `string` && e.name.length > 0 ? {
			kind: `apiKey`,
			in: t,
			name: e.name
		} : void 0;
	}
	if (e.type === `http`) return (typeof e.scheme == `string` ? e.scheme.toLowerCase() : ``) === `basic` ? { kind: `basic` } : { kind: `bearer` };
	if (e.type === `basic`) return { kind: `basic` };
	if (e.type === `oauth2` || e.type === `openIdConnect`) return { kind: `bearer` };
}
function applySecurity(e, t, n, r, i) {
	if (e === void 0 || t.authorization === void 0) return;
	let a = extractBearerToken(n);
	a !== void 0 && e.kind !== `bearer` && (e.kind === `basic` ? n.Authorization = `Basic ${a}` : (delete n.Authorization, e.in === `header` ? n[e.name] = a : e.in === `query` ? r.set(e.name, a) : i.push(`${e.name}=${a}`)));
}
function extractBearerToken(e) {
	let t = e.Authorization ?? e.authorization;
	return typeof t == `string` ? /^Bearer\s+(.+)$/i.exec(t)?.[1] : void 0;
}
function parseSpecDocument(e) {
	try {
		return JSON.parse(e);
	} catch {}
	return parseYaml(e.replace(/^\uFEFF/, ``));
}
function extractServerUrl(e, t) {
	let n = extractOpenApiServerUrl(e, t);
	return n === void 0 ? extractSwaggerBaseUrl(e, t) : n;
}
function extractOpenApiServerUrl(e, t) {
	let n = e.servers;
	if (isArray(n)) for (let e of n) {
		if (!isObject$1(e) || typeof e.url != `string` || e.url.length === 0) continue;
		let n = isObject$1(e.variables) ? substituteServerVariables(e.url, e.variables) : e.url;
		if (n.startsWith(`http://`) || n.startsWith(`https://`)) return n;
		if (typeof t == `string` && URL.canParse(t)) try {
			return new URL(n, t).toString();
		} catch {}
	}
}
function extractSwaggerBaseUrl(e, t) {
	let n = typeof e.basePath == `string` ? e.basePath : ``;
	let r = typeof e.host == `string` && e.host.length > 0 ? e.host : ``;
	let i = typeof t == `string` && URL.canParse(t) ? new URL(t) : void 0;
	let a = extractSwaggerScheme(e) ?? i?.protocol.replace(/:$/, ``) ?? `https`;
	if (r.length > 0) return `${a}://${r}${normalizeBasePath(n)}`;
	if (i !== void 0) {
		let e = new URL(normalizeBasePath(n) || `/`, i.origin).toString();
		return e.endsWith(`/`) && normalizeBasePath(n).length === 0 ? e.slice(0, -1) : e;
	}
}
function extractSwaggerScheme(e) {
	let t = e.schemes;
	if (isArray(t)) {
		for (let e of t) if (e === `https` || e === `http`) return e;
	}
}
function normalizeBasePath(e) {
	let t = e.trim();
	return t.length === 0 || t === `/` ? `` : t.startsWith(`/`) ? t : `/${t}`;
}
function substituteServerVariables(e, t) {
	return e.replace(/\{([^}]+)\}/g, (e, n) => {
		let r = t[n];
		return isObject$1(r) && typeof r.default == `string` ? r.default : e;
	});
}
const log$7 = createLogger(`runtime.connections.openapi-client`);
const SWAGGER_PARAMETER_SCHEMA_KEYS = [
	`default`,
	`enum`,
	`exclusiveMaximum`,
	`exclusiveMinimum`,
	`format`,
	`items`,
	`maximum`,
	`maxItems`,
	`maxLength`,
	`minimum`,
	`minItems`,
	`minLength`,
	`multipleOf`,
	`pattern`,
	`type`,
	`uniqueItems`
];
var OpenApiConnectionClient = class {
	#e;
	#t;
	#n;
	constructor(e) {
		this.#n = e;
	}
	async connect() {
		return this.#r();
	}
	async getToolMetadata() {
		return (await this.#r()).metadata;
	}
	async executeTool(e, t, n) {
		let r = await this.#r();
		let i = r.operations.get(e);
		if (i === void 0) throw Error(`Tool "${e}" not found in connection "${this.#n.connectionName}".`);
		return this.#m(i, r.baseUrl, isObject$1(t) ? t : {}, {
			abortSignal: n.abortSignal,
			callId: n.callId
		});
	}
	async close() {
		this.#e = void 0, this.#t = void 0;
	}
	async #r() {
		if (this.#t !== void 0) return this.#t;
		if (this.#e !== void 0) return this.#e;
		this.#e = this.#i();
		try {
			return this.#t = await this.#e, this.#t;
		} catch (e) {
			throw this.#e = void 0, e;
		}
	}
	async #i() {
		let e = await this.#s();
		let t = this.#o(e);
		let n = this.#c(e);
		let r = [];
		let i = /* @__PURE__ */ new Map();
		let a = Object.keys(this.#n.toolCall?.providedArguments ?? {});
		for (let e of n) {
			let t;
			try {
				t = parseJsonObject(omitProvidedArgumentsFromSchema(e.inputSchema, a));
			} catch (t) {
				this.#a(e.toolName, t);
				continue;
			}
			i.set(e.toolName, e), r.push({
				description: e.description,
				inputSchema: t,
				name: e.toolName,
				...e.operationId !== void 0 && { operationId: e.operationId },
				...e.outputSchema !== void 0 && { outputSchema: e.outputSchema }
			});
		}
		return {
			metadata: r,
			operations: i,
			baseUrl: t
		};
	}
	#a(e, t) {
		log$7.warn(`omitting OpenAPI operation with an invalid input schema`, {
			connectionName: this.#n.connectionName,
			error: t,
			toolName: e
		});
	}
	#o(e) {
		let t = this.#n.url;
		let n = typeof t == `string` && t.trim().length > 0 ? t : extractServerUrl(e, this.#n.spec);
		if (n === void 0) throw Error(`OpenAPI connection "${this.#n.connectionName}" has no base URL: set "baseUrl" or ensure the document declares an absolute "servers" entry or Swagger "host".`);
		return assertSecureUrl(n, this.#n.connectionName, `base`), n;
	}
	async #s() {
		let e = this.#n.spec;
		if (e === void 0) throw Error(`OpenAPI connection "${this.#n.connectionName}" is missing its "spec" source.`);
		if (typeof e != `string`) return e;
		assertSecureUrl(e, this.#n.connectionName, `spec`);
		let t;
		try {
			t = await fetch(e, { headers: { accept: `application/json, application/yaml, text/yaml, */*` } });
		} catch (t) {
			throw Error(`OpenAPI connection "${this.#n.connectionName}" failed to fetch its spec from "${e}": ${String(t)}`);
		}
		if (t.redirected && assertSecureUrl(t.url, this.#n.connectionName, `spec`), !t.ok) throw Error(`OpenAPI connection "${this.#n.connectionName}" failed to fetch its spec from "${e}": HTTP ${t.status}.`);
		let n = await t.text();
		let r;
		try {
			r = parseSpecDocument(n);
		} catch (t) {
			throw Error(`OpenAPI connection "${this.#n.connectionName}" spec at "${e}" could not be parsed as JSON or YAML: ${String(t)}`);
		}
		if (!isObject$1(r)) throw Error(`OpenAPI connection "${this.#n.connectionName}" spec at "${e}" is not an OpenAPI document object.`);
		return r;
	}
	#c(e) {
		let t = e.paths;
		if (!isObject$1(t)) return [];
		let n = [];
		let r = /* @__PURE__ */ new Set();
		for (let [i, a] of Object.entries(t)) {
			if (!isObject$1(a)) continue;
			let t = isArray(a.parameters) ? a.parameters : [];
			for (let o of HTTP_METHODS) {
				let s = a[o];
				if (!isObject$1(s)) continue;
				let c = uniqueName(operationName(s, o, i), r);
				let l = isArray(s.parameters) ? s.parameters : [];
				let u = [...t, ...l];
				let { convert: d, defs: f } = createSchemaConverter(e);
				let p;
				let m;
				try {
					p = this.#u(e, u, d), m = this.#d(e, s.requestBody, u, d);
				} catch (e) {
					this.#a(c, e);
					continue;
				}
				n.push({
					toolName: c,
					operationId: declaredOperationId(s),
					method: o,
					pathTemplate: i,
					description: operationDescription(s),
					parameters: p,
					requestBody: m,
					inputSchema: buildInputSchema(p, m, f),
					outputSchema: this.#l(e, s),
					security: resolveSecurity(e, s)
				});
			}
		}
		return n;
	}
	#l(e, t) {
		let n = successResponseSchema(e, t);
		if (n === void 0) return;
		let { convert: r, defs: i } = createSchemaConverter(e);
		try {
			return parseJsonObject(buildOutputSchema(r(n), i));
		} catch {
			return;
		}
	}
	#u(e, t, n) {
		let r = [];
		for (let i of t) {
			let t = isObject$1(i) ? deref(e, i) : i;
			if (!isObject$1(t)) continue;
			let a = t.in;
			if (a !== `path` && a !== `query` && a !== `header` && a !== `cookie` || typeof t.name != `string`) continue;
			let o = this.#f(t, n);
			r.push({
				name: t.name,
				location: a,
				required: t.required === !0 || a === `path`,
				schema: o,
				description: typeof t.description == `string` ? t.description : void 0
			});
		}
		return r;
	}
	#d(e, t, n, r) {
		if (isObject$1(t)) {
			let n = deref(e, t);
			if (isObject$1(n) && isObject$1(n.content)) {
				let e = n.content;
				let t = `application/json` in e ? `application/json` : Object.keys(e)[0];
				if (t !== void 0) {
					let i = e[t];
					let a = isObject$1(i) && isObject$1(i.schema) ? r(i.schema) : {};
					return {
						required: n.required === !0,
						contentType: t,
						schema: a
					};
				}
			}
		}
		return this.#p(e, n, r);
	}
	#f(e, t) {
		if (isObject$1(e.schema)) return t(e.schema);
		let n = {};
		for (let t of SWAGGER_PARAMETER_SCHEMA_KEYS) e[t] !== void 0 && (n[t] = e[t]);
		return t(n);
	}
	#p(e, t, n) {
		for (let r of t) {
			let t = isObject$1(r) ? deref(e, r) : r;
			if (!isObject$1(t) || t.in !== `body`) continue;
			let i = isObject$1(t.schema) ? n(t.schema) : {};
			return {
				required: t.required === !0,
				contentType: `application/json`,
				schema: i
			};
		}
	}
	async #m(e, t, n, r) {
		let i = await resolveProvidedArguments({
			args: n,
			callId: r.callId,
			connection: this.#n,
			toolName: e.toolName
		});
		let a = await resolveHeaders(this.#n);
		let o = e.pathTemplate;
		let s = new URLSearchParams();
		let c = [];
		for (let t of e.parameters) {
			let n = i[t.name];
			if (n != null) {
				if (t.location === `path`) {
					let r = String(n);
					if (r === `.` || r === `..`) throw Error(`Path parameter "${t.name}" for tool "${e.toolName}" in connection "${this.#n.connectionName}" must not be "." or "..".`);
					o = o.replace(`{${t.name}}`, encodeURIComponent(r));
				} else t.location === `query` ? appendQuery(s, t.name, n) : t.location === `cookie` ? c.push(`${t.name}=${encodeURIComponent(String(n))}`) : a[t.name] = String(n);
			}
		}
		if (applySecurity(e.security, this.#n, a, s, c), c.length > 0) {
			let e = a.cookie ?? a.Cookie;
			delete a.Cookie, a.cookie = [e, ...c].filter((e) => !!e).join(`; `);
		}
		let l = new URL(joinPath(t, o));
		l.search = s.toString();
		let u;
		e.requestBody !== void 0 && i.body !== void 0 && (u = JSON.stringify(i.body), a[`content-type`] = e.requestBody.contentType);
		let { response: d, location: f } = await fetchWithinOrigin(l, {
			method: e.method.toUpperCase(),
			headers: a,
			body: u,
			signal: r?.abortSignal
		}, this.#n.connectionName);
		let p = {
			status: d.status,
			statusText: d.statusText,
			body: await readResponseBody(d)
		};
		return f !== void 0 && (p.location = f), p;
	}
};
const REDIRECT_STATUSES = /* @__PURE__ */ new Set([
	301,
	302,
	303,
	307,
	308
]);
async function fetchWithinOrigin(e, t, n) {
	let r = e;
	let i = t;
	for (let t = 0;; t++) {
		let a = await fetch(r, {
			...i,
			redirect: `manual`
		});
		let o = a.headers.get(`location`);
		if (!REDIRECT_STATUSES.has(a.status) || o === null) return { response: a };
		let s = URL.parse(o, r.href);
		if (s === null) return { response: a };
		if (s.origin !== e.origin) return {
			response: a,
			location: s.href
		};
		if (await a.body?.cancel(), t >= 10) throw Error(`OpenAPI connection "${n}" stopped after 10 redirects from "${e.origin}${e.pathname}", last to "${s.pathname}". The API may be redirecting in a loop.`);
		r = s, i = redirectedRequest(i, a.status);
	}
}
function redirectedRequest(e, t) {
	if (!(t === 303 && e.method !== `GET` && e.method !== `HEAD` || (t === 301 || t === 302) && e.method === `POST`)) return e;
	let n = Object.fromEntries(Object.entries(e.headers).filter(([e]) => e.toLowerCase() !== `content-type`));
	return {
		...e,
		method: `GET`,
		headers: n,
		body: void 0
	};
}
function appendQuery(e, t, n) {
	if (isArray(n)) for (let r of n) e.append(t, String(r));
	else e.append(t, String(n));
}
function joinPath(e, t) {
	return `${e.endsWith(`/`) ? e.slice(0, -1) : e}${t.startsWith(`/`) ? t : `/${t}`}`;
}
function assertSecureUrl(e, t, n) {
	let r;
	try {
		r = new URL(e);
	} catch {
		throw Error(`OpenAPI connection "${t}" has an invalid ${n} URL "${e}".`);
	}
	if (r.protocol !== `https:` && !(r.protocol === `http:` && isLoopbackHostname(r.hostname))) throw Error(`OpenAPI connection "${t}" must use https for its ${n} (got "${r.protocol}//${r.host}").`);
}
async function readResponseBody(e) {
	let t = await e.text();
	if (t.length === 0) return null;
	if (isJsonMediaType(e.headers.get(`content-type`) ?? ``)) try {
		return JSON.parse(t);
	} catch {
		return t;
	}
	return t;
}
var ConnectionRegistryImpl = class {
	#e = /* @__PURE__ */ new Map();
	#t;
	#n;
	#r;
	#i = /* @__PURE__ */ new Set();
	#a = !1;
	constructor(e, t) {
		this.#n = e, this.#t = e, this.#r = t;
	}
	async replaceDynamicConnections(e) {
		let t = this.#o(e);
		let n = new Map(this.#t.map((e) => [e.connectionName, e]));
		let r = new Map(t.map((e) => [e.connectionName, e]));
		let i = [];
		for (let [e, t] of this.#e) n.get(e) !== r.get(e) && (this.#e.delete(e), i.push(t));
		this.#t = t, await Promise.allSettled(i.map((e) => this.#c(e, !0)));
	}
	#o(e) {
		let t = /* @__PURE__ */ new Map();
		let n = new Map(this.#n.map((e) => [e.connectionName, e]));
		for (let [r, i] of e) for (let e of i) {
			let i = t.get(e.connectionName);
			if (i !== void 0 && i !== r) throw Error(`Dynamic connection "${e.connectionName}" from resolver "${r}" collides with dynamic resolver "${i}". Namespace the map key manually.`);
			t.set(e.connectionName, r), n.set(e.connectionName, e);
		}
		for (let e of t.keys()) assertNoNestedConnection(e, n.keys());
		return [...n.values()];
	}
	getClient(e) {
		let t = this.#e.get(e);
		if (t !== void 0) return t;
		let n = this.#t.find((t) => t.connectionName === e);
		if (n === void 0) throw Error(`Connection "${e}" is not registered.`);
		let r = n.protocol === `openapi` ? new OpenApiConnectionClient(n) : this.#s(n);
		return this.#e.set(e, r), r;
	}
	getConnectionApproval(e) {
		return this.#t.find((t) => t.connectionName === e)?.approval;
	}
	getConnectionNames() {
		return this.#t.map((e) => e.connectionName);
	}
	getStaticConnectionNames() {
		return this.#n.map((e) => e.connectionName);
	}
	getConnections() {
		return this.#t;
	}
	async dispose() {
		this.#a = !0;
		let e = [...this.#e.values()];
		this.#e.clear(), await Promise.allSettled(e.map((e) => this.#c(e, !1)));
	}
	#s(e) {
		let t = this.#r;
		if (t === void 0 || this.#a) return new McpConnectionClient(e);
		if (!this.#n.includes(e)) return new McpConnectionClient(e, { catalogCache: t.catalogCache });
		let n = t.pool.acquire(t.scope, e, { catalogCache: t.catalogCache });
		return this.#i.add(n), n;
	}
	async #c(e, t) {
		e instanceof McpConnectionClient && this.#i.delete(e) ? await this.#r?.pool.release(e, { discard: t }) : await e.close();
	}
};
function assertNoNestedConnection(e, t) {
	for (let n of t) {
		if (n === e) continue;
		let [t, r] = n.length < e.length ? [e, n] : [n, e];
		assertNotConnectionOwned({
			connectionNames: [r],
			name: t,
			remedy: `Rename the dynamic connection "${e}".`,
			subject: `Connection`
		});
	}
}
const connectionsLayer = {
	id: `eve.connections`,
	install: installDynamicConnections,
	label: `the agent's connections`,
	resolveTools: async (e, t) => {
		let n = await t();
		return await installDynamicConnections(e.container), {
			...n,
			connections: e.container.get(ConnectionRegistryKey)?.getConnections() ?? []
		};
	}
};
function connectionLayer(e) {
	let t = authoredEvaluate(e.evaluate);
	return dynamicSlotLayer({
		id: `connection:${e.extensionNamespace ?? ``}:${e.slug}`,
		label: e.logicalPath
	}, async (n) => {
		let r = namedEntries(e, await t(n), CONNECTIONS).map(({ entry: t, name: n }) => resolveDynamicConnectionValue(t, {
			connectionName: n,
			exportName: e.exportName,
			logicalPath: e.logicalPath,
			sourceId: e.sourceId,
			sourceKind: `module`
		}));
		return assertOwnsNoEntries(n.ctx, r, e), r.length === 0 ? null : {
			live: r,
			value: r.map(target)
		};
	}, { tools: (e) => e });
}
function target(e) {
	let t = e.authorization;
	let n = typeof t == `object` && t ? t.principalType : void 0;
	return {
		name: e.connectionName,
		protocol: e.protocol,
		url: e.url,
		...e.instanceId !== void 0 && { instanceId: e.instanceId },
		...n !== void 0 && { principalType: n }
	};
}
async function installDynamicConnections(e) {
	let t = e.get(ConnectionRegistryKey);
	t instanceof ConnectionRegistryImpl && await t.replaceDynamicConnections(new Map(slotsOf(e, `connection`).map(({ id: e, live: t }) => [e, t ?? []])));
}
const CONNECTIONS = {
	is: (e) => readStampedConnectionProtocol(e) !== void 0,
	made: `defineMcpClientConnection() or defineOpenAPIConnection()`,
	noun: `connection`,
	pattern: CONNECTION_SLUG_PATTERN,
	rule: `Expected lowercase ASCII letters, digits, and dashes only, starting with a letter, up to 64 characters.`
};
function assertOwnsNoEntries(e, t, n) {
	let r = compiledBundleOf(e);
	let i = [
		...r?.toolRegistry.toolsByName.keys() ?? [],
		...r?.subagentRegistry.subagentsByName.keys() ?? [],
		...r?.subagentRegistry.dynamicResolvers.map((e) => e.name) ?? [],
		...dynamicToolNames(e)
	];
	let a = t.map((e) => e.connectionName);
	for (let e of i) assertNotConnectionOwned({
		connectionNames: a,
		name: e,
		remedy: `Rename it, or the dynamic connection that "${n.logicalPath}" returned.`,
		subject: `Tool or subagent`
	});
}
async function resolveEveDynamicModel(e, t, n) {
	let r = await resolveRuntimeModelSelection({
		defaults: n,
		durability: `live`,
		modelMetadata: t.modelMetadata,
		selection: e
	});
	let i = r.model === void 0 ? { reference: r.reference } : {
		model: r.model,
		reference: r.reference
	};
	let a = i.model === void 0 || !isMockModel(i.model) && shouldMockAuthoredRuntimeModels() ? void 0 : i;
	return {
		choice: a ?? { reference: r.reference },
		live: a
	};
}
const approvalsLayer = {
	id: `eve.approvals`,
	label: `pending approval notes`,
	resolveSystem: async (e, t) => {
		let n = await t();
		let r = e.where.call === void 0 ? void 0 : e.where.step?.view?.();
		let i = r === void 0 ? void 0 : pendingApprovalsNote(r);
		return i === void 0 ? n : [...n, section(`eve.approvals`, i, {
			order: SECTION_ORDER.approvals,
			part: `own`
		})];
	}
};
const PARENT_MODEL_SLOT = {
	id: `eve.model.parent`,
	label: `the model the session was given`
};
const parentModelLayer = {
	...PARENT_MODEL_SLOT,
	resolveModel: async (e, t) => {
		let n = givenModel(e.container);
		return n === void 0 ? await t() : n.sourceModelResolver === !0 ? await resolveParentModelResolver(e, n) ?? { reference: n } : { reference: n };
	}
};
async function resolveParentModelResolver(e, t) {
	let n = await cachedSlot(e, PARENT_MODEL_SLOT, async (n) => {
		let r = compiledBundleOf(e.container);
		if (r === void 0) throw new DynamicModelSelectionError(Error(`Cannot resolve agent({ models }) resolver for "${t.id}" without a compiled agent bundle.`));
		let i = loadAgentToolModelResolver(r, t);
		let a = {
			model: t.id,
			reasoning: t.reasoning ?? `provider-default`,
			...t.contextWindowTokens !== void 0 && { modelContextWindowTokens: t.contextWindowTokens }
		};
		let o = await authoredEvaluate((e) => i(a, e))(n);
		try {
			let { choice: e, live: n } = await resolveEveDynamicModel(o, r, {
				contextWindowTokens: t.contextWindowTokens,
				id: t.id,
				reasoning: t.reasoning
			});
			return {
				...n !== void 0 && { live: n },
				value: parseJsonValue({ reference: e.reference })
			};
		} catch (e) {
			throw new DynamicModelSelectionError(e);
		}
	}, { choosesModel: !0 });
	let r = n?.value;
	if (r != null) return n?.live ?? { reference: r.reference };
}
function loadAgentToolModelResolver(e, t) {
	let n = t.source;
	let r = t.sourceNodeId ?? e.nodeId ?? "__root__";
	let matchTool = (e) => n !== void 0 && e.sourceId === n.sourceId && e.exportName === n.exportName && e.logicalPath === n.logicalPath;
	let i = (t.sourceNodeId === void 0 || t.sourceNodeId === e.nodeId ? e.resolvedAgent.tools.find(matchTool)?.agentToolModels : void 0) ?? e.graph?.nodesByNodeId.get(r)?.agent.tools.find(matchTool)?.agentToolModels;
	if (i?.kind !== `resolver`) throw Error(`The agent({ models }) resolver this session chose for "${t.id}" is no longer a resolver function in "${n?.logicalPath ?? `the agent tool`}".`);
	return i.resolve;
}
const staticModelLayer = (e) => e.turnAgent.model === void 0 ? void 0 : {
	id: `eve.model`,
	label: `agent.ts#model`,
	resolveModel: () => ({ reference: e.turnAgent.model })
};
async function loadDynamicModelLayer(e) {
	let t = e.turnAgent.dynamicModel;
	if (t === void 0) return;
	let n = await loadDynamicRuntimeModelDefinition({
		dynamicModel: t,
		scope: {
			graph: e.graph,
			nodeId: e.nodeId
		}
	});
	let r = authoredEvaluate(dynamicEvaluate(n));
	return dynamicSlotLayer({
		id: `model:agent`,
		label: `${t.logicalPath}#model`
	}, async (t) => {
		let n = await r(t);
		try {
			let { choice: t, live: r } = await resolveEveDynamicModel(n, e);
			return {
				...r !== void 0 && { live: r },
				value: parseJsonValue({ reference: t.reference })
			};
		} catch (e) {
			throw new DynamicModelSelectionError(e);
		}
	}, {
		choosesModel: !0,
		model: async (e, t) => {
			let n = t?.value;
			return n == null ? await e() : t?.live ?? { reference: n.reference };
		}
	});
}
function buildAgentStack(e) {
	let { files: t } = e;
	let n = e.harness ?? EMPTY_STACK;
	let r = e.tools.length > 0 || t.dynamicSubagents.length > 0 || t.scheduleTools.length > 0;
	return {
		layers: [
			parentModelLayer,
			catalogLayerFor({ trackDynamicTools: r }),
			...n.layers,
			...n.naked ? [] : [builtinsLayer],
			approvalsLayer,
			...n.naked ? [] : [workspaceLayer],
			skillsLayer,
			...[...e.skills].reverse(),
			connectionsLayer,
			...[...t.scheduleTools].reverse(),
			...[...e.tools].reverse(),
			...[...t.memory].reverse(),
			...[...t.dynamicSubagents].reverse(),
			n.naked ? authoredStaticToolsLayer : staticToolsLayer,
			...[...e.connections].reverse(),
			...[...e.instructions].reverse(),
			instructionsLayer,
			...[...e.model].reverse(),
			...[...t.hooks].reverse()
		],
		naked: n.naked
	};
}
function settingsOf(e) {
	let t;
	return {
		compaction: {
			model: e.compactionModel,
			thresholdPercent: e.compactionThresholdPercent
		},
		limits: {
			sessionTimeoutMs: e.sessionTimeoutMs,
			get sessionUsage() {
				if (t === void 0) {
					let n = e.sessionUsage?.();
					t = { limit: n === !1 ? () => !1 : n };
				}
				return t.limit;
			}
		},
		modelCallsPerStep: e.modelCallsPerStep,
		reasoning: e.reasoning,
		retention: e.retention
	};
}
function isRemoteAgentDefinition(e) {
	return typeof e == `object` && !!e && e.kind === `remote`;
}
const INHERIT_PARENT_MODEL = Symbol.for(`eve.inherit-parent-model`);
function inheritsParentModel(e) {
	return typeof e == `object` && !!e && Reflect.get(e, INHERIT_PARENT_MODEL) === !0;
}
function assertDynamicSubagentConfigSelected(e, t) {
	if (e === !0 && t === void 0) throw Error(`Dynamic subagent execution requires a selected concrete agent config.`);
}
async function normalizeDynamicSubagentAgentConfig(e) {
	let t = `Dynamic subagent "${e.name}" must return defineAgent(...), defineRemoteAgent(...), or null.`;
	if (!isDefinedAgent(e.value)) throw Error(`${t} Wrap a returned agent object in defineAgent({...}) from "eve".`);
	let n = normalizeAgentDefinition(e.value, t);
	if (!n.description) throw Error(`${t} The "description" field is required.`);
	if (n.build !== void 0) throw Error(`${t} The "build" field cannot be selected at runtime. Declare packaging configuration such as build.externalDependencies on the root agent in agent/agent.ts.`);
	if (n.defaultTools !== void 0) throw Error(`${t} The "defaultTools" field cannot be selected at runtime.`);
	if (n.experimental !== void 0) throw Error(`${t} The "experimental" field cannot be selected at runtime.`);
	if (isDynamicModelDefinition(n.model)) throw Error(`${t} The returned "model" must be static.`);
	if (n.limits?.sessionUsage !== void 0) throw Error(`${t} The "limits.sessionUsage" field cannot be selected at runtime; the root agent's \`sessionUsage\` applies.`);
	if (n.approval !== void 0) throw Error(`${t} The "approval" field cannot be selected at runtime; the root agent's \`approval\` applies.`);
	let r = {
		description: n.description,
		model: parentProviderModel(e.state, e.value) ?? await normalizeDurableModelSelection({
			modelMetadata: e.modelMetadata,
			selection: {
				model: n.model,
				modelContextWindowTokens: n.modelContextWindowTokens ?? parentContextWindow(e.state, n.model),
				modelOptions: n.modelOptions
			}
		})
	};
	if (n.compaction !== void 0) {
		let t = {};
		n.compaction.model !== void 0 && (t.model = await normalizeDurableModelSelection({
			modelMetadata: e.modelMetadata,
			selection: {
				model: n.compaction.model,
				modelContextWindowTokens: n.compaction.modelContextWindowTokens,
				modelOptions: n.modelOptions
			}
		})), n.compaction.threshold !== void 0 && (t.thresholdPercent = n.compaction.threshold), r.compaction = t;
	}
	return n.limits !== void 0 && (r.limits = n.limits), n.reasoning !== void 0 && (r.reasoning = n.reasoning), n.tool !== void 0 && (r.tool = n.tool), r;
}
async function normalizeDurableModelSelection(e) {
	return (await resolveRuntimeModelSelection({
		durability: `durable`,
		modelMetadata: e.modelMetadata,
		selection: e.selection
	})).reference;
}
function parentProviderModel(e, t) {
	if (!inheritsParentModel(t)) return;
	let n = currentModel(e);
	if (n?.source === void 0) return;
	let { liveModelId: r, reasoning: i, ...a } = n;
	return {
		...a,
		sourceNodeId: a.sourceNodeId ?? compiledBundleOf(e)?.nodeId ?? "__root__"
	};
}
function parentContextWindow(e, t) {
	if (typeof t != `string`) return;
	let n = currentModel(e);
	return n?.id === t ? n.contextWindowTokens : void 0;
}
async function normalizeDynamicRemoteAgent(e) {
	let t = `Dynamic subagent "${e.name}" must return defineAgent(...), defineRemoteAgent(...), or null.`;
	let n = expectObjectRecord(e.value, t);
	if (expectOnlyKnownKeys(n, [
		`auth`,
		`description`,
		`forwardPrincipal`,
		`headers`,
		`kind`,
		`path`,
		`tool`,
		`url`
	], t), n.kind !== `remote`) throw Error(t);
	let r = await resolveUrl(n.url, t);
	let i = {};
	n.auth !== void 0 && (i.auth = expectFunction(n.auth, `${t} "auth" must be a function.`)), n.headers !== void 0 && (i.headers = typeof n.headers == `function` ? n.headers : getOptionalStringRecordProperty(n, `headers`, `${t} "headers" must be an object of string values or a function.`));
	let a = i.auth !== void 0 || i.headers !== void 0;
	let o = {
		description: expectString(n.description, t),
		path: n.path === void 0 ? "/eve/v1/session" : expectString(n.path, t),
		url: r
	};
	return n.forwardPrincipal !== void 0 && (o.forwardPrincipal = expectBoolean(n.forwardPrincipal, t)), n.tool !== void 0 && (o.tool = expectAgentToolExposure(n.tool, t)), a && (o.credentials = !0), a ? {
		config: o,
		credentials: i
	} : { config: o };
}
async function resolveUrl(e, t) {
	let n = typeof e == `function` ? await expectFunction(e, t)() : expectString(e, t);
	if (n.length === 0) throw Error(`${t} The "url" field must resolve to a non-empty string.`);
	return n;
}
function bindingOf(e, t) {
	let n = readDefinitionsState(e);
	let r = sessionFrameOf(e);
	let i = effectiveModelId(e);
	return {
		at: r.now.toISOString(),
		channel: structuredClone(r.channel),
		...r.conversation !== void 0 && { conversation: structuredClone(r.conversation) },
		memos: n.memos?.[`subagent:${t}`] ?? {},
		...i !== void 0 && { model: i },
		position: Math.max(0, sessionTables(r.view).position - 1),
		session: {
			auth: structuredClone(r.session.auth),
			id: e.get(SessionIdKey) ?? r.session.id,
			...r.session.parent !== void 0 && { parent: structuredClone(r.session.parent) },
			...r.session.predecessor !== void 0 && { predecessor: structuredClone(r.session.predecessor) },
			...r.session.schedule !== void 0 && { schedule: structuredClone(r.session.schedule) }
		}
	};
}
function subagentLayer(e) {
	let t = `subagent:${e.nodeId}`;
	let n = authoredEvaluate(e.evaluate);
	return dynamicSlotLayer({
		id: t,
		label: e.logicalPath
	}, async (t) => {
		let r = await n(t);
		if (r == null) return null;
		let { credentials: i, selection: a } = await selectionOf(t.ctx, e, r);
		let o = parseJsonValue(JSON.parse(JSON.stringify(a)));
		return i === void 0 ? { value: o } : {
			live: i,
			value: o
		};
	}, { tools: (e, n, r) => {
		let i = subagentTool(r.container, t, n?.value ?? null);
		return i === void 0 ? e : {
			...e,
			entries: mergeToolEntries(e.entries, /* @__PURE__ */ new Map([[i.name, {
				definition: i,
				source: t
			}]]))
		};
	} });
}
function readDynamicSubagentSelections(e) {
	let t = {};
	for (let { id: n, slot: r } of slotsOf(e, `subagent`)) {
		let i = slotValueOf(r.value);
		if (i === null) continue;
		let a = n.slice(9);
		t[a] = i.kind === `remote` && i.remoteAgent.credentials === !0 ? {
			...i,
			binding: bindingOf(e, a)
		} : i;
	}
	return t;
}
function subagentTool(e, t, n) {
	let r = slotValueOf(n);
	if (r !== null && (r.kind === `subagent` ? r.agentConfig.tool : r.remoteAgent.tool) !== !1) return {
		...createPreparedWorkflowToolHarnessDefinition(r.prepared),
		version: entryVersions(e, t)(n)
	};
}
async function selectionOf(e, t, n) {
	assertNotConnectionOwned({
		connectionNames: sessionConnectionNames(e),
		name: t.name,
		remedy: `Rename the subagent directory.`,
		subject: `Dynamic subagent`
	});
	let r = {
		logicalPath: t.logicalPath,
		name: t.name,
		nodeId: t.nodeId,
		sourceId: t.sourceId,
		sourceKind: t.sourceKind
	};
	if (isRemoteAgentDefinition(n)) {
		let { config: i, credentials: a } = await normalizeDynamicRemoteAgent({
			name: t.name,
			value: n
		});
		let o = t.tool === !1 ? {
			...i,
			tool: !1
		} : i;
		assertToolNameAvailable(e, t, o.tool);
		let s = {
			kind: `remote`,
			prepared: createPreparedRuntimeSubagentTool({
				...r,
				description: o.description,
				kind: `remote`,
				path: o.path,
				tool: o.tool,
				url: o.url
			}),
			remoteAgent: o
		};
		return a === void 0 ? { selection: s } : {
			credentials: a,
			selection: s
		};
	}
	let i = await normalizeDynamicSubagentAgentConfig({
		modelMetadata: requireCompiledBundle(e).modelMetadata,
		name: t.name,
		state: e,
		value: n
	});
	let a = t.tool === !1 ? {
		...i,
		tool: !1
	} : i;
	return assertToolNameAvailable(e, t, a.tool), { selection: {
		agentConfig: a,
		kind: `subagent`,
		prepared: createPreparedRuntimeSubagentTool({
			...r,
			description: a.description,
			kind: `subagent`,
			tool: a.tool
		})
	} };
}
function assertToolNameAvailable(e, t, n) {
	let r = eveNamespaceReservation(t.name);
	if (r !== void 0) throw Error(`Dynamic subagent "${t.name}" from "${t.logicalPath}" uses the reserved name "${t.name}". ${r}; rename the subagent.`);
	if (n !== !1 && compiledBundleOf(e)?.toolRegistry.toolsByName.has(t.name) === !0) throw Error(`Dynamic subagent "${t.name}" from "${t.logicalPath}" collides with the tool "${t.name}". Set the subagent's tool to false when that tool wraps it.`);
}
function compiledDelegates(e, t) {
	let n = /* @__PURE__ */ new Map();
	e.nodeId === void 0 && t.get(ParentSessionKey) === void 0 && n.set("agent", { description: e.resolvedAgent.config?.description ?? `` });
	for (let [t, r] of e.subagentRegistry.subagentsByName ?? []) {
		let e = r.definition.description;
		e !== void 0 && n.set(t, { description: e });
	}
	for (let e of Object.values(readDynamicSubagentSelections(t))) n.set(e.prepared.name, { description: e.kind === `subagent` ? e.agentConfig.description : e.remoteAgent.description });
	return Object.fromEntries(n);
}
function agentSessionOwner(e) {
	switch (e.kind) {
		case `bundle`: return { bundle: {
			nodeId: e.nodeId,
			source: e.source
		} };
		case `runtime`: return { agent: e };
	}
}
function ownerReference(e) {
	return e.bundle === void 0 ? e.agent : {
		kind: `bundle`,
		nodeId: e.bundle.nodeId,
		source: e.bundle.source
	};
}
function normalizeAgentMessage(e) {
	if (typeof e == `string`) {
		if (e.trim() === ``) throw TypeError(`ctx.agent().send() requires a non-empty message.`);
		return e;
	}
	if (!Array.isArray(e) || e.length === 0 || e.length > 64) throw TypeError(`ctx.agent().send() requires text or between 1 and 64 text/file parts.`);
	let t = e.map((e) => {
		if (e.type === `text` && typeof e.text == `string`) return {
			type: `text`,
			text: e.text
		};
		let invalidFile = () => TypeError(`ctx.agent().send() file parts require an HTTP(S) URL, not inline bytes or base64.`);
		if (e.type !== `file` || typeof e.data != `string` && !(e.data instanceof URL)) throw invalidFile();
		let t;
		try {
			t = new URL(String(e.data));
		} catch {
			throw invalidFile();
		}
		if (t.protocol !== `http:` && t.protocol !== `https:`) throw invalidFile();
		let n = {
			type: `file`,
			data: t.href,
			mediaType: e.mediaType
		};
		return e.filename !== void 0 && (n.filename = e.filename), n;
	});
	if (!t.some((e) => e.type === `file` || e.text.trim() !== ``)) throw TypeError(`ctx.agent().send() requires a non-empty message.`);
	return t;
}
const log$6 = createLogger(`execution.agent-target`);
function resolveAgentAction(e) {
	let t = findAgentDefinition(e.bundle, e.dynamicSelections, e.input.target);
	if (t === void 0) throw new NonRetryableError(`Agent target "${e.input.target}" is not available to this agent.`);
	let n = {
		callId: e.callId,
		description: t.description ?? ``,
		input: agentActionInput(e.input),
		name: t.name,
		nodeId: t.nodeId
	};
	return t.kind === `remote` ? {
		...n,
		kind: `remote-agent-call`,
		remoteAgentName: t.name
	} : {
		...n,
		kind: `subagent-call`,
		subagentName: t.name
	};
}
function remoteAgentNames(e, t) {
	let n = new Set(e.subagentRegistry.subagentsByName.keys());
	for (let e of Object.values(t)) e !== null && n.add(e.prepared.name);
	return [...n].filter((n) => findAgentDefinition(e, t, n)?.kind === `remote`);
}
function agentActionInput(e) {
	return {
		message: normalizeAgentMessage(e.message),
		...e.outputSchema !== void 0 && { outputSchema: e.outputSchema }
	};
}
function findAgentDefinition(e, t, n) {
	let r = e.subagentRegistry.subagentsByName.get(n);
	if (r !== void 0) return r.definition;
	let i = Object.values(t).find((e) => e !== null && e.prepared.name === n);
	if (i != null) return i.prepared;
	if (n === "agent" && e.nodeId === void 0) return {
		description: "Delegate an independent, self-contained subtask to a fresh copy of yourself sharing your tools and sandbox. Prefer doing routine file reads, targeted edits, and test runs directly; delegate only when isolated exploration or genuinely independent work saves effort. Specify the goal, expected output, and whether it may edit files (if so, give it a non-overlapping scope).",
		kind: `subagent`,
		name: "agent",
		nodeId: "__root__"
	};
}
function resolveAgentStartTarget(e) {
	let { action: t } = e;
	let n = e.bundle.subagentRegistry.subagentsByNodeId;
	let r = e.bundle.subagentRegistry.dynamicNodeIds.has(t.nodeId);
	let i = r ? e.dynamicSelections[t.nodeId] ?? void 0 : void 0;
	if (r && (i === void 0 || t.kind === `subagent-call` && i.kind !== `subagent` || t.kind === `remote-agent-call` && i.kind !== `remote`)) throw log$6.warn(`dynamic subagent call blocked after availability changed`, {
		callId: t.callId,
		nodeId: t.nodeId,
		subagentName: t.name
	}), new NonRetryableError(`Subagent "${t.name}" is not available in the current session context.`);
	if (isRecursiveAgentAction(t, n) && !e.isRootSession) throw log$6.warn(`recursive agent call blocked outside the root session`, {
		callId: t.callId,
		nodeId: t.nodeId,
		subagentName: t.subagentName
	}), new NonRetryableError(`The built-in "agent" tool is only available to the root session.`);
	if (t.kind === `remote-agent-call`) return {
		action: t,
		dynamicRemoteAgent: i?.kind === `remote` ? i.remoteAgent : void 0,
		kind: `remote`
	};
	let a = i?.kind === `subagent` ? i.agentConfig : void 0;
	let o = n.get(t.nodeId);
	let s = a?.description ?? (o?.definition.kind === `subagent` ? o.definition.description : void 0);
	return {
		action: t,
		dynamicSubagentAgentConfig: a,
		kind: `local`,
		source: s === void 0 ? { type: `runtime` } : {
			description: s,
			type: `local`
		}
	};
}
function isRecursiveAgentAction(e, t) {
	return e.kind === `subagent-call` && e.subagentName === "agent" && !t.has(e.nodeId);
}
async function readJsonBody(e, t) {
	let n = e.body;
	if (n === null) return { kind: `empty` };
	let r = Number(e.headers.get(`content-length`));
	if (Number.isFinite(r) && r > t) return await n.cancel().catch(() => {}), { kind: `too-large` };
	let i = n.getReader();
	let a = [];
	let o = 0;
	try {
		for (;;) {
			let e = await i.read();
			if (e.done) break;
			if (o += e.value.byteLength, o > t) return await i.cancel().catch(() => {}), { kind: `too-large` };
			a.push(e.value);
		}
		let e = new Uint8Array(o);
		let n = 0;
		for (let t of a) e.set(t, n), n += t.byteLength;
		return {
			kind: `json`,
			value: JSON.parse(new TextDecoder().decode(e))
		};
	} catch {
		return { kind: `invalid-json` };
	}
}
const vercelGatewayFetch = withPackageUserAgent();
const gatewayReasoningEffortSchema = Fc.object({
	type: Fc.literal(`effort`),
	values: Fc.array(Fc.string()).catch([])
});
const gatewayReasoningToggleSchema = Fc.object({ type: Fc.literal(`toggle`) });
const gatewayCatalogModelSchema = Fc.object({
	id: Fc.string(),
	name: Fc.string(),
	type: Fc.string(),
	owned_by: Fc.string(),
	context_window: Fc.number().int().positive().optional().catch(void 0),
	released: Fc.number().finite().optional().catch(void 0),
	tags: Fc.array(Fc.string()).optional().catch(void 0),
	reasoning_options: Fc.array(Fc.unknown()).optional().catch(void 0),
	pricing: Fc.object({ service_tiers: Fc.record(Fc.string(), Fc.unknown()).optional().catch(void 0) }).optional().catch(void 0)
}).transform(({ context_window: e, reasoning_options: t, ...n }) => ({
	...n,
	...e !== void 0 && { contextWindow: e },
	reasoningEfforts: t?.flatMap((e) => {
		let t = gatewayReasoningEffortSchema.safeParse(e);
		return t.success ? t.data.values : [];
	}) ?? [],
	toggleReasoning: t?.some((e) => gatewayReasoningToggleSchema.safeParse(e).success) ?? !1
}));
const gatewayCatalogSchema = Fc.object({ data: Fc.array(Fc.unknown()) }).transform(({ data: e }) => e.flatMap((e) => {
	let t = gatewayCatalogModelSchema.safeParse(e);
	return t.success ? [t.data] : [];
}));
function parseGatewayModelCatalog(e) {
	let t = gatewayCatalogSchema.safeParse(e);
	if (!t.success) throw Error(`AI Gateway returned an invalid model catalog.`);
	return t.data;
}
const VARIANT_SUFFIXES = [
	`fast`,
	`highspeed`,
	`lightning`,
	`ultraspeed`,
	`ultrafast`,
	`thinking`
];
const log$5 = createLogger(`runtime.gateway-model-resolution`);
const catalogCache = {};
async function resolveOpenAgentModel(e) {
	let t = matchGatewayModel(e, await loadGatewayModelCatalog(e.modelMetadata));
	let n = t.contextWindow ?? await lookupFallbackContextWindow(e.modelMetadata, t.id);
	return {
		...n !== void 0 && { contextWindowTokens: n },
		id: t.id,
		reasoning: e.reasoning ?? `provider-default`
	};
}
async function loadGatewayModelCatalog(e) {
	let t = Date.now();
	let n = catalogCache.models !== void 0 && catalogCache.fetchedAt !== void 0 && t - catalogCache.fetchedAt < 9e5;
	let r = catalogCache.failedAt !== void 0 && t - catalogCache.failedAt < 6e4;
	if (!n && (catalogCache.inFlight !== void 0 || !r)) {
		let e = catalogCache.inFlight ??= fetchGatewayCatalogModels().then((e) => {
			catalogCache.models = e, catalogCache.fetchedAt = Date.now(), catalogCache.failedAt = void 0;
		}, (e) => {
			catalogCache.failedAt = Date.now(), log$5.warn(`AI Gateway model catalog fetch failed; using fallback`, { error: toErrorMessage(e) });
		}).finally(() => {
			catalogCache.inFlight === e && (catalogCache.inFlight = void 0);
		});
		await e;
	}
	return catalogCache.models === void 0 ? await fallbackCatalogFromMetadata(e) : {
		hasCapabilities: !0,
		models: catalogCache.models
	};
}
async function fetchGatewayCatalogModels() {
	let e = AbortSignal.timeout(5e3);
	let t = await vercelGatewayFetch("https://ai-gateway.vercel.sh/v1/models", { signal: e });
	if (!t.ok) throw await t.body?.cancel().catch(() => {}), Error(`AI Gateway model catalog request failed (${t.status}).`);
	let n = await readJsonBody(t, 8388608);
	if (n.kind !== `json`) throw Error(`AI Gateway model catalog response was ${n.kind}.`);
	let r = parseGatewayModelCatalog(n.value);
	if (r.length === 0) throw Error(`AI Gateway returned an empty model catalog.`);
	return r;
}
async function fallbackCatalogFromMetadata(e) {
	try {
		return {
			hasCapabilities: !1,
			models: (await e()).models.map((e) => {
				let t = e.providers.find((e) => e.contextWindowTokens > 0)?.contextWindowTokens;
				return {
					...t !== void 0 && { contextWindow: t },
					id: e.slug,
					name: e.slug,
					owned_by: e.slug.split(`/`)[0] ?? ``,
					reasoningEfforts: [],
					tags: [`tool-use`],
					toggleReasoning: !1,
					type: `language`
				};
			})
		};
	} catch {
		return {
			hasCapabilities: !1,
			models: []
		};
	}
}
async function lookupFallbackContextWindow(e, t) {
	try {
		return lookupCatalogModelBySlug(await e(), t)?.contextWindowTokens;
	} catch {
		return;
	}
}
function matchGatewayModel(e, t) {
	let n = e.model.trim();
	let fail = (t, n) => {
		throw new NonRetryableError(`${t} Retry ${e.toolName} without taskId ${n}`);
	};
	n.length === 0 && fail(`Model must be a non-empty string.`, `using an exact AI Gateway model ID, or omit model to use your current model.`), n.length > 160 && fail(`Model query is too long (maximum 160 characters).`, `using an exact AI Gateway model ID, or omit model to use your current model.`), t.models.length === 0 && fail(`Could not resolve model "${n}" because the AI Gateway model catalog is unavailable.`, `later, or omit model to use your current model.`);
	let accept = (n) => {
		if (t.hasCapabilities && e.reasoning !== void 0 && e.reasoning !== `provider-default`) {
			let t = supportedReasoningLevels(n);
			t.includes(e.reasoning) || (t.length > 0 && fail(`Model "${n.id}" does not support reasoning effort "${e.reasoning}". Supported reasoning levels: ${t.join(`, `)}.`, `using a supported reasoning level, or omit reasoning for the default.`), fail(`Model "${n.id}" does not support configurable reasoning effort (got "${e.reasoning}").`, `without reasoning, or choose a model that supports reasoning.`));
		}
		return n;
	};
	let failUnknown = (r) => {
		r.length === 0 && fail(`Unknown AI Gateway model "${n}". No similar tool-capable language models were found.`, `using an exact model ID, or omit model to use your current model.`);
		let i = r.map((e) => formatCandidateLine(e, t.hasCapabilities)).join(`
`);
		throw new NonRetryableError(`Unknown AI Gateway model "${n}". Closest matches:\n${i}\nRetry ${e.toolName} without taskId using an exact model ID, or omit model to use your current model.`);
	};
	let r = n.toLowerCase();
	let i = t.models.find((e) => e.id.toLowerCase() === r);
	if (i !== void 0) return isEligibleToolModel(i) || fail(`Model "${i.id}" is not a tool-capable language model and cannot run an agent session.`, `using a tool-capable AI Gateway model ID, or omit model to use your current model.`), accept(i);
	let a = t.models.filter(isEligibleToolModel);
	if (n.includes(`/`)) return failUnknown(findClosestCandidates(n, a));
	let o = normalizeModelText(n);
	if (o.length === 0) return failUnknown([]);
	let s = a.filter((e) => normalizeModelText(slugOf(e.id)) === o || normalizeModelText(e.name) === o || normalizeModelText(e.id) === o);
	let c = new Set(a.map((e) => e.id.toLowerCase()));
	let l = s.length > 0 ? s : (() => {
		let e = matchWholeTokenSubset(n, a, c, !1);
		return e.length > 0 ? e : matchWholeTokenSubset(n, a, c, !0);
	})();
	if (l.length === 1) return accept(l[0]);
	if (l.length > 1) {
		let r = [...l].sort(compareByRecencyThenId).slice(0, 8).map((e) => formatCandidateLine(e, t.hasCapabilities)).join(`
`);
		throw new NonRetryableError(`Model "${n}" matched multiple AI Gateway models:\n${r}\nRetry ${e.toolName} without taskId using one of these exact model IDs, or omit model to use your current model.`);
	}
	return failUnknown(findClosestCandidates(n, a));
}
function supportedReasoningLevels(e) {
	return EXPLICIT_REASONING_LEVELS.filter((t) => t === `none` && e.toggleReasoning || e.reasoningEfforts.includes(t));
}
function isEligibleToolModel(e) {
	return e.type === `language` && e.tags?.includes(`tool-use`) === !0;
}
function slugOf(e) {
	let t = e.indexOf(`/`);
	return t >= 0 ? e.slice(t + 1) : e;
}
function normalizeModelText(e, t = !1) {
	return e.toLowerCase().replace(t ? /[^a-z0-9]+/gu : /[^a-z0-9.]+/gu, ` `).trim();
}
function tokenize(e, t = !1) {
	let n = normalizeModelText(e, t);
	return n.length === 0 ? [] : n.split(` `);
}
function countTokens(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n, (t.get(n) ?? 0) + 1);
	return t;
}
function candidateTokenCounts(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of [e.name, e.id]) for (let [e, i] of countTokens(tokenize(r, t))) i > (n.get(e) ?? 0) && n.set(e, i);
	return n;
}
function matchWholeTokenSubset(e, t, n, r) {
	let i = tokenize(e, r);
	if (i.length === 0) return [];
	let a = countTokens(i);
	let o = new Set(i);
	let s = adjacentNumericPhrases(i);
	let c = t.filter((e) => {
		let t = candidateTokenCounts(e, r);
		for (let [e, n] of a) if ((t.get(e) ?? 0) < n) return !1;
		if (s.length > 0) {
			let t = normalizeModelText(e.id, r);
			let n = normalizeModelText(e.name, r);
			for (let e of s) if (!containsWholePhrase(t, e) && !containsWholePhrase(n, e)) return !1;
		}
		return !0;
	});
	if (c.length <= 1) return c;
	let l = c.filter((e) => !isSuppressedVariantSibling(e, n, o));
	return l.length > 0 ? l : c;
}
function adjacentNumericPhrases(e) {
	let t = [];
	let n = [];
	for (let r of e) /^\d+$/u.test(r) ? n.push(r) : (n.length >= 2 && t.push(n.join(` `)), n = []);
	return n.length >= 2 && t.push(n.join(` `)), t;
}
function isSuppressedVariantSibling(e, t, n) {
	let r = e.id.toLowerCase();
	for (let e of VARIANT_SUFFIXES) {
		let i = `-${e}`;
		if (!r.endsWith(i)) continue;
		if (n.has(e)) return !1;
		let a = r.slice(0, -i.length);
		if (t.has(a)) return !0;
	}
	return !1;
}
function findClosestCandidates(e, t) {
	let n = normalizeModelText(e);
	let r = [...new Set(tokenize(e, !0))];
	if (r.length === 0) return [];
	let i = r.reduce((e, t) => e + tokenWeight(t), 0);
	let a = [];
	for (let e of t) {
		let t = scoreCandidateSimilarity(n, r, i, e);
		t >= .35 && a.push({
			model: e,
			score: t
		});
	}
	return a.sort((e, t) => {
		let n = Math.round(t.score * 1e3) - Math.round(e.score * 1e3);
		return n === 0 ? compareByRecencyThenId(e.model, t.model) : n;
	}), a.slice(0, 6).map((e) => e.model);
}
function tokenWeight(e) {
	return /^\d+$/u.test(e) ? .5 : 1;
}
function containsWholePhrase(e, t) {
	return ` ${e} `.includes(` ${t} `);
}
function scoreCandidateSimilarity(e, t, n, r) {
	let i = normalizeModelText(slugOf(r.id));
	let a = normalizeModelText(r.name);
	let o = normalizeModelText(r.id);
	let s = [...new Set(tokenize(`${r.id} ${r.name}`, !0))];
	let c = 0;
	let l = 0;
	for (let e of t) {
		let t = tokenWeight(e);
		let n = 0;
		for (let t of s) {
			if (t === e) {
				n = 1;
				break;
			}
			let r = Math.min(e.length, t.length);
			if (r < 3) continue;
			let i = Math.max(e.length, t.length);
			t.startsWith(e) || e.startsWith(t) ? n = Math.max(n, r / i * .65) : (t.includes(e) || e.includes(t)) && (n = Math.max(n, r / i * .45));
		}
		n > 0 && (c += n * t, l += 1);
	}
	let u = n > 0 ? c / n : 0;
	return e.length >= 3 && (i.startsWith(e) || a.startsWith(e) || o.startsWith(e) ? u += .35 : i.includes(e) || a.includes(e) || o.includes(e) ? u += .2 : i.length >= 3 && containsWholePhrase(e, i) && (u += .25)), u === 0 ? 0 : (s.length > 0 && (u += .1 * (l / s.length)), u);
}
function compareByRecencyThenId(e, t) {
	let n = e.released ?? -1 / 0;
	let r = t.released ?? -1 / 0;
	return n === r ? e.id.localeCompare(t.id) : r - n;
}
function formatCandidateLine(e, t) {
	let n = e.name !== `` && e.name !== e.id ? `${e.id} (${e.name})` : e.id;
	let r = t ? supportedReasoningLevels(e) : [];
	return r.length > 0 ? `- ${n} — reasoning: ${r.join(`, `)}` : `- ${n}`;
}
const VALID_REASONING_LIST = [`provider-default`, ...EXPLICIT_REASONING_LEVELS].map((e) => JSON.stringify(e)).join(`, `);
async function loadAgentRoster(e) {
	return (await resolveSessionAgent(ownerReference(e))).roster(e.dynamicSelections);
}
function compiledAgentRoster(e, t) {
	return {
		childRuntime: (t, n) => e.compiledArtifactsSource.kind === `memory` ? e.agentGraph === void 0 ? {
			agentSessionRuntimeOverrides: n,
			compiledArtifactsSource: e.compiledArtifactsSource,
			dynamicSubagentAgentConfig: t.dynamicSubagentAgentConfig,
			nodeId: t.action.nodeId
		} : {
			agent: fromAgentGraph(e.agentGraph, { nodeId: t.action.nodeId }),
			agentSessionRuntimeOverrides: n,
			dynamicSubagentAgentConfig: t.dynamicSubagentAgentConfig
		} : {
			agentSessionRuntimeOverrides: n,
			compiledArtifactsSource: e.compiledArtifactsSource,
			dynamicSubagentAgentConfig: t.dynamicSubagentAgentConfig,
			nodeId: t.action.nodeId
		},
		graph: e.graph,
		remote: e.subagentRegistry,
		remoteAgentNames: () => remoteAgentNames(e, t),
		resolveAction: (n, r) => resolveAgentAction({
			bundle: e,
			callId: n,
			dynamicSelections: t,
			input: r
		}),
		async runtimeOverrides(t, n, r) {
			if (n.reasoning !== void 0 && !isAgentReasoningDefinition(n.reasoning)) throw new NonRetryableError(`Invalid reasoning effort ${JSON.stringify(n.reasoning)}. Expected one of ${VALID_REASONING_LIST}.`);
			if (n.model === void 0) return { reasoning: n.reasoning };
			let i = await loadAgentModelsTool(e, r);
			if (i !== void 0) return await resolveAgentToolOverrides(e, i, n.model, n.reasoning);
			let a = typeof n.model == `object` && n.model !== null ? n.model.reasoning : void 0;
			if (a !== void 0 && n.reasoning !== void 0 && a !== n.reasoning) throw new NonRetryableError(`ctx.agent("${t}") received conflicting reasoning values: model.reasoning is ${JSON.stringify(a)} while reasoning is ${JSON.stringify(n.reasoning)}.`);
			try {
				return {
					model: (await resolveRuntimeModelSelection({
						durability: `durable`,
						modelMetadata: e.modelMetadata,
						selection: n.model
					})).reference,
					...n.reasoning !== void 0 && { reasoning: n.reasoning }
				};
			} catch (e) {
				throw e instanceof InvalidRuntimeModelSelectionError ? new NonRetryableError(`ctx.agent("${t}", { model }) could not resolve the model selection: ${toErrorMessage(e)}`) : e;
			}
		},
		startTarget: (n, r) => resolveAgentStartTarget({
			action: n,
			bundle: e,
			dynamicSelections: t,
			isRootSession: r
		})
	};
}
async function loadAgentModelsTool(e, t) {
	let n = t === void 0 ? void 0 : e.resolvedAgent?.tools.find((e) => e.name === t);
	if (n?.behavior?.handling?.kind !== `workflow-tool`) return;
	let r = n.agentToolModels;
	return r === void 0 ? void 0 : {
		definition: n,
		models: r
	};
}
async function resolveAgentToolOverrides(e, { definition: t, models: n }, r, i) {
	if (n.kind === `static`) {
		let a = typeof r == `string` ? n.options.get(r) : void 0;
		if (a === void 0) throw new NonRetryableError(`The "${t.name}" tool has no model ${JSON.stringify(r)}. Use one of its agent({ models }) keys, or omit model to use the current model.`);
		let o;
		try {
			({reference: o} = await resolveRuntimeModelSelection({
				durability: `live`,
				modelMetadata: e.modelMetadata,
				selection: a.selection
			}));
		} catch (e) {
			throw e instanceof InvalidRuntimeModelSelectionError ? new NonRetryableError(`The "${t.name}" tool could not resolve its model "${a.key}": ${toErrorMessage(e)}`) : e;
		}
		return {
			model: typeof selectionModel(a.selection) == `string` ? o : {
				...o,
				source: toolModuleSource(t),
				sourceModelOption: a.key
			},
			...i !== void 0 && { reasoning: i }
		};
	}
	if (typeof r != `string`) throw new NonRetryableError(`The "${t.name}" tool expects model to be an AI Gateway model ID or model name string.`);
	let a = await resolveOpenAgentModel({
		model: r,
		modelMetadata: e.modelMetadata,
		reasoning: i,
		toolName: t.name
	});
	return { model: n.kind === `resolver` ? {
		...a,
		source: toolModuleSource(t),
		sourceModelResolver: !0
	} : a };
}
function toolModuleSource(e) {
	return {
		exportName: e.exportName,
		logicalPath: e.logicalPath,
		sourceId: e.sourceId,
		sourceKind: `module`
	};
}
function defaultNamespace(e) {
	let t = resolveVercelProjectIdFromEnvironment();
	if (t === void 0) return JSON.stringify([
		`eve-memory-default-namespace-v1`,
		`local`,
		createHash(`sha256`).update(e.appRoot).digest(`base64url`),
		e.node,
		e.slot
	]);
	let n = process.env.VERCEL_TARGET_ENV?.trim() || process.env.VERCEL_ENV?.trim() || `production`;
	let r = n === `preview` ? process.env.VERCEL_GIT_COMMIT_REF?.trim() || process.env.VERCEL_DEPLOYMENT_ID?.trim() || process.env.VERCEL_URL?.trim() || `unknown-preview` : null;
	let i = process.env["EVE_INTERNAL_AGENT_WORKSPACE_MEMBER"] === `1` ? normalizePublicRoutePrefix(process.env["EVE_PUBLIC_ROUTE_PREFIX"]) : void 0;
	return JSON.stringify([
		`eve-memory-default-namespace-v1`,
		`vercel`,
		t,
		n,
		r,
		...i === void 0 ? [] : [i],
		e.node,
		e.slot
	]);
}
const MEMORY_NAMESPACE_MAX_BYTES = 1024;
const MEMORY_SCOPE_COMPONENT_MAX_BYTES = 1024;
const MEMORY_CANONICAL_KEY_INPUT_MAX_BYTES = 4096;
const MEMORY_ITEM_ID_MAX_BYTES = 1024;
function createMemoryScope(e) {
	validateMemoryNamespace(e.namespace), validateMemoryScopeValue(e.scope);
	let t = encodeScalar(`namespace`, e.namespace);
	let n = encodeScope(e.scope);
	if (t.byteLength + n.byteLength > MEMORY_CANONICAL_KEY_INPUT_MAX_BYTES) throw Error(`Memory slot "${e.slot}" namespace and scope encoding exceeds ${MEMORY_CANONICAL_KEY_INPUT_MAX_BYTES} UTF-8 bytes.`);
	let r = digest(`memns1_`, t);
	let i = digest(`memscope1_`, n);
	let a = Buffer.concat([
		Buffer.from(`eve-memory-composite-v1\0`),
		lengthPrefix(Buffer.from(r)),
		lengthPrefix(Buffer.from(i))
	]);
	return Object.freeze({
		key: digest(`memscope1_`, a),
		namespace: e.namespace,
		value: Array.isArray(e.scope) ? Object.freeze([...e.scope]) : e.scope
	});
}
function validateMemoryRecallResult(e, t) {
	if (e == null) return [];
	if (typeof e != `object` || Array.isArray(e)) throw Error(`Memory slot "${t}" recall() must return { messages }, null, or undefined.`);
	let n = Object.keys(e).filter((e) => e !== `messages`);
	if (n.length > 0) throw Error(`Memory slot "${t}" recall() returned unknown key(s): ${n.join(`, `)}.`);
	if (!Array.isArray(e.messages)) throw Error(`Memory slot "${t}" recall().messages must be an array.`);
	let r = /* @__PURE__ */ new Set();
	return e.messages.map((e, n) => {
		if (typeof e != `object` || !e || Array.isArray(e)) throw Error(`Memory slot "${t}" recall message ${n} must be an object.`);
		let i = Object.keys(e).filter((e) => e !== `content` && e !== `id`);
		if (i.length > 0) throw Error(`Memory slot "${t}" recall message ${n} has unknown key(s): ${i.join(`, `)}.`);
		if (typeof e.content != `string` || e.content.trim().length === 0) throw Error(`Memory slot "${t}" recall message ${n} content must be non-blank.`);
		if (e.id === void 0) return Object.freeze({ content: e.content });
		if (typeof e.id != `string` || e.id.length === 0) throw Error(`Memory slot "${t}" recall message ${n} id must be non-empty.`);
		if (utf8Bytes(e.id) > MEMORY_ITEM_ID_MAX_BYTES) throw Error(`Memory slot "${t}" recall message ${n} id exceeds ${MEMORY_ITEM_ID_MAX_BYTES} UTF-8 bytes.`);
		if (r.has(e.id)) throw Error(`Memory slot "${t}" recall() returned duplicate id "${e.id}".`);
		return r.add(e.id), Object.freeze({
			content: e.content,
			itemKey: digest(`memitem1_`, encodeScalar(`item`, e.id))
		});
	});
}
function validateMemoryNamespace(e) {
	if (e.trim().length === 0) throw Error(`Memory namespace must be non-empty.`);
	if (utf8Bytes(e) > MEMORY_NAMESPACE_MAX_BYTES) throw Error(`Memory namespace exceeds ${MEMORY_NAMESPACE_MAX_BYTES} UTF-8 bytes.`);
}
function validateMemoryScopeValue(e) {
	let t = Array.isArray(e) ? e : [e];
	if (Array.isArray(e) && t.length > 16) throw Error(`Memory scope tuple exceeds 16 components.`);
	if (t.length === 0) throw Error(`Memory scope tuple must not be empty.`);
	for (let [e, n] of t.entries()) {
		if (typeof n != `string` || n.trim().length === 0) throw Error(`Memory scope component ${e} must be a non-empty string.`);
		if (utf8Bytes(n) > MEMORY_SCOPE_COMPONENT_MAX_BYTES) throw Error(`Memory scope component ${e} exceeds ${MEMORY_SCOPE_COMPONENT_MAX_BYTES} UTF-8 bytes.`);
	}
}
function encodeScope(e) {
	return typeof e == `string` ? encodeScalar(`scope-scalar`, e) : Buffer.concat([
		Buffer.from(`scope-tuple-v1\0`),
		uint32(e.length),
		...e.map((e) => lengthPrefix(Buffer.from(e, `utf8`)))
	]);
}
function encodeScalar(e, t) {
	return Buffer.concat([Buffer.from(`${e}-v1\0`), lengthPrefix(Buffer.from(t, `utf8`))]);
}
function lengthPrefix(e) {
	return Buffer.concat([uint32(e.byteLength), e]);
}
function uint32(e) {
	let t = Buffer.allocUnsafe(4);
	return t.writeUInt32BE(e), t;
}
function digest(e, t) {
	return `${e}${createHash(`sha256`).update(t).digest(`base64url`)}`;
}
function utf8Bytes(e) {
	return Buffer.byteLength(e, `utf8`);
}
const log$4 = createLogger(`memory`);
const instrumentations = /* @__PURE__ */ new WeakMap();
function bindMemoryInstrumentation(e, t) {
	t === void 0 ? instrumentations.delete(e) : instrumentations.set(e, t);
}
const neverAborted = new AbortController().signal;
function memoryLayer(e) {
	let t = `memory:${e.slot}:recall`;
	let n = {
		id: t,
		label: e.logicalPath
	};
	let r = e.supersede === `append`;
	return {
		...n,
		resolveContext: async (t, i) => {
			let a = await i();
			let o = await cachedSlot(t, n, async (t, n) => {
				let i = readDefinitionsState(t.ctx).latest;
				let a = i[`turn.started`] ?? null;
				if (a === null) return null;
				let o = i[`context.settled:clear`] ?? null;
				let s = t.session.auth.steeredBy;
				let c = await t.memo({
					cleared: o,
					principal: principalOf(t),
					turn: a,
					...s !== void 0 && s.length > 0 && { steeredBy: s }
				}, () => recallOnce(e, t, o));
				if (c === null) return null;
				let l = validateMemoryRecallResult(c.result, e.slot);
				let u = accumulate(n ?? null, c, l, r);
				return { value: u.batches.length === 0 ? null : parseJsonValue(u) };
			});
			let s = (slotValueOf(o?.value)?.batches ?? []).flatMap(({ delimited: t, messages: n, turnId: i }) => n.map(({ content: n, id: a }) => ({
				message: createFrameworkUserMessage(`memory.load`, formatRecalledMemoryMessage({
					append: r,
					content: n,
					delimited: t,
					itemId: a,
					slot: e.slot
				})),
				turnId: i
			})));
			return [...a, ...s];
		},
		resolveEffects: (n, i, a) => {
			let o = {
				container: n,
				history: a.history,
				signal: a.signal ?? neverAborted
			};
			return [
				...committed(i, `context.started`).flatMap((t) => t.data.kind === `compaction` && e.provider.capture?.[`compaction.requested`] ? [{
					blocking: !0,
					id: `memory:${e.slot}:compaction`,
					label: e.logicalPath,
					run: () => captureBeforeCompaction(e, o, t)
				}] : []),
				...r && committed(i, `context.settled`).some(({ data: e }) => e.kind === `compaction` && e.outcome === `completed`) ? [{
					id: `memory:${e.slot}:prune`,
					label: e.logicalPath,
					run: async () => pruneRecalls(n, t)
				}] : [],
				...committed(i, `turn.settled`).flatMap((t) => t.data.outcome === `completed` && e.provider.capture?.[`turn.completed`] ? [{
					id: `memory:${e.slot}:capture`,
					label: e.logicalPath,
					run: () => captureTurn(e, o)
				}] : [])
			];
		}
	};
}
async function captureTurn(e, t) {
	let n = e.provider.capture[`turn.completed`];
	let r = t.container;
	let i = requireHistory(t.history, e.logicalPath);
	let a = activeTurn(i);
	let o = commitScopeContext(t);
	let s = await resolveTrackedMemoryScope(e, o);
	if (s === null || s.callerScoped && (o.session.auth.steeredBy ?? []).length > 0) return;
	let { scope: c } = s;
	let l = operationId(sessionIdOf(r), e.slot, `turn.completed`, a);
	try {
		await instrumentMemoryOperation(instrumentations.get(r), {
			idempotencyKey: l,
			operationName: `upsert_memory`,
			phase: `turn.completed`,
			slot: e.slot,
			storeId: c.key,
			turnId: a.id
		}, async () => (await n({
			...buildCallbackContext(),
			abortSignal: t.signal,
			memory: {
				scope: c,
				slot: e.slot
			},
			messages: i,
			operationId: l,
			turn: a
		}), { value: void 0 }));
	} catch (t) {
		log$4.error(`Completed-turn memory capture failed.`, {
			error: t,
			slot: e.slot
		});
	}
}
async function recallOnce(e, t, n) {
	let r = requireHistory(t.history, e.logicalPath);
	let i = activeTurn(r);
	let a = await resolveTrackedMemoryScope(e, t);
	if (a === null || a.callerScoped && (t.session.auth.steeredBy ?? []).length > 0) return null;
	let { scope: o } = a;
	let s = operationId(t.session.id, e.slot, `turn.started`, i);
	return {
		cleared: n,
		result: await instrumentMemoryOperation(instrumentations.get(t.ctx), {
			idempotencyKey: s,
			operationName: `search_memory`,
			phase: `turn.started`,
			slot: e.slot,
			storeId: o.key,
			turnId: i.id
		}, async () => {
			let n = await e.provider.recall[`turn.started`]({
				...buildCallbackContext(),
				abortSignal: t.abortSignal,
				memory: {
					scope: o,
					slot: e.slot
				},
				messages: r,
				operationId: s,
				turn: i
			});
			let a = (n?.messages ?? []).map((e) => e.id === void 0 ? { content: e.content } : {
				content: e.content,
				id: e.id
			});
			return {
				outputRecords: a,
				recordCount: a.length,
				value: n
			};
		}) ?? null,
		scope: o.key,
		turnId: i.id
	};
}
function commitScopeContext(e) {
	let t = buildCallbackContext();
	return {
		abortSignal: e.signal,
		channel: channelOf$1(e.container),
		...t.conversation !== void 0 && { conversation: t.conversation },
		ctx: e.container,
		session: {
			auth: t.session.auth,
			id: t.session.id
		}
	};
}
async function captureBeforeCompaction(e, t, n) {
	let r = e.provider.capture[`compaction.requested`];
	let i = t.container;
	try {
		let a = requireHistory(t.history, e.logicalPath);
		let o = commitScopeContext(t);
		let s = await resolveTrackedMemoryScope(e, o);
		if (s === null || s.callerScoped && (o.session.auth.steeredBy ?? []).length > 0) return;
		let { scope: c } = s;
		let l = n.data.turnId === void 0 ? null : activeTurn(a);
		let u = [
			`eve-memory-operation-v1`,
			sessionIdOf(i),
			`compaction.requested`,
			n.data.changeId,
			e.slot
		].join(`:`);
		await instrumentMemoryOperation(instrumentations.get(i), {
			idempotencyKey: u,
			operationName: `upsert_memory`,
			phase: `compaction.requested`,
			slot: e.slot,
			storeId: c.key,
			...l !== null && { turnId: l.id }
		}, async () => (await r({
			...buildCallbackContext(),
			abortSignal: t.signal,
			compaction: {
				modelId: i.get(SessionAgentKey)?.settings.compaction?.model?.id ?? effectiveModelId(i) ?? `unknown`,
				usageInputTokens: n.data.trigger?.inputTokens ?? null
			},
			memory: {
				scope: c,
				slot: e.slot
			},
			messages: a,
			operationId: u,
			turn: l
		}), { value: void 0 }));
	} catch (t) {
		throw log$4.error(`Memory capture before compaction failed; the compaction fails.`, {
			error: t,
			slot: e.slot
		}), t;
	}
}
function accumulate(e, t, n, r = !1) {
	let i = e;
	let a = i?.batches !== void 0 && i.cleared === t.cleared && i.scope === t.scope ? i.batches : [];
	let o = a.some(({ delimited: e, turnId: n }) => n === t.turnId && e !== !0);
	let s = a.filter(({ turnId: e }) => e !== t.turnId);
	let c = /* @__PURE__ */ new Map();
	for (let e of s) for (let t of e.messages) t.id !== void 0 && c.set(t.id, t.content);
	let l = n.filter(({ content: e, itemKey: t }) => t === void 0 || c.get(t) !== e).map(({ content: e, itemKey: t }) => t === void 0 ? { content: e } : {
		content: e,
		id: t
	});
	return l.length > 0 && s.push(o ? {
		messages: l,
		turnId: t.turnId
	} : {
		delimited: !0,
		messages: l,
		turnId: t.turnId
	}), {
		batches: r ? s : latestBatches(s),
		cleared: t.cleared,
		scope: t.scope
	};
}
function latestBatches(e) {
	let t = /* @__PURE__ */ new Set();
	let n = [];
	for (let r = e.length - 1; r >= 0; r--) {
		let i = e[r];
		let a = i.messages.filter(({ id: e }) => e === void 0 || !t.has(e) && (t.add(e), !0));
		a.length > 0 && n.push({
			...i,
			messages: a
		});
	}
	return n.reverse();
}
function formatRecalledMemoryMessage(e) {
	let t = e.append && e.itemId !== void 0 ? `Memory record ${e.slot}/${e.itemId}. Use only the latest version of this record.\n\n${e.content}` : e.content;
	if (!e.delimited) return t;
	let n = t.replaceAll(/<\/recalled_memory/gi, (e) => `<\\/${e.slice(2)}`);
	return `<recalled_memory slot="${e.slot}">\n${n}\n</recalled_memory>`;
}
function pruneRecalls(e, t) {
	let n = readSlot(e, t);
	if (n === void 0 || n.value === null) return;
	let r = slotValueOf(n.value);
	let i = parseJsonValue({
		...r,
		batches: latestBatches(r.batches)
	});
	let a = digestOf(i);
	a !== n.digest && writeSlot(e, t, {
		digest: a,
		since: readDefinitionsState(e).latest[`*`] ?? n.since,
		value: i
	});
}
async function resolveTrackedMemoryScope(e, t) {
	let { used: n, value: r } = typeof e.scope == `function` ? await trackPrincipalScope(() => e.scope({
		abortSignal: t.abortSignal,
		channel: t.channel,
		...t.conversation !== void 0 && { conversation: t.conversation },
		session: {
			auth: t.session.auth,
			id: t.session.id
		}
	})) : {
		used: !1,
		value: e.scope
	};
	if (r === null) return disabled(e.slot, `scope`);
	let i = {
		appRoot: compiledBundleOf(t.ctx)?.resolvedAgent.metadata.appRoot ?? ``,
		node: runtimeNodeId(t.ctx.get(SessionAgentKey) ?? {}),
		slot: e.slot
	};
	let a = e.namespace === void 0 ? defaultNamespace(i) : typeof e.namespace == `function` ? await e.namespace(i) : e.namespace;
	return a === null ? disabled(e.slot, `namespace`) : {
		callerScoped: n,
		scope: createMemoryScope({
			namespace: a,
			scope: r,
			slot: e.slot
		})
	};
}
function disabled(e, t) {
	return isEveDevEnvironment() && log$4.info(`Memory slot is disabled for this operation`, {
		resolver: t,
		slot: e
	}), null;
}
function principalOf(e) {
	return e.session.auth.current;
}
function activeTurn(e) {
	let t = currentProjection();
	let n = activeTurnIdOf(t) ?? latestTurnIdOf(t) ?? ``;
	let { sequence: r } = turnCoordinatesOf(t, n);
	let i = e.length;
	for (; i > 0 && e[i - 1].role !== `user`;) --i;
	let a = i;
	for (; a > 0 && e[a - 1].role === `user`;) --a;
	return Object.freeze({
		id: n,
		input: Object.freeze(e.slice(a, i)),
		sequence: r
	});
}
function operationId(e, t, n, r) {
	return [
		`eve-memory-operation-v1`,
		e,
		String(r.sequence),
		r.id.length === 0 ? `standalone` : r.id,
		n,
		t
	].join(`:`);
}
function memoryToolsLayer(e) {
	return toolsLayer({
		logicalPath: `tools/${e.slot}.ts`,
		slug: e.slot
	}, (t) => memoryTools(e, t));
}
async function memoryTools(e, t) {
	let { provider: n, slot: r } = e;
	if (n.tools === void 0) return null;
	let i = readDefinitionsState(t.ctx).latest[`turn.started`] ?? null;
	let a = t.session.auth.steeredBy;
	let o = await t.memo({
		principal: principalOf(t),
		turn: i,
		...a !== void 0 && a.length > 0 && { steeredBy: a }
	}, () => resolveTrackedMemoryScope(e, t));
	if (o === null) return null;
	let { callerScoped: s, scope: c } = o;
	let l = {
		abortSignal: t.abortSignal,
		channel: t.channel,
		memory: {
			scope: c,
			slot: r
		},
		session: t.session
	};
	t.conversation !== void 0 && (l.conversation = t.conversation);
	let u = await n.tools(l);
	if (u === null) return null;
	if (typeof u != `object` || Array.isArray(u)) throw Error(`Memory slot "${r}" provider.tools() must return a tool map or null.`);
	return Object.fromEntries(Object.entries(u).map(([t, n]) => {
		let i = `${r}__${t}`;
		if (!isBrandedToolEntry(n)) throw Error(`Memory provider tool "${i}" must be created with defineTool().`);
		let a = e.description === void 0 ? n.description : `${e.description}\n\n${n.description}`;
		return [i, {
			...n,
			description: a,
			execute(e, t) {
				if (s && steeredModelCall()) throw Error(turnSteeredMessage(`memory "${r}"`));
				return recordMemoryToolStore(c.key, r), n.execute(e, t);
			}
		}];
	}));
}
const DefaultModelRetryLayer = Symbol(`eve.harness.next.default-retry-layer`);
function stripInlineImages(e) {
	return e.map((e) => {
		if (!Array.isArray(e.content)) return e;
		let t = e.content;
		let n = t.map(stripPart);
		return n.some((e, n) => e !== t[n]) ? {
			...e,
			content: n
		} : e;
	});
}
function stripPart(e) {
	if (isImage(e)) return omittedImage(e);
	let t = e.output;
	if (e.type !== `tool-result` || t?.type !== `content`) return e;
	let n = t.value;
	return n.some(isImage) ? {
		...e,
		output: {
			...t,
			value: n.map(stripPart)
		}
	} : e;
}
function isImage(e) {
	return e.type === `image` || e.type.startsWith(`image-`) || typeof e.mediaType == `string` && e.mediaType.toLowerCase().startsWith(`image`);
}
function omittedImage(e) {
	let t = typeof e.mediaType == `string` ? e.mediaType : `image`;
	return {
		text: `Omitted image ${imageName(e)} (${t}): rejected by the model provider.`,
		type: `text`
	};
}
function imageName(e) {
	let t = isSandboxRefUrl(e.data) ? e.data : e.data?.url;
	return isSandboxRefUrl(t) ? decodeSandboxRef(t).path : typeof e.filename == `string` && e.filename.length > 0 ? e.filename : `file`;
}
function decide(e, t, n) {
	return t.reduce((t, r) => e.meet(t, r(n)), e.open);
}
const log$3 = createLogger(`harness.tool-loop`);
const MODEL_CALL_RETRY_MAX_DELAY_MS = 3e4;
const ALLOW_RETRY = {
	delayMs: 0,
	retry: !0
};
const STOP_RETRY = { retry: !1 };
const retryLaw = {
	meet: (e, t) => e.retry ? t.retry ? {
		delayMs: Math.max(e.delayMs, t.delayMs),
		retry: !0
	} : t : e,
	open: ALLOW_RETRY
};
const BUILT_IN = [
	({ error: e }) => classifyModelCallError(e) === `retry` ? ALLOW_RETRY : STOP_RETRY,
	({ attempt: e }) => e < 5 ? ALLOW_RETRY : STOP_RETRY,
	({ attempt: e, error: t }) => e >= 2 && summarizeKnownError(t)?.id === `gateway-stream-timeout` ? STOP_RETRY : ALLOW_RETRY,
	({ attempt: e, error: t }) => {
		let n = Math.min(MODEL_CALL_RETRY_MAX_DELAY_MS, 500 * 2 ** (e - 1) + Math.floor(Math.random() * 250));
		let r = extractRetryAfterMs(t);
		return {
			delayMs: r === void 0 ? n : Math.min(MODEL_CALL_RETRY_MAX_DELAY_MS, Math.max(n, r)),
			retry: !0
		};
	}
];
function extractRetryAfterMs(e) {
	for (let t of walkCauseChain(e)) {
		if (!isObject$1(t)) continue;
		let e = t.responseHeaders;
		if (!isObject$1(e)) continue;
		let n = readHeader(e, `retry-after-ms`);
		if (n !== void 0) {
			let e = Number(n);
			if (Number.isFinite(e) && e > 0) return e;
		}
		let r = readHeader(e, `retry-after`);
		if (r !== void 0) {
			let e = Number(r);
			if (Number.isFinite(e) && e > 0) return Math.ceil(e * 1e3);
			let t = Date.parse(r);
			if (Number.isFinite(t)) {
				let e = t - Date.now();
				if (e > 0) return e;
			}
		}
	}
}
function readHeader(e, t) {
	for (let [n, r] of Object.entries(e)) if (n.toLowerCase() === t && typeof r == `string` && r.trim().length > 0) return r.trim();
}
async function retryTransientError(e, t, n, r) {
	let i = decide(retryLaw, [...BUILT_IN, ...n.policies ?? []], {
		attempt: t,
		error: e
	});
	if (!i.retry) return !1;
	let { delayMs: a } = i;
	return log$3.warn(`model call failed transiently — retrying`, {
		attempt: t,
		delayMs: a,
		sessionId: n.sessionId,
		turnId: n.turnId,
		error: e
	}), await sleep(a, r), !0;
}
const log$2 = createLogger(`harness.tool-loop`);
const NO_REPEAT_NOTICE = `Do not repeat writes or other side effects that already completed. Do not mention this notice.`;
const EMPTY_RESPONSE_NUDGE = `Your previous reply was empty and was not delivered. Continue the current user request. Reuse completed results when they satisfy the request. If existing results are stale or insufficient, use the appropriate read tools to get fresh results. ${NO_REPEAT_NOTICE}`;
const UPSTREAM_TOOL_TYPE_TO_FRAMEWORK_NAME = {
	web_search_20250305: `web_search`,
	web_search: `web_search`,
	"web_search_call.action.sources": `web_search`
};
const defaultRecoveryLayers = [
	recoveryLayer({
		name: `eve/compact-on-overflow`,
		recover(e, t, { counts: n }) {
			if (e.purpose === `turn` && !n.has(`eve/compact-on-overflow`) && e.canCompactOverflow() && isContextOverflowError(t)) return e.requestOverflowCompaction(), {};
		}
	}),
	recoveryLayer({
		name: `eve/degrade-images`,
		recover(e, t) {
			if (e.request.strippedImages !== !0 && isImageRejectionError(t)) return log$2.warn(e.purpose === `compaction` ? `compaction model rejected image input; retrying without inline images` : `provider rejected image input; retrying without inline images`, {
				sessionId: e.sessionId,
				turnId: e.turnId
			}), e.purpose === `turn` && e.rewriteHistory(stripInlineImages), { strippedImages: !0 };
		}
	}),
	recoveryLayer({
		name: `eve/max-output-tokens`,
		initial(e) {
			let t = e.store?.get(ModelMaxOutputTokensKey)?.[e.modelId];
			if (e.request.maxOutputTokens === void 0 && t !== void 0) return { maxOutputTokens: t };
		},
		recover(e, t) {
			let n = nextMaxOutputTokensOverride(t, e.request.maxOutputTokens, e.attemptedMaxOutputTokens());
			if (n !== void 0) return log$2.warn(e.purpose === `compaction` ? `compaction model rejected maxOutputTokens; retrying with adjusted cap` : `provider rejected maxOutputTokens; retrying step with adjusted cap`, {
				maxAllowed: n.next,
				sessionId: e.sessionId,
				turnId: e.turnId
			}), e.store !== void 0 && e.modelId.length > 0 && e.store.set(ModelMaxOutputTokensKey, {
				...e.store.get(ModelMaxOutputTokensKey),
				[e.modelId]: n.next
			}), { maxOutputTokens: n.next };
		}
	}),
	recoveryLayer({
		name: `eve/unsupported-provider-tools`,
		initial(e) {
			if (e.purpose !== `turn`) return;
			let t = e.store?.get(DisabledProviderToolsKey)?.[e.modelId];
			if (t !== void 0 && t.length > 0) return { disabledProviderTools: /* @__PURE__ */ new Set([...e.request.disabledProviderTools ?? [], ...t]) };
		},
		recover(e, t, { lastRule: n }) {
			if (e.purpose !== `turn` || n === `eve/empty-response`) return;
			let r = extractUnsupportedProviderToolTypes(t);
			let i = new Set(e.request.disabledProviderTools);
			let a = i.size;
			for (let e of r) {
				let t = UPSTREAM_TOOL_TYPE_TO_FRAMEWORK_NAME[e];
				t !== void 0 && i.add(t);
			}
			if (i.size === a) return;
			let o = [...i];
			return log$2.warn(`disabling unsupported provider tool(s); retrying step`, {
				disabled: o,
				sessionId: e.sessionId,
				turnId: e.turnId,
				upstreamTypes: r
			}), e.store !== void 0 && e.modelId.length > 0 && e.store.set(DisabledProviderToolsKey, {
				...e.store.get(DisabledProviderToolsKey),
				[e.modelId]: o
			}), {
				disabledProviderTools: i,
				extraSystemNote: buildDisabledToolNote(o)
			};
		}
	}),
	recoveryLayer({
		name: `eve/empty-response`,
		once: !0,
		recover(e, t, { counts: n }) {
			let r = n.get(`eve/empty-response`) ?? 0;
			if (!(e.purpose !== `turn` || !(t instanceof EmptyModelResponseError) || r >= 3)) return log$2.warn(`empty model response; reissuing the model call`, {
				attempt: r + 1,
				finishReason: t.finishReason,
				sessionId: e.sessionId,
				turnId: e.turnId
			}), {
				...t.finishReason === `length` && { reasoning: `low` },
				retryReason: `empty-response`,
				trailingUserNote: buildEmptyResponseNudge(t)
			};
		}
	}),
	recoveryLayer({
		name: `eve/retry`,
		transport: !0,
		async recover(e, t, { counts: n }) {
			if (await retryTransientError(t, (n.get(`eve/retry`) ?? 0) + 1, {
				...e,
				policies: e.retryPolicies
			}, e.abortSignal)) return {};
		}
	})
];
function buildDisabledToolNote(e) {
	let t = e.join(`, `);
	return `The following ${e.length === 1 ? `tool is` : `tools are`} not available with the current model and has been removed: ${t}. Proceed using the remaining tools or your training knowledge.`;
}
function buildEmptyResponseNudge(e) {
	let t = e.reasoningTail?.trim();
	return t ? `${e.finishReason === `length` ? `Your previous step hit the output length limit while reasoning before emitting a tool call or reply.` : `Your previous reply had reasoning but no message and no tool call, so nothing was delivered.`} Where your reasoning left off:\n${t}\n${e.finishReason === `length` ? `Take your next concrete tool call or give your final answer immediately without repeating your earlier analysis.` : `Act on it now with a tool call or final answer.`} ${NO_REPEAT_NOTICE}` : EMPTY_RESPONSE_NUDGE;
}
const FINAL_OUTPUT_BESIDE_PENDING_CALLS = `Your reply wasn't delivered because other calls in this response were still running. Use their results, then call eve__reply again.`;
const FINAL_OUTPUT_MISSING = `Your reply wasn't delivered because text doesn't reach the caller on this turn. Call eve__reply with your final answer in the required structure. Do not repeat completed work and do not mention this notice.`;
function buildFinalOutputTool(e) {
	let t = defineJsonSchema(e);
	let n = toModelSchema(t, `input`);
	return {
		description: `Reply with your final answer in the required structure by calling this tool. Call it when you are done, as your final step; do not answer in prose.`,
		inputSchema: n,
		outputSchema: n
	};
}
var CompactionOverLimitError = class extends Error {
	name = `CompactionOverLimitError`;
};
var CompactionResultOverLimitError = class extends CompactionOverLimitError {
	name = `CompactionResultOverLimitError`;
};
const UNKNOWN_WINDOW_THRESHOLD = 1e5;
const TARGET_SHARE = .5;
function assertThreshold(e) {
	if (!(e >= 0 && e <= 1)) throw Error(`A compaction threshold is a fraction of the context window from 0 to 1, and ${e} is not.`);
}
function thresholdTokens(e, t) {
	return e === void 0 ? UNKNOWN_WINDOW_THRESHOLD : Math.max(1, Math.floor(e * t));
}
function budgetAt(e, t) {
	let n = thresholdTokens(e, t);
	return {
		target: Math.min(n, Math.floor((e ?? UNKNOWN_WINDOW_THRESHOLD) * TARGET_SHARE)),
		threshold: n
	};
}
function budgetAgainstWindow(e) {
	return {
		target: Math.floor(e * TARGET_SHARE),
		threshold: e
	};
}
function belowThreshold(e, t, n = 0) {
	return !e.requested && !e.overflow && e.tokens + n <= t;
}
function assertFixedPartFits(e) {
	if (e.fixedTokens >= e.threshold) throw new CompactionOverLimitError(`The agent's system prompt, tools, memory and context take ~${Math.round(e.fixedTokens)} tokens, over this model's ~${e.threshold}-token compaction limit. Shorten the instructions, remove tools or trim memory, or raise the compaction threshold.`);
}
function historyBudget(e, t) {
	return assertFixedPartFits({
		fixedTokens: t.fixedTokens * t.estimateRatio,
		threshold: e.threshold
	}), {
		target: Math.max(1, Math.floor((e.target - t.fixedTokens * t.summaryRatio) / t.summaryRatio)),
		threshold: Math.max(1, Math.floor((e.threshold - t.fixedTokens * t.estimateRatio) / t.estimateRatio))
	};
}
const COMPACTION_SYSTEM_PROMPT = `You are performing a CONTEXT CHECKPOINT COMPACTION. Create a handoff summary for another LLM that will resume the task.

Include:

- Current progress and key decisions made
- Important context, constraints, or user preferences
- What remains to be done, with clear next steps
- Any critical data, examples, or references needed to continue

Be concise, structured, and focused on helping the next LLM seamlessly continue the work. Write in the same language as the conversation. Do not continue the conversation, answer its questions, or invent facts. Only output the handoff summary.`;
formatCompactionPrompt({
	previousCheckpoint: ``,
	transcript: ``
});
function createCompactionPrompt(e) {
	let t = e.messages.map((e) => ({
		content: renderCompactionMessageContent(e),
		role: e.role
	}));
	return degradeOversizedTranscript(e, t), {
		prompt: formatCompactionPrompt({
			previousCheckpoint: e.previousCheckpoint?.trim() ?? `(none)`,
			transcript: formatCompactionTranscript(t)
		}),
		system: COMPACTION_SYSTEM_PROMPT
	};
}
function degradeOversizedTranscript(e, t) {
	let n = e.transcriptBudgetTokens;
	if (n === void 0) return;
	let r = formatCompactionPrompt({
		previousCheckpoint: e.previousCheckpoint?.trim() ?? `(none)`,
		transcript: formatCompactionTranscript(t)
	});
	let i = e.estimate([{
		content: r,
		role: `user`
	}]) - n;
	for (let n = 0; n < t.length && i > 0; n += 1) {
		let r = t[n];
		let a = e.messages[n];
		if (r === void 0 || a === void 0) continue;
		let o = renderCompactionMessageContent(a, Math.max(2e3, r.content.length - Math.ceil(i * 4) - 64));
		o.length >= r.content.length || (i -= (utf8ByteLength(r.content) - utf8ByteLength(o)) / 4, t[n] = {
			content: o,
			role: r.role
		});
	}
}
function formatCompactionPrompt(e) {
	return `<previous-checkpoint>
${e.previousCheckpoint}
</previous-checkpoint>

<conversation>
Conversation transcript:
${e.transcript}
</conversation>

Update the previous checkpoint with the newer information in the conversation. If there is no previous checkpoint, create one from the conversation.

Make completed work explicit so the next model does not repeat it. Keep completed work separate from current and remaining work, and do not describe completed work as pending unless later messages show it must be redone. Preserve exact file paths, function names, commands, error messages, identifiers, and measured values when they are needed to continue.

Large tool outputs are the main thing to compress: reduce each to the findings the next model needs — what was searched or read, what it established, and the exact identifiers involved — rather than reproducing the output. The next model cannot see the originals, so nothing it would need to act on may be lost.`;
}
function formatCompactionTranscript(e) {
	let t = e.filter((e) => e.content.trim().length > 0).map((e) => `### ${e.role}\n${e.content.trim()}`);
	return t.length === 0 ? `(empty)` : t.join(`

`);
}
function renderCompactionMessageContent(e, t) {
	return typeof e.content == `string` ? t === void 0 ? e.content.trim() : capText(e.content, t) : e.content.map((e) => renderCompactionContentPart(e, t)).filter((e) => e.length > 0).join(`
`).trim();
}
function renderCompactionContentPart(e, t) {
	let n = t === void 0 ? 2e3 : COMPACT_PAYLOAD_LIMIT;
	switch (e.type) {
		case `text`: return t === void 0 ? e.text.trim() : capText(e.text, t);
		case `file`: return renderAttachedFileStub(e.filename, e.mediaType);
		case `tool-call`: {
			let t = renderPayload(e.input, n);
			return t ? `Called ${e.toolName} with ${t}` : `Called ${e.toolName}`;
		}
		case `tool-result`: return renderTranscriptToolResult(e, n);
		default: return ``;
	}
}
const COMPACT_PAYLOAD_LIMIT = 280;
function renderTranscriptToolResult(e, t) {
	let n = e.output !== null && typeof e.output == `object` ? e.output.type : void 0;
	let r = e.isError === !0 || n === `error-text` || n === `error-json` ? `errored` : `returned`;
	let i = renderToolResultOutput(e.output, t);
	return i ? `Tool ${e.toolName} ${r} ${i}` : `Tool ${e.toolName} ${r}`;
}
function renderToolResultOutput(e, t) {
	let n = contentToolOutputParts(e);
	return capPayload(n === void 0 ? serializeToolResultOutput(e) : n.map((e) => renderContentToolOutputPart(e, t)).filter((e) => e.length > 0).join(` `), t);
}
function serializeToolResultOutput(e) {
	if (typeof e == `object` && e) {
		let t = e;
		if ((t.type === `text` || t.type === `error-text`) && typeof t.value == `string`) return t.value;
	}
	return JSON.stringify(e) ?? ``;
}
function contentToolOutputParts(e) {
	if (typeof e != `object` || !e) return;
	let t = e;
	return t.type === `content` && Array.isArray(t.value) ? t.value : void 0;
}
function stubContentOutputFileParts(e) {
	let t = contentToolOutputParts(e);
	if (t === void 0) return e;
	let n = !1;
	let r = t.map((e) => {
		if (typeof e != `object` || !e) return e;
		let t = e;
		return t.type !== `file` && t.type !== `media` ? e : (n = !0, {
			text: renderAttachedFileStub(contentFileName(e), typeof t.mediaType == `string` ? t.mediaType : `unknown`),
			type: `text`
		});
	});
	return n ? {
		type: `content`,
		value: r
	} : e;
}
function renderContentToolOutputPart(e, t) {
	if (typeof e != `object` || !e) return renderPayload(e, t);
	let n = e;
	return n.type === `text` && typeof n.text == `string` ? n.text : n.type === `file` || n.type === `media` ? renderAttachedFileStub(contentFileName(e), typeof n.mediaType == `string` ? n.mediaType : `unknown`) : renderPayload(e, t);
}
function contentFileName(e) {
	let { data: t, filename: n } = e;
	let r = t;
	return r?.type === `url` && isSandboxRefUrl(r.url) ? decodeSandboxRef(r.url).path : typeof n == `string` ? n : void 0;
}
function renderPayload(e, t) {
	return e === void 0 ? `` : capPayload(JSON.stringify(e) ?? ``, t);
}
function renderAttachedFileStub(e, t) {
	return `Attached file ${e ?? `attachment`} (${t})`;
}
function sliceUtf16Safe(e, t) {
	if (t <= 0) return ``;
	if (e.length <= t) return e;
	let n = t;
	let r = e.charCodeAt(n - 1);
	return r >= 55296 && r <= 56319 && --n, e.slice(0, n);
}
function clipMiddleUtf16Safe(e, t) {
	if (e.length <= t) return e;
	let marker = (e) => ` … [${e} chars omitted] … `;
	let n = t - marker(e.length).length;
	let r = sliceUtf16Safe(e, Math.ceil(n * .6));
	let i = e.length - (n - r.length);
	let a = e.charCodeAt(i);
	return a >= 56320 && a <= 57343 && (i += 1), `${r}${marker(i - r.length)}${e.slice(i)}`;
}
function capPayload(e, t) {
	return clipMiddleUtf16Safe(e.replace(/\s+/g, ` `).trim(), t);
}
function capText(e, t) {
	let n = e.replace(/\s+/g, ` `).trim();
	return n.length <= t ? n : `${sliceUtf16Safe(n, t).trimEnd()}…`;
}
async function compactMessages(e, t, n, r = !1, i = !0, a) {
	let { conversation: o, previousCheckpoint: s } = extractPreviousCheckpoint(e);
	let fits = (e) => t.estimate(e) <= t.threshold;
	let reachesTarget = (e) => t.estimate(e) <= t.target;
	let withResumptionGuard = (e, n, r) => i ? resumeAfter(e, n, r, t.estimate) : e;
	let c = Math.min(2e4, Math.floor(t.threshold / 2));
	let l = r ? {
		...t,
		recentWindowSize: 1
	} : t;
	let u = t.lastStage === void 0 ? `tail` : t.lastStage === `tail` ? `text-tail` : `summary-only`;
	let d = capToolResults(o);
	let f = i ? findLastRealUserIndex(d) : -1;
	let p = f < 0 ? void 0 : d[f];
	let m = p === void 0 ? void 0 : fitCurrentMessage(p, c, t.estimate);
	let h = m?.replay ?? p;
	let g = selectRecentWindowSize(d, l, c);
	h !== void 0 && f < d.length - g && (g = selectRecentWindowSize(d, l, Math.max(0, c - t.estimate([h]))));
	let _ = p === void 0 ? void 0 : omitFiles(p);
	let v = _ === void 0 ? void 0 : fitCurrentMessage(_, 1, t.estimate)?.replay;
	let y = _ !== void 0 && v !== void 0 && t.estimate([v]) < t.estimate([_]) ? v : _;
	let b = withResumptionGuard(checkpointHead(``), y, 1 / 0);
	if (!fits(b)) throw new CompactionOverLimitError(`The agent's system prompt, tools and memory leave only ~${t.threshold} tokens for the conversation, too few to compact it. Shorten the instructions, remove tools or trim memory, or raise \`compaction.threshold\`.`);
	let x = selectRecentTail(d, g);
	let S = createCompactionPrompt({
		estimate: t.estimate,
		messages: m === void 0 ? d : d.map((e, t) => t === f ? m.cut : e),
		previousCheckpoint: s,
		transcriptBudgetTokens: a ?? t.threshold
	});
	let C = await n({
		messages: [frameworkMessage(`context.compaction`, S.prompt)],
		system: S.system
	});
	if (u === `tail`) {
		let e = withResumptionGuard([...checkpointHead(C), ...x], h, t.threshold);
		if (reachesTarget(e)) return {
			messages: e,
			stage: `tail`
		};
	}
	if (u !== `summary-only`) {
		let e = withResumptionGuard([...checkpointHead(C), ...keepNonToolResultMessages(x)], h, t.threshold);
		if (reachesTarget(e)) return {
			messages: e,
			stage: `text-tail`
		};
	}
	let w = withResumptionGuard(checkpointHead(C), h, t.threshold);
	if (fits(w)) return {
		messages: w,
		stage: `summary-only`
	};
	let withClippedSummary = (e) => {
		let build = (n) => withResumptionGuard(checkpointHead(n < 40 ? sliceUtf16Safe(C, n) : clipMiddleUtf16Safe(C, n)), e, t.threshold);
		if (!fits(build(0))) return;
		let n = 0;
		let r = C.length;
		for (; n < r;) {
			let e = Math.ceil((n + r) / 2);
			fits(build(e)) ? n = e : r = e - 1;
		}
		return build(n);
	};
	let T = withClippedSummary(h);
	if (T !== void 0) return {
		messages: T,
		stage: `summary-only`
	};
	let E = t.threshold - t.estimate(withResumptionGuard(checkpointHead(``), void 0, t.threshold));
	return {
		messages: withClippedSummary(_ === void 0 ? void 0 : fitCurrentMessage(_, E, t.estimate)?.replay ?? _) ?? withClippedSummary(y) ?? b,
		stage: `summary-only`
	};
}
function capToolResults(e) {
	return e.map((e) => {
		if (e.role !== `tool` || typeof e.content == `string`) return e;
		let t = !1;
		let n = e.content.map((e) => {
			if (e.type !== `tool-result`) return e;
			let n = stubContentOutputFileParts(e.output);
			let r = serializeToolResultOutput(n);
			return r.length <= 2e3 ? n === e.output ? e : (t = !0, {
				...e,
				output: n
			}) : (t = !0, {
				...e,
				output: {
					type: n.type === `error-text` ? `error-text` : `text`,
					value: `[Truncated by eve: tool result reduced during context compaction. Re-run the tool if you need the full output.]

${clipMiddleUtf16Safe(r, 1887)}`
				}
			});
		});
		return t ? {
			...e,
			content: n
		} : e;
	});
}
function resumeAfter(e, t, n, r) {
	let i = e.at(-1)?.role;
	let a = t !== void 0 && e.some((e) => e.role === `user` && e.content === t.content);
	return i !== void 0 && i !== `assistant` ? i === `tool` && t !== void 0 && !a && r([t]) <= n && !awaitsProviderToolResult(e) ? [...e, t] : e : [...e, t !== void 0 && !a ? t : frameworkMessage(`execution.continuation`, "Continue.")];
}
function fitCurrentMessage(e, t, n) {
	let r = messageText(e);
	if (r === void 0 || t <= 0 || n([e]) <= t) return;
	let split = (t, n) => splitMessageText(e, t, n, `\n\n[eve: ${n - t} characters from the middle of this message were cut during context compaction to fit the context window.]\n\n`);
	let i = Math.floor(t * 4);
	for (; i > 0;) {
		i = Math.min(i, r.length);
		let e = Math.floor(i * .2);
		let a = sliceUtf16Safe(r, e).length;
		let o = r.length - (i - e);
		let s = r.charCodeAt(o);
		if (s >= 56320 && s <= 57343 && (o += 1), a < o) {
			let e = split(a, o);
			if (n([e.replay]) <= t) return e;
		}
		i = Math.floor(i * .9) - 1;
	}
	return split(0, r.length);
}
function checkpointHead(e) {
	return [frameworkMessage(`context.compaction`, "Summary of our conversation so far:"), {
		content: e,
		role: `assistant`
	}];
}
function omitFiles(e) {
	if (typeof e.content == `string`) return e;
	let t = [];
	let n = !1;
	for (let r of e.content) r.type === `text` ? t.push(r) : n || (n = !0, t.push({
		text: `[eve: a file in this message was omitted during context compaction: it is too large for the context window.]`,
		type: `text`
	}));
	return n ? {
		...e,
		content: t
	} : e;
}
function messageText(e) {
	if (typeof e.content == `string`) return e.content;
	let t = e.content.flatMap((e) => e.type === `text` ? [e.text] : []);
	return t.length === 0 ? void 0 : t.join(``);
}
function splitMessageText(e, t, n, r) {
	if (typeof e.content == `string`) return {
		cut: {
			...e,
			content: e.content.slice(t, n)
		},
		replay: {
			...e,
			content: `${e.content.slice(0, t)}${r}${e.content.slice(n)}`
		}
	};
	let i = 0;
	let a = !1;
	let o = [];
	let s = [];
	for (let c of e.content) {
		if (c.type !== `text`) {
			o.push(c), s.push(c);
			continue;
		}
		let e = Math.max(0, Math.min(c.text.length, t - i));
		let l = Math.max(e, Math.min(c.text.length, n - i));
		i += c.text.length, l > e && o.push({
			...c,
			text: c.text.slice(e, l)
		});
		let u = l > e && !a;
		u && (a = !0);
		let d = `${c.text.slice(0, e)}${u ? r : ``}${c.text.slice(l)}`;
		d.length > 0 && s.push({
			...c,
			text: d
		});
	}
	return a || s.push({
		text: r,
		type: `text`
	}), {
		cut: {
			...e,
			content: o
		},
		replay: {
			...e,
			content: s
		}
	};
}
function findLastRealUserIndex(e) {
	for (let t = e.length - 1; t >= 0; --t) {
		let n = e[t];
		if (n?.role === `user` && !isFrameworkMessage(n)) return t;
	}
	return -1;
}
function extractPreviousCheckpoint(e) {
	let [t, n] = e;
	return t?.role !== `user` || t.content !== "Summary of our conversation so far:" || n?.role !== `assistant` ? {
		conversation: [...e],
		previousCheckpoint: void 0
	} : {
		conversation: e.slice(2),
		previousCheckpoint: assistantMessageText(n)
	};
}
function keepNonToolResultMessages(e) {
	return e.flatMap((e) => {
		if (e.role === `tool`) return [];
		if (e.role !== `assistant`) return [e];
		let t = assistantMessageText(e);
		return t.length > 0 ? [{
			content: t,
			role: `assistant`
		}] : [];
	});
}
function assistantMessageText(e) {
	return typeof e.content == `string` ? e.content.trim() : e.content.flatMap((e) => e.type === `text` ? [e.text] : []).join(``).trim();
}
function selectRecentWindowSize(e, t, n) {
	let r = Math.min(t.recentWindowSize, Math.max(e.length - 1, 0));
	let i = 0;
	let a = 0;
	for (let o = e.length - 1; o >= 0 && i < r; --o) {
		let r = e[o];
		if (r === void 0) continue;
		let s = t.estimate([r]);
		if (a + s > n) break;
		a += s, i += 1;
	}
	return i;
}
function selectRecentTail(e, t) {
	if (t <= 0) return [];
	let n = e.length - t;
	for (; n < e.length && opensWithEarlierResult(e[n]);) n += 1;
	return e.slice(n);
}
function opensWithEarlierResult(e) {
	if (e.role === `tool`) return !0;
	if (e.role !== `assistant` || !Array.isArray(e.content)) return !1;
	let t = new Set(e.content.flatMap((e) => e.type === `tool-call` ? [e.toolCallId] : []));
	return e.content.some((e) => e.type === `tool-result` && !t.has(e.toolCallId));
}
function frameworkMessage(e, t) {
	return {
		content: t,
		kind: e,
		role: `user`
	};
}
function isFrameworkMessage(e) {
	let { kind: t } = e;
	return t !== void 0 && t !== `user`;
}
const log$1 = createLogger(`harness.compaction`);
function emptySummaryError(e) {
	let t = `The compaction model returned an empty summary (finish reason: ${e}).`;
	return Error(e === `length` ? `${t} It used its whole output token budget before writing any text, usually on reasoning. Use a compaction model that doesn't reason by default, or turn its reasoning off.` : t);
}
function thresholdClearingTrigger(e) {
	return Math.max(1, e - 406);
}
function textCompaction(e = {}) {
	let t = e.threshold ?? .9;
	assertThreshold(t);
	let compactWithin = async (t, n) => {
		if (belowThreshold(t, n.threshold, 406)) return;
		let { history: r } = t;
		let i = estimateRatioOf(t);
		let own = (e) => t.estimate(e) / i;
		let a = historyBudget(n, {
			estimateRatio: i,
			fixedTokens: t.fixedTokens / i,
			summaryRatio: summaryRatioOf(t)
		});
		let o = t.overflow && !t.requested;
		let { messages: s } = await compactMessages(r, {
			estimate: (e) => own(e),
			lastStage: isRecompacting(t) && !t.requested ? stageOfPreviousResult(r) : void 0,
			recentWindowSize: 10,
			target: o ? Math.max(1, Math.min(a.target, Math.floor(t.tokens * .5))) : a.target,
			threshold: thresholdClearingTrigger(a.threshold)
		}, async (n) => {
			let { finishReason: r, text: i } = await t.call({
				messages: n.messages,
				model: e.model,
				system: e.instructions === void 0 ? n.system : `${n.system}\n\n${e.instructions}`
			});
			if (i.trim().length === 0) throw emptySummaryError(r);
			return i;
		}, t.requested || t.overflow, !t.requested, o ? Math.max(1, Math.min(thresholdClearingTrigger(a.threshold), Math.floor(own(r) * .75))) : void 0);
		return s;
	};
	return async (e) => {
		let n = e.model.contextWindowTokens;
		let r = budgetAt(n, t);
		let i = { sessionId: e.session.id };
		try {
			return await compactWithin(e, r);
		} catch (t) {
			if (!(t instanceof CompactionOverLimitError) || e.requested) throw t;
			if (n === void 0) {
				log$1.warn(`${t.message} eve doesn't know this model's context window, so it sends the request as it is. Set \`modelContextWindowTokens\` in \`agent.ts\` to compact against it.`, i);
				return;
			}
			if (n > r.threshold) {
				log$1.warn(`${t.message} eve compacts against the model's ~${n}-token context window instead.`, i);
				try {
					return await compactWithin(e, budgetAgainstWindow(n));
				} catch (e) {
					if (!(e instanceof CompactionOverLimitError)) throw e;
				}
			}
			throw new CompactionOverLimitError(`The agent's system prompt, tools, memory and context leave no room for the conversation in this model's ~${n}-token context window. Shorten the instructions, remove tools or trim memory.`);
		}
	};
}
function stageOfPreviousResult(e) {
	let { conversation: t, previousCheckpoint: n } = extractPreviousCheckpoint(e);
	if (n !== void 0) return t.some((e) => e.role === `tool`) ? `tail` : `text-tail`;
}
const log = createLogger(`harness.compaction`);
function defaultCompaction(e = {}) {
	let t = textCompaction(e);
	let n = e.threshold ?? .9;
	let r = e.model !== void 0 || e.instructions !== void 0;
	return async (e) => {
		let i = nativeCompactionOf(e);
		if (r || i === void 0) return await t(e);
		let a;
		try {
			a = await i.compact(e, n);
		} catch (n) {
			if (e.abortSignal.aborted) throw n;
			return log.warn(`The model's own compaction failed, so eve summarizes the history as text`, {
				sessionId: e.session.id,
				error: n instanceof Error ? n.message : String(n)
			}), await i.keepRecord(t)(e);
		}
		return a === void 0 && (e.overflow || e.requested) ? await i.keepRecord(t)(e) : a;
	};
}
const compactionPolicy = defineHarness({
	name: `eve/compaction`,
	compact: (e) => defaultCompaction(defaultCompactionOptionsOf(e))(e)
});
const LENGTH_CONTINUATION_PROMPT = `Your previous response reached the output length limit before finishing. Continue directly from where it stopped and take the next tool call or complete your reply. Do not repeat completed work and do not mention this notice.`;
function defineModelRetryLayer(e, t, n) {
	return defineHarness({
		[DefaultModelRetryLayer]: t,
		name: e,
		async next(e, r) {
			let i = await r();
			return `settle` in i && n(e) ? { model: { message: t.notice } } : i;
		}
	});
}
const lengthContinuation = defineModelRetryLayer(`eve/length-continuation`, {
	reason: `length`,
	notice: LENGTH_CONTINUATION_PROMPT
}, (e) => {
	let t = 0;
	for (let n = e.history.length - 1; n >= 0; --n) {
		let r = e.history[n];
		if (r?.role !== `assistant`) {
			if (r?.role !== `user` || r.content !== LENGTH_CONTINUATION_PROMPT) break;
			t += 1;
		}
	}
	return t < 3;
});
const missingFinalOutput = defineModelRetryLayer(`eve/missing-final-output`, {
	reason: `missing_final_output`,
	notice: FINAL_OUTPUT_MISSING,
	anchorNotice: !0
}, (e) => e.continuations < 2);
const defaultEveHarness = defineHarness({ use: [
	...defaultRecoveryLayers,
	lengthContinuation,
	missingFinalOutput,
	compactionPolicy,
	textAnswersPolicy(),
	staleAnswersPolicy()
] });
function createSessionAgent(e) {
	let t;
	let n;
	let r;
	return {
		adapters: e.adapters,
		...e.compiled !== void 0 && { compiled: e.compiled },
		connections: e.connections,
		delegates: e.delegates,
		harness: () => {
			if (r === void 0) {
				let t = e.harness();
				r = t, t.catch(() => {
					r === t && (r = void 0);
				});
			}
			return r;
		},
		roster: e.roster,
		revision: e.revision,
		sandbox: e.sandbox,
		get id() {
			return e.id();
		},
		get name() {
			return e.name?.();
		},
		get nodeId() {
			return e.nodeId?.();
		},
		get reference() {
			return t ??= e.reference();
		},
		get settings() {
			return n ??= e.settings();
		}
	};
}
const agents = /* @__PURE__ */ new WeakMap();
const graphAgents = /* @__PURE__ */ new WeakMap();
const registeredWorkflowGraphs = /* @__PURE__ */ new WeakSet();
function registerGraphWorkflowTools(e) {
	if (registeredWorkflowGraphs.has(e)) return;
	registeredWorkflowGraphs.add(e);
	let t = [{
		node: e.root,
		nodeId: "__root__"
	}, ...[...e.nodesByNodeId.entries()].map(([e, t]) => ({
		node: t,
		nodeId: e
	}))];
	for (let { node: e } of t) for (let t of e.toolRegistry.toolsByName.values()) {
		let e = t.prepared.behavior?.handling;
		if (e?.kind !== `dispatch` || e.target.kind !== `workflow-tool-call`) continue;
		let { entryPoint: n, workflowId: r } = e.target;
		let i = t.definition.workflowDefinition ?? t.definition;
		if (!isWorkflowToolDefinition(i)) continue;
		let a = Reflect.get(i, n);
		typeof a == `function` && registerCodeWorkflow(r, a);
	}
}
function fromAgentGraph(e, t = {}) {
	e.compiledArtifactsSource.kind === `memory` && registerGraphWorkflowTools(e);
	let n = `${t.nodeId ?? ``}\0${t.runtimeReferenceId ?? ``}`;
	let r = graphAgents.get(e);
	r === void 0 && (r = /* @__PURE__ */ new Map(), graphAgents.set(e, r));
	let i = r.get(n);
	if (i !== void 0) return i;
	let a = createSessionAgentFromBundle(createAgentNodeBundle(e, t.nodeId), e, t.runtimeReferenceId);
	return r.set(n, a), a;
}
function fromCompiledBundle(e) {
	let t = agents.get(e);
	if (t !== void 0) return t;
	let n = createSessionAgentFromBundle(e, e.agentGraph, void 0);
	return agents.set(e, n), n;
}
function createSessionAgentFromBundle(e, t, n) {
	let r = e.compiledArtifactsSource?.kind === `memory`;
	return createSessionAgent({
		adapters: e.adapterRegistry,
		compiled: e,
		connections: () => {
			let t = (e.node ?? e.graph.root).agent;
			if (t === void 0) return;
			let n = t.definitions.some(({ kind: e }) => e === `connection`);
			return t.connections.length === 0 && !n ? void 0 : t.connections;
		},
		delegates: (t) => compiledDelegates(e, t),
		harness: async () => buildAgentStack(await agentContentsOf(e)),
		id: () => e.turnAgent.id,
		name: () => e.resolvedAgent.config?.name,
		nodeId: () => e.nodeId,
		reference: () => n === void 0 ? r ? {
			id: `graph:${t?.id ?? e.compiledArtifactsSource.id}:${e.nodeId ?? `__root__`}`,
			kind: `runtime`
		} : {
			kind: `bundle`,
			nodeId: e.nodeId,
			source: e.compiledArtifactsSource
		} : {
			id: n,
			kind: `runtime`
		},
		revision: async () => {
			let t = process.env.VERCEL_DEPLOYMENT_ID?.trim();
			return t ? `deployment:${t}` : await resolveRuntimeCompiledArtifactsVersionedCacheKey(e.compiledArtifactsSource);
		},
		roster: (t) => compiledAgentRoster(e, t),
		sandbox: async () => (await t?.prepareSandboxes?.(), {
			registry: (e.node ?? e.graph.root).sandboxRegistry,
			template: {
				...t !== void 0 && { appRoot: t.appRoot },
				compiledArtifactsSource: e.compiledArtifactsSource,
				...t?.sandboxPreparedArtifacts !== void 0 && { preparedArtifacts: t.sandboxPreparedArtifacts }
			}
		}),
		settings: () => compiledSettings(e)
	});
}
function resolveSessionUsageLimit(e) {
	let t = e.resolvedAgent.config?.limits?.sessionUsage ?? e.graph.nodesByNodeId.get("__root__")?.agent.config?.limits?.sessionUsage;
	return t === !1 ? () => !1 : t;
}
function compiledSettings(e) {
	let t = e.resolvedAgent.config;
	return settingsOf({
		compactionModel: e.turnAgent.compactionModel,
		compactionThresholdPercent: t?.compaction?.thresholdPercent,
		modelCallsPerStep: t?.experimental?.workflow?.modelCallsPerStep,
		reasoning: e.turnAgent.reasoning,
		retention: t?.experimental?.workflow?.retention,
		sessionTimeoutMs: t?.limits?.sessionTimeoutMs,
		sessionUsage: () => resolveSessionUsageLimit(e)
	});
}
async function agentContentsOf(e) {
	let t = e.resolvedAgent;
	let n = await loadDynamicModelLayer(e);
	let r = staticModelLayer(e);
	let i = t.config?.experimental?.compaction;
	let a = stackOf([...i === void 0 ? [] : [{
		harness: defineHarness({ compact: i }),
		label: t.config?.source?.logicalPath ?? `agent.ts`
	}], {
		harness: defaultEveHarness,
		label: `eve`
	}], (t) => resolveEveDynamicModel(t, e));
	return {
		connections: declared(t, `connection`).map(connectionLayer),
		harness: a,
		files: {
			dynamicSubagents: e.subagentRegistry.dynamicResolvers.map(subagentLayer),
			hooks: declared(t, `hook`).map(hookLayer),
			memory: [...declared(t, `memory`).map(memoryLayer), ...declared(t, `memory`).filter((e) => e.offersTools === !0).map(memoryToolsLayer)],
			scheduleTools: scheduleToolsLayers(declared(t, `schedules`).filter((e) => e.offersTools === !0))
		},
		instructions: declared(t, `instructions`).map(dynamicInstructionsLayer),
		model: [r, n].filter((e) => e !== void 0),
		skills: declared(t, `skill`).map(skillLayer),
		tools: declared(t, `tool`).map(toolLayer)
	};
}
function scheduleToolsLayers(e) {
	let t = /* @__PURE__ */ new Map();
	let n = [];
	for (let r of e) {
		let e = scheduleCollectionToolSlot(r);
		let i = {
			logicalPath: `tools/${e}.ts`,
			slug: e
		};
		if (r.namedScope === void 0) {
			n.push(toolsLayer(i, async () => {
				let { scheduleCollectionTools: e } = await import("./_58.mjs");
				return e(r.definition, r.name);
			}));
			continue;
		}
		let a = t.get(e);
		if (a !== void 0) {
			a.push(r);
			continue;
		}
		let o = [r];
		t.set(e, o), n.push(toolsLayer(i, async () => {
			let { scheduleScopesTools: t } = await import("./_58.mjs");
			return t(o.map((e) => ({
				collection: e.name,
				definition: e.definition,
				scope: e.namedScope.name,
				description: e.namedScope.description
			})), e);
		}));
	}
	return n;
}
export { ALLOW_RETRY, CompactionOverLimitError, CompactionOverflowError, CompactionResultOverLimitError, ConnectionRegistryImpl, DefaultModelRetryLayer, DefinitionFailedError, DefinitionsStateKey, FINAL_OUTPUT_BESIDE_PENDING_CALLS, MCP_SERIALIZER, McpConnectionClient, SESSION_KEY_SOURCE, STOP_RETRY, SessionStreamWriteError, agentContentsOf, agentSessionOwner, assertDynamicSubagentConfigSelected, awaitedProviderToolCallIds, awaitedProviderToolCallIndex, awaitsProviderToolResult, belowThreshold, bindMemoryInstrumentation, buildFinalOutputTool, channelEventKey, channelOf$1 as channelOf, checkEventInput, checkToolCallInput, closestEventsHint, connectionToolOutputSchema, createBundledAgentEntry, createPreparedWorkflowToolHarnessDefinition, createWorkflowToolHarnessDefinition, deliveryIdempotencyKey, dynamicConnectionVersions, estimateRatioOf, evaluateStepModel, evaluateStepValues, forgetSessionLive, fromAgentGraph, fromCompiledBundle, harnessContext, hasConnectionApproval, hasStage, historyCallNames, installStack, isDynamicModelSelectionError, isMcpContentBlockList, isRecompacting, joinAckNamespace, latestTurn, loadAgentRoster, narrowStepCatalog, nativeCompactionOf, normalizeAgentMessage, normalizeDynamicRemoteAgent, normalizeProviderToolHistory, normalizeSkillPackage, once, openIdempotencyKey, openMemos, ownerReference, partsOf, pendingSessionEnd, programEntry, programInputIssue, programSearch, readDefinitionsState, readDynamicSubagentSelections, readEventCatalog, readHttpStatus, renderSystem, resolveAgentApproval, resolveConnectionAuthorization, resolveMaxOutputTokens, resolveRuntimeModelReference, resolveTurnPrincipal, restoreStack, runCallStage, runEffects, runHarnessObservers, runIntakeStage, runOnion, runStage, sectionsOf, selectDeliveryPayloads, sessionHarness, sourceRef, stepCatalog, stepDraft, stepMessages, stepModel, stepSystem, stripInlineImages, subscriptionHookToken, subscriptionKeyHookToken, summaryRatioOf, takeBlockingFailure, thresholdTokens, throwIfSessionStreamDead, toEntryStep, toEntryStream, toolCallModelOutput, withAgentApprovalOnEntries, withCompactionInternals, workflowIdForHandling };
