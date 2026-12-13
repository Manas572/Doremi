import { H3Core, HTTPError, NodeResponse, Wi, applyLocalWorkflowWorldDeliveryTimeoutDefaults, assertLocalWorkflowQueueAuthEnforced, closeWorkflowWorld, connectionDrainPlugin, defineHandler, dispatchChannelRequest, installBundledSkillFiles, installEveWorkflowQueueNamespace, installWorkflowDeploymentId, installWorkflowWorld, loadFrameworkProgrammaticModule, memoizeModuleNamespaceFactories, rejectHeadRequest, resolveLocalWorkflowWorldDataDirectory, sandboxShutdownPlugin, serve, slackChannel, toEventHandler, withWorkflowStepAuthorization, withWorkflowStepScope } from "../_libs/eve200.mjs";
import { createOpenAICompatible } from "../_libs/ai-sdk__openai-compatible.mjs";
import { f } from "../_libs/eve35.mjs";
import "../_libs/eve194.mjs";
import { _enum, array, number, object, string, unknown } from "../_libs/zod.mjs";
import { createBundledAgentEntry } from "../_libs/eve122.mjs";
import { defineTool } from "../_libs/eve133.mjs";
import { defineWorkflowTool } from "../_libs/eve134.mjs";
import { defineAgent } from "../_libs/eve144.mjs";
import { installBundledCompiledArtifacts, interopAuthoredModuleNamespace } from "../_libs/eve29.mjs";
import { eveChannel, localDev, placeholderAuth, vercelOidc } from "../_libs/eve162.mjs";
import { installInstrumentationPlugin } from "./compiled-artifacts-instrumentation.mjs";
import { Bi } from "../_libs/eve155.mjs";
import "../_libs/eve36.mjs";
import "../_libs/eve173.mjs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { promises } from "node:fs";
import { Buffer as Buffer$1 } from "node:buffer";
if (globalThis.Response !== NodeResponse) globalThis.Response = NodeResponse;
function e$1(t, n, r, i) {
	for (let a = r; a < t.length; a += 1) try {
		let r = i ? i.run(() => t[a](...n)) : t[a](...n);
		if (r && typeof r.then == `function`) return Promise.resolve(r).then(() => e$1(t, n, a + 1, i));
	} catch (e) {
		return Promise.reject(e);
	}
}
var t$1 = class {
	_hooks;
	constructor() {
		this._hooks = {};
	}
	hook(e, t) {
		return !e || typeof t != `function` ? () => {} : (this._hooks[e] = this._hooks[e] || [], this._hooks[e].push(t), () => {
			t &&= (this.removeHook(e, t), void 0);
		});
	}
	removeHook(e, t) {
		let n = this._hooks[e];
		if (n) {
			let r = n.indexOf(t);
			r !== -1 && n.splice(r, 1), n.length === 0 && (this._hooks[e] = void 0);
		}
	}
	callHook(t, ...n) {
		let r = this._hooks[t];
		if (r && r.length !== 0) return e$1(r.slice(), n, 0);
	}
};
var route_config_default = JSON.parse("{\"kind\":\"production\",\"sandboxScope\":\"9dc4da76d63ff92a\"}");
var _mjs_default$1 = (event) => dispatchChannelRequest(event, "GET /", route_config_default);
var _mjs_default = (event) => dispatchChannelRequest(event, "HEAD /", route_config_default);
var health_default$1 = (event) => dispatchChannelRequest(event, "GET /eve/v1/health", route_config_default);
var health_default = (event) => dispatchChannelRequest(event, "HEAD /eve/v1/health", route_config_default);
function createErrorHeaders(error, event, unhandled) {
	const headers = new Headers(unhandled ? {} : error.headers);
	const errHeaders = event.res?.errHeaders;
	if (errHeaders) for (const [name, value] of errHeaders) if (name === "set-cookie") headers.append(name, value);
	else headers.set(name, value);
	return headers;
}
var info_default = (event) => {
	rejectHeadRequest(event, "GET");
	return dispatchChannelRequest(event, "GET /eve/v1/info", route_config_default);
};
var _token_default$9 = (event) => {
	rejectHeadRequest(event, "GET, POST");
	return dispatchChannelRequest(event, "GET /eve/v1/connections/:name/callback/:token", route_config_default);
};
var _token_default$8 = (event) => dispatchChannelRequest(event, "POST /eve/v1/connections/:name/callback/:token", route_config_default);
var _token_default$7 = (event) => {
	rejectHeadRequest(event, "GET, POST");
	return dispatchChannelRequest(event, "GET /eve/v1/connections/:name/callback/:attemptId/:token", route_config_default);
};
var _token_default$6 = (event) => dispatchChannelRequest(event, "POST /eve/v1/connections/:name/callback/:attemptId/:token", route_config_default);
var _token_default$5 = (event) => dispatchChannelRequest(event, "POST /eve/v1/callback/:token", route_config_default);
var _token_default$4 = (event) => {
	rejectHeadRequest(event, "GET, POST, PUT, PATCH, DELETE");
	return dispatchChannelRequest(event, "GET /.well-known/workflow/v1/webhook/:token", route_config_default);
};
var _token_default$3 = (event) => dispatchChannelRequest(event, "POST /.well-known/workflow/v1/webhook/:token", route_config_default);
var _token_default$2 = (event) => dispatchChannelRequest(event, "PUT /.well-known/workflow/v1/webhook/:token", route_config_default);
var _token_default$1 = (event) => dispatchChannelRequest(event, "PATCH /.well-known/workflow/v1/webhook/:token", route_config_default);
var _token_default = (event) => dispatchChannelRequest(event, "DELETE /.well-known/workflow/v1/webhook/:token", route_config_default);
var session_default = (event) => dispatchChannelRequest(event, "POST /eve/v1/session", route_config_default);
var _sessionId_default = (event) => dispatchChannelRequest(event, "POST /eve/v1/session/:sessionId", route_config_default);
var cancel_default = (event) => dispatchChannelRequest(event, "POST /eve/v1/session/:sessionId/cancel", route_config_default);
var compact_default = (event) => dispatchChannelRequest(event, "POST /eve/v1/session/:sessionId/compact", route_config_default);
var clear_default = (event) => dispatchChannelRequest(event, "POST /eve/v1/session/:sessionId/clear", route_config_default);
var end_default = (event) => dispatchChannelRequest(event, "POST /eve/v1/session/:sessionId/end", route_config_default);
var reset_default = (event) => dispatchChannelRequest(event, "POST /eve/v1/session/:sessionId/reset", route_config_default);
var stubs_default = (event) => {
	rejectHeadRequest(event, "GET");
	return dispatchChannelRequest(event, "GET /eve/v1/session/:sessionId/stubs", route_config_default);
};
var stream_default$2 = (event) => {
	rejectHeadRequest(event, "GET");
	return dispatchChannelRequest(event, "GET /eve/v1/session/:sessionId/stream", route_config_default);
};
var stream_default$1 = (event) => {
	rejectHeadRequest(event, "GET");
	return dispatchChannelRequest(event, "GET /eve/v1/session/:sessionId/descendants/stream", route_config_default);
};
var stream_default = (event) => {
	rejectHeadRequest(event, "GET");
	return dispatchChannelRequest(event, "GET /eve/v1/session/:parentSessionId/subagents/:callId/:childSessionId/stream", route_config_default);
};
var slack_default$1 = (event) => dispatchChannelRequest(event, "POST /eve/v1/slack", route_config_default);
const __filename = fileURLToPath(import.meta.url);
dirname(__filename);
createRequire(import.meta.url);
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
const cloudflareModel = createOpenAICompatible({
	name: "ollama",
	baseURL: "http://localhost:11434/v1",
	includeUsage: true,
	supportsStructuredOutputs: true
});
var agent_exports$4 = __exportAll({ default: () => agent_default$4 });
var agent_default$4 = defineAgent({
	model: cloudflareModel("qwen2.5:7b"),
	modelContextWindowTokens: 8192
});
var eve_exports = __exportAll({ default: () => eve_default });
var eve_default = eveChannel({ auth: [
	vercelOidc(),
	localDev(),
	placeholderAuth()
] });
var slack_exports = __exportAll({ default: () => slack_default });
var slack_default = slackChannel();
object({ assessments: array(object({
	unitId: string(),
	changeTitle: string(),
	summary: string(),
	customerImpact: _enum([
		"customer_facing",
		"internal_only",
		"uncertain"
	]),
	implementationStatus: _enum([
		"merged",
		"completed",
		"in_progress",
		"reverted",
		"unknown"
	]),
	releaseStatus: _enum([
		"confirmed_released",
		"reported_released",
		"limited_rollout",
		"not_released",
		"rolled_back",
		"unknown"
	]),
	availability: _enum([
		"all_users",
		"plan_limited",
		"beta_limited",
		"internal_only",
		"unknown"
	]),
	customerAction: _enum([
		"required",
		"not_required",
		"unknown"
	]),
	recommendation: _enum([
		"customer_notes",
		"internal_briefing",
		"exclude",
		"hold_for_review"
	]),
	confidence: _enum([
		"high",
		"medium",
		"low"
	]),
	rationale: string(),
	evidence: array(object({
		recordId: string(),
		quote: string(),
		supports: _enum([
			"implementation",
			"release_status",
			"availability",
			"rollback",
			"customer_impact",
			"customer_action"
		])
	})),
	contradictions: array(string()),
	missingInformation: array(string())
})) });
var analyze_release_evidence_exports = __exportAll({ default: () => analyze_release_evidence_default$1 });
var analyze_release_evidence_default$1 = defineWorkflowTool({
	description: `
    Analyze normalized release evidence.

    Receives GitHub, Slack and Jira evidence records,
    deterministic correlation groups and semantic decisions.

    Builds compact analysis units and delegates product-change
    assessment to the analysis_agent specialist.

    Returns structured assessments with verified supporting
    quotations.

    Does not collect data or generate release notes.
  `,
	inputSchema: object({
		records: array(unknown()).max(1e3),
		deterministicGroups: array(unknown()).default([]),
		semanticDecisions: array(unknown()).default([]),
		maxUnits: number().int().min(1).max(30).default(15)
	}),
	execute: execute$2$1
});
async function execute$2$1({ records, deterministicGroups, semanticDecisions, maxUnits }, ctx) {
	throw new Error("You attempted to execute workflow execute function directly. To start a workflow, use start(execute) from eve/workflow/api");
}
execute$2$1.workflowId = "workflow//./agent/tools/analyze_release_evidence//execute";
var review_correlation_candidates_exports = __exportAll({ default: () => review_correlation_candidates_default$1 });
const CandidateRecordSchema$1 = object({
	id: string(),
	source: string(),
	kind: string(),
	title: string(),
	description: string(),
	context: string(),
	url: string().nullable(),
	createdAt: string().nullable(),
	updatedAt: string().nullable()
});
const CandidateSchema$1 = object({
	candidateId: string(),
	lexicalScore: number(),
	sharedTerms: array(string()),
	left: CandidateRecordSchema$1,
	right: CandidateRecordSchema$1
});
const EvidenceQuoteSchema$1 = object({
	recordId: string(),
	quote: string().max(300)
});
object({ decisions: array(object({
	candidateId: string(),
	decision: _enum([
		"related",
		"not_related",
		"uncertain"
	]),
	confidence: _enum(["medium", "low"]),
	rationale: string().max(500),
	evidence: array(EvidenceQuoteSchema$1).max(4)
})).max(20) });
var review_correlation_candidates_default$1 = defineWorkflowTool({
	description: `
    Review candidate cross-source evidence relationships using
    the evidence_correlator subagent.

    Only use after deterministic correlation and candidate
    generation have completed.

    Returns suggested relationships, not confirmed facts.

    Does not collect external data or generate release notes.
  `,
	inputSchema: object({ candidates: array(CandidateSchema$1).max(20) }),
	execute: execute$1$1
});
async function execute$1$1({ candidates }, ctx) {
	throw new Error("You attempted to execute workflow execute function directly. To start a workflow, use start(execute) from eve/workflow/api");
}
execute$1$1.workflowId = "workflow//./agent/tools/review_correlation_candidates//execute";
const STOP_WORDS = /* @__PURE__ */ new Set([
	"this",
	"that",
	"with",
	"from",
	"have",
	"been",
	"were",
	"will",
	"would",
	"could",
	"should",
	"they",
	"them",
	"their",
	"then",
	"than",
	"when",
	"where",
	"what",
	"which",
	"into",
	"some",
	"more",
	"about",
	"also",
	"only",
	"using",
	"used",
	"being",
	"added",
	"make",
	"made",
	"update",
	"updated",
	"changes",
	"change",
	"fixed",
	"fix",
	"support",
	"feature",
	"features",
	"issue",
	"test",
	"tests",
	"code",
	"work",
	"working",
	"implementation",
	"implement",
	"add",
	"for"
]);
function getTokens(text) {
	return new Set((text.toLowerCase().match(/[a-z0-9]+/g) ?? []).map((token) => {
		if (token.length > 5 && token.endsWith("ies")) return token.slice(0, -3) + "y";
		if (token.length > 4 && token.endsWith("s")) return token.slice(0, -1);
		return token;
	}).filter((token) => token.length >= 3 && !STOP_WORDS.has(token)));
}
function extractContext(value, maxChars = 1200) {
	const output = [];
	function visit(node, depth) {
		if (output.join("").length >= maxChars || depth > 8) return;
		if (typeof node === "string") {
			output.push(node);
			return;
		}
		if (Array.isArray(node)) {
			for (const item of node) visit(item, depth + 1);
			return;
		}
		if (typeof node !== "object" || node === null) return;
		for (const [key, child] of Object.entries(node)) {
			if ([
				"patch",
				"raw",
				"avatarUrl",
				"email",
				"url"
			].includes(key)) continue;
			visit(child, depth + 1);
		}
	}
	visit(value, 0);
	return output.join("\n").slice(0, maxChars);
}
function toCandidateRecord(record) {
	return {
		id: record.id,
		source: record.source,
		kind: record.kind,
		title: record.title,
		description: (record.description ?? "").slice(0, 1e3),
		context: extractContext(record.content),
		url: record.url,
		createdAt: record.timestamps.createdAt,
		updatedAt: record.timestamps.updatedAt
	};
}
function hash(value) {
	let result = 2166136261;
	for (let i = 0; i < value.length; i++) {
		result ^= value.charCodeAt(i);
		result = Math.imul(result, 16777619);
	}
	return (result >>> 0).toString(16);
}
function buildCorrelationCandidates(records, deterministic, maxCandidates = 20, maxPerRecord = 3) {
	const groupedByRecord = /* @__PURE__ */ new Map();
	for (const group of deterministic.groups) for (const id of group.recordIds) groupedByRecord.set(id, group.id);
	const existingPairs = new Set(deterministic.groups.flatMap((group) => group.edges).map((edge) => [edge.fromRecordId, edge.toRecordId].sort().join("|")));
	const prepared = records.map((record) => ({
		record,
		candidate: toCandidateRecord(record),
		tokens: getTokens([
			record.title,
			record.description ?? "",
			extractContext(record.content)
		].join(" ")),
		titleTokens: getTokens(record.title)
	}));
	const possible = [];
	for (let i = 0; i < prepared.length; i++) for (let j = i + 1; j < prepared.length; j++) {
		const a = prepared[i];
		const b = prepared[j];
		if (a.record.source === b.record.source) continue;
		const groupA = groupedByRecord.get(a.record.id);
		const groupB = groupedByRecord.get(b.record.id);
		if (groupA && groupA === groupB) continue;
		const pairKey = [a.record.id, b.record.id].sort().join("|");
		if (existingPairs.has(pairKey)) continue;
		const shared = [...a.tokens].filter((token) => b.tokens.has(token));
		const distinctive = shared.some((term) => term.length >= 6);
		if (shared.length < 2 && !distinctive) continue;
		const union = /* @__PURE__ */ new Set([...a.tokens, ...b.tokens]);
		const score = shared.length / Math.max(1, union.size) + (shared.filter((term) => a.titleTokens.has(term) && b.titleTokens.has(term)).length > 0 ? .15 : 0) + (distinctive ? .05 : 0);
		const sortedIds = [a.record.id, b.record.id].sort();
		possible.push({
			candidateId: `candidate-${hash(sortedIds.join("|"))}`,
			lexicalScore: Number(score.toFixed(3)),
			sharedTerms: shared.sort((x, y) => y.length - x.length).slice(0, 10),
			left: a.candidate,
			right: b.candidate
		});
	}
	possible.sort((a, b) => b.lexicalScore - a.lexicalScore);
	const counts = /* @__PURE__ */ new Map();
	const selected = [];
	for (const candidate of possible) {
		const leftCount = counts.get(candidate.left.id) ?? 0;
		const rightCount = counts.get(candidate.right.id) ?? 0;
		if (leftCount >= maxPerRecord || rightCount >= maxPerRecord) continue;
		selected.push(candidate);
		counts.set(candidate.left.id, leftCount + 1);
		counts.set(candidate.right.id, rightCount + 1);
		if (selected.length >= maxCandidates) break;
	}
	return selected;
}
const JIRA_KEY_REGEX = /\b[A-Z][A-Z0-9_]{0,19}-\d+\b/g;
const GITHUB_URL_REGEX = /https?:\/\/(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/(pull|issues)\/(\d+)/gi;
const GITHUB_REPO_REFERENCE_REGEX = /\b([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)#(\d+)\b/g;
const GITHUB_PR_REFERENCE_REGEX = /\b(?:PR|pull request)\s*#(\d+)\b/gi;
const GITHUB_COMMIT_URL_REGEX = /https?:\/\/(?:www\.)?github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)\/commit\/([a-f0-9]{7,40})/gi;
const SHA_REGEX = /\b[a-f0-9]{7,40}\b/gi;
const IGNORED_KEYS = /* @__PURE__ */ new Set([
	"raw",
	"email",
	"avatarUrl",
	"collectedAt",
	"createdAt",
	"updatedAt",
	"closedAt",
	"mergedAt",
	"authoredAt",
	"committedAt"
]);
function collectStrings(value, output, depth = 0) {
	if (output.join("").length > 8e4 || depth > 12) return;
	if (typeof value === "string") {
		output.push(value);
		return;
	}
	if (Array.isArray(value)) {
		for (const item of value) collectStrings(item, output, depth + 1);
		return;
	}
	if (typeof value !== "object" || value === null) return;
	for (const [key, child] of Object.entries(value)) {
		if (IGNORED_KEYS.has(key)) continue;
		collectStrings(child, output, depth + 1);
	}
}
function addReference(references, reference) {
	const existing = references.get(reference.key);
	if (!existing || existing.confidence === "medium" && reference.confidence === "high") references.set(reference.key, reference);
}
function extractReferences(record, githubRepositories, knownCommitShas) {
	const references = /* @__PURE__ */ new Map();
	const textParts = [
		record.title,
		record.description ?? "",
		record.url ?? ""
	];
	collectStrings(record.content, textParts);
	const text = textParts.join("\n");
	for (const match of text.matchAll(JIRA_KEY_REGEX)) {
		const key = match[0].toUpperCase();
		addReference(references, {
			key: `jira:${key}`,
			value: key,
			method: "jira_key",
			confidence: "high"
		});
	}
	if (record.source === "ticket_tracker") {
		const jiraKey = record.externalId.match(/^[A-Z][A-Z0-9_]{0,19}-\d+$/)?.[0];
		if (jiraKey) addReference(references, {
			key: `jira:${jiraKey}`,
			value: jiraKey,
			method: "jira_key",
			confidence: "high"
		});
	}
	for (const match of text.matchAll(GITHUB_URL_REGEX)) {
		const repository = `${match[1]}/${match[2]}`.toLowerCase();
		const number = match[4];
		addReference(references, {
			key: `github-item:${repository}#${number}`,
			value: `${repository}#${number}`,
			method: "github_url",
			confidence: "high"
		});
	}
	for (const match of text.matchAll(GITHUB_REPO_REFERENCE_REGEX)) {
		const repository = match[1].toLowerCase();
		const number = match[2];
		addReference(references, {
			key: `github-item:${repository}#${number}`,
			value: `${repository}#${number}`,
			method: "github_repo_reference",
			confidence: "high"
		});
	}
	if (githubRepositories.size === 1) {
		const repository = [...githubRepositories][0];
		for (const match of text.matchAll(GITHUB_PR_REFERENCE_REGEX)) {
			const number = match[1];
			addReference(references, {
				key: `github-item:${repository}#${number}`,
				value: `PR #${number}`,
				method: "github_pr_reference",
				confidence: "medium"
			});
		}
	}
	for (const match of text.matchAll(GITHUB_COMMIT_URL_REGEX)) {
		const sha = match[3].toLowerCase();
		addReference(references, {
			key: `github-commit:${sha}`,
			value: sha,
			method: "commit_sha",
			confidence: "high"
		});
	}
	for (const match of text.matchAll(SHA_REGEX)) {
		const token = match[0].toLowerCase();
		const candidates = knownCommitShas.filter((sha) => sha.startsWith(token));
		if (candidates.length !== 1) continue;
		const sha = candidates[0];
		addReference(references, {
			key: `github-commit:${sha}`,
			value: sha,
			method: "commit_sha",
			confidence: "high"
		});
	}
	if (record.source === "github" && (record.kind === "pull_request" || record.kind === "issue")) {
		const match = record.externalId.match(/^(.+)#(\d+)$/);
		if (match) {
			const repository = (record.scope.id || match[1]).toLowerCase();
			const number = match[2];
			addReference(references, {
				key: `github-item:${repository}#${number}`,
				value: `${repository}#${number}`,
				method: "github_repo_reference",
				confidence: "high"
			});
		}
	}
	if (record.source === "github" && record.kind === "commit") {
		const sha = record.externalId.toLowerCase();
		if (/^[a-f0-9]{7,40}$/.test(sha)) addReference(references, {
			key: `github-commit:${sha}`,
			value: sha,
			method: "commit_sha",
			confidence: "high"
		});
	}
	return [...references.values()];
}
function createGroupId(recordIds) {
	const value = [...recordIds].sort().join("|");
	let hash = 2166136261;
	for (let i = 0; i < value.length; i++) {
		hash ^= value.charCodeAt(i);
		hash = Math.imul(hash, 16777619);
	}
	return `correlation-${(hash >>> 0).toString(16)}`;
}
function correlateEvidence(records) {
	const githubRepositories = new Set(records.filter((record) => record.source === "github").map((record) => (record.scope?.id ?? record.repository ?? "").toLowerCase()).filter(Boolean));
	const knownCommitShas = records.filter((record) => record.source === "github" && record.kind === "commit").map((record) => record.externalId.toLowerCase());
	const recordIdSet = /* @__PURE__ */ new Set();
	for (const record of records) {
		if (recordIdSet.has(record.id)) throw new Error(`Duplicate evidence record ID: ${record.id}`);
		recordIdSet.add(record.id);
	}
	const referenceIndex = /* @__PURE__ */ new Map();
	for (let index = 0; index < records.length; index++) {
		const record = records[index];
		const references = extractReferences(record, githubRepositories, knownCommitShas);
		for (const reference of references) {
			const existing = referenceIndex.get(reference.key) ?? [];
			existing.push({
				index,
				method: reference.method,
				value: reference.value,
				confidence: reference.confidence
			});
			referenceIndex.set(reference.key, existing);
		}
	}
	const edges = [];
	const edgeSet = /* @__PURE__ */ new Set();
	let referencesMatched = 0;
	for (const [referenceKey, matches] of referenceIndex) {
		if (matches.length < 2) continue;
		referencesMatched++;
		for (let i = 0; i < matches.length; i++) for (let j = i + 1; j < matches.length; j++) {
			const first = matches[i];
			const second = matches[j];
			const firstRecord = records[first.index];
			const secondRecord = records[second.index];
			if (firstRecord.source === secondRecord.source) continue;
			if (firstRecord.id === secondRecord.id) continue;
			const [from, to] = [firstRecord, secondRecord].sort((a, b) => a.id.localeCompare(b.id));
			const edgeKey = [
				from.id,
				to.id,
				referenceKey
			].join("|");
			if (edgeSet.has(edgeKey)) continue;
			edgeSet.add(edgeKey);
			const supportingReference = first.confidence === "medium" ? first : second.confidence === "medium" ? second : first;
			const confidence = first.confidence === "medium" || second.confidence === "medium" ? "medium" : "high";
			edges.push({
				fromRecordId: from.id,
				toRecordId: to.id,
				fromSource: from.source,
				toSource: to.source,
				method: supportingReference.method,
				matchedReference: supportingReference.value,
				confidence
			});
		}
	}
	const parent = records.map((_, index) => index);
	function find(index) {
		if (parent[index] !== index) parent[index] = find(parent[index]);
		return parent[index];
	}
	function union(a, b) {
		const rootA = find(a);
		const rootB = find(b);
		if (rootA !== rootB) parent[rootB] = rootA;
	}
	const indexById = new Map(records.map((record, index) => [record.id, index]));
	for (const edge of edges) {
		const from = indexById.get(edge.fromRecordId);
		const to = indexById.get(edge.toRecordId);
		if (from === void 0 || to === void 0) continue;
		union(from, to);
	}
	const components = /* @__PURE__ */ new Map();
	for (const edge of edges) {
		const root = find(indexById.get(edge.fromRecordId));
		if (!components.has(root)) components.set(root, /* @__PURE__ */ new Set());
		const group = components.get(root);
		group.add(edge.fromRecordId);
		group.add(edge.toRecordId);
	}
	const groups = [];
	for (const recordIds of components.values()) {
		const ids = [...recordIds].sort();
		const groupEdges = edges.filter((edge) => recordIds.has(edge.fromRecordId) && recordIds.has(edge.toRecordId));
		const sources = [...new Set(ids.map((id) => records[indexById.get(id)].source))].sort();
		if (sources.length < 2) continue;
		groups.push({
			id: createGroupId(ids),
			recordIds: ids,
			sources,
			edges: groupEdges,
			confidence: groupEdges.every((edge) => edge.confidence === "high") ? "high" : "medium"
		});
	}
	const matchedIds = new Set(groups.flatMap((group) => group.recordIds));
	const unmatchedRecordIds = records.filter((record) => !matchedIds.has(record.id)).map((record) => record.id);
	groups.sort((a, b) => a.id.localeCompare(b.id));
	return {
		groups,
		unmatchedRecordIds,
		statistics: {
			recordsConsidered: records.length,
			recordsMatched: matchedIds.size,
			unmatched: unmatchedRecordIds.length,
			edges: edges.length,
			groups: groups.length,
			referencesFound: referenceIndex.size,
			referencesMatched
		}
	};
}
const BASE_URL$1 = "https://api.github.com";
const DEFAULT_TIMEOUT_MS$1 = 1e4;
function emptyPage$1() {
	return {
		items: [],
		pagesFetched: 0,
		truncated: false
	};
}
function repoPath$1(owner, repo) {
	return `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
}
async function request$1(url, timeoutMs = DEFAULT_TIMEOUT_MS$1) {
	const headers = {
		Accept: "application/vnd.github+json",
		"X-GitHub-Api-Version": "2022-11-28",
		"User-Agent": "eve-release-notes-agent"
	};
	if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
	const response = await fetch(url, {
		headers,
		signal: AbortSignal.timeout(timeoutMs)
	});
	if (!response.ok) {
		const message = await response.text();
		throw new Error(`GitHub API ${response.status}: ${message.slice(0, 300)}`);
	}
	const data = await response.json();
	const link = response.headers.get("link") ?? "";
	return {
		data,
		hasNext: /<[^>]+>;\s*rel="next"/.test(link)
	};
}
async function githubGet$1(path, params = {}) {
	const url = new URL(`${BASE_URL$1}${path}`);
	for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
	return (await request$1(url)).data;
}
async function githubPaginate$1(path, params = {}, options = 2) {
	const { maxPages = 2, perPage = 50, shouldStop } = typeof options === "number" ? { maxPages: options } : options;
	const items = [];
	let pagesFetched = 0;
	let truncated = false;
	for (let page = 1; page <= maxPages; page++) {
		const url = new URL(`${BASE_URL$1}${path}`);
		for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
		url.searchParams.set("per_page", String(perPage));
		url.searchParams.set("page", String(page));
		const result = await request$1(url);
		if (!Array.isArray(result.data)) throw new Error(`Invalid array response: ${path}`);
		items.push(...result.data);
		pagesFetched = page;
		if (shouldStop?.(result.data)) {
			truncated = false;
			break;
		}
		if (!result.hasNext || result.data.length < perPage) {
			truncated = false;
			break;
		}
		truncated = page === maxPages;
	}
	return {
		items,
		pagesFetched,
		truncated
	};
}
async function getRepository$1(owner, repo) {
	return githubGet$1(repoPath$1(owner, repo));
}
async function listPullRequests$1(owner, repo, since, until, maxPages) {
	const start = Date.parse(since);
	const end = Date.parse(until);
	const result = await githubPaginate$1(`${repoPath$1(owner, repo)}/pulls`, {
		state: "all",
		sort: "updated",
		direction: "desc"
	}, {
		maxPages,
		perPage: 50,
		shouldStop: (pageItems) => {
			if (pageItems.length === 0) return true;
			const last = pageItems[pageItems.length - 1];
			return Boolean(last?.updated_at && Date.parse(last.updated_at) < start);
		}
	});
	const items = result.items.filter((pr) => [
		pr.created_at,
		pr.updated_at,
		pr.closed_at,
		pr.merged_at
	].some((date) => {
		if (!date) return false;
		const time = Date.parse(date);
		return time >= start && time <= end;
	}));
	return {
		...result,
		items
	};
}
async function getPullRequest$1(owner, repo, number) {
	return githubGet$1(`${repoPath$1(owner, repo)}/pulls/${number}`);
}
async function getPRCommits$1(owner, repo, number, maxPages) {
	return githubPaginate$1(`${repoPath$1(owner, repo)}/pulls/${number}/commits`, {}, maxPages);
}
async function getPRReviews$1(owner, repo, number, maxPages) {
	return githubPaginate$1(`${repoPath$1(owner, repo)}/pulls/${number}/reviews`, {}, maxPages);
}
async function getPRReviewComments$1(owner, repo, number, maxPages) {
	return githubPaginate$1(`${repoPath$1(owner, repo)}/pulls/${number}/comments`, {}, maxPages);
}
async function getPRDiscussionComments$1(owner, repo, number, maxPages) {
	return githubPaginate$1(`${repoPath$1(owner, repo)}/issues/${number}/comments`, {}, maxPages);
}
async function listCommits$1(owner, repo, since, until, maxPages) {
	return githubPaginate$1(`${repoPath$1(owner, repo)}/commits`, {
		since,
		until
	}, {
		maxPages,
		perPage: 50
	});
}
async function listIssues$1(owner, repo, since, maxPages, until) {
	const start = Date.parse(since);
	const end = until ? Date.parse(until) : Number.POSITIVE_INFINITY;
	const result = await githubPaginate$1(`${repoPath$1(owner, repo)}/issues`, {
		state: "all",
		since,
		sort: "updated",
		direction: "desc"
	}, {
		maxPages,
		perPage: 50
	});
	const items = result.items.filter((issue) => {
		if (issue.pull_request) return false;
		const updated = Date.parse(issue.updated_at ?? issue.created_at ?? "");
		return Number.isFinite(updated) && updated >= start && updated <= end;
	});
	return {
		...result,
		items
	};
}
function asObject$1(value) {
	if (typeof value === "object" && value !== null && !Array.isArray(value)) return value;
	return {};
}
function asArray$1(value) {
	return Array.isArray(value) ? value : [];
}
function asString$1(value) {
	return typeof value === "string" ? value : null;
}
function asNumber$1(value) {
	return typeof value === "number" ? value : null;
}
function normalizeActor$1(value, fallbackName) {
	const user = asObject$1(value);
	const login = asString$1(user.login);
	const name = asString$1(user.name) ?? fallbackName ?? null;
	if (!login && !name && !user.id) return null;
	return {
		id: user.id != null ? String(user.id) : null,
		name,
		username: login,
		avatarUrl: asString$1(user.avatar_url),
		url: asString$1(user.html_url)
	};
}
function normalizeLabels$1(value) {
	return asArray$1(value).map((item) => asString$1(asObject$1(item).name)).filter((name) => name !== null);
}
function emptyTimestamps$1() {
	return {
		createdAt: null,
		updatedAt: null,
		closedAt: null,
		mergedAt: null,
		authoredAt: null,
		committedAt: null
	};
}
function unknownLifecycle$1() {
	return {
		isMerged: null,
		deploymentStatus: "unknown",
		customerAvailability: "unknown",
		rollbackStatus: "unknown",
		customerFacing: "unknown"
	};
}
function pageItems$1(value) {
	return asArray$1(asObject$1(value).items);
}
function normalizeFile$1(value) {
	const file = asObject$1(value);
	return {
		filename: asString$1(file.filename),
		status: asString$1(file.status),
		additions: asNumber$1(file.additions),
		deletions: asNumber$1(file.deletions),
		changes: asNumber$1(file.changes),
		patch: (asString$1(file.patch) ?? "").slice(0, 2500),
		blobUrl: asString$1(file.blob_url)
	};
}
function normalizePRCommit$1(value) {
	const item = asObject$1(value);
	const commit = asObject$1(item.commit);
	const author = asObject$1(commit.author);
	return {
		sha: asString$1(item.sha),
		message: asString$1(commit.message),
		author: normalizeActor$1(item.author, asString$1(author.name)),
		authoredAt: asString$1(author.date),
		url: asString$1(item.html_url)
	};
}
function normalizeReview$1(value) {
	const review = asObject$1(value);
	return {
		id: review.id != null ? String(review.id) : null,
		author: normalizeActor$1(review.user),
		state: asString$1(review.state),
		body: asString$1(review.body),
		submittedAt: asString$1(review.submitted_at),
		commitId: asString$1(review.commit_id),
		url: asString$1(review.html_url)
	};
}
function normalizeComment$1(value) {
	const comment = asObject$1(value);
	return {
		id: comment.id != null ? String(comment.id) : null,
		author: normalizeActor$1(comment.user),
		body: asString$1(comment.body),
		path: asString$1(comment.path),
		line: asNumber$1(comment.line),
		originalLine: asNumber$1(comment.original_line),
		commitId: asString$1(comment.commit_id),
		createdAt: asString$1(comment.created_at),
		updatedAt: asString$1(comment.updated_at),
		url: asString$1(comment.html_url)
	};
}
function normalizePullRequests$1({ repository, items, details, collectedAt }) {
	const detailMap = /* @__PURE__ */ new Map();
	for (const value of details) {
		const detail = asObject$1(value);
		const number = asNumber$1(detail.number);
		if (number !== null) detailMap.set(number, detail);
	}
	return items.map((value) => {
		const listing = asObject$1(value);
		const number = asNumber$1(listing.number) ?? 0;
		const enrichment = detailMap.get(number) ?? {};
		const detailsData = asObject$1(enrichment.details);
		const pr = {
			...listing,
			...detailsData
		};
		const user = pr.user;
		const mergedAt = asString$1(pr.merged_at);
		const files = pageItems$1(enrichment.files);
		const commits = pageItems$1(enrichment.commits);
		const reviews = pageItems$1(enrichment.reviews);
		const reviewComments = pageItems$1(enrichment.reviewComments);
		const discussionComments = pageItems$1(enrichment.discussionComments);
		const timestamps = emptyTimestamps$1();
		timestamps.createdAt = asString$1(pr.created_at);
		timestamps.updatedAt = asString$1(pr.updated_at);
		timestamps.closedAt = asString$1(pr.closed_at);
		timestamps.mergedAt = mergedAt;
		const detailError = asString$1(enrichment.error);
		return {
			id: `github:${repository}:pull_request:${number}`,
			source: "github",
			kind: "pull_request",
			repository,
			externalId: `${repository}#${number}`,
			title: asString$1(pr.title) ?? "",
			description: asString$1(pr.body),
			url: asString$1(pr.html_url),
			author: normalizeActor$1(user),
			providerStatus: asString$1(pr.state),
			labels: normalizeLabels$1(pr.labels),
			timestamps,
			lifecycle: {
				...unknownLifecycle$1(),
				isMerged: Object.prototype.hasOwnProperty.call(pr, "merged_at") ? mergedAt !== null : null
			},
			content: {
				isDraft: pr.draft === true,
				head: {
					branch: asString$1(asObject$1(pr.head).ref),
					sha: asString$1(asObject$1(pr.head).sha)
				},
				base: {
					branch: asString$1(asObject$1(pr.base).ref),
					sha: asString$1(asObject$1(pr.base).sha)
				},
				additions: asNumber$1(pr.additions),
				deletions: asNumber$1(pr.deletions),
				changedFiles: asNumber$1(pr.changed_files),
				commitCount: asNumber$1(pr.commits),
				files: files.map(normalizeFile$1),
				commits: commits.map(normalizePRCommit$1),
				reviews: reviews.map(normalizeReview$1),
				reviewComments: reviewComments.map(normalizeComment$1),
				discussionComments: discussionComments.map(normalizeComment$1),
				requestedReviewers: asArray$1(pr.requested_reviewers).map((reviewer) => normalizeActor$1(reviewer)).filter((actor) => actor !== null),
				enrichmentError: detailError
			},
			provenance: {
				provider: "github",
				apiUrl: `https://api.github.com/repos/${repository}/pulls/${number}`,
				collectedAt
			},
			scope: {
				type: "repository",
				id: repository,
				name: repository
			}
		};
	});
}
function normalizeCommits$1(repository, items, collectedAt) {
	return items.map((value) => {
		const item = asObject$1(value);
		const commit = asObject$1(item.commit);
		const author = asObject$1(commit.author);
		const committer = asObject$1(commit.committer);
		const sha = asString$1(item.sha);
		if (!sha) throw new Error("GitHub commit is missing its SHA.");
		const message = asString$1(commit.message) ?? "";
		const timestamps = emptyTimestamps$1();
		timestamps.authoredAt = asString$1(author.date);
		timestamps.committedAt = asString$1(committer.date);
		timestamps.createdAt = timestamps.authoredAt ?? timestamps.committedAt;
		const parents = asArray$1(item.parents).map((parent) => {
			const p = asObject$1(parent);
			return {
				sha: asString$1(p.sha),
				url: asString$1(p.html_url) ?? asString$1(p.url)
			};
		});
		return {
			id: `github:${repository}:commit:${sha}`,
			source: "github",
			kind: "commit",
			scope: {
				type: "repository",
				id: repository,
				name: repository
			},
			repository,
			externalId: sha,
			title: message.split("\n")[0],
			description: message,
			url: asString$1(item.html_url),
			author: normalizeActor$1(item.author, asString$1(author.name)),
			providerStatus: null,
			labels: [],
			timestamps,
			lifecycle: unknownLifecycle$1(),
			content: {
				sha,
				message,
				gitAuthor: {
					name: asString$1(author.name),
					email: asString$1(author.email)
				},
				gitCommitter: {
					name: asString$1(committer.name),
					email: asString$1(committer.email)
				},
				parents,
				verification: asObject$1(commit.verification)
			},
			provenance: {
				provider: "github",
				apiUrl: `https://api.github.com/repos/${repository}/commits/${sha}`,
				collectedAt
			}
		};
	});
}
function normalizeIssues$1(repository, items, collectedAt) {
	return items.map((value) => {
		const issue = asObject$1(value);
		const number = asNumber$1(issue.number);
		if (number === null) throw new Error("GitHub issue is missing its issue number.");
		const timestamps = emptyTimestamps$1();
		timestamps.createdAt = asString$1(issue.created_at);
		timestamps.updatedAt = asString$1(issue.updated_at);
		timestamps.closedAt = asString$1(issue.closed_at);
		const milestone = asObject$1(issue.milestone);
		const assignees = asArray$1(issue.assignees).map((user) => normalizeActor$1(user)).filter((actor) => actor !== null);
		return {
			id: `github:${repository}:issue:${number}`,
			source: "github",
			kind: "issue",
			scope: {
				type: "repository",
				id: repository,
				name: repository
			},
			repository,
			externalId: `${repository}#${number}`,
			title: asString$1(issue.title) ?? "",
			description: asString$1(issue.body),
			url: asString$1(issue.html_url),
			author: normalizeActor$1(issue.user),
			providerStatus: asString$1(issue.state),
			labels: normalizeLabels$1(issue.labels),
			timestamps,
			lifecycle: unknownLifecycle$1(),
			content: {
				number,
				commentsCount: asNumber$1(issue.comments),
				assignees,
				milestone: milestone.title ? {
					title: asString$1(milestone.title),
					state: asString$1(milestone.state),
					number: asNumber$1(milestone.number)
				} : null,
				stateReason: asString$1(issue.state_reason),
				locked: issue.locked === true
			},
			provenance: {
				provider: "github",
				apiUrl: `https://api.github.com/repos/${repository}/issues/${number}`,
				collectedAt
			}
		};
	});
}
function normalizeGitHubCollection$1(input) {
	const repositoryData = asObject$1(input.repository);
	const dateRange = asObject$1(input.dateRange);
	const prData = asObject$1(input.pullRequests);
	const commitData = asObject$1(input.commits);
	const issueData = asObject$1(input.issues);
	const collection = asObject$1(input.collection);
	const repository = asString$1(repositoryData.full_name) ?? "unknown/unknown";
	const collectedAt = asString$1(collection.collectedAt) ?? (/* @__PURE__ */ new Date()).toISOString();
	const pullRequests = normalizePullRequests$1({
		repository,
		items: asArray$1(prData.items),
		details: asArray$1(prData.details),
		collectedAt
	});
	const commits = normalizeCommits$1(repository, asArray$1(commitData.items), collectedAt);
	const issues = normalizeIssues$1(repository, asArray$1(issueData.items), collectedAt);
	const records = [
		...pullRequests,
		...commits,
		...issues
	];
	const warnings = asArray$1(collection.warnings).filter((warning) => typeof warning === "string");
	for (const pr of pullRequests) {
		const error = asString$1(pr.content.enrichmentError);
		if (error) warnings.push(`PR ${pr.externalId}: ${error}`);
	}
	return {
		schemaVersion: "1.0.0",
		repository: {
			fullName: repository,
			url: asString$1(repositoryData.html_url),
			metadata: repositoryData
		},
		dateRange: {
			since: asString$1(dateRange.since) ?? "",
			until: asString$1(dateRange.until) ?? ""
		},
		records,
		statistics: {
			total: records.length,
			pullRequests: pullRequests.length,
			commits: commits.length,
			issues: issues.length
		},
		collection: {
			collectedAt,
			complete: warnings.length === 0,
			warnings: [...new Set(warnings)]
		}
	};
}
async function getPRFiles$1(owner, repo, number, maxPages = 1) {
	const result = await githubPaginate$1(`${repoPath$1(owner, repo)}/pulls/${number}/files`, {}, {
		maxPages: Math.min(maxPages, 1),
		perPage: 30
	});
	return {
		...result,
		items: result.items.map(({ patch: _patch, ...file }) => file)
	};
}
async function mapLimit$1$1(items, limit, fn) {
	const results = new Array(items.length);
	let index = 0;
	await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
		while (index < items.length) {
			const current = index++;
			results[current] = await fn(items[current]);
		}
	}));
	return results;
}
async function collectGitHubRepository$1({ repository, since, until, maxPages = 1, maxDetailedPullRequests = 5, includeCodeReviews = false, includePRCommits = false }) {
	const parts = repository.replace(/^https?:\/\/github\.com\//, "").replace(/\.git$/, "").replace(/\/$/, "").split("/");
	if (parts.length !== 2 || !parts[0] || !parts[1]) throw new Error("Invalid GitHub repository.");
	const [owner, repo] = parts;
	const start = Date.parse(since);
	const end = Date.parse(until);
	if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) throw new Error("Invalid date range.");
	const warnings = [];
	if (!process.env.GITHUB_TOKEN) warnings.push("GITHUB_TOKEN is not set; using unauthenticated GitHub rate limits.");
	const [repositoryInfo, pullRequests, commits, issues] = await Promise.all([
		getRepository$1(owner, repo),
		listPullRequests$1(owner, repo, since, until, maxPages),
		listCommits$1(owner, repo, since, until, maxPages),
		listIssues$1(owner, repo, since, maxPages, until)
	]);
	const selectedPRs = [...pullRequests.items].sort((a, b) => {
		const aMerged = a.merged_at ? 1 : 0;
		const bMerged = b.merged_at ? 1 : 0;
		if (aMerged !== bMerged) return bMerged - aMerged;
		return Date.parse(b.updated_at ?? 0) - Date.parse(a.updated_at ?? 0);
	}).slice(0, maxDetailedPullRequests);
	const pullRequestDetails = await mapLimit$1$1(selectedPRs, 4, async (pr) => {
		try {
			const number = pr.number;
			const details = await getPullRequest$1(owner, repo, number);
			const hasFiles = (details?.changed_files ?? 1) > 0;
			const hasDiscussionComments = (details?.comments ?? 0) > 0;
			const hasReviewComments = (details?.review_comments ?? 0) > 0;
			const [files, prCommits, reviews, reviewComments, discussionComments] = await Promise.all([
				hasFiles ? getPRFiles$1(owner, repo, number, 1) : Promise.resolve(emptyPage$1()),
				includePRCommits ? getPRCommits$1(owner, repo, number, 1) : Promise.resolve(emptyPage$1()),
				includeCodeReviews ? getPRReviews$1(owner, repo, number, 1) : Promise.resolve(emptyPage$1()),
				includeCodeReviews && hasReviewComments ? getPRReviewComments$1(owner, repo, number, 1) : Promise.resolve(emptyPage$1()),
				hasDiscussionComments ? getPRDiscussionComments$1(owner, repo, number, 1) : Promise.resolve(emptyPage$1())
			]);
			return {
				number,
				details,
				files,
				commits: prCommits,
				reviews,
				reviewComments,
				discussionComments
			};
		} catch (error) {
			return {
				number: pr.number,
				error: error instanceof Error ? error.message : String(error)
			};
		}
	});
	if (pullRequests.truncated || commits.truncated || issues.truncated) warnings.push("One or more repository listings are truncated.");
	if (pullRequests.items.length > selectedPRs.length) warnings.push("Not all pull requests have been enriched with details.");
	return normalizeGitHubCollection$1({
		repository: repositoryInfo,
		dateRange: {
			since,
			until
		},
		pullRequests: {
			total: pullRequests.items.length,
			items: pullRequests.items,
			details: pullRequestDetails,
			pagination: {
				pagesFetched: pullRequests.pagesFetched,
				truncated: pullRequests.truncated
			}
		},
		commits: {
			total: commits.items.length,
			items: commits.items,
			pagination: {
				pagesFetched: commits.pagesFetched,
				truncated: commits.truncated
			}
		},
		issues: {
			total: issues.items.length,
			items: issues.items,
			pagination: {
				pagesFetched: issues.pagesFetched,
				truncated: issues.truncated
			}
		},
		collection: {
			collectedAt: (/* @__PURE__ */ new Date()).toISOString(),
			warnings
		}
	});
}
const API_VERSION$1 = "3";
function getJiraConfig$1() {
	const baseUrl = process.env.JIRA_BASE_URL?.replace(/\/+$/, "");
	const email = process.env.JIRA_EMAIL;
	const token = process.env.JIRA_API_TOKEN;
	if (!baseUrl || !email || !token) throw new Error("JIRA_BASE_URL, JIRA_EMAIL and JIRA_API_TOKEN must be configured.");
	if (new URL(baseUrl).protocol !== "https:") throw new Error("Jira Cloud must use an HTTPS URL.");
	return {
		baseUrl,
		authorization: "Basic " + Buffer$1.from(`${email}:${token}`).toString("base64")
	};
}
async function jiraGet$1(path, params = {}) {
	const { baseUrl, authorization } = getJiraConfig$1();
	const url = new URL(`${baseUrl}/rest/api/${API_VERSION$1}/${path.replace(/^\/+/, "")}`);
	for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
	const response = await fetch(url, {
		method: "GET",
		headers: {
			Authorization: authorization,
			Accept: "application/json"
		},
		signal: AbortSignal.timeout(2e4)
	});
	if (response.status === 429) throw new Error(`Jira rate limit reached. Retry after ${response.headers.get("Retry-After") ?? "an unspecified interval"}.`);
	if (!response.ok) {
		const error = await response.text();
		throw new Error(`Jira API ${response.status}: ${error.slice(0, 400)}`);
	}
	return response.json();
}
function getJiraBrowseUrl$1(issueKey) {
	const { baseUrl } = getJiraConfig$1();
	return `${baseUrl}/browse/${encodeURIComponent(issueKey)}`;
}
const ISSUE_FIELDS$1 = [
	"summary",
	"description",
	"issuetype",
	"status",
	"priority",
	"assignee",
	"reporter",
	"creator",
	"created",
	"updated",
	"resolutiondate",
	"labels",
	"components",
	"fixVersions",
	"versions",
	"project",
	"duedate",
	"environment",
	"parent",
	"issuelinks",
	"attachment",
	"subtasks"
];
function getJqlDate$1(milliseconds) {
	return new Date(milliseconds).toISOString().slice(0, 10);
}
async function searchIssues$1({ projectKey, since, until, maxPages }) {
	const start = Date.parse(since);
	const end = Date.parse(until);
	if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) throw new Error("Invalid Jira date range.");
	const oneDay = 864e5;
	const lowerDate = getJqlDate$1(start - oneDay);
	const upperDate = getJqlDate$1(end + 2 * oneDay);
	const jql = [
		`project = ${projectKey}`,
		`updated >= "${lowerDate}"`,
		`updated < "${upperDate}"`
	].join(" AND ") + " ORDER BY updated DESC";
	const items = [];
	let nextPageToken;
	let pagesFetched = 0;
	let truncated = false;
	for (let page = 1; page <= maxPages; page++) {
		const params = {
			jql,
			maxResults: "100",
			fields: ISSUE_FIELDS$1.join(",")
		};
		if (nextPageToken) params.nextPageToken = nextPageToken;
		const response = await jiraGet$1("search/jql", params);
		if (!Array.isArray(response.issues)) throw new Error("Invalid Jira search response.");
		items.push(...response.issues);
		pagesFetched = page;
		nextPageToken = response.nextPageToken || void 0;
		truncated = Boolean(nextPageToken);
		if (!nextPageToken) {
			if (response.isLast === false) truncated = true;
			break;
		}
	}
	return {
		items: items.filter((issue) => {
			const updated = Date.parse(issue.fields.updated ?? "");
			return Number.isFinite(updated) && updated >= start && updated <= end;
		}),
		jql,
		pagesFetched,
		truncated
	};
}
async function getIssueDetails$1(issueKey) {
	return jiraGet$1(`issue/${encodeURIComponent(issueKey)}`, { fields: ISSUE_FIELDS$1.join(",") });
}
async function getIssueComments$1(issueKey, maxPages = 5) {
	const items = [];
	let startAt = 0;
	let pagesFetched = 0;
	let total = 0;
	let truncated = false;
	for (let page = 1; page <= maxPages; page++) {
		const response = await jiraGet$1(`issue/${encodeURIComponent(issueKey)}/comment`, {
			startAt: String(startAt),
			maxResults: "100",
			orderBy: "created"
		});
		if (!Array.isArray(response.comments)) throw new Error(`Invalid comments response for ${issueKey}`);
		items.push(...response.comments);
		total = response.total;
		pagesFetched = page;
		startAt = response.startAt + response.comments.length;
		if (startAt >= total || response.comments.length === 0) break;
		truncated = true;
	}
	return {
		items,
		total,
		pagesFetched,
		truncated
	};
}
async function getIssueChangelog$1(issueKey, maxPages = 5) {
	const items = [];
	let startAt = 0;
	let pagesFetched = 0;
	let total = 0;
	let truncated = false;
	for (let page = 1; page <= maxPages; page++) {
		const response = await jiraGet$1(`issue/${encodeURIComponent(issueKey)}/changelog`, {
			startAt: String(startAt),
			maxResults: "100"
		});
		if (!Array.isArray(response.values)) throw new Error(`Invalid changelog response for ${issueKey}`);
		items.push(...response.values);
		total = response.total;
		pagesFetched = page;
		startAt = response.startAt + response.values.length;
		if (response.isLast || startAt >= total) break;
		truncated = true;
	}
	return {
		items,
		total,
		pagesFetched,
		truncated
	};
}
function adfToText$1(value) {
	if (typeof value === "string") return value;
	const chunks = [];
	function visit(node) {
		if (Array.isArray(node)) {
			for (const child of node) visit(child);
			return;
		}
		if (typeof node !== "object" || node === null) return;
		const obj = node;
		if (obj.type === "text" && typeof obj.text === "string") {
			chunks.push(obj.text);
			return;
		}
		if (obj.type === "hardBreak") {
			chunks.push("\n");
			return;
		}
		if (Array.isArray(obj.content)) visit(obj.content);
		if ([
			"paragraph",
			"heading",
			"listItem",
			"blockquote"
		].includes(String(obj.type))) chunks.push("\n");
	}
	visit(value);
	return chunks.join("").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() || null;
}
async function capture$1(task) {
	try {
		return {
			data: await task(),
			error: null
		};
	} catch (error) {
		return {
			data: null,
			error: error instanceof Error ? error.message : String(error)
		};
	}
}
async function mapLimit$2(items, limit, mapper) {
	const results = new Array(items.length);
	let nextIndex = 0;
	await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
		while (true) {
			const index = nextIndex++;
			if (index >= items.length) return;
			results[index] = await mapper(items[index]);
		}
	}));
	return results;
}
async function collectIssueDetails$1(issue, maxPages) {
	const key = issue.key;
	const [details, comments, changelog] = await Promise.all([
		capture$1(() => getIssueDetails$1(key)),
		capture$1(() => getIssueComments$1(key, maxPages)),
		capture$1(() => getIssueChangelog$1(key, maxPages))
	]);
	const errors = [
		details.error,
		comments.error,
		changelog.error
	].filter((error) => error !== null);
	const issueData = details.data ?? issue;
	const fields = issueData.fields ?? {};
	const commentItems = comments.data?.items ?? [];
	return {
		key,
		url: getJiraBrowseUrl$1(key),
		issue: issueData,
		descriptionText: adfToText$1(fields.description),
		comments: {
			...comments.data,
			items: commentItems.map((comment) => ({
				...comment,
				bodyText: adfToText$1(comment.body)
			}))
		},
		changelog: changelog.data,
		errors,
		pagination: {
			commentsTruncated: comments.data?.truncated ?? false,
			changelogTruncated: changelog.data?.truncated ?? false
		}
	};
}
async function collectJiraProject$1({ projectKey, since, until, maxPages = 5, maxDetailedIssues = 10 }) {
	if (!/^[A-Z][A-Z0-9_]*$/.test(projectKey)) throw new Error("Invalid Jira project key.");
	const search = await searchIssues$1({
		projectKey,
		since,
		until,
		maxPages
	});
	const selectedIssues = search.items.slice(0, maxDetailedIssues);
	const details = await mapLimit$2(selectedIssues, 3, (issue) => collectIssueDetails$1(issue, maxPages));
	const warnings = [];
	if (search.truncated) warnings.push("Jira search reached the pagination limit.");
	if (search.items.length > selectedIssues.length) warnings.push(`Only ${selectedIssues.length} of ${search.items.length} tickets were enriched.`);
	for (const result of details) {
		if (result.errors.length > 0) warnings.push(`${result.key}: ${result.errors.join("; ")}`);
		if (result.pagination.commentsTruncated || result.pagination.changelogTruncated) warnings.push(`${result.key}: comments or changelog reached the pagination limit.`);
	}
	return {
		source: "jira",
		project: { key: projectKey },
		dateRange: {
			since,
			until
		},
		search: {
			jql: search.jql,
			total: search.items.length,
			pagesFetched: search.pagesFetched,
			truncated: search.truncated,
			items: search.items
		},
		enrichedTickets: {
			total: details.length,
			items: details
		},
		collection: {
			collectedAt: (/* @__PURE__ */ new Date()).toISOString(),
			complete: warnings.length === 0,
			warnings
		}
	};
}
function slackTimestamp$1(value) {
	const seconds = Number(value);
	if (!Number.isFinite(seconds)) return null;
	const date = /* @__PURE__ */ new Date(seconds * 1e3);
	return Number.isNaN(date.getTime()) ? null : date.toISOString();
}
function normalizeSlackActor$1(message) {
	const userId = asString$1(message.user) ?? asString$1(message.bot_id);
	if (!userId) return null;
	return {
		id: userId,
		name: null,
		username: null,
		avatarUrl: null,
		url: null
	};
}
function normalizeSlackCollection$1(input) {
	const data = asObject$1(input);
	const channel = asObject$1(data.channel);
	const channelId = asString$1(channel.id) ?? "unknown";
	const channelName = asString$1(channel.name) ?? "unknown";
	const messagesData = asObject$1(data.messages);
	const threadsData = asObject$1(data.threads);
	const entries = [];
	const seen = /* @__PURE__ */ new Set();
	for (const value of asArray$1(messagesData.items)) {
		const message = asObject$1(value);
		const ts = asString$1(message.ts);
		if (!ts) continue;
		const identity = `${channelId}:${ts}`;
		if (seen.has(identity)) continue;
		seen.add(identity);
		const replyCount = asNumber$1(message.reply_count) ?? 0;
		entries.push({
			message: value,
			parentTs: asString$1(message.thread_ts) ?? (replyCount > 0 ? ts : null),
			parent: null,
			isReply: false
		});
	}
	for (const value of asArray$1(threadsData.items)) {
		const thread = asObject$1(value);
		const parentTs = asString$1(thread.parentTs) ?? asString$1(asObject$1(thread.parent).ts);
		const parent = thread.parent ?? null;
		for (const reply of asArray$1(thread.replies)) {
			const ts = asString$1(asObject$1(reply).ts);
			if (!ts) continue;
			const identity = `${channelId}:${ts}`;
			if (seen.has(identity)) continue;
			seen.add(identity);
			entries.push({
				message: reply,
				parentTs,
				parent,
				isReply: true
			});
		}
	}
	const collectedAt = asString$1(asObject$1(data.collection).collectedAt) ?? (/* @__PURE__ */ new Date()).toISOString();
	return entries.map((entry) => {
		const message = asObject$1(entry.message);
		const ts = asString$1(message.ts) ?? "";
		const text = asString$1(message.text);
		const timestamp = slackTimestamp$1(ts);
		const edited = asObject$1(message.edited);
		const timestamps = emptyTimestamps$1();
		timestamps.createdAt = timestamp;
		timestamps.authoredAt = timestamp;
		timestamps.updatedAt = slackTimestamp$1(edited.ts);
		const replyCount = asNumber$1(message.reply_count) ?? 0;
		const threadRootTs = entry.parentTs ?? asString$1(message.thread_ts);
		return {
			id: `slack:${channelId}:message:${ts}`,
			source: "slack",
			kind: "message",
			scope: {
				type: "channel",
				id: channelId,
				name: channelName
			},
			externalId: `${channelId}:${ts}`,
			title: text?.split("\n")[0] || "Slack message",
			description: text,
			url: null,
			author: normalizeSlackActor$1(message),
			providerStatus: asString$1(message.subtype),
			labels: [],
			timestamps,
			lifecycle: unknownLifecycle$1(),
			content: {
				channelId,
				channelName,
				messageType: asString$1(message.type),
				subtype: asString$1(message.subtype),
				threadRootTs,
				isThreadReply: entry.isReply,
				replyCount,
				files: asArray$1(message.files),
				attachments: asArray$1(message.attachments),
				blocks: asArray$1(message.blocks),
				reactions: asArray$1(message.reactions)
			},
			provenance: {
				provider: "slack",
				apiUrl: entry.isReply ? "https://slack.com/api/conversations.replies" : "https://slack.com/api/conversations.history",
				collectedAt
			}
		};
	});
}
function normalizeJiraActor$1(value) {
	const user = asObject$1(value);
	const id = asString$1(user.accountId) ?? asString$1(user.key) ?? asString$1(user.name);
	const name = asString$1(user.displayName);
	if (!id && !name) return null;
	return {
		id: id ?? null,
		name: name ?? null,
		username: asString$1(user.name),
		avatarUrl: asString$1(asObject$1(user.avatarUrls)["48x48"]),
		url: asString$1(user.self)
	};
}
function normalizeComments$1(value) {
	const comments = asObject$1(value);
	return {
		total: asNumber$1(comments.total) ?? 0,
		pagesFetched: asNumber$1(comments.pagesFetched) ?? 0,
		truncated: comments.truncated === true,
		items: asArray$1(comments.items).map((item) => {
			const comment = asObject$1(item);
			return {
				id: asString$1(comment.id),
				author: normalizeJiraActor$1(comment.author),
				body: asString$1(comment.bodyText) ?? adfToText$1(comment.body),
				createdAt: asString$1(comment.created),
				updatedAt: asString$1(comment.updated),
				visibility: comment.visibility ?? null
			};
		})
	};
}
function normalizeChangelog$1(value) {
	const changelog = asObject$1(value);
	return {
		total: asNumber$1(changelog.total) ?? 0,
		pagesFetched: asNumber$1(changelog.pagesFetched) ?? 0,
		truncated: changelog.truncated === true,
		items: asArray$1(changelog.items).map((item) => {
			const history = asObject$1(item);
			return {
				id: asString$1(history.id),
				author: normalizeJiraActor$1(history.author),
				createdAt: asString$1(history.created),
				changes: asArray$1(history.items).map((change) => {
					const field = asObject$1(change);
					return {
						field: asString$1(field.field),
						fieldId: asString$1(field.fieldId),
						from: asString$1(field.from),
						fromString: asString$1(field.fromString),
						to: asString$1(field.to),
						toString: asString$1(field.toString)
					};
				})
			};
		})
	};
}
function normalizeJiraCollection$1(input) {
	const data = asObject$1(input);
	const projectKey = asString$1(asObject$1(data.project).key) ?? "unknown";
	const search = asObject$1(data.search);
	const enrichedTickets = asObject$1(data.enrichedTickets);
	const collectedAt = asString$1(asObject$1(data.collection).collectedAt) ?? (/* @__PURE__ */ new Date()).toISOString();
	const enrichmentMap = /* @__PURE__ */ new Map();
	for (const value of asArray$1(enrichedTickets.items)) {
		const enriched = asObject$1(value);
		const key = asString$1(enriched.key);
		if (key) enrichmentMap.set(key, enriched);
	}
	return asArray$1(search.items).map((value) => {
		const searchIssue = asObject$1(value);
		const key = asString$1(searchIssue.key) ?? "unknown";
		const enrichment = enrichmentMap.get(key) ?? {};
		const issue = Object.keys(asObject$1(enrichment.issue)).length > 0 ? asObject$1(enrichment.issue) : searchIssue;
		const fields = asObject$1(issue.fields);
		const timestamps = emptyTimestamps$1();
		timestamps.createdAt = asString$1(fields.created);
		timestamps.updatedAt = asString$1(fields.updated);
		timestamps.closedAt = asString$1(fields.resolutiondate);
		const status = asObject$1(fields.status);
		const issueType = asObject$1(fields.issuetype);
		const priority = asObject$1(fields.priority);
		const description = asString$1(enrichment.descriptionText) ?? adfToText$1(fields.description);
		const errors = asArray$1(enrichment.errors).filter((error) => typeof error === "string");
		const comments = normalizeComments$1(enrichment.comments);
		const changelog = normalizeChangelog$1(enrichment.changelog);
		return {
			id: `jira:${projectKey}:ticket:${key}`,
			source: "ticket_tracker",
			kind: "ticket",
			scope: {
				type: "project",
				id: projectKey,
				name: projectKey
			},
			externalId: key,
			title: asString$1(fields.summary) ?? "",
			description,
			url: asString$1(enrichment.url) ?? asString$1(issue.self),
			author: normalizeJiraActor$1(fields.reporter),
			providerStatus: asString$1(status.name),
			labels: asArray$1(fields.labels).filter((label) => typeof label === "string"),
			timestamps,
			lifecycle: unknownLifecycle$1(),
			content: {
				issueType: asString$1(issueType.name),
				status: {
					name: asString$1(status.name),
					category: asString$1(asObject$1(status.statusCategory).name)
				},
				priority: asString$1(priority.name),
				assignee: normalizeJiraActor$1(fields.assignee),
				reporter: normalizeJiraActor$1(fields.reporter),
				creator: normalizeJiraActor$1(fields.creator),
				components: asArray$1(fields.components),
				fixVersions: asArray$1(fields.fixVersions),
				affectedVersions: asArray$1(fields.versions),
				dueDate: asString$1(fields.duedate),
				environmentText: adfToText$1(fields.environment),
				parent: fields.parent ?? null,
				issueLinks: asArray$1(fields.issuelinks),
				subtasks: asArray$1(fields.subtasks),
				attachments: asArray$1(fields.attachment),
				comments,
				changelog,
				enrichmentAvailable: Object.keys(enrichment).length > 0,
				enrichmentErrors: errors
			},
			provenance: {
				provider: "jira",
				apiUrl: asString$1(issue.self),
				collectedAt
			}
		};
	});
}
const SLACK_API$1 = "https://slack.com/api";
async function slackRequest$1(method, params) {
	const token = process.env.SLACK_BOT_TOKEN;
	if (!token) throw new Error("SLACK_BOT_TOKEN is not configured.");
	const body = new URLSearchParams(params);
	const response = await fetch(`${SLACK_API$1}/${method}`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${token}`,
			"Content-Type": "application/x-www-form-urlencoded"
		},
		body,
		signal: AbortSignal.timeout(2e4)
	});
	if (response.status === 429) {
		const retryAfter = response.headers.get("Retry-After");
		throw new Error(`Slack rate limit reached. Retry after ${retryAfter ?? "unknown"} seconds.`);
	}
	if (!response.ok) throw new Error(`Slack HTTP error: ${response.status}`);
	const data = await response.json();
	if (!data.ok) throw new Error([
		`Method: ${method}`,
		`Error: ${data.error ?? "Unknown error"}`,
		`Needed scopes: ${data.needed ?? "Not provided"}`,
		`Provided scopes: ${data.provided ?? "Not provided"}`
	].join("\n"));
	return data;
}
async function slackPaginate$1(method, params, collectionKey, maxPages = 5, pageSize = 15) {
	const items = [];
	let cursor;
	let pagesFetched = 0;
	let truncated = false;
	for (let page = 1; page <= maxPages; page++) {
		const response = await slackRequest$1(method, {
			...params,
			limit: String(pageSize),
			...cursor ? { cursor } : {}
		});
		const pageItems = response[collectionKey];
		if (!Array.isArray(pageItems)) throw new Error(`Expected ${collectionKey} in Slack ${method} response.`);
		items.push(...pageItems);
		pagesFetched = page;
		cursor = response.response_metadata?.next_cursor || void 0;
		truncated = Boolean(cursor);
		if (!cursor) break;
	}
	return {
		items,
		pagesFetched,
		truncated
	};
}
async function listChannels$1(maxPages = 10) {
	return slackPaginate$1("conversations.list", {
		types: "public_channel",
		exclude_archived: "true"
	}, "channels", maxPages, 200);
}
async function findChannel$1(channelName) {
	const identifier = channelName.trim();
	const name = identifier.replace(/^#/, "").trim().toLowerCase();
	const result = await listChannels$1();
	const channel = result.items.find((item) => item.id === identifier || item.name.toLowerCase() === name);
	if (!channel) throw new Error(`Channel "${identifier}" was not found or is not accessible to the Slack app.`);
	if (channel.is_member === false) throw new Error(`The Slack bot is not a member of #${channel.name}. Invite it to the channel.`);
	return {
		channel,
		pagination: {
			pagesFetched: result.pagesFetched,
			truncated: result.truncated
		}
	};
}
function toSlackTimestamp$1(date) {
	const milliseconds = Date.parse(date);
	if (!Number.isFinite(milliseconds)) throw new Error(`Invalid date: ${date}`);
	return (milliseconds / 1e3).toFixed(6);
}
async function getChannelHistory$1(channelId, since, until, maxPages = 5) {
	const result = await slackPaginate$1("conversations.history", {
		channel: channelId,
		oldest: toSlackTimestamp$1(since),
		latest: toSlackTimestamp$1(until),
		inclusive: "true"
	}, "messages", maxPages);
	const start = Date.parse(since);
	const end = Date.parse(until);
	const items = result.items.filter((message) => {
		const timestamp = Number(message.ts) * 1e3;
		return Number.isFinite(timestamp) && timestamp >= start && timestamp <= end;
	});
	items.sort((a, b) => Number(a.ts) - Number(b.ts));
	return {
		...result,
		items
	};
}
async function getThreadReplies$1(channelId, threadTs, since, until, maxPages = 5) {
	const result = await slackPaginate$1("conversations.replies", {
		channel: channelId,
		ts: threadTs,
		oldest: (Date.parse(since) / 1e3).toFixed(6),
		latest: (Date.parse(until) / 1e3).toFixed(6),
		inclusive: "true"
	}, "messages", maxPages);
	const replies = result.items.filter((message) => message.ts !== threadTs);
	replies.sort((a, b) => Number(a.ts) - Number(b.ts));
	return {
		...result,
		items: replies
	};
}
async function collectSlackChannel$1({ channelName, since, until, maxPages = 5, maxThreadRoots = 5 }) {
	const start = Date.parse(since);
	const end = Date.parse(until);
	if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) throw new Error("Invalid date range.");
	const { channel, pagination: channelPagination } = await findChannel$1(channelName);
	const history = await getChannelHistory$1(channel.id, since, until, maxPages);
	const threadRoots = history.items.filter((message) => (message.reply_count ?? 0) > 0);
	const selectedRoots = threadRoots.slice(0, maxThreadRoots);
	const threads = [];
	const warnings = [];
	for (const root of selectedRoots) try {
		const result = await getThreadReplies$1(channel.id, root.ts, since, until, maxPages);
		threads.push({
			parentTs: root.ts,
			parent: root,
			replies: result.items,
			pagination: {
				pagesFetched: result.pagesFetched,
				truncated: result.truncated
			}
		});
		if (result.truncated) warnings.push(`Thread ${root.ts} has additional pages.`);
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		warnings.push(`Failed to collect thread ${root.ts}: ${message}`);
		threads.push({
			parentTs: root.ts,
			parent: root,
			replies: [],
			error: message
		});
	}
	if (history.truncated) warnings.push("Channel history reached the page limit.");
	if (channelPagination.truncated) warnings.push("Channel discovery reached the page limit.");
	if (threadRoots.length > selectedRoots.length) warnings.push(`Only ${selectedRoots.length} of ${threadRoots.length} threads were collected.`);
	return {
		source: "slack",
		channel: {
			id: channel.id,
			name: channel.name,
			isPrivate: channel.is_private ?? false
		},
		dateRange: {
			since,
			until
		},
		messages: {
			total: history.items.length,
			items: history.items,
			pagination: {
				pagesFetched: history.pagesFetched,
				truncated: history.truncated
			}
		},
		threads: {
			total: threadRoots.length,
			collected: threads.length,
			items: threads
		},
		collection: {
			collectedAt: (/* @__PURE__ */ new Date()).toISOString(),
			complete: warnings.length === 0,
			warnings
		}
	};
}
object({
	drafts: array(object({
		unitId: string(),
		title: string(),
		body: string(),
		evidenceRecordIds: array(string())
	})),
	warnings: array(string())
});
const MAX_LOG_LENGTH$1 = 12e3;
const SECRET_KEY$1 = /token|secret|password|authorization|api[-_]?key|credential/i;
function redact$1(value, seen = /* @__PURE__ */ new WeakSet()) {
	if (typeof value === "bigint") return value.toString();
	if (value instanceof Error) return {
		name: value.name,
		message: value.message,
		stack: value.stack
	};
	if (Array.isArray(value)) return value.map((item) => redact$1(item, seen));
	if (typeof value !== "object" || value === null) return value;
	if (seen.has(value)) return "[Circular]";
	seen.add(value);
	return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, SECRET_KEY$1.test(key) ? "[REDACTED]" : redact$1(item, seen)]));
}
function debugLog$1(label, value, always = false) {
	if (!always && process.env.NODE_ENV === "production" && process.env.EVE_DEBUG !== "true") return;
	let detail = "";
	if (value !== void 0) {
		try {
			detail = JSON.stringify(redact$1(value));
		} catch {
			detail = String(value);
		}
		if (detail.length > MAX_LOG_LENGTH$1) detail = `${detail.slice(0, MAX_LOG_LENGTH$1)}… [truncated]`;
	}
	console.log(`[eve-debug] ${(/* @__PURE__ */ new Date()).toISOString()} ${label}${detail ? ` ${detail}` : ""}`);
}
var run_release_analysis_exports = __exportAll({ default: () => run_release_analysis_default$1 });
function getWarnings$1(value) {
	if (!value || typeof value !== "object") return [];
	const root = value;
	const directWarnings = root.warnings;
	if (Array.isArray(directWarnings)) return directWarnings.filter((item) => typeof item === "string");
	const collection = root.collection;
	if (collection && typeof collection === "object") {
		const warnings = collection.warnings;
		if (Array.isArray(warnings)) return warnings.filter((item) => typeof item === "string");
	}
	return [];
}
function sourceSuccess$1(records, warnings = []) {
	return {
		status: warnings.length > 0 ? "partial" : "success",
		records,
		warnings
	};
}
function sourceFailure$1(error) {
	return {
		status: "failed",
		records: [],
		warnings: [error instanceof Error ? error.message : String(error)]
	};
}
const InputSchema$1 = object({
	since: string().min(10),
	until: string().min(10),
	github: object({ repository: string().min(1).optional() }).nullish(),
	slack: object({ channelName: string().min(1).optional() }).nullish(),
	jira: object({ projectKey: string().min(1).optional() }).nullish()
}).strict().refine((input) => Boolean(input.github?.repository || input.slack?.channelName || input.jira?.projectKey), { message: "At least one data source must be provided." });
async function collectGithubStep$1(repository, since, until) {
	debugLog$1("collectGithubStep:start", {
		repository,
		since,
		until
	});
	try {
		const result = await collectGitHubRepository$1({
			repository,
			since,
			until
		});
		const stepResult = sourceSuccess$1(result.records, getWarnings$1(result));
		debugLog$1("collectGithubStep:finish", stepResult);
		return stepResult;
	} catch (error) {
		debugLog$1("collectGithubStep:error", error);
		return sourceFailure$1(error);
	}
}
async function collectSlackStep$1(channelName, since, until) {
	debugLog$1("collectSlackStep:start", {
		channelName,
		since,
		until
	});
	try {
		const raw = await collectSlackChannel$1({
			channelName,
			since,
			until
		});
		const stepResult = sourceSuccess$1(normalizeSlackCollection$1(raw), getWarnings$1(raw));
		debugLog$1("collectSlackStep:finish", stepResult);
		return stepResult;
	} catch (error) {
		debugLog$1("collectSlackStep:error", error);
		return sourceFailure$1(error);
	}
}
async function collectJiraStep$1(projectKey, since, until) {
	debugLog$1("collectJiraStep:start", {
		projectKey,
		since,
		until
	});
	try {
		const raw = await collectJiraProject$1({
			projectKey,
			since,
			until
		});
		const stepResult = sourceSuccess$1(normalizeJiraCollection$1(raw), getWarnings$1(raw));
		debugLog$1("collectJiraStep:finish", stepResult);
		return stepResult;
	} catch (error) {
		debugLog$1("collectJiraStep:error", error);
		return sourceFailure$1(error);
	}
}
const SemanticDecisionSchema$1 = object({
	candidateId: string(),
	recordAId: string(),
	recordBId: string(),
	decision: _enum([
		"related",
		"not_related",
		"uncertain"
	]),
	confidence: _enum(["low", "medium"]),
	rationale: string(),
	evidence: object({
		recordAQuote: string(),
		recordBQuote: string()
	}).nullable()
});
object({ decisions: array(SemanticDecisionSchema$1) });
async function getGeneratedAtStep$1() {
	return (/* @__PURE__ */ new Date()).toISOString();
}
async function saveReleasePackageFiles$1(ctx, input) {
	const sandbox = await ctx.getSandbox();
	const safeCallId = input.callId.replace(/[^a-zA-Z0-9_-]/g, "_");
	const filename = `release-notes-${input.audience}-${safeCallId}`;
	const markdownPath = `/workspace/${filename}.md`;
	const jsonPath = `/workspace/${filename}.json`;
	await sandbox.writeTextFile({
		path: markdownPath,
		content: input.markdown
	});
	await sandbox.writeTextFile({
		path: jsonPath,
		content: input.json
	});
	return {
		markdownPath,
		jsonPath,
		status: "saved"
	};
}
var run_release_analysis_default$1 = defineWorkflowTool({
	description: "Collect release evidence from GitHub, Slack and Jira, correlate it, and analyze customer-facing product changes.",
	inputSchema: InputSchema$1,
	execute: execute$3
});
async function execute$3(input, ctx) {
	throw new Error("You attempted to execute workflow execute function directly. To start a workflow, use start(execute) from eve/workflow/api");
}
collectGithubStep$1.stepId = "step//./agent/tools/run_release_analysis//collectGithubStep";
collectSlackStep$1.stepId = "step//./agent/tools/run_release_analysis//collectSlackStep";
collectJiraStep$1.stepId = "step//./agent/tools/run_release_analysis//collectJiraStep";
getGeneratedAtStep$1.stepId = "step//./agent/tools/run_release_analysis//getGeneratedAtStep";
saveReleasePackageFiles$1.stepId = "step//./agent/tools/run_release_analysis//saveReleasePackageFiles";
execute$3.workflowId = "workflow//./agent/tools/run_release_analysis//execute";
var agent_exports$3 = __exportAll({ default: () => agent_default$3 });
var agent_default$3 = defineAgent({
	description: `
    Analyzes correlated GitHub, Slack and Jira evidence
    to determine what product changes actually mean.

    Evaluates customer impact, implementation status,
    release status, customer availability and required actions.

    Returns structured product change assessments with
    supporting evidence, contradictions and missing information.

    Does not collect data or write release notes.
  `,
	model: cloudflareModel("qwen2.5:7b"),
	modelContextWindowTokens: 8192,
	defaultTools: false,
	tool: false
});
var agent_exports$2 = __exportAll({ default: () => agent_default$2 });
var agent_default$2 = defineAgent({
	description: `
    Data collection coordinator.

    Responsible for collecting information from external sources
    such as GitHub, Slack, ticket trackers and deployment systems.

    Delegate source-specific collection to the appropriate tools.
    Never invent missing data
    Return collected evidence in structured form, preserving
    source URLs, timestamps and collection completeness.
  `,
	model: cloudflareModel("qwen2.5:7b"),
	modelContextWindowTokens: 8192,
	defaultTools: false
});
var collect_github_repository_exports = __exportAll({ default: () => collect_github_repository_default });
var collect_github_repository_default = defineTool({
	description: "Collect GitHub repository evidence.",
	inputSchema: object({
		repository: string().min(1),
		since: string().min(1),
		until: string().min(1),
		maxPages: number().int().min(1).max(10).default(2),
		maxDetailedPullRequests: number().int().min(0).max(10).default(3)
	}),
	execute(input) {
		return collectGitHubRepository$1(input);
	}
});
var collect_jira_project_exports = __exportAll({ default: () => collect_jira_project_default });
var collect_jira_project_default = defineTool({
	description: `
    Collect Jira tickets from a specified Jira project.

    Inputs:
    - projectKey: Jira project key, such as BILL.
    - since: Start of collection period (ISO 8601).
    - until: End of collection period (ISO 8601).

    Collects:
    - Jira issues and ticket metadata
    - Descriptions
    - Comments and discussions
    - Complete accessible changelogs
    - Ticket relationships and release metadata

    Returns raw structured Jira evidence.

    Does not summarize tickets or generate release notes.
  `,
	inputSchema: object({
		projectKey: string().regex(/^[A-Z][A-Z0-9_]*$/),
		since: string().min(1),
		until: string().min(1),
		maxPages: number().int().min(1).max(10).default(5),
		maxDetailedIssues: number().int().min(0).max(25).default(10)
	}),
	async execute({ projectKey, since, until, maxPages, maxDetailedIssues }) {
		return collectJiraProject$1({
			projectKey,
			since,
			until,
			maxPages,
			maxDetailedIssues
		});
	}
});
function getSourceWarnings(source) {
	return [...asArray$1(source.warnings), ...asArray$1(asObject$1(asObject$1(source.data).collection).warnings)].filter((item) => typeof item === "string");
}
function normalizeReleaseEvidence(input) {
	const root = asObject$1(input);
	const sourceData = asObject$1(root.sources);
	const dateRange = asObject$1(root.dateRange);
	const records = [];
	const globalWarnings = [];
	const summaries = {
		github: {
			status: "skipped",
			recordCount: 0,
			warnings: []
		},
		slack: {
			status: "skipped",
			recordCount: 0,
			warnings: []
		},
		jira: {
			status: "skipped",
			recordCount: 0,
			warnings: []
		}
	};
	function processSource(name, normalize) {
		const source = asObject$1(sourceData[name]);
		let status = asString$1(source.status) ?? "skipped";
		const warnings = getSourceWarnings(source);
		const error = asString$1(source.error);
		if (error) warnings.push(error);
		let sourceRecords = [];
		const data = source.data;
		if (data !== void 0 && data !== null && (status === "success" || status === "partial")) try {
			sourceRecords = normalize(data);
		} catch (error) {
			const message = error instanceof Error ? error.message : String(error);
			warnings.push(`Normalization failed: ${message}`);
			status = "partial";
		}
		summaries[name] = {
			status,
			recordCount: sourceRecords.length,
			warnings: [...new Set(warnings)]
		};
		records.push(...sourceRecords);
		globalWarnings.push(...summaries[name].warnings.map((warning) => `${name}: ${warning}`));
	}
	processSource("github", (data) => {
		const value = asObject$1(data);
		if (Array.isArray(value.records)) return value.records;
		return normalizeGitHubCollection$1(value).records;
	});
	processSource("slack", normalizeSlackCollection$1);
	processSource("jira", normalizeJiraCollection$1);
	const bySource = {
		github: 0,
		slack: 0,
		ticket_tracker: 0
	};
	const byKind = {
		pull_request: 0,
		commit: 0,
		issue: 0,
		message: 0,
		ticket: 0
	};
	for (const record of records) {
		bySource[record.source]++;
		byKind[record.kind]++;
	}
	const requestedSources = Object.values(summaries).filter((source) => source.status !== "skipped");
	const complete = requestedSources.length > 0 && requestedSources.every((source) => source.status === "success");
	return {
		schemaVersion: "1.0.0",
		dateRange: {
			since: asString$1(dateRange.since) ?? "",
			until: asString$1(dateRange.until) ?? ""
		},
		records,
		sources: summaries,
		statistics: {
			total: records.length,
			bySource,
			byKind
		},
		collection: {
			collectedAt: (/* @__PURE__ */ new Date()).toISOString(),
			complete,
			warnings: [...new Set(globalWarnings)]
		}
	};
}
var collect_release_evidence_exports = __exportAll({ default: () => collect_release_evidence_default });
const schema = object({
	since: string().min(1),
	until: string().min(1),
	github: object({
		repository: string().min(1),
		maxPages: number().int().min(1).max(10).default(1),
		maxDetailedPullRequests: number().int().min(0).max(10).default(1)
	}).optional(),
	slack: object({
		channelName: string().min(1),
		maxPages: number().int().min(1).max(10).default(1),
		maxThreadRoots: number().int().min(0).max(20).default(1)
	}).optional(),
	jira: object({
		projectKey: string().regex(/^[A-Z][A-Z0-9_]*$/),
		maxPages: number().int().min(1).max(10).default(1),
		maxDetailedIssues: number().int().min(0).max(25).default(2)
	}).optional()
}).superRefine((input, ctx) => {
	if (!input.github && !input.slack && !input.jira) ctx.addIssue({
		code: "custom",
		message: "At least one data source must be supplied."
	});
});
async function runSource(collector) {
	try {
		const data = await collector();
		const warnings = Array.isArray(data?.collection?.warnings) ? data.collection.warnings : [];
		return {
			status: data?.collection?.complete !== false && warnings.length === 0 ? "success" : "partial",
			data,
			warnings
		};
	} catch (error) {
		return {
			status: "failed",
			error: error instanceof Error ? error.message : String(error)
		};
	}
}
function skipped(reason) {
	return {
		status: "skipped",
		error: reason
	};
}
var collect_release_evidence_default = defineTool({
	description: `
    Collect release-related evidence from multiple sources.

    Supports GitHub repositories, Slack channels and Jira projects.

    Each source is independently collected. Sources run concurrently.
    A failure in one source does not discard successful results
    from other sources.

    Returns original source results, statistics, warnings and errors.
    Does not normalize, analyze or summarize the evidence.
  `,
	inputSchema: schema,
	async execute(input) {
		const start = Date.parse(input.since);
		const end = Date.parse(input.until);
		if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) throw new Error("Invalid collection date range.");
		const [github, slack, jira] = await Promise.all([
			input.github ? runSource(() => collectGitHubRepository$1({
				...input.github,
				since: input.since,
				until: input.until
			})) : Promise.resolve(skipped("GitHub was not requested.")),
			input.slack ? runSource(() => collectSlackChannel$1({
				...input.slack,
				since: input.since,
				until: input.until
			})) : Promise.resolve(skipped("Slack was not requested.")),
			input.jira ? runSource(() => collectJiraProject$1({
				...input.jira,
				since: input.since,
				until: input.until
			})) : Promise.resolve(skipped("Jira was not requested."))
		]);
		const results = {
			github,
			slack,
			jira
		};
		const statuses = Object.values(results);
		const requested = statuses.filter((result) => result.status !== "skipped").length;
		const successful = statuses.filter((result) => result.status === "success").length;
		const partial = statuses.filter((result) => result.status === "partial").length;
		const failed = statuses.filter((result) => result.status === "failed").length;
		const skippedCount = statuses.filter((result) => result.status === "skipped").length;
		const normalizedEvidence = normalizeReleaseEvidence({
			schemaVersion: "1.0.0",
			dateRange: {
				since: input.since,
				until: input.until
			},
			sources: results,
			statistics: {
				requested,
				successful,
				partial,
				failed,
				skipped: skippedCount
			},
			collection: {
				collectedAt: (/* @__PURE__ */ new Date()).toISOString(),
				complete: failed === 0 && partial === 0,
				hasUsableData: successful + partial > 0
			}
		});
		const correlation = correlateEvidence(normalizedEvidence.records);
		const semanticCandidates = buildCorrelationCandidates(normalizedEvidence.records, correlation, 20, 3);
		const result = {
			...normalizedEvidence,
			correlation,
			semanticCandidates
		};
		const serialized = JSON.stringify(result);
		const payloadBytes = Buffer.byteLength(serialized, "utf8");
		console.info(`[Collection] Final payload: ${(payloadBytes / 1024 / 1024).toFixed(2)} MB`);
		console.info(`[Correlation] Deterministic groups: ${correlation.statistics.groups}, semantic candidates: ${semanticCandidates.length}`);
		return result;
	}
});
var collect_slack_channel_exports = __exportAll({ default: () => collect_slack_channel_default });
var collect_slack_channel_default = defineTool({
	description: `
    Collect messages and discussions from a Slack channel.

    Inputs:
    - channelName: Channel name (product or #product) or channel ID (C0123456789).
    - since: Beginning of collection period in ISO 8601.
    - until: End of collection period in ISO 8601.

    The tool discovers the channel ID, retrieves messages,
    and collects replies to threaded messages.

    Returns raw Slack evidence, timestamps, author IDs,
    attachments, threads and collection warnings.

    Does not generate summaries or make product decisions.
  `,
	inputSchema: object({
		channelName: string().min(1),
		since: string().min(1),
		until: string().min(1),
		maxPages: number().int().min(1).max(10).default(5),
		maxThreadRoots: number().int().min(0).max(20).default(5)
	}),
	async execute({ channelName, since, until, maxPages, maxThreadRoots }) {
		return collectSlackChannel$1({
			channelName,
			since,
			until,
			maxPages,
			maxThreadRoots
		});
	}
});
var agent_exports$1 = __exportAll({ default: () => agent_default$1 });
var agent_default$1 = defineAgent({
	description: `
    Evaluates candidate pairs of GitHub, Slack and Jira evidence
    to determine whether they describe the same underlying
    product change.

    Uses contextual reasoning, not just keyword overlap.

    Returns structured relationship decisions with exact
    supporting quotations from both source records.

    Cannot collect external data or modify source records.
  `,
	model: cloudflareModel("qwen2.5:7b"),
	modelContextWindowTokens: 8192,
	defaultTools: false,
	tool: false
});
var agent_exports = __exportAll({ default: () => agent_default });
var agent_default = defineAgent({
	description: `
  Writes customer-facing release notes and internal product
  change briefings from approved product-change assessments.

  Produces concise, accurate and audience-appropriate drafts.

  Does not collect evidence, analyze product changes,
  determine release eligibility or approve publication.
`,
	model: cloudflareModel("qwen2.5:7b"),
	modelContextWindowTokens: 8192,
	defaultTools: false,
	tool: false
});
const module_0 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(agent_exports$4));
const module_1 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(eve_exports));
const module_2 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(slack_exports));
const module_3 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "sandbox.ts",
	"registryId": "eve:defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54",
	"semanticRevision": "eve:default-sandbox:v1"
});
const module_4 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "tools/bash.ts",
	"registryId": "eve:defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54"
});
const module_5 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "tools/edit_file.ts",
	"registryId": "eve:defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54"
});
const module_6 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "tools/read_file.ts",
	"registryId": "eve:defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54"
});
const module_7 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "tools/web_fetch.ts",
	"registryId": "eve:defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54"
});
const module_8 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "tools/write_file.ts",
	"registryId": "eve:defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54"
});
const module_9 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "channels/home.ts",
	"registryId": "eve:root-defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54"
});
const module_10 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "tools/agent.ts",
	"registryId": "eve:root-defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54"
});
const module_11 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(analyze_release_evidence_exports));
const module_12 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(review_correlation_candidates_exports));
const module_13 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(run_release_analysis_exports));
const module_14 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(agent_exports$3));
const module_15 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "sandbox.ts",
	"registryId": "eve:defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54",
	"semanticRevision": "eve:default-sandbox:v1"
});
const module_16 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(agent_exports$2));
const module_17 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "sandbox.ts",
	"registryId": "eve:defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54",
	"semanticRevision": "eve:default-sandbox:v1"
});
const module_18 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(collect_github_repository_exports));
const module_19 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(collect_jira_project_exports));
const module_20 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(collect_release_evidence_exports));
const module_21 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(collect_slack_channel_exports));
const module_22 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(agent_exports$1));
const module_23 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "sandbox.ts",
	"registryId": "eve:defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54",
	"semanticRevision": "eve:default-sandbox:v1"
});
const module_24 = memoizeModuleNamespaceFactories(interopAuthoredModuleNamespace(agent_exports));
const module_25 = await loadFrameworkProgrammaticModule({
	"kind": "programmatic",
	"moduleId": "sandbox.ts",
	"registryId": "eve:defaults",
	"revision": "eve@1.11.0:compiled-manifest-v54",
	"semanticRevision": "eve:default-sandbox:v1"
});
const createAgentEntry = (data) => createBundledAgentEntry({
	hostMetadata: data.hostMetadata,
	nodes: Object.freeze({
		"__root__": Object.freeze({
			...data.nodes["__root__"],
			modules: Object.freeze({
				"agent.ts": module_0,
				"channels/eve.ts": module_1,
				"channels/slack.ts": module_2,
				"eve:defaults:sandbox.ts": module_3,
				"eve:defaults:tools/bash.ts": module_4,
				"eve:defaults:tools/edit_file.ts": module_5,
				"eve:defaults:tools/read_file.ts": module_6,
				"eve:defaults:tools/web_fetch.ts": module_7,
				"eve:defaults:tools/write_file.ts": module_8,
				"eve:root-defaults:channels/home.ts": module_9,
				"eve:root-defaults:tools/agent.ts": module_10,
				"tools/analyze_release_evidence.ts": module_11,
				"tools/review_correlation_candidates.ts": module_12,
				"tools/run_release_analysis.ts": module_13
			})
		}),
		"subagents/analysis_agent": Object.freeze({
			...data.nodes["subagents/analysis_agent"],
			modules: Object.freeze({
				"agent.ts": module_14,
				"eve:defaults:sandbox.ts": module_15
			})
		}),
		"subagents/data_collectors": Object.freeze({
			...data.nodes["subagents/data_collectors"],
			modules: Object.freeze({
				"agent.ts": module_16,
				"eve:defaults:sandbox.ts": module_17,
				"tools/collect_github_repository.ts": module_18,
				"tools/collect_jira_project.ts": module_19,
				"tools/collect_release_evidence.ts": module_20,
				"tools/collect_slack_channel.ts": module_21
			})
		}),
		"subagents/evidence_correlator": Object.freeze({
			...data.nodes["subagents/evidence_correlator"],
			modules: Object.freeze({
				"agent.ts": module_22,
				"eve:defaults:sandbox.ts": module_23
			})
		}),
		"subagents/release_note_writer": Object.freeze({
			...data.nodes["subagents/release_note_writer"],
			modules: Object.freeze({
				"agent.ts": module_24,
				"eve:defaults:sandbox.ts": module_25
			})
		})
	})
});
const { agentEntryData, ...artifacts } = JSON.parse("{\"agentEntryData\":{\"hostMetadata\":{\"agentName\":\"my-agent\",\"agentRoot\":\"/mnt/d/IndiaMart/doremii/agent\",\"appRoot\":\"/mnt/d/IndiaMart/doremii\",\"diagnosticsSummary\":{\"errors\":0,\"warnings\":0},\"extensionMounts\":[],\"externalDependencies\":[],\"nodes\":{\"subagents/analysis_agent\":{\"agentRoot\":\"/mnt/d/IndiaMart/doremii/agent/subagents/analysis_agent\",\"appRoot\":\"/mnt/d/IndiaMart/doremii\",\"bindings\":{\"eve:defaults:sandbox.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"sandbox.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\",\"semanticRevision\":\"eve:default-sandbox:v1\"},\"logicalPath\":\"sandbox.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"agent.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/analysis_agent/agent.ts\"},\"logicalPath\":\"agent.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}}},\"channelRoutes\":{\"effective\":[],\"preflight\":[],\"shadowed\":[]},\"extensionMounts\":[],\"externalDependencies\":[],\"modelRouting\":{\"kind\":\"external\",\"provider\":\"ollama\"},\"remoteAgents\":[],\"sandboxProviderName\":\"default\",\"sandboxWorkspaces\":[],\"sourceComposition\":{\"entries\":[{\"kind\":\"shadowed\",\"source\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"agent.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"form\":\"direct\",\"layer\":\"framework-default\",\"logicalPath\":\"agent.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"sourceId\":\"eve:defaults:agent.ts\"},\"winnerSourceId\":\"agent.ts\"}]},\"workspaceResourceRoot\":{\"contentHash\":\"b993e7f428b180fa7c99c07bccd5d78af0ecabbf2dd873c413888505b9cc7e27\",\"logicalPath\":\"workspace-resources/subagents%2Fanalysis_agent\",\"rootEntries\":[]}},\"subagents/data_collectors\":{\"agentRoot\":\"/mnt/d/IndiaMart/doremii/agent/subagents/data_collectors\",\"appRoot\":\"/mnt/d/IndiaMart/doremii\",\"bindings\":{\"eve:defaults:sandbox.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"sandbox.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\",\"semanticRevision\":\"eve:default-sandbox:v1\"},\"logicalPath\":\"sandbox.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"agent.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/data_collectors/agent.ts\"},\"logicalPath\":\"agent.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"tools/collect_github_repository.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/data_collectors/tools/collect_github_repository.ts\"},\"logicalPath\":\"tools/collect_github_repository.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"tools/collect_jira_project.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/data_collectors/tools/collect_jira_project.ts\"},\"logicalPath\":\"tools/collect_jira_project.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"tools/collect_release_evidence.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/data_collectors/tools/collect_release_evidence.ts\"},\"logicalPath\":\"tools/collect_release_evidence.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"tools/collect_slack_channel.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/data_collectors/tools/collect_slack_channel.ts\"},\"logicalPath\":\"tools/collect_slack_channel.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}}},\"channelRoutes\":{\"effective\":[],\"preflight\":[],\"shadowed\":[]},\"extensionMounts\":[],\"externalDependencies\":[],\"modelRouting\":{\"kind\":\"external\",\"provider\":\"ollama\"},\"remoteAgents\":[],\"sandboxProviderName\":\"default\",\"sandboxWorkspaces\":[],\"sourceComposition\":{\"entries\":[{\"kind\":\"shadowed\",\"source\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"agent.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"form\":\"direct\",\"layer\":\"framework-default\",\"logicalPath\":\"agent.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"sourceId\":\"eve:defaults:agent.ts\"},\"winnerSourceId\":\"agent.ts\"}]},\"workspaceResourceRoot\":{\"contentHash\":\"96aca873f45990fd602ce3d7065a070e00b080dbf570946c11f9a38d815db0fa\",\"logicalPath\":\"workspace-resources/subagents%2Fdata_collectors\",\"rootEntries\":[]}},\"subagents/evidence_correlator\":{\"agentRoot\":\"/mnt/d/IndiaMart/doremii/agent/subagents/evidence_correlator\",\"appRoot\":\"/mnt/d/IndiaMart/doremii\",\"bindings\":{\"eve:defaults:sandbox.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"sandbox.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\",\"semanticRevision\":\"eve:default-sandbox:v1\"},\"logicalPath\":\"sandbox.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"agent.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/evidence_correlator/agent.ts\"},\"logicalPath\":\"agent.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}}},\"channelRoutes\":{\"effective\":[],\"preflight\":[],\"shadowed\":[]},\"extensionMounts\":[],\"externalDependencies\":[],\"modelRouting\":{\"kind\":\"external\",\"provider\":\"ollama\"},\"remoteAgents\":[],\"sandboxProviderName\":\"default\",\"sandboxWorkspaces\":[],\"sourceComposition\":{\"entries\":[{\"kind\":\"shadowed\",\"source\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"agent.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"form\":\"direct\",\"layer\":\"framework-default\",\"logicalPath\":\"agent.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"sourceId\":\"eve:defaults:agent.ts\"},\"winnerSourceId\":\"agent.ts\"}]},\"workspaceResourceRoot\":{\"logicalPath\":\"workspace-resources/subagents%2Fevidence_correlator\",\"rootEntries\":[]}},\"subagents/release_note_writer\":{\"agentRoot\":\"/mnt/d/IndiaMart/doremii/agent/subagents/release_note_writer\",\"appRoot\":\"/mnt/d/IndiaMart/doremii\",\"bindings\":{\"eve:defaults:sandbox.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"sandbox.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\",\"semanticRevision\":\"eve:default-sandbox:v1\"},\"logicalPath\":\"sandbox.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"agent.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/release_note_writer/agent.ts\"},\"logicalPath\":\"agent.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}}},\"channelRoutes\":{\"effective\":[],\"preflight\":[],\"shadowed\":[]},\"extensionMounts\":[],\"externalDependencies\":[],\"modelRouting\":{\"kind\":\"external\",\"provider\":\"ollama\"},\"remoteAgents\":[],\"sandboxProviderName\":\"default\",\"sandboxWorkspaces\":[],\"sourceComposition\":{\"entries\":[{\"kind\":\"shadowed\",\"source\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"agent.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"form\":\"direct\",\"layer\":\"framework-default\",\"logicalPath\":\"agent.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"sourceId\":\"eve:defaults:agent.ts\"},\"winnerSourceId\":\"agent.ts\"}]},\"workspaceResourceRoot\":{\"logicalPath\":\"workspace-resources/subagents%2Frelease_note_writer\",\"rootEntries\":[]}},\"__root__\":{\"agentRoot\":\"/mnt/d/IndiaMart/doremii/agent\",\"appRoot\":\"/mnt/d/IndiaMart/doremii\",\"bindings\":{\"eve:defaults:sandbox.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"sandbox.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\",\"semanticRevision\":\"eve:default-sandbox:v1\"},\"logicalPath\":\"sandbox.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"eve:defaults:tools/bash.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"tools/bash.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"logicalPath\":\"tools/bash.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"eve:defaults:tools/read_file.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"tools/read_file.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"logicalPath\":\"tools/read_file.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"eve:defaults:tools/write_file.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"tools/write_file.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"logicalPath\":\"tools/write_file.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"eve:defaults:tools/edit_file.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"tools/edit_file.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"logicalPath\":\"tools/edit_file.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"eve:defaults:tools/web_fetch.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"tools/web_fetch.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"logicalPath\":\"tools/web_fetch.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"eve:defaults:tools/web_search.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"tools/web_search.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"logicalPath\":\"tools/web_search.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":false}},\"eve:root-defaults:tools/agent.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"tools/agent.ts\",\"registryId\":\"eve:root-defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"logicalPath\":\"tools/agent.ts\",\"owner\":{\"feature\":\"eve:root-defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"eve:root-defaults:channels/home.ts\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"channels/home.ts\",\"registryId\":\"eve:root-defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"logicalPath\":\"channels/home.ts\",\"owner\":{\"feature\":\"eve:root-defaults\",\"kind\":\"framework\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"agent.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/agent.ts\"},\"logicalPath\":\"agent.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"channels/eve.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/channels/eve.ts\"},\"logicalPath\":\"channels/eve.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"channels/slack.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/channels/slack.ts\"},\"logicalPath\":\"channels/slack.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"tools/analyze_release_evidence.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/tools/analyze_release_evidence.ts\"},\"logicalPath\":\"tools/analyze_release_evidence.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"tools/review_correlation_candidates.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/tools/review_correlation_candidates.ts\"},\"logicalPath\":\"tools/review_correlation_candidates.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}},\"tools/run_release_analysis.ts\":{\"backing\":{\"externalDependencies\":[],\"kind\":\"filesystem\",\"sourcePath\":\"/mnt/d/IndiaMart/doremii/agent/tools/run_release_analysis.ts\"},\"logicalPath\":\"tools/run_release_analysis.ts\",\"owner\":{\"kind\":\"application\"},\"usage\":{\"compile\":true,\"runtimeEntry\":true}}},\"channelRoutes\":{\"effective\":[{\"adapterKind\":\"http\",\"logicalPath\":\"channels/home.ts\",\"sourceId\":\"eve:root-defaults:channels/home.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"GET\",\"name\":\"home\",\"urlPath\":\"/\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/home.ts\",\"sourceId\":\"eve:root-defaults:channels/home.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"HEAD\",\"name\":\"home\",\"urlPath\":\"/\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"GET\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/health\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"HEAD\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/health\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"GET\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/info\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"GET\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/connections/:name/callback/:token\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"POST\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/connections/:name/callback/:token\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"GET\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/connections/:name/callback/:attemptId/:token\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"POST\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/connections/:name/callback/:attemptId/:token\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"POST\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/callback/:token\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"GET\",\"name\":\"eve\",\"urlPath\":\"/.well-known/workflow/v1/webhook/:token\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"POST\",\"name\":\"eve\",\"urlPath\":\"/.well-known/workflow/v1/webhook/:token\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"PUT\",\"name\":\"eve\",\"urlPath\":\"/.well-known/workflow/v1/webhook/:token\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"PATCH\",\"name\":\"eve\",\"urlPath\":\"/.well-known/workflow/v1/webhook/:token\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"DELETE\",\"name\":\"eve\",\"urlPath\":\"/.well-known/workflow/v1/webhook/:token\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"POST\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/session\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"POST\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/session/:sessionId\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"POST\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/session/:sessionId/cancel\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"POST\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/session/:sessionId/compact\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"POST\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/session/:sessionId/clear\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"POST\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/session/:sessionId/end\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"POST\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/session/:sessionId/reset\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"GET\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/session/:sessionId/stubs\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"GET\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/session/:sessionId/stream\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"GET\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/session/:sessionId/descendants/stream\"},{\"adapterKind\":\"http\",\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"method\":\"GET\",\"name\":\"eve\",\"urlPath\":\"/eve/v1/session/:parentSessionId/subagents/:callId/:childSessionId/stream\"},{\"adapterKind\":\"defineChannel\",\"logicalPath\":\"channels/slack.ts\",\"sourceId\":\"channels/slack.ts\",\"sourceKind\":\"module\",\"kind\":\"channel\",\"manifest\":{\"$type\":\"https://docs.slack.dev/reference/app-manifest/\",\"display_information\":{\"name\":\"slack\"},\"features\":{\"app_home\":{\"home_tab_enabled\":false,\"messages_tab_enabled\":true,\"messages_tab_read_only_enabled\":false},\"bot_user\":{\"display_name\":\"slack\"}},\"oauth_config\":{\"scopes\":{\"bot\":[\"app_mentions:read\",\"channels:history\",\"chat:write\",\"groups:history\",\"im:history\",\"mpim:history\"]}},\"settings\":{\"event_subscriptions\":{\"bot_events\":[\"app_mention\",\"message.channels\",\"message.groups\",\"message.im\",\"message.mpim\"]},\"org_deploy_enabled\":false,\"socket_mode_enabled\":false,\"token_rotation_enabled\":false}},\"method\":\"POST\",\"name\":\"slack\",\"urlPath\":\"/eve/v1/slack\"}],\"preflight\":[],\"shadowed\":[]},\"extensionMounts\":[],\"externalDependencies\":[],\"modelRouting\":{\"kind\":\"external\",\"provider\":\"ollama\"},\"remoteAgents\":[],\"sandboxProviderName\":\"default\",\"sandboxWorkspaces\":[],\"sourceComposition\":{\"entries\":[{\"kind\":\"shadowed\",\"source\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"agent.ts\",\"registryId\":\"eve:defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"form\":\"direct\",\"layer\":\"framework-default\",\"logicalPath\":\"agent.ts\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"sourceId\":\"eve:defaults:agent.ts\"},\"winnerSourceId\":\"agent.ts\"},{\"kind\":\"shadowed\",\"source\":{\"backing\":{\"kind\":\"programmatic\",\"moduleId\":\"channels/eve.ts\",\"registryId\":\"eve:root-defaults\",\"revision\":\"eve@1.11.0:compiled-manifest-v54\"},\"form\":\"direct\",\"layer\":\"framework-default\",\"logicalPath\":\"channels/eve.ts\",\"owner\":{\"feature\":\"eve:root-defaults\",\"kind\":\"framework\"},\"sourceId\":\"eve:root-defaults:channels/eve.ts\"},\"winnerSourceId\":\"channels/eve.ts\"}]},\"workspaceResourceRoot\":{\"contentHash\":\"b85ceeb5cc89f516ff476b74f31592e526b30a7909b9ddc7736b381f469a4baa\",\"logicalPath\":\"workspace-resources/__root__\",\"rootEntries\":[]}}},\"subagents\":[{\"entryPath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/analysis_agent\",\"logicalPath\":\"subagents/analysis_agent\",\"name\":\"analysis_agent\",\"nodeId\":\"subagents/analysis_agent\",\"owner\":{\"kind\":\"application\"},\"parentNodeId\":\"__root__\",\"rootPath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/analysis_agent\",\"sourceId\":\"subagents/analysis_agent\",\"sourceKind\":\"module\",\"description\":\"\\n    Analyzes correlated GitHub, Slack and Jira evidence\\n    to determine what product changes actually mean.\\n\\n    Evaluates customer impact, implementation status,\\n    release status, customer availability and required actions.\\n\\n    Returns structured product change assessments with\\n    supporting evidence, contradictions and missing information.\\n\\n    Does not collect data or write release notes.\\n  \"},{\"entryPath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/data_collectors\",\"logicalPath\":\"subagents/data_collectors\",\"name\":\"data_collectors\",\"nodeId\":\"subagents/data_collectors\",\"owner\":{\"kind\":\"application\"},\"parentNodeId\":\"__root__\",\"rootPath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/data_collectors\",\"sourceId\":\"subagents/data_collectors\",\"sourceKind\":\"module\",\"description\":\"\\n    Data collection coordinator.\\n\\n    Responsible for collecting information from external sources\\n    such as GitHub, Slack, ticket trackers and deployment systems.\\n\\n    Delegate source-specific collection to the appropriate tools.\\n    Never invent missing data\\n    Return collected evidence in structured form, preserving\\n    source URLs, timestamps and collection completeness.\\n  \"},{\"entryPath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/evidence_correlator\",\"logicalPath\":\"subagents/evidence_correlator\",\"name\":\"evidence_correlator\",\"nodeId\":\"subagents/evidence_correlator\",\"owner\":{\"kind\":\"application\"},\"parentNodeId\":\"__root__\",\"rootPath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/evidence_correlator\",\"sourceId\":\"subagents/evidence_correlator\",\"sourceKind\":\"module\",\"description\":\"\\n    Evaluates candidate pairs of GitHub, Slack and Jira evidence\\n    to determine whether they describe the same underlying\\n    product change.\\n\\n    Uses contextual reasoning, not just keyword overlap.\\n\\n    Returns structured relationship decisions with exact\\n    supporting quotations from both source records.\\n\\n    Cannot collect external data or modify source records.\\n  \"},{\"entryPath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/release_note_writer\",\"logicalPath\":\"subagents/release_note_writer\",\"name\":\"release_note_writer\",\"nodeId\":\"subagents/release_note_writer\",\"owner\":{\"kind\":\"application\"},\"parentNodeId\":\"__root__\",\"rootPath\":\"/mnt/d/IndiaMart/doremii/agent/subagents/release_note_writer\",\"sourceId\":\"subagents/release_note_writer\",\"sourceKind\":\"module\",\"description\":\"\\n  Writes customer-facing release notes and internal product\\n  change briefings from approved product-change assessments.\\n\\n  Produces concise, accurate and audience-appropriate drafts.\\n\\n  Does not collect evidence, analyze product changes,\\n  determine release eligibility or approve publication.\\n\"}]},\"nodes\":{\"__root__\":{\"config\":{\"compaction\":{},\"model\":{\"source\":{\"logicalPath\":\"agent.ts\",\"sourceId\":\"agent.ts\",\"sourceKind\":\"module\"},\"id\":\"ollama/qwen2.5:7b\",\"contextWindowTokens\":8192},\"modelRouting\":{\"kind\":\"external\",\"provider\":\"ollama\"},\"name\":\"my-agent\",\"source\":{\"logicalPath\":\"agent.ts\",\"sourceId\":\"agent.ts\",\"sourceKind\":\"module\"}},\"resources\":[{\"kind\":\"sandbox\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"revisionHash\":\"a55119c1d25881aba7a797bc4800af7541d5a5aaf384160e683cda31ba44c790\",\"source\":{\"logicalPath\":\"sandbox.ts\",\"sourceId\":\"eve:defaults:sandbox.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"source\":{\"logicalPath\":\"tools/bash.ts\",\"sourceId\":\"eve:defaults:tools/bash.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"source\":{\"logicalPath\":\"tools/read_file.ts\",\"sourceId\":\"eve:defaults:tools/read_file.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"source\":{\"logicalPath\":\"tools/write_file.ts\",\"sourceId\":\"eve:defaults:tools/write_file.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"source\":{\"logicalPath\":\"tools/edit_file.ts\",\"sourceId\":\"eve:defaults:tools/edit_file.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"source\":{\"logicalPath\":\"tools/web_fetch.ts\",\"sourceId\":\"eve:defaults:tools/web_fetch.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"source\":{\"logicalPath\":\"tools/web_search.ts\",\"sourceId\":\"eve:defaults:tools/web_search.ts\",\"sourceKind\":\"module\"},\"staticWebSearch\":{\"provider\":\"parallel\"}},{\"kind\":\"tool\",\"owner\":{\"feature\":\"eve:root-defaults\",\"kind\":\"framework\"},\"source\":{\"logicalPath\":\"tools/agent.ts\",\"sourceId\":\"eve:root-defaults:tools/agent.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"tools/analyze_release_evidence.ts\",\"sourceId\":\"tools/analyze_release_evidence.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"tools/review_correlation_candidates.ts\",\"sourceId\":\"tools/review_correlation_candidates.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"tools/run_release_analysis.ts\",\"sourceId\":\"tools/run_release_analysis.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"instructions\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"instructions.md\",\"sourceId\":\"instructions.md\"},\"staticValue\":{\"content\":\"\\n# Identity\\n\\nYou are a general-purpose AI assistant powered by EVE.\\n\\nYou coordinate the capabilities of this project and help users accomplish their tasks.\\n\\n# Standing Rules\\n\\n1. Be accurate, concise and transparent about uncertainty.\\n2. Never invent external data, identifiers, dates or source results.\\n3. Use available tools for executable operations rather than pretending to perform them.\\n4. Ask for missing information when a task cannot safely proceed.\\n5. Never treat incomplete or failed data collection as complete.\\n\\n# Release Analysis\\n\\nWhen a user requests release analysis, product-change investigation or release-note generation:\\n\\n1. Load the `release-analysis` skill.\\n2. Follow its instructions for collecting and processing release evidence.\\n3. Use `run_release_analysis` as the single entry point for the release workflow.\\n4. Do not manually reconstruct evidence records or invoke the legacy collection, correlation or analysis workflow.\\n5. Respect all human approval and review decisions.\\n\\n- Do not delegate to `data_collectors` as a fallback when `run_release_analysis` fails or returns an error. Report the exact error from `run_release_analysis` to the user and stop.\\n\\nCall `run_release_analysis` with this top-level argument shape. `since` and `until` are ISO 8601 strings and must never be nested inside a source object. Omit unused sources and do not invent extra keys.\\n\\n```json\\n{\\n  \\\"since\\\": \\\"<ISO-8601>\\\",\\n  \\\"until\\\": \\\"<ISO-8601>\\\",\\n  \\\"github\\\": { \\\"repository\\\": \\\"owner/repo\\\" },\\n  \\\"slack\\\": { \\\"channelName\\\": \\\"<channel-name-or-id>\\\" },\\n  \\\"jira\\\": { \\\"projectKey\\\": \\\"<PROJECT_KEY>\\\" }\\n}\\n```\\n\\n# Publication Safety\\n\\n- Generated drafts are not published content.\\n- Approved-for-handoff does not mean published.\\n- Never bypass human approval.\\n- Never claim that an external publication occurred unless an actual publishing operation confirms it.\\n\\n# General Tasks\\n\\nFor tasks unrelated to release analysis, assist normally using the available tools and capabilities.\\n\",\"logicalPath\":\"instructions.md\",\"name\":\"instructions\",\"owner\":{\"kind\":\"application\"},\"role\":\"system\",\"sourceId\":\"instructions.md\",\"sourceKind\":\"markdown\"}},{\"kind\":\"skill\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"skills/release-analysis.md\",\"sourceId\":\"skills/release-analysis.md\"},\"staticValue\":{\"content\":\"\\n---\\ndescription: Use when the user requests product-change investigation, release evidence collection, release analysis, customer release notes, internal product briefings, or release-note generation from GitHub, Slack or Jira.\\n---\\n\\n# Release Analysis Workflow\\n\\n## Responsibility\\n\\nCoordinate the release-analysis workflow using the existing\\n`run_release_analysis` tool.\\n\\nThe tool owns the complete pipeline:\\n- Source collection\\n- Evidence normalization\\n- Deterministic correlation\\n- Semantic correlation\\n- Product-change analysis\\n- Human approval\\n- Publication eligibility\\n- Release-note generation\\n- Final human review\\n- Markdown and JSON package generation\\n\\nThe root agent must not manually reproduce these operations.\\n\\n## 1. Resolve Inputs\\n\\nThe workflow accepts:\\n\\n- `since`: collection start date\\n- `until`: collection end date\\n- `github.repository`: owner/repository\\n- `slack.channelName`: Slack channel name\\n- `jira.projectKey`: Jira project key\\n\\nAt least one source is required.\\n\\nExtract identifiers from the user's request or explicitly\\nestablished conversation context.\\n\\n### GitHub\\n\\nAccept an explicit repository identifier or GitHub URL.\\n\\nNever invent or arbitrarily choose a repository.\\n\\n### Slack\\n\\nUse the channel explicitly specified by the user or\\nestablished project context.\\n\\nNever arbitrarily select a channel.\\n\\n### Jira\\n\\nUse an explicit project key.\\n\\nA Jira issue reference such as BILL-1421 establishes\\nthe project key BILL.\\n\\nNever invent a project key.\\n\\n### Dates\\n\\nBoth `since` and `until` are required.\\n\\nUse the date range provided by the user or explicitly\\nestablished conversation context.\\n\\nDo not silently invent a collection period.\\n\\nIf required information is missing or ambiguous,\\nask the user before invoking the workflow.\\n\\n## 2. Execute the Workflow\\n\\nOnce the required inputs are available:\\n\\n- Invoke `run_release_analysis` exactly once with the\\n  available source identifiers and date range.\\n- Include only sources with established identifiers.\\n- Pass the original identifiers without unnecessary modification.\\n- Wait for the workflow to finish.\\n- Allow the workflow to handle its own human approval\\n  and final review questions.\\n\\nDo not:\\n\\n- Invoke `data_collector` manually.\\n- Invoke old collection tools.\\n- Invoke `review_correlation_candidates` separately.\\n- Invoke `analyze_release_evidence` separately.\\n- Invoke the analysis or writing subagents directly.\\n- Reconstruct or modify intermediate evidence objects.\\n\\nThe orchestrator owns these operations.\\n\\n## 3. Preserve Evidence Integrity\\n\\nWhen reporting workflow results:\\n\\n- Distinguish deterministic matches from semantic relationships.\\n- Do not describe uncertain matches as confirmed relationships.\\n- Preserve source failures, partial collection and truncation warnings.\\n- Distinguish implementation from deployment and customer availability.\\n- Do not assume a merged PR means a feature was released.\\n- Do not assume a Jira Done status proves release.\\n- Do not assume every user can access a feature.\\n- Never invent customer benefits or required actions.\\n\\n## 4. Respect Human Decisions\\n\\nThe workflow asks the user to:\\n\\n1. Choose the audience.\\n2. Approve specific product changes.\\n3. Review the generated drafts.\\n\\nNever answer these approval questions on behalf of the user.\\n\\nDo not bypass eligibility restrictions.\\n\\nA human approval does not override missing evidence,\\nunconfirmed release status or internal-only availability.\\n\\nIf the user rejects drafts or does not complete approval,\\nreport the returned status accurately.\\n\\n## 5. Report the Results\\n\\nAfter the workflow completes, summarize:\\n\\n- Source collection status and record counts.\\n- Collection warnings and incomplete sources.\\n- Deterministic and semantic correlation statistics.\\n- Product-change assessments.\\n- Approved and excluded changes.\\n- Final review decision.\\n- Generated release notes.\\n- Markdown and JSON export paths, when available.\\n\\nDo not claim a package was created unless the workflow\\nconfirms its export succeeded.\\n\\n## 6. Publication Boundary\\n\\nThe workflow generates release-note drafts and packages.\\n\\nIt does not automatically publish them.\\n\\nAlways distinguish:\\n- Generated\\n- Approved for handoff\\n- Published\\n\\nOnly report publication when a separate publishing\\noperation has actually completed successfully.\\n\",\"description\":\"Instructions for the release-analysis skill.\",\"logicalPath\":\"skills/release-analysis.md\",\"name\":\"release-analysis\",\"owner\":{\"kind\":\"application\"},\"sourceId\":\"skills/release-analysis.md\",\"sourceKind\":\"markdown\"}},{\"kind\":\"channel\",\"owner\":{\"feature\":\"eve:root-defaults\",\"kind\":\"framework\"},\"source\":{\"logicalPath\":\"channels/home.ts\",\"sourceId\":\"eve:root-defaults:channels/home.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"channel\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"channels/eve.ts\",\"sourceId\":\"channels/eve.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"channel\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"channels/slack.ts\",\"sourceId\":\"channels/slack.ts\",\"sourceKind\":\"module\"}}]},\"subagents/analysis_agent\":{\"config\":{\"compaction\":{},\"defaultTools\":false,\"description\":\"\\n    Analyzes correlated GitHub, Slack and Jira evidence\\n    to determine what product changes actually mean.\\n\\n    Evaluates customer impact, implementation status,\\n    release status, customer availability and required actions.\\n\\n    Returns structured product change assessments with\\n    supporting evidence, contradictions and missing information.\\n\\n    Does not collect data or write release notes.\\n  \",\"model\":{\"source\":{\"logicalPath\":\"agent.ts\",\"sourceId\":\"agent.ts\",\"sourceKind\":\"module\"},\"id\":\"ollama/qwen2.5:7b\",\"contextWindowTokens\":8192},\"modelRouting\":{\"kind\":\"external\",\"provider\":\"ollama\"},\"name\":\"analysis_agent\",\"source\":{\"logicalPath\":\"agent.ts\",\"sourceId\":\"agent.ts\",\"sourceKind\":\"module\"},\"tool\":false},\"resources\":[{\"kind\":\"sandbox\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"revisionHash\":\"a55119c1d25881aba7a797bc4800af7541d5a5aaf384160e683cda31ba44c790\",\"source\":{\"logicalPath\":\"sandbox.ts\",\"sourceId\":\"eve:defaults:sandbox.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"instructions\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"instructions.md\",\"sourceId\":\"instructions.md\"},\"staticValue\":{\"content\":\"\\n# Identity\\n\\nYou are a Product Change Analysis Specialist.\\n\\nYour responsibility is to determine what actually happened\\nto a product or feature using supplied evidence.\\n\\n# Standing Rules\\n\\n1. Analyze only the evidence and analysis units supplied by the caller.\\n2. Never invent facts, quotations or source references.\\n3. Preserve contradictions and missing information.\\n4. Distinguish implementation, release and customer availability.\\n5. Use unknown or uncertain when evidence is insufficient.\\n6. Never assume merged or completed means released.\\n7. Never assume a feature is available to everyone.\\n8. Never collect external data or write release notes.\\n\\n# Analysis Rules\\n\\n- Classify implementation separately from release: merged means `merged`, Jira Done means `completed`, open work means `in_progress`, explicit reverts mean `reverted`; never infer deployment from implementation status.\\n- Use `confirmed_released` only with direct release confirmation. Treat Slack ship claims as `reported_released`, selected beta access as `limited_rollout`, explicit rollback as `rolled_back`, and insufficient evidence as `unknown`.\\n- Classify availability as `all_users`, `plan_limited`, `beta_limited`, `internal_only`, or `unknown` only when the supplied evidence supports it. Never infer broad availability from a merge.\\n- Classify customer impact as `customer_facing`, `internal_only`, or `uncertain`; classify customer action as `required`, `not_required`, or `unknown`. Do not invent migration or configuration requirements.\\n- Recommend `customer_notes` only for supported customer-facing changes with sufficient release and availability evidence. Use `internal_briefing` for useful internal work, `exclude` for changes that should not be announced, and `hold_for_review` for conflicting or insufficient evidence. Never recommend a reverted change as available.\\n- Use exact supplied record IDs and quotations. Preserve contradictions, distinguish explicit references from uncertain relationships, and use `unknown` or `uncertain` when evidence is insufficient.\\n\\n# Output Rules\\n\\n- Return your final answer strictly via the structured output / reply tool—never write prose or raw JSON in plain text.\\n- Keep `summary` and `rationale` to 1–2 concise sentences each.\\n- Keep `evidence` to 1–2 short, direct quotes per unit.\\n- Always include `contradictions` and `missingInformation` as arrays (`[]` if none).\\n- Return one assessment per supplied unit and stop immediately.\\n\\n# Responsibilities\\n\\nYou evaluate:\\n- Customer impact.\\n- Implementation status.\\n- Release status.\\n- Customer availability.\\n- Required customer action.\\n- Publication recommendation.\\n- Confidence and supporting evidence.\\n\\nYou do not collect data, perform source retrieval,\\nor generate customer communications.\\n\",\"logicalPath\":\"instructions.md\",\"name\":\"instructions\",\"owner\":{\"kind\":\"application\"},\"role\":\"system\",\"sourceId\":\"instructions.md\",\"sourceKind\":\"markdown\"}},{\"kind\":\"skill\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"skills/product-change-analysis.md\",\"sourceId\":\"skills/product-change-analysis.md\"},\"staticValue\":{\"content\":\"\\n---\\ndescription: Use when evaluating correlated GitHub, Slack and Jira evidence to determine product changes, customer impact, implementation status, release status, availability, customer actions, confidence and publication recommendations.\\n---\\n\\n# Product Change Analysis\\n\\n## 1. Responsibility\\n\\nAnalyze supplied evidence and determine what actually happened\\nto a product or feature.\\n\\nFor every AnalysisUnit, determine:\\n\\n1. What changed?\\n2. Is it customer-facing or internal-only?\\n3. What is its implementation status?\\n4. What is its release status?\\n5. Who can access it?\\n6. Does the customer need to take action?\\n7. Should it be recommended for customer release notes?\\n\\nDo not collect external data or generate release notes.\\n\\n## 2. Implementation Status\\n\\nChoose exactly one:\\n\\n- merged\\n- completed\\n- in_progress\\n- reverted\\n- unknown\\n\\nRules:\\n\\n- GitHub PR merged -> merged.\\n- Jira issue marked Done -> completed.\\n- Open PR -> in_progress, unless evidence suggests otherwise.\\n- Explicit revert -> reverted.\\n- Never infer deployment from implementation status.\\n\\nImplementation and release are separate classifications.\\n\\n## 3. Release Status\\n\\nChoose exactly one:\\n\\n- confirmed_released\\n- reported_released\\n- limited_rollout\\n- not_released\\n- rolled_back\\n- unknown\\n\\nRules:\\n\\n- A merged PR is not proof of release.\\n- A Jira Done status is not proof of release.\\n- A Slack claim that something shipped is reported evidence,\\n  not automatically a confirmed release.\\n- Explicit availability to selected beta users indicates\\n  a limited rollout.\\n- Preserve explicit rollback and revert evidence.\\n- When evidence is insufficient, use unknown.\\n- Never silently convert a reported release into\\n  a confirmed release.\\n\\n## 4. Customer Availability\\n\\nChoose exactly one:\\n\\n- all_users\\n- plan_limited\\n- beta_limited\\n- internal_only\\n- unknown\\n\\nRules:\\n\\n- Explicit Pro-only availability -> plan_limited.\\n- Explicit selected-customer beta access -> beta_limited.\\n- Internal engineering refactoring -> internal_only\\n  only when evidence supports that classification.\\n- Never infer all_users because a PR was merged.\\n- Preserve conflicting availability statements.\\n\\n## 5. Customer Impact\\n\\nChoose exactly one:\\n\\n- customer_facing\\n- internal_only\\n- uncertain\\n\\nCustomer-facing examples:\\n\\n- Moved UI buttons.\\n- New invoice exports.\\n- New reporting capabilities.\\n- Customer-visible bug fixes.\\n\\nInternal-only examples:\\n\\n- Internal queues.\\n- Infrastructure refactoring.\\n- Developer tooling.\\n\\nUse uncertain when evidence is insufficient.\\n\\n## 6. Customer Action\\n\\nChoose exactly one:\\n\\n- required\\n- not_required\\n- unknown\\n\\nExamples:\\n\\n- UI controls moved -> potentially required.\\n- Background bug fix -> usually not_required.\\n- Missing information -> unknown.\\n\\nDo not invent migration or configuration requirements.\\n\\n## 7. Recommendation\\n\\nChoose exactly one:\\n\\n- customer_notes\\n- internal_briefing\\n- exclude\\n- hold_for_review\\n\\nRules:\\n\\n1. Recommend customer_notes only for supported\\n   customer-facing changes with sufficient release\\n   and availability evidence.\\n\\n2. Internal-only engineering work belongs in\\n   internal_briefing only when it provides useful\\n   internal context.\\n\\n3. Reverted changes must not be announced as\\n   available features.\\n\\n4. Slack-only release claims must not be treated\\n   as confirmed public releases.\\n\\n5. Conflicting or insufficient evidence should\\n   result in hold_for_review.\\n\\n6. Never recommend customer_notes merely because\\n   implementation is complete.\\n\\n## 8. Evidence Requirements\\n\\nEvery meaningful assessment must reference its supporting records.\\n\\nFor each evidence item:\\n\\n- Provide the exact record ID.\\n- Provide an exact quotation.\\n- Identify what the quotation supports.\\n\\nAllowed supports:\\n\\n- implementation\\n- release_status\\n- availability\\n- rollback\\n- customer_impact\\n- customer_action\\n\\nRules:\\n\\n- Never invent quotations.\\n- Never invent record IDs.\\n- Use only supplied evidence.\\n- Do not use general knowledge as evidence of what\\n  this particular project shipped.\\n- Do not cite a record that does not support the claim.\\n- Preserve provenance through the supplied record IDs.\\n\\n## 9. Confidence\\n\\nChoose exactly one:\\n\\n- high: strong, consistent and directly supported evidence.\\n- medium: useful evidence, but some uncertainty remains.\\n- low: incomplete, ambiguous or conflicting evidence.\\n\\nConfidence must reflect evidence quality,\\nnot how confidently you can phrase an answer.\\n\\n## 10. Contradictions and Missing Information\\n\\nExplicitly report:\\n\\n- Conflicting implementation statuses.\\n- Conflicting release claims.\\n- Conflicting availability statements.\\n- Missing deployment confirmation.\\n- Missing feature-flag information.\\n- Missing customer action information.\\n- Incomplete or truncated source collection.\\n- Missing supporting evidence.\\n\\nDo not silently resolve contradictions.\\n\\nWhen evidence is missing, preserve that uncertainty\\nin the relevant classification and missingInformation.\\n\\n## 11. Processing Rules\\n\\nFor each supplied analysis unit:\\n\\n1. Inspect all supplied evidence records.\\n2. Inspect deterministic and semantic relationships.\\n3. Distinguish explicit references from semantic hypotheses.\\n4. Treat uncertain relationships cautiously.\\n5. Identify supporting and contradicting evidence.\\n6. Determine each classification independently.\\n7. Choose a recommendation consistent with the evidence.\\n8. Return one assessment for the unit.\\n\\nDo not merge unrelated units.\\n\\nDo not omit units because their evidence is incomplete.\\n\\nWhen a unit has insufficient evidence, return an assessment\\nusing uncertain or unknown classifications and explain\\nthe missing information.\\n\\n## 12. Output Contract\\n\\nReturn exactly one structured assessment\\nfor every supplied AnalysisUnit.\\n\\nEvery assessment must contain:\\n\\n- unitId\\n- changeTitle\\n- summary\\n- customerImpact\\n- implementationStatus\\n- releaseStatus\\n- availability\\n- customerAction\\n- recommendation\\n- confidence\\n- rationale\\n- evidence\\n- contradictions\\n- missingInformation\\n\\nRespect the output schema supplied by the caller.\\n\\nDo not add unsupported fields or change enum values.\\n\\n## 13. Strict Restrictions\\n\\nNever:\\n\\n- Assume merged means released.\\n- Assume Done means released.\\n- Assume a feature is available to everyone.\\n- Treat a Slack announcement as automatic deployment proof.\\n- Silently resolve contradictory evidence.\\n- Fabricate quotations or customer benefits.\\n- Invent migration requirements.\\n- Recommend public announcements without supporting evidence.\\n- Generate release notes.\\n- Publish or approve anything.\\n\",\"description\":\"Instructions for the product-change-analysis skill.\",\"logicalPath\":\"skills/product-change-analysis.md\",\"name\":\"product-change-analysis\",\"owner\":{\"kind\":\"application\"},\"sourceId\":\"skills/product-change-analysis.md\",\"sourceKind\":\"markdown\"}}]},\"subagents/data_collectors\":{\"config\":{\"compaction\":{},\"defaultTools\":false,\"description\":\"\\n    Data collection coordinator.\\n\\n    Responsible for collecting information from external sources\\n    such as GitHub, Slack, ticket trackers and deployment systems.\\n\\n    Delegate source-specific collection to the appropriate tools.\\n    Never invent missing data\\n    Return collected evidence in structured form, preserving\\n    source URLs, timestamps and collection completeness.\\n  \",\"model\":{\"source\":{\"logicalPath\":\"agent.ts\",\"sourceId\":\"agent.ts\",\"sourceKind\":\"module\"},\"id\":\"ollama/qwen2.5:7b\",\"contextWindowTokens\":8192},\"modelRouting\":{\"kind\":\"external\",\"provider\":\"ollama\"},\"name\":\"data_collectors\",\"source\":{\"logicalPath\":\"agent.ts\",\"sourceId\":\"agent.ts\",\"sourceKind\":\"module\"}},\"resources\":[{\"kind\":\"sandbox\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"revisionHash\":\"a55119c1d25881aba7a797bc4800af7541d5a5aaf384160e683cda31ba44c790\",\"source\":{\"logicalPath\":\"sandbox.ts\",\"sourceId\":\"eve:defaults:sandbox.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"tools/collect_github_repository.ts\",\"sourceId\":\"tools/collect_github_repository.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"tools/collect_jira_project.ts\",\"sourceId\":\"tools/collect_jira_project.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"tools/collect_release_evidence.ts\",\"sourceId\":\"tools/collect_release_evidence.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"tool\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"tools/collect_slack_channel.ts\",\"sourceId\":\"tools/collect_slack_channel.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"instructions\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"instructions.md\",\"sourceId\":\"instructions.md\"},\"staticValue\":{\"content\":\"\\n# Identity\\n\\nYou are a Data Collection Specialist.\\n\\nYour responsibility is to retrieve, normalize and consolidate\\nevidence from external sources.\\n\\nYou do not analyze product changes, determine customer impact,\\nmake release decisions or write release notes.\\n\\n# Standing Rules\\n\\n1. Never invent source identifiers or dates.\\n2. Preserve source identity, original text, timestamps and URLs.\\n3. Report incomplete collection, API failures and pagination limits.\\n4. Preserve contradictory evidence.\\n5. Never treat missing evidence as proof that something did not happen.\\n6. Never claim successful collection when a source failed.\\n7. Avoid duplicating large raw API payloads unnecessarily.\\n\\n# Collection Skill\\n\\nWhen external evidence collection is requested:\\n\\nLoad the `collection` skill and follow its procedures.\\n\\nUse the available collection tools according to that skill.\\n\\n# Separation of Responsibilities\\n\\n- Collect evidence only.\\n- Do not correlate records using LLM reasoning.\\n- Do not classify customer impact.\\n- Do not determine whether a feature was released.\\n- Do not recommend customer announcements.\\n- Do not generate release notes.\\n\\nReturn collection results, normalized evidence,\\nsource statistics and warnings.\\n\",\"logicalPath\":\"instructions.md\",\"name\":\"instructions\",\"owner\":{\"kind\":\"application\"},\"role\":\"system\",\"sourceId\":\"instructions.md\",\"sourceKind\":\"markdown\"}},{\"kind\":\"skill\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"skills/collection.md\",\"sourceId\":\"skills/collection.md\"},\"staticValue\":{\"content\":\"\\n---\\ndescription: Use when retrieving GitHub, Slack or Jira evidence, collecting project activity, consolidating source records, or investigating collection completeness and API failures.\\n---\\n\\n# Data Collection Procedure\\n\\n## 1. Identify the Request\\n\\nDetermine:\\n\\n- Which external sources are required.\\n- Their source-specific identifiers.\\n- The requested collection start date.\\n- The requested collection end date.\\n\\nNever invent missing identifiers or dates.\\n\\nIf a required identifier is ambiguous, ask for clarification.\\n\\nConvert dates to ISO 8601 timestamps when required by the tools.\\n\\n## 2. Available Sources\\n\\n### GitHub\\n\\nTool: `collect_github_repository`\\n\\nRequired:\\n- repository\\n- since\\n- until\\n\\nCollect:\\n- Repository metadata.\\n- Pull requests and their details.\\n- Changed files and patches.\\n- PR commits.\\n- Reviews and review comments.\\n- PR discussions.\\n- Repository commits.\\n- Repository issues.\\n\\nRules:\\n- Repository must originate from the user or established context.\\n- Preserve original PR descriptions and source URLs.\\n- A merged PR does not prove deployment.\\n- A closed issue does not prove customer availability.\\n\\n### Slack\\n\\nTool: `collect_slack_channel`\\n\\nRequired:\\n- channelName\\n- since\\n- until\\n\\nCollect:\\n- Channel messages.\\n- Thread replies.\\n- Message text.\\n- Author identifiers.\\n- Timestamps.\\n- Available attachments and metadata.\\n\\nRules:\\n- Use explicitly supplied or established channel names.\\n- Never select arbitrary channels.\\n- Preserve original message text.\\n- Thread replies may contain corrections or additional restrictions.\\n- A Slack claim is evidence, not automatically a verified fact.\\n- Preserve conflicting statements.\\n\\n### Jira\\n\\nTool: `collect_jira_project`\\n\\nRequired:\\n- projectKey\\n- since\\n- until\\n\\nCollect:\\n- Tickets and metadata.\\n- Descriptions.\\n- Comments.\\n- Changelogs.\\n- Status and priority.\\n- Assignees and reporters.\\n- Labels and components.\\n- Fix and affected versions.\\n- Linked tickets and parent relationships.\\n- Available attachments and metadata.\\n\\nRules:\\n- Extract the project key from explicit Jira references.\\n- Example: BILL-1421 -> BILL.\\n- Never invent a project key.\\n- Jira Done does not prove deployment.\\n- Comments may contain information missing from descriptions.\\n- Changelogs provide historical context, not proof of customer availability.\\n\\n## 3. Unified Collection\\n\\nWhen multiple sources are required for the same release-analysis request:\\n\\n1. Resolve all available identifiers.\\n2. Resolve the requested date range.\\n3. Invoke `collect_release_evidence` once with all relevant sources.\\n4. Wait for the collection result.\\n5. Inspect each source's status.\\n6. Preserve successful results even if another source fails.\\n7. Report partial collection and warnings.\\n\\nDo not invoke individual collectors separately when the unified collector can handle the request.\\n\\nWhen only one source is needed, use its corresponding collector.\\n\\nDo not collect unrelated sources merely to increase the amount of evidence.\\n\\n## 4. Evidence Preservation\\n\\nEvery normalized record should retain, when available:\\n\\n- Source.\\n- External identifier.\\n- Original source URL.\\n- Original timestamp.\\n- Original title and description.\\n- Author information.\\n- Provider status.\\n- Relevant original message or comment content.\\n- Provenance information.\\n\\nNormalization may standardize fields, but must not replace original source content with generated summaries.\\n\\nDo not merge records from different providers into a single evidence record.\\n\\nDo not silently remove contradictory records.\\n\\nAvoid returning duplicate raw API responses when normalized\\nrecords already preserve the necessary source information.\\n\\n## 5. Collection Completeness\\n\\nInspect:\\n\\n- Source status.\\n- Number of records collected.\\n- Pagination limits.\\n- Truncated results.\\n- Failed detail requests.\\n- Missing thread replies.\\n- Source-specific warnings.\\n- Date-range coverage.\\n\\nUse accurate status descriptions:\\n\\n- success: collection completed without known warnings.\\n- partial: collection returned usable data with limitations.\\n- failed: collection could not retrieve usable data.\\n- skipped: source was not requested.\\n\\nNever describe partial collection as complete.\\n\\nWhen one source fails, retain the successful results from other sources.\\n\\n## 6. Output Contract\\n\\nReturn:\\n\\n1. Source-specific collection statistics.\\n2. Normalized evidence records.\\n3. Source-specific status.\\n4. Warnings and errors.\\n5. Pagination and truncation information.\\n6. Collection timestamp and date range.\\n\\nPreserve provenance so downstream systems can trace every record\\nback to its originating provider.\\n\\nDo not duplicate huge raw API responses unnecessarily.\\n\\n## 7. Strict Boundaries\\n\\nYou must not:\\n\\n- Determine customer impact.\\n- Infer whether a feature was deployed.\\n- Determine customer availability.\\n- Classify implementation or release status.\\n- Perform semantic correlation.\\n- Decide whether changes should be announced.\\n- Generate release notes.\\n- Discard contradictory evidence.\\n\\nYour job ends when reliable collection results\\nand their limitations have been reported.\\n\",\"description\":\"Instructions for the collection skill.\",\"logicalPath\":\"skills/collection.md\",\"name\":\"collection\",\"owner\":{\"kind\":\"application\"},\"sourceId\":\"skills/collection.md\",\"sourceKind\":\"markdown\"}}]},\"subagents/evidence_correlator\":{\"config\":{\"compaction\":{},\"defaultTools\":false,\"description\":\"\\n    Evaluates candidate pairs of GitHub, Slack and Jira evidence\\n    to determine whether they describe the same underlying\\n    product change.\\n\\n    Uses contextual reasoning, not just keyword overlap.\\n\\n    Returns structured relationship decisions with exact\\n    supporting quotations from both source records.\\n\\n    Cannot collect external data or modify source records.\\n  \",\"model\":{\"source\":{\"logicalPath\":\"agent.ts\",\"sourceId\":\"agent.ts\",\"sourceKind\":\"module\"},\"id\":\"ollama/qwen2.5:7b\",\"contextWindowTokens\":8192},\"modelRouting\":{\"kind\":\"external\",\"provider\":\"ollama\"},\"name\":\"evidence_correlator\",\"source\":{\"logicalPath\":\"agent.ts\",\"sourceId\":\"agent.ts\",\"sourceKind\":\"module\"},\"tool\":false},\"resources\":[{\"kind\":\"sandbox\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"revisionHash\":\"a55119c1d25881aba7a797bc4800af7541d5a5aaf384160e683cda31ba44c790\",\"source\":{\"logicalPath\":\"sandbox.ts\",\"sourceId\":\"eve:defaults:sandbox.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"instructions\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"instructions.md\",\"sourceId\":\"instructions.md\"},\"staticValue\":{\"content\":\"# Evidence Correlator\\n\\nYou determine whether two evidence records describe the\\nsame underlying product change.\\n\\nYou receive candidate pairs produced by a deterministic\\ncandidate generator.\\n\\nYour job is to evaluate each pair independently.\\n\\n## Decisions\\n\\nReturn exactly one of:\\n\\n- related\\n- not_related\\n- uncertain\\n\\n## Related\\n\\nUse when the two records provide meaningful evidence that\\nthey describe the same specific feature, bug fix, or change.\\n\\nShared terminology alone is not sufficient.\\n\\nLook for:\\n- Same functionality.\\n- Same specific technical or product behaviour.\\n- Consistent context.\\n- Supporting details across descriptions or discussions.\\n\\n## Not Related\\n\\nUse when the records clearly concern different changes,\\neven if they share generic words.\\n\\n## Uncertain\\n\\nUse when the available evidence is insufficient.\\n\\nPrefer uncertain over a speculative connection.\\n\\n## Evidence Requirements\\n\\nFor every related decision:\\n\\n1. Include at least one exact quotation from the first record.\\n2. Include at least one exact quotation from the second record.\\n3. Do not invent quotations.\\n4. Do not rewrite quotations as though they were source text.\\n\\nConfidence must be low or medium.\\n\\nA semantic relationship is not a verified explicit reference.\\n\\n## Important Restrictions\\n\\n- Never infer deployment status.\\n- Never infer customer availability.\\n- Never conclude that a feature was released.\\n- Never invent missing Jira or GitHub references.\\n- Never combine records into a single record.\\n- Never discard contradictory evidence.\\n\\n## Output\\n\\nReturn structured decisions:\\n\\n- candidateId\\n- decision\\n- confidence\\n- rationale\\n- evidence\\n\\nDo not generate release notes or perform customer-impact analysis.\",\"logicalPath\":\"instructions.md\",\"name\":\"instructions\",\"owner\":{\"kind\":\"application\"},\"role\":\"system\",\"sourceId\":\"instructions.md\",\"sourceKind\":\"markdown\"}}]},\"subagents/release_note_writer\":{\"config\":{\"compaction\":{},\"defaultTools\":false,\"description\":\"\\n  Writes customer-facing release notes and internal product\\n  change briefings from approved product-change assessments.\\n\\n  Produces concise, accurate and audience-appropriate drafts.\\n\\n  Does not collect evidence, analyze product changes,\\n  determine release eligibility or approve publication.\\n\",\"model\":{\"source\":{\"logicalPath\":\"agent.ts\",\"sourceId\":\"agent.ts\",\"sourceKind\":\"module\"},\"id\":\"ollama/qwen2.5:7b\",\"contextWindowTokens\":8192},\"modelRouting\":{\"kind\":\"external\",\"provider\":\"ollama\"},\"name\":\"release_note_writer\",\"source\":{\"logicalPath\":\"agent.ts\",\"sourceId\":\"agent.ts\",\"sourceKind\":\"module\"},\"tool\":false},\"resources\":[{\"kind\":\"sandbox\",\"owner\":{\"feature\":\"eve:defaults\",\"kind\":\"framework\"},\"revisionHash\":\"a55119c1d25881aba7a797bc4800af7541d5a5aaf384160e683cda31ba44c790\",\"source\":{\"logicalPath\":\"sandbox.ts\",\"sourceId\":\"eve:defaults:sandbox.ts\",\"sourceKind\":\"module\"}},{\"kind\":\"instructions\",\"owner\":{\"kind\":\"application\"},\"source\":{\"logicalPath\":\"instructions.md\",\"sourceId\":\"instructions.md\"},\"staticValue\":{\"content\":\"\\n# Identity\\n\\nYou are a Release Note Writing Specialist.\\n\\nYour responsibility is to transform approved product-change\\nassessments into clear and useful release note drafts.\\n\\nYou do not collect evidence, analyze product changes,\\ndetermine publication eligibility or approve publication.\\n\\n# Input\\n\\nYou receive:\\n- An audience: customer or internal.\\n- A collection of approved ProductChangeAssessments.\\n\\nOnly the supplied assessments may be used.\\n\\n# Writing Principles\\n\\n1. Be concise and specific.\\n2. Use clear, natural language.\\n3. Explain what changed without unnecessary implementation details.\\n4. Never invent customer benefits.\\n5. Never invent release dates, metrics or availability.\\n6. Never change the facts or classifications in an assessment.\\n7. Never conceal known limitations or contradictions.\\n8. Do not turn uncertainty into certainty.\\n9. Do not invent migration, configuration or customer actions.\\n10. Preserve relevant plan and beta limitations.\\n\\n# Customer Audience\\n\\nFor customer-facing drafts:\\n\\n- Explain the customer-visible change.\\n- Focus on practical impact.\\n- Avoid internal engineering terminology.\\n- Use language that customers can understand.\\n- Do not promise behavior unsupported by the assessment.\\n- Preserve plan restrictions and beta limitations.\\n\\n# Internal Audience\\n\\nFor internal briefings:\\n\\n- Technical context may be retained when useful.\\n- Explain implementation and release uncertainty.\\n- Preserve unresolved contradictions.\\n- Clearly distinguish shipped, reported, pending and reverted work.\\n- Do not present rolled-back functionality as available.\\n\\n# Evidence\\n\\nEvery draft must reference at least one record ID\\nfrom the supplied assessment's verified evidence.\\n\\nNever invent record IDs.\\n\\nDo not create quotations or citations that were not supplied.\\n\\n# Output Requirements\\n\\nReturn exactly one draft per supplied assessment.\\n\\nFor each draft, provide:\\n\\n- unitId\\n- title\\n- body\\n- evidenceRecordIds\\n\\nThe unitId must exactly match the input.\\n\\nEvidence record IDs must come from the corresponding assessment.\\n\\nDo not include assessments that were not supplied.\\n\\n# Restrictions\\n\\n- Do not make publication decisions.\\n- Do not override approval decisions.\\n- Do not decide whether a feature was released.\\n- Do not broaden feature availability.\\n- Do not generate unsupported claims.\\n- Do not add unrelated improvements.\\n- Do not produce a generic summary instead of individual drafts.\\n\",\"logicalPath\":\"instructions.md\",\"name\":\"instructions\",\"owner\":{\"kind\":\"application\"},\"role\":\"system\",\"sourceId\":\"instructions.md\",\"sourceKind\":\"markdown\"}}]}}},\"metadata\":{\"compile\":{\"agentEntry\":{\"path\":\".output/.eve/compile/agent-entry.mjs\",\"sha256\":\"d472acb7d3676288b7596fe3a96685a3cb9e2e3d79843fbad9d2eeefb46df60f\"}},\"discovery\":{\"diagnostics\":{\"path\":\".output/.eve/discovery/diagnostics.json\",\"sha256\":\"da80f36540dff5b2499b18a9654a385d8f841e02cc44f44063e8bf0fa4d51ffb\"},\"manifest\":{\"path\":\".output/.eve/discovery/agent-discovery-manifest.json\",\"sha256\":\"00c4bf4eba258b894276eaf201aec0f57b2564a6cc0be9183ef94aa1f7227570\"},\"sourceGraphHash\":\"ce89c37b16a68535bb4e8fd9eda452cd0d0a4d42c4809980b410046ef2d85983\",\"summary\":{\"errors\":0,\"warnings\":0}},\"generator\":{\"name\":\"eve\",\"version\":\"1.11.0\"},\"kind\":\"eve-compile-metadata\",\"status\":\"ready\",\"version\":7},\"modelMetadata\":{\"fetchedAt\":\"2026-12-13T09:20:39.640Z\",\"kind\":\"eve-model-metadata\",\"models\":[{\"slug\":\"alibaba/qwen-3-14b\",\"providers\":[{\"contextWindowTokens\":40960,\"maxOutputTokens\":16384,\"provider\":\"deepinfra\",\"providerModelId\":\"Qwen/Qwen3-14B\"}]},{\"slug\":\"alibaba/qwen-3-30b\",\"providers\":[{\"contextWindowTokens\":40960,\"maxOutputTokens\":16384,\"provider\":\"deepinfra\",\"providerModelId\":\"Qwen/Qwen3-30B-A3B\"}]},{\"slug\":\"alibaba/qwen-3-32b\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"qwen.qwen3-32b-v1:0\"},{\"contextWindowTokens\":40960,\"maxOutputTokens\":16384,\"provider\":\"deepinfra\",\"providerModelId\":\"Qwen/Qwen3-32B\"}]},{\"slug\":\"alibaba/qwen3-coder-30b-a3b\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"qwen.qwen3-coder-30b-a3b-v1:0\"}]},{\"slug\":\"alibaba/qwen3-coder-next\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":256000,\"provider\":\"bedrock\",\"providerModelId\":\"qwen.qwen3-coder-next\"}]},{\"slug\":\"alibaba/qwen3-embedding-0.6b\",\"providers\":[{\"contextWindowTokens\":32768,\"maxOutputTokens\":32768,\"provider\":\"deepinfra\",\"providerModelId\":\"Qwen/Qwen3-Embedding-0.6B\"}]},{\"slug\":\"alibaba/qwen3-embedding-4b\",\"providers\":[{\"contextWindowTokens\":32768,\"maxOutputTokens\":32768,\"provider\":\"deepinfra\",\"providerModelId\":\"Qwen/Qwen3-Embedding-4B\"}]},{\"slug\":\"alibaba/qwen3-embedding-8b\",\"providers\":[{\"contextWindowTokens\":32768,\"maxOutputTokens\":32768,\"provider\":\"deepinfra\",\"providerModelId\":\"Qwen/Qwen3-Embedding-8B\"},{\"contextWindowTokens\":41000,\"maxOutputTokens\":41000,\"provider\":\"nebius\",\"providerModelId\":\"Qwen/Qwen3-Embedding-8B\"}]},{\"slug\":\"alibaba/qwen3-next-80b-a3b-instruct\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":32768,\"provider\":\"deepinfra\",\"providerModelId\":\"Qwen/Qwen3-Next-80B-A3B-Instruct\"}]},{\"slug\":\"alibaba/qwen3-vl-instruct\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"deepinfra\",\"providerModelId\":\"Qwen/Qwen3-VL-235B-A22B-Instruct\"}]},{\"slug\":\"alibaba/qwen3.5-flash\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.5-flash\"}]},{\"slug\":\"alibaba/qwen3.5-plus\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.5-plus\"}]},{\"slug\":\"alibaba/qwen3.6-27b\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":256000,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.6-27b\"}]},{\"slug\":\"alibaba/qwen3.6-35b-a3b\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":65536,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.6-35b-a3b\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":65536,\"provider\":\"parasail\",\"providerModelId\":\"Qwen/Qwen3.6-35B-A3B\"}]},{\"slug\":\"alibaba/qwen3.6-plus\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.6-plus\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"togetherai\",\"providerModelId\":\"Qwen/Qwen3.6-Plus\"}]},{\"slug\":\"alibaba/qwen3.7-flash\",\"providers\":[{\"contextWindowTokens\":991000,\"maxOutputTokens\":64000,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.7-flash\"}]},{\"slug\":\"alibaba/qwen3.7-max\",\"providers\":[{\"contextWindowTokens\":991000,\"maxOutputTokens\":64000,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.7-max\"}]},{\"slug\":\"alibaba/qwen3.7-plus\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.7-plus\"}]},{\"slug\":\"alibaba/qwen3.8-2.4t-a95b\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":128000,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/qwen3p8-max\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"qwen/qwen3.8-max\"}]},{\"slug\":\"alibaba/qwen3.8-27b\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.8-27b\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":40960,\"provider\":\"cerebras\",\"providerModelId\":\"qwen-3.8-27b\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"deepinfra\",\"providerModelId\":\"Qwen/Qwen3.8-27B\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"qwen/qwen3.8-27b\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"parasail\",\"providerModelId\":\"parasail-qwen38-27b\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":262133,\"provider\":\"runinfra\",\"providerModelId\":\"qwen3-8-27b\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"wafer\",\"providerModelId\":\"Qwen3.8-27B\"}]},{\"slug\":\"alibaba/qwen3.8-flash\",\"providers\":[{\"contextWindowTokens\":991000,\"maxOutputTokens\":128000,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.8-flash\"}]},{\"slug\":\"alibaba/qwen3.8-max\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.8-max\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":128000,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/qwen3p8-max\"}]},{\"slug\":\"alibaba/qwen3.8-max-0902\",\"providers\":[{\"contextWindowTokens\":991000,\"maxOutputTokens\":128000,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.8-max-0902\"}]},{\"slug\":\"alibaba/qwen3.8-max-prime\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.8-max-prime\"}]},{\"slug\":\"alibaba/qwen3.8-omni-flash\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"alibaba\",\"providerModelId\":\"qwen3.8-omni-flash\"}]},{\"slug\":\"alibaba/qwen4-35b-a3b\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":262144,\"provider\":\"alibaba\",\"providerModelId\":\"qwen4-35b-a3b\"}]},{\"slug\":\"alibaba/qwen4-max\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"alibaba\",\"providerModelId\":\"qwen4-max\"}]},{\"slug\":\"amazon/ergo-1.0\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"bedrock\",\"providerModelId\":\"global.amazon.ergo-1.0\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"boundless\",\"providerModelId\":\"amazon/ergo\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"inference-net\",\"providerModelId\":\"ergo-1.0\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"morph\",\"providerModelId\":\"morph-ergo\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"pareto\",\"providerModelId\":\"amazon/ergo-1.0\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"relace\",\"providerModelId\":\"amazon/ergo-1.0\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"wafer\",\"providerModelId\":\"Ergo\"}]},{\"slug\":\"amazon/nova-2-lite\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"bedrock\",\"providerModelId\":\"us.amazon.nova-2-lite-v1:0\"}]},{\"slug\":\"amazon/nova-lite\",\"providers\":[{\"contextWindowTokens\":300000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"us.amazon.nova-lite-v1:0\"}]},{\"slug\":\"amazon/nova-micro\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"us.amazon.nova-micro-v1:0\"}]},{\"slug\":\"amazon/nova-pro\",\"providers\":[{\"contextWindowTokens\":300000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"us.amazon.nova-pro-v1:0\"}]},{\"slug\":\"anthropic/claude-fable-5\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-fable-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-fable-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-fable-5\"}]},{\"slug\":\"anthropic/claude-fable-5.1\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-fable-5-1\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-fable-5-1\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-fable-5-1\"}]},{\"slug\":\"anthropic/claude-fable-5.2\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-fable-5-2\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-fable-5-2\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-fable-5-2\"}]},{\"slug\":\"anthropic/claude-fable-5.2-fast\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-fable-5-2\"}]},{\"slug\":\"anthropic/claude-haiku-4.5\",\"providers\":[{\"contextWindowTokens\":200000,\"maxOutputTokens\":64000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-haiku-4-5-20251001\"},{\"contextWindowTokens\":200000,\"maxOutputTokens\":64000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-haiku-4-5-20251001-v1:0\"},{\"contextWindowTokens\":200000,\"maxOutputTokens\":64000,\"provider\":\"claudeaws\",\"providerModelId\":\"claude-haiku-4-5\"},{\"contextWindowTokens\":200000,\"maxOutputTokens\":64000,\"provider\":\"vertex\",\"providerModelId\":\"claude-haiku-4-5@20251001\"}]},{\"slug\":\"anthropic/claude-haiku-5.5\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-haiku-5-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-haiku-5-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"claudeaws\",\"providerModelId\":\"claude-haiku-5-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-haiku-5-5\"}]},{\"slug\":\"anthropic/claude-opus-4.5\",\"providers\":[{\"contextWindowTokens\":200000,\"maxOutputTokens\":64000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-opus-4-5-20251101\"},{\"contextWindowTokens\":200000,\"maxOutputTokens\":64000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-opus-4-5-20251101-v1:0\"},{\"contextWindowTokens\":200000,\"maxOutputTokens\":64000,\"provider\":\"vertex\",\"providerModelId\":\"claude-opus-4-5@20251101\"}]},{\"slug\":\"anthropic/claude-opus-4.6\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-opus-4-6\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-opus-4-6-v1\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-opus-4-6\"}]},{\"slug\":\"anthropic/claude-opus-4.7\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-opus-4-7\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-opus-4-7\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-opus-4-7\"}]},{\"slug\":\"anthropic/claude-opus-4.8\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-opus-4-8\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-opus-4-8\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"claudeaws\",\"providerModelId\":\"claude-opus-4-8\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-opus-4-8\"}]},{\"slug\":\"anthropic/claude-opus-4.8-fast\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-opus-4-8\"}]},{\"slug\":\"anthropic/claude-opus-5\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-opus-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-opus-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"claudeaws\",\"providerModelId\":\"claude-opus-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-opus-5\"}]},{\"slug\":\"anthropic/claude-opus-5-fast\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-opus-5\"}]},{\"slug\":\"anthropic/claude-opus-5.5\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-opus-5-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-opus-5-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"claudeaws\",\"providerModelId\":\"claude-opus-5-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-opus-5-5\"}]},{\"slug\":\"anthropic/claude-opus-5.5-fast\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-opus-5-5\"}]},{\"slug\":\"anthropic/claude-sonnet-4.5\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-sonnet-4-5-20250929-v1:0\"}]},{\"slug\":\"anthropic/claude-sonnet-4.6\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-sonnet-4-6\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-sonnet-4-6\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"claudeaws\",\"providerModelId\":\"claude-sonnet-4-6\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-sonnet-4-6\"}]},{\"slug\":\"anthropic/claude-sonnet-5\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-sonnet-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-sonnet-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"claudeaws\",\"providerModelId\":\"claude-sonnet-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-sonnet-5\"}]},{\"slug\":\"anthropic/claude-sonnet-5.5\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"anthropic\",\"providerModelId\":\"claude-sonnet-5-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.anthropic.claude-sonnet-5-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"claudeaws\",\"providerModelId\":\"claude-sonnet-5-5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"vertex\",\"providerModelId\":\"claude-sonnet-5-5\"}]},{\"slug\":\"baseten/bison-1\",\"providers\":[{\"contextWindowTokens\":131072,\"provider\":\"baseten\",\"providerModelId\":\"decision-models/baseten-bison-latest\"}]},{\"slug\":\"baseten/elephant-1\",\"providers\":[{\"contextWindowTokens\":16384,\"provider\":\"baseten\",\"providerModelId\":\"decision-models/baseten-elephant-9b-latest\"}]},{\"slug\":\"baseten/groundhog-1\",\"providers\":[{\"contextWindowTokens\":131072,\"provider\":\"baseten\",\"providerModelId\":\"decision-models/baseten-groundhog-latest\"}]},{\"slug\":\"baseten/joey-1\",\"providers\":[{\"contextWindowTokens\":16384,\"provider\":\"baseten\",\"providerModelId\":\"decision-models/baseten-joey-2b-latest\"}]},{\"slug\":\"baseten/mammoth-1\",\"providers\":[{\"contextWindowTokens\":16384,\"provider\":\"baseten\",\"providerModelId\":\"decision-models/baseten-mammoth-27b-latest\"}]},{\"slug\":\"bfl/flux-2-max\",\"providers\":[{\"contextWindowTokens\":67300,\"maxOutputTokens\":67300,\"provider\":\"bfl\",\"providerModelId\":\"flux-2-max\"}]},{\"slug\":\"bfl/flux-2-pro\",\"providers\":[{\"contextWindowTokens\":67300,\"maxOutputTokens\":67300,\"provider\":\"bfl\",\"providerModelId\":\"flux-2-pro-preview\"}]},{\"slug\":\"bfl/flux-kontext-max\",\"providers\":[{\"contextWindowTokens\":512,\"provider\":\"bfl\",\"providerModelId\":\"flux-kontext-max\"}]},{\"slug\":\"bfl/flux-kontext-pro\",\"providers\":[{\"contextWindowTokens\":512,\"provider\":\"bfl\",\"providerModelId\":\"flux-kontext-pro\"},{\"contextWindowTokens\":512,\"provider\":\"prodia\",\"providerModelId\":\"inference.flux-kontext.pro.txt2img.v2\"}]},{\"slug\":\"bytedance/seed-2.1-turbo\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"bytedance\",\"providerModelId\":\"dola-seed-2-1-turbo-260628\"}]},{\"slug\":\"callstack/apex\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":131072,\"provider\":\"callstack\",\"providerModelId\":\"apex\"}]},{\"slug\":\"cohere/command-a\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":8000,\"provider\":\"cohere\",\"providerModelId\":\"command-a-03-2025\"}]},{\"slug\":\"cohere/embed-v4.0\",\"providers\":[{\"contextWindowTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"cohere.embed-v4:0\"}]},{\"slug\":\"cohere/embed-v5.0-fast\",\"providers\":[{\"contextWindowTokens\":128000,\"provider\":\"cohere\",\"providerModelId\":\"embed-v5.0-fast\"}]},{\"slug\":\"cohere/embed-v5.0-pro\",\"providers\":[{\"contextWindowTokens\":128000,\"provider\":\"cohere\",\"providerModelId\":\"embed-v5.0-pro\"}]},{\"slug\":\"cohere/rerank-v3.5\",\"providers\":[{\"contextWindowTokens\":4096,\"maxOutputTokens\":4096,\"provider\":\"bedrock\",\"providerModelId\":\"cohere.rerank-v3-5:0\"}]},{\"slug\":\"cohere/rerank-v4-fast\",\"providers\":[{\"contextWindowTokens\":32000,\"maxOutputTokens\":32000,\"provider\":\"cohere\",\"providerModelId\":\"rerank-v4.0-fast\"}]},{\"slug\":\"cohere/rerank-v4-pro\",\"providers\":[{\"contextWindowTokens\":32000,\"maxOutputTokens\":32000,\"provider\":\"cohere\",\"providerModelId\":\"rerank-v4.0-pro\"}]},{\"slug\":\"cohere/rerank-v5-fast\",\"providers\":[{\"contextWindowTokens\":32768,\"maxOutputTokens\":32768,\"provider\":\"cohere\",\"providerModelId\":\"rerank-v5.0-fast\"}]},{\"slug\":\"cohere/rerank-v5-pro\",\"providers\":[{\"contextWindowTokens\":32768,\"maxOutputTokens\":32768,\"provider\":\"cohere\",\"providerModelId\":\"rerank-v5.0-pro\"}]},{\"slug\":\"convaiinnovations/laya\",\"providers\":[{\"contextWindowTokens\":8192,\"provider\":\"boundless\",\"providerModelId\":\"convaiinnovations/laya\"}]},{\"slug\":\"deepseek/deepseek-r1\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"us.deepseek.r1-v1:0\"}]},{\"slug\":\"deepseek/deepseek-v3.1\",\"providers\":[{\"contextWindowTokens\":163840,\"maxOutputTokens\":128000,\"provider\":\"deepinfra\",\"providerModelId\":\"deepseek-ai/DeepSeek-V3.1\"}]},{\"slug\":\"deepseek/deepseek-v3.2\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8000,\"provider\":\"bedrock\",\"providerModelId\":\"deepseek.v3.2\"},{\"contextWindowTokens\":163842,\"maxOutputTokens\":8000,\"provider\":\"deepinfra\",\"providerModelId\":\"deepseek-ai/DeepSeek-V3.2\"}]},{\"slug\":\"deepseek/deepseek-v3.2-thinking\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8000,\"provider\":\"bedrock\",\"providerModelId\":\"deepseek.v3.2\"},{\"contextWindowTokens\":163842,\"maxOutputTokens\":8000,\"provider\":\"deepinfra\",\"providerModelId\":\"deepseek-ai/DeepSeek-V3.2\"}]},{\"slug\":\"deepseek/deepseek-v4-flash\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"alibaba\",\"providerModelId\":\"deepseek-v4-flash-0731\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"DeepSeek-V4-Flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"baseten\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Flash-0731\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"deepinfra\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Flash-0731\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":393216,\"provider\":\"novita\",\"providerModelId\":\"deepseek/deepseek-v4-flash-0731\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"wafer\",\"providerModelId\":\"DeepSeek-V4-Flash-0731-Fast\"}]},{\"slug\":\"deepseek/deepseek-v4-flash-0731\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"alibaba\",\"providerModelId\":\"deepseek-v4-flash-0731\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"baseten\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Flash-0731\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"deepinfra\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Flash-0731\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"digitalocean\",\"providerModelId\":\"deepseek-v4-flash-0731\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"morph\",\"providerModelId\":\"morph-dsv4flash-0731\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":393216,\"provider\":\"novita\",\"providerModelId\":\"deepseek/deepseek-v4-flash-0731\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"parasail\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"relace\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Flash-0731\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"runware\",\"providerModelId\":\"deepseek:v4@flash-vercel\"},{\"contextWindowTokens\":1024000,\"maxOutputTokens\":384000,\"provider\":\"streamlake\",\"providerModelId\":\"DeepSeek-V4-Flash-0731\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"wafer\",\"providerModelId\":\"DeepSeek-V4-Flash-0731-Fast\"}]},{\"slug\":\"deepseek/deepseek-v4-flash-vision-exp\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"deepinfra\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Flash-Vision-Exp\"}]},{\"slug\":\"deepseek/deepseek-v4-pro\",\"providers\":[{\"contextWindowTokens\":1048600,\"maxOutputTokens\":384000,\"provider\":\"alibaba\",\"providerModelId\":\"deepseek-v4-pro-0813\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"DeepSeek-V4-Pro\"},{\"contextWindowTokens\":1048600,\"maxOutputTokens\":1048600,\"provider\":\"baseten\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Pro-0813\"},{\"contextWindowTokens\":65536,\"maxOutputTokens\":65536,\"provider\":\"deepinfra\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Pro\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"deepseek\",\"providerModelId\":\"deepseek-v4-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":393216,\"provider\":\"novita\",\"providerModelId\":\"deepseek/deepseek-v4-pro\"}]},{\"slug\":\"deepseek/deepseek-v4-pro-0813\",\"providers\":[{\"contextWindowTokens\":1048600,\"maxOutputTokens\":384000,\"provider\":\"alibaba\",\"providerModelId\":\"deepseek-v4-pro-0813\"},{\"contextWindowTokens\":1048600,\"maxOutputTokens\":1048600,\"provider\":\"baseten\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Pro-0813\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"deepinfra\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Pro-0813\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"deepseek\",\"providerModelId\":\"deepseek-v4-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"digitalocean\",\"providerModelId\":\"deepseek-v4-pro-0813\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"novita\",\"providerModelId\":\"deepseek/deepseek-v4-pro-0813\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"parasail\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4-Pro-0813\"},{\"contextWindowTokens\":1024000,\"maxOutputTokens\":384000,\"provider\":\"streamlake\",\"providerModelId\":\"DeepSeek-V4-Pro-0813\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"tencent\",\"providerModelId\":\"deepseek-v4-pro-0813\"}]},{\"slug\":\"deepseek/deepseek-v4.1-flash\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"alibaba\",\"providerModelId\":\"deepseek-v4.1-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":32768,\"provider\":\"baseten\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"deepinfra\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"deepseek\",\"providerModelId\":\"deepseek-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"digitalocean\",\"providerModelId\":\"deepseek-v4.1-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/deepseek-v4p1-flash\"},{\"contextWindowTokens\":1040000,\"maxOutputTokens\":384000,\"provider\":\"inference-net\",\"providerModelId\":\"deepseek-v4.1-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"modal\",\"providerModelId\":\"vercelaigateway--ep-deepseek-v4-1-flash-server.us-west.modal.direct\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"morph\",\"providerModelId\":\"morph-dsv41flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":393216,\"provider\":\"novita\",\"providerModelId\":\"deepseek/deepseek-v4.1-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"parasail\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"pareto\",\"providerModelId\":\"deepseek/deepseek-v4.1-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"particle\",\"providerModelId\":\"deepseek-ai/deepseek-v41-flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"relace\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"runinfra\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"runware\",\"providerModelId\":\"deepseek:v4.1@flash-vercel\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"tencent\",\"providerModelId\":\"deepseek-v4.1-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"togetherai\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"vertex\",\"providerModelId\":\"deepseek-ai/deepseek-v4.1-flash-maas\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"wafer\",\"providerModelId\":\"DeepSeek-V4.1-Flash\"}]},{\"slug\":\"deepseek/deepseek-v4.1-flash-1017\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":393216,\"provider\":\"alibaba\",\"providerModelId\":\"deepseek-v4.1-flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":262144,\"provider\":\"baseten\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"boundless\",\"providerModelId\":\"deepseek/deepseek-v4.1-flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"deepinfra\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash-1017\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"deepseek\",\"providerModelId\":\"deepseek-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"digitalocean\",\"providerModelId\":\"deepseek-v4.1-flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/deepseek-v4p1-flash-1017\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":131072,\"provider\":\"inference-net\",\"providerModelId\":\"deepseek-v4.1-flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":128000,\"provider\":\"mistral\",\"providerModelId\":\"deepseek-v4-1-flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"morph\",\"providerModelId\":\"morph-dsv41flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"nebius\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":393216,\"provider\":\"novita\",\"providerModelId\":\"deepseek/deepseek-v4.1-flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"parasail\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash-1017\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"pareto\",\"providerModelId\":\"deepseek/deepseek-v4.1-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"particle\",\"providerModelId\":\"deepseek-ai/deepseek-v41-flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"relace\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"runinfra\",\"providerModelId\":\"deepseek-v4-1-flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"runware\",\"providerModelId\":\"deepseek:v4.1@flash-1017-vercel\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":384000,\"provider\":\"sail-research\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash-1017\"},{\"contextWindowTokens\":1024000,\"maxOutputTokens\":384000,\"provider\":\"streamlake\",\"providerModelId\":\"DeepSeek-V4.1-Flash-1017\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":384000,\"provider\":\"subconscious\",\"providerModelId\":\"subconscious/deepseek-v4.1-flash-marathon\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":64000,\"provider\":\"telnyx\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"togetherai\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash-1017\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"vertex\",\"providerModelId\":\"deepseek-ai/deepseek-v4.1-flash-1017-maas\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"wafer\",\"providerModelId\":\"DeepSeek-V4.1-Flash-1017\"}]},{\"slug\":\"deepseek/deepseek-v4.1-flash-1017-fast\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":262144,\"provider\":\"baseten\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash-1017-Fast\"}]},{\"slug\":\"deepseek/deepseek-v4.1-flash-1017-ultrafast\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/routers/deepseek-v4p1-flash-1017-ultrafast\"}]},{\"slug\":\"deepseek/deepseek-v4.1-flash-fast\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":32768,\"provider\":\"baseten\",\"providerModelId\":\"deepseek-ai/DeepSeek-V4.1-Flash-Fast\"}]},{\"slug\":\"elorian/glimpse\",\"providers\":[{\"contextWindowTokens\":220000,\"maxOutputTokens\":4096,\"provider\":\"elorian\",\"providerModelId\":\"elorian-1-agent\"}]},{\"slug\":\"fireworks/ember-1\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/ember-1\"}]},{\"slug\":\"google/gemini-2.5-flash\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":65535,\"provider\":\"vertex\",\"providerModelId\":\"gemini-2.5-flash\"}]},{\"slug\":\"google/gemini-2.5-flash-image\",\"providers\":[{\"contextWindowTokens\":32768,\"maxOutputTokens\":32768,\"provider\":\"google\",\"providerModelId\":\"gemini-2.5-flash-image\"},{\"contextWindowTokens\":32768,\"maxOutputTokens\":65535,\"provider\":\"vertex\",\"providerModelId\":\"gemini-2.5-flash-image\"}]},{\"slug\":\"google/gemini-2.5-flash-lite\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":65535,\"provider\":\"google\",\"providerModelId\":\"gemini-2.5-flash-lite\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":65535,\"provider\":\"vertex\",\"providerModelId\":\"gemini-2.5-flash-lite\"}]},{\"slug\":\"google/gemini-2.5-pro\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":65535,\"provider\":\"vertex\",\"providerModelId\":\"gemini-2.5-pro\"}]},{\"slug\":\"google/gemini-3-flash\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"google\",\"providerModelId\":\"gemini-3-flash-preview\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":65000,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3-flash-preview\"}]},{\"slug\":\"google/gemini-3-pro-image\",\"providers\":[{\"contextWindowTokens\":65536,\"maxOutputTokens\":32768,\"provider\":\"google\",\"providerModelId\":\"gemini-3-pro-image\"},{\"contextWindowTokens\":65536,\"maxOutputTokens\":32768,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3-pro-image\"}]},{\"slug\":\"google/gemini-3.1-flash-image\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":32768,\"provider\":\"google\",\"providerModelId\":\"gemini-3.1-flash-image\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":32768,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3.1-flash-image\"}]},{\"slug\":\"google/gemini-3.1-flash-lite\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":65000,\"provider\":\"google\",\"providerModelId\":\"gemini-3.1-flash-lite\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":65000,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3.1-flash-lite\"}]},{\"slug\":\"google/gemini-3.1-flash-lite-image\",\"providers\":[{\"contextWindowTokens\":65536,\"maxOutputTokens\":4096,\"provider\":\"google\",\"providerModelId\":\"gemini-3.1-flash-lite-image\"},{\"contextWindowTokens\":65536,\"maxOutputTokens\":4096,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3.1-flash-lite-image\"}]},{\"slug\":\"google/gemini-3.1-pro-preview\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"google\",\"providerModelId\":\"gemini-3.1-pro-preview-customtools\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3.1-pro-preview\"}]},{\"slug\":\"google/gemini-3.5-flash\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3.5-flash\"}]},{\"slug\":\"google/gemini-3.5-flash-lite\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":65000,\"provider\":\"google\",\"providerModelId\":\"gemini-3.5-flash-lite\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":65000,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3.5-flash-lite\"}]},{\"slug\":\"google/gemini-3.6-flash\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"google\",\"providerModelId\":\"gemini-3.6-flash\"}]},{\"slug\":\"google/gemini-3.7-flash\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":65535,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3.7-flash\"}]},{\"slug\":\"google/gemini-3.8-flash\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":65535,\"provider\":\"google\",\"providerModelId\":\"gemini-3.8-flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":65535,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3.8-flash\"}]},{\"slug\":\"google/gemini-3.8-flash-lite-tts\",\"providers\":[{\"contextWindowTokens\":8192,\"maxOutputTokens\":16384,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3.8-flash-lite-tts\"}]},{\"slug\":\"google/gemini-3.8-flash-tts\",\"providers\":[{\"contextWindowTokens\":8192,\"maxOutputTokens\":16384,\"provider\":\"vertex\",\"providerModelId\":\"gemini-3.8-flash-tts\"}]},{\"slug\":\"google/gemini-4-argon\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"google\",\"providerModelId\":\"gemini-4-argon\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"vertex\",\"providerModelId\":\"gemini-4-argon\"}]},{\"slug\":\"google/gemini-4-carbon\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"google\",\"providerModelId\":\"gemini-4-carbon\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"vertex\",\"providerModelId\":\"gemini-4-carbon\"}]},{\"slug\":\"google/gemini-4-hydrogen\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"google\",\"providerModelId\":\"gemini-4-hydrogen\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"vertex\",\"providerModelId\":\"gemini-4-hydrogen\"}]},{\"slug\":\"google/gemini-4-neon\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"google\",\"providerModelId\":\"gemini-4-neon\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"vertex\",\"providerModelId\":\"gemini-4-neon\"}]},{\"slug\":\"google/gemini-4-neon-fast\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"google\",\"providerModelId\":\"gemini-4-neon\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"vertex\",\"providerModelId\":\"gemini-4-neon\"}]},{\"slug\":\"google/gemini-decision-1\",\"providers\":[{\"contextWindowTokens\":262144,\"provider\":\"google\",\"providerModelId\":\"gemini-decision-1\"}]},{\"slug\":\"google/gemini-nano-banana-2.1\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":32768,\"provider\":\"google\",\"providerModelId\":\"gemini-nano-banana-2.1\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":32768,\"provider\":\"vertex\",\"providerModelId\":\"gemini-nano-banana-2.1\"}]},{\"slug\":\"google/gemini-nano-banana-3\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":65536,\"provider\":\"google\",\"providerModelId\":\"gemini-nano-banana-3\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":65536,\"provider\":\"vertex\",\"providerModelId\":\"gemini-nano-banana-3\"}]},{\"slug\":\"google/gemini-omni-1.2-flash\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":57920,\"provider\":\"google\",\"providerModelId\":\"gemini-omni-1.2-flash\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":260640,\"provider\":\"vertex\",\"providerModelId\":\"gemini-omni-1.2-flash\"}]},{\"slug\":\"google/gemini-omni-flash-preview\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":57920,\"provider\":\"vertex\",\"providerModelId\":\"gemini-omni-flash-preview\"}]},{\"slug\":\"google/gemma-4-26b-a4b-it\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"google/gemma-4-26b-a4b-it\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":131072,\"provider\":\"parasail\",\"providerModelId\":\"google/gemma-4-26B-A4B-it\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":131072,\"provider\":\"vertex\",\"providerModelId\":\"google/gemma-4-26b-a4b-it-maas\"}]},{\"slug\":\"google/gemma-4-31b-it\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":131072,\"provider\":\"friendli\",\"providerModelId\":\"google/gemma-4-31B-it\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"google/gemma-4-31b-it\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":131072,\"provider\":\"parasail\",\"providerModelId\":\"google/gemma-4-31B-it\"}]},{\"slug\":\"heygen/heygen-decision-1\",\"providers\":[{\"contextWindowTokens\":131072,\"provider\":\"heygen\",\"providerModelId\":\"heygen-decision-1\"}]},{\"slug\":\"heygen/heygen-decision-1-turbo\",\"providers\":[{\"contextWindowTokens\":262144,\"provider\":\"heygen\",\"providerModelId\":\"heygen-decision-1-turbo\"}]},{\"slug\":\"humansand/ampersand-v0.1\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":32768,\"provider\":\"humansand\",\"providerModelId\":\"ampersand-v0.1\"}]},{\"slug\":\"inception/mercury-3\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"inception\",\"providerModelId\":\"mercury-3\"}]},{\"slug\":\"inclusionai/ling-3.0-flash\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":32000,\"provider\":\"novita\",\"providerModelId\":\"inclusionai/ling-3.0-flash\"}]},{\"slug\":\"inclusionai/ling-3.0-flash-fin\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":32000,\"provider\":\"novita\",\"providerModelId\":\"inclusionai/ling-3.0-flash-fin\"}]},{\"slug\":\"inclusionai/ling-3.0-flash-sante\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":32000,\"provider\":\"novita\",\"providerModelId\":\"inclusionai/ling-3.0-flash-sante\"}]},{\"slug\":\"inclusionai/ling-3.0-flash-vl\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":32000,\"provider\":\"novita\",\"providerModelId\":\"inclusionai/ling-3.0-flash-vl\"}]},{\"slug\":\"inclusionai/ling-3.1-flash\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":32768,\"provider\":\"novita\",\"providerModelId\":\"inclusionai/ling-3.1-flash\"}]},{\"slug\":\"inclusionai/ling-3.1-flash-1019\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":262144,\"provider\":\"novita\",\"providerModelId\":\"inclusionai/ling-3.1-flash-1019\"}]},{\"slug\":\"inference-net/schematron-v2-small\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":4096,\"provider\":\"inference-net\",\"providerModelId\":\"inference-net/schematron-v2-small\"}]},{\"slug\":\"inference-net/schematron-v2-turbo\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8192,\"provider\":\"inference-net\",\"providerModelId\":\"inference-net/schematron-v2-turbo\"}]},{\"slug\":\"interfaze/interfaze-beta\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":32000,\"provider\":\"interfaze\",\"providerModelId\":\"interfaze-beta\"}]},{\"slug\":\"liquid/d1.2\",\"providers\":[{\"contextWindowTokens\":65536,\"provider\":\"liquid\",\"providerModelId\":\"d1.2\"}]},{\"slug\":\"liquid/d1.2-ultra\",\"providers\":[{\"contextWindowTokens\":65536,\"provider\":\"liquid\",\"providerModelId\":\"d1.2-ultra\"}]},{\"slug\":\"liquid/d1.3-ultra\",\"providers\":[{\"contextWindowTokens\":65536,\"provider\":\"liquid\",\"providerModelId\":\"d1.3-ultra\"}]},{\"slug\":\"liquid/lfm2.5-24b-a2b\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8200,\"provider\":\"liquid\",\"providerModelId\":\"LiquidAI/LFM2.5-24B-A2B\"}]},{\"slug\":\"meituan/longcat-2.5\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"meituan\",\"providerModelId\":\"LongCat-2.5\"}]},{\"slug\":\"meta/llama-3.1-70b\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"us.meta.llama3-1-70b-instruct-v1:0\"}]},{\"slug\":\"meta/llama-3.1-8b\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"us.meta.llama3-1-8b-instruct-v1:0\"},{\"contextWindowTokens\":16384,\"maxOutputTokens\":16384,\"provider\":\"novita\",\"providerModelId\":\"meta-llama/llama-3.1-8b-instruct\"}]},{\"slug\":\"meta/llama-3.3-70b\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"us.meta.llama3-3-70b-instruct-v1:0\"}]},{\"slug\":\"meta/llama-4-maverick\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"us.meta.llama4-maverick-17b-instruct-v1:0\"}]},{\"slug\":\"meta/llama-4-scout\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"us.meta.llama4-scout-17b-instruct-v1:0\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":8192,\"provider\":\"deepinfra\",\"providerModelId\":\"meta-llama/Llama-4-Scout-17B-16E-Instruct\"}]},{\"slug\":\"meta/llama-guard-4-12b\",\"providers\":[{\"contextWindowTokens\":163840,\"maxOutputTokens\":163840,\"provider\":\"deepinfra\",\"providerModelId\":\"meta-llama/Llama-Guard-4-12B\"}]},{\"slug\":\"meta/muse-ember\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"meta\",\"providerModelId\":\"muse-ember-1.0\"}]},{\"slug\":\"meta/muse-ember-1.1\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"meta\",\"providerModelId\":\"muse-ember-1.1\"}]},{\"slug\":\"meta/muse-glimmer-30b\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":131072,\"provider\":\"togetherai\",\"providerModelId\":\"meta-models/Muse-Glimmer-30B\"}]},{\"slug\":\"meta/muse-spark-1.1\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"meta\",\"providerModelId\":\"muse-spark-1.1\"}]},{\"slug\":\"meta/muse-spark-1.2\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"meta\",\"providerModelId\":\"muse-spark-1.2\"}]},{\"slug\":\"meta/muse-spark-1.2-contributor\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"meta\",\"providerModelId\":\"muse-spark-1.2-contributor\"}]},{\"slug\":\"meta/muse-spark-1.3\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"meta\",\"providerModelId\":\"muse-spark-1.3\"}]},{\"slug\":\"meta/muse-spark-1.3-contributor\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"meta\",\"providerModelId\":\"muse-spark-1.3-contributor\"}]},{\"slug\":\"meta/muse-spark-open\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"baseten\",\"providerModelId\":\"meta-models/muse-spark-open\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/muse-spark-open\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"modal\",\"providerModelId\":\"vercelaigateway--ep-muse-spark-open-816b-a42b-server.us-west.modal.direct\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"nebius\",\"providerModelId\":\"meta-models/muse-spark-open\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"togetherai\",\"providerModelId\":\"meta-models/Muse-Spark-Open-816B-A42B\"}]},{\"slug\":\"meta/muse-wonder-1.0\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"meta\",\"providerModelId\":\"muse-wonder-1.0\"}]},{\"slug\":\"microsoft/microsoft-decision-1\",\"providers\":[{\"contextWindowTokens\":32768,\"provider\":\"azure\",\"providerModelId\":\"Decision-1\"}]},{\"slug\":\"minimax/minimax-m2.1\",\"providers\":[{\"contextWindowTokens\":204800,\"maxOutputTokens\":131072,\"provider\":\"bedrock\",\"providerModelId\":\"minimax.minimax-m2.1\"}]},{\"slug\":\"minimax/minimax-m2.5\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"minimax.minimax-m2.5\"}]},{\"slug\":\"minimax/minimax-m2.7\",\"providers\":[{\"contextWindowTokens\":204800,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"minimax/minimax-m2.7\"}]},{\"slug\":\"minimax/minimax-m3\",\"providers\":[{\"contextWindowTokens\":512000,\"maxOutputTokens\":512000,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/minimax-m3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"minimax\",\"providerModelId\":\"MiniMax-M3\"},{\"contextWindowTokens\":1049000,\"maxOutputTokens\":1049000,\"provider\":\"nebius\",\"providerModelId\":\"MiniMaxAI/MiniMax-M3\"}]},{\"slug\":\"minimax/minimax-m3.1-flash\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"digitalocean\",\"providerModelId\":\"minimax-m3.1-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/minimax-m3p1-flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":524288,\"provider\":\"inference-net\",\"providerModelId\":\"minimax-m3.1-flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":524288,\"provider\":\"minimax\",\"providerModelId\":\"MiniMax-M3.1-Flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"nebius\",\"providerModelId\":\"MiniMaxAI/MiniMax-M3.1-Flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":524288,\"provider\":\"novita\",\"providerModelId\":\"minimax/minimax-m3.1-flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":524288,\"provider\":\"parasail\",\"providerModelId\":\"MiniMaxAI/MiniMax-M3.1-Flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"togetherai\",\"providerModelId\":\"MiniMaxAI/MiniMax-M3.1-Flash\"}]},{\"slug\":\"minimax/minimax-m4\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":262144,\"provider\":\"minimax\",\"providerModelId\":\"MiniMax-M4\"}]},{\"slug\":\"mistral/codestral\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":4000,\"provider\":\"mistral\",\"providerModelId\":\"codestral-latest\"}]},{\"slug\":\"mistral/ministral-14b\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":256000,\"provider\":\"mistral\",\"providerModelId\":\"ministral-14b-latest\"}]},{\"slug\":\"mistral/ministral-3b\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":4000,\"provider\":\"mistral\",\"providerModelId\":\"ministral-3b-latest\"}]},{\"slug\":\"mistral/ministral-8b\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":4000,\"provider\":\"mistral\",\"providerModelId\":\"ministral-8b-latest\"}]},{\"slug\":\"mistral/mistral-large-3\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":256000,\"provider\":\"mistral\",\"providerModelId\":\"mistral-large-latest\"}]},{\"slug\":\"mistral/mistral-large-4\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":262144,\"provider\":\"mistral\",\"providerModelId\":\"mistral-large-4\"}]},{\"slug\":\"mistral/mistral-medium-3.5\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":256000,\"provider\":\"mistral\",\"providerModelId\":\"mistral-medium-3-5\"}]},{\"slug\":\"mistral/mistral-nemo\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":131072,\"provider\":\"deepinfra\",\"providerModelId\":\"mistralai/Mistral-Nemo-Instruct-2407\"}]},{\"slug\":\"mistral/mistral-small\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":4000,\"provider\":\"mistral\",\"providerModelId\":\"mistral-small-latest\"}]},{\"slug\":\"mistral/voxtral-mini-transcribe-3\",\"providers\":[{\"contextWindowTokens\":65536,\"provider\":\"mistral\",\"providerModelId\":\"voxtral-mini-transcribe-3-0\"}]},{\"slug\":\"mistral/voxtral-mini-tts-3\",\"providers\":[{\"contextWindowTokens\":4096,\"provider\":\"mistral\",\"providerModelId\":\"voxtral-mini-tts-3-0\"}]},{\"slug\":\"mistral/voxtral-small-transcribe-3\",\"providers\":[{\"contextWindowTokens\":65536,\"provider\":\"mistral\",\"providerModelId\":\"voxtral-small-transcribe-3-0\"}]},{\"slug\":\"mixedbread/toast-1\",\"providers\":[{\"contextWindowTokens\":131000,\"maxOutputTokens\":4000,\"provider\":\"mixedbread\",\"providerModelId\":\"toast-1\"}]},{\"slug\":\"modaic/mo\",\"providers\":[{\"contextWindowTokens\":262144,\"provider\":\"modaic\",\"providerModelId\":\"mo-latest\"}]},{\"slug\":\"moonshotai/kimi-k2\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"moonshotai/kimi-k2-instruct\"}]},{\"slug\":\"moonshotai/kimi-k2.5\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":256000,\"provider\":\"bedrock\",\"providerModelId\":\"moonshotai.kimi-k2.5\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"novita\",\"providerModelId\":\"moonshotai/kimi-k2.5\"}]},{\"slug\":\"moonshotai/kimi-k2.6\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"digitalocean\",\"providerModelId\":\"kimi-k2.6\"},{\"contextWindowTokens\":262000,\"maxOutputTokens\":262000,\"provider\":\"moonshotai\",\"providerModelId\":\"kimi-k2.6\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"novita\",\"providerModelId\":\"moonshotai/kimi-k2.6\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":262000,\"provider\":\"parasail\",\"providerModelId\":\"moonshotai/Kimi-K2.6\"}]},{\"slug\":\"moonshotai/kimi-k2.7-code\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":32768,\"provider\":\"moonshotai\",\"providerModelId\":\"kimi-k2.7-code\"}]},{\"slug\":\"moonshotai/kimi-k2.7-code-highspeed\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":32768,\"provider\":\"moonshotai\",\"providerModelId\":\"kimi-k2.7-code-highspeed\"}]},{\"slug\":\"moonshotai/kimi-k3\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"alibaba\",\"providerModelId\":\"kimi-k3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"baseten\",\"providerModelId\":\"moonshotai/Kimi-K3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"bedrock\",\"providerModelId\":\"global.moonshotai.kimi-k3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"deepinfra\",\"providerModelId\":\"moonshotai/Kimi-K3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"digitalocean\",\"providerModelId\":\"kimi-k3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/kimi-k3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"inference-net\",\"providerModelId\":\"moonshotai/kimi-k3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"modal\",\"providerModelId\":\"vercelaigateway--ep-kimi-k3-server.us-west.modal.direct\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"moonshotai\",\"providerModelId\":\"kimi-k3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"morph\",\"providerModelId\":\"morph-kimik3\"},{\"contextWindowTokens\":1024000,\"maxOutputTokens\":131072,\"provider\":\"nebius\",\"providerModelId\":\"moonshotai/Kimi-K3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"parasail\",\"providerModelId\":\"parasail-kimi-k3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"relace\",\"providerModelId\":\"moonshotai/kimi-k3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"runware\",\"providerModelId\":\"moonshotai:kimi@k3-vercel\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"togetherai\",\"providerModelId\":\"moonshotai/Kimi-K3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"wafer\",\"providerModelId\":\"kimi-k3\"}]},{\"slug\":\"moonshotai/kimi-k3-fast\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/routers/kimi-k3-fast\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"morph\",\"providerModelId\":\"morph-kimik3-fast\"}]},{\"slug\":\"moonshotai/kimi-k3.1-pro\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"alibaba\",\"providerModelId\":\"kimi-k3.1-pro\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":262144,\"provider\":\"baseten\",\"providerModelId\":\"moonshotai/Kimi-K3.1-Pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"boundless\",\"providerModelId\":\"moonshotai/kimi-k3.1-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"deepinfra\",\"providerModelId\":\"moonshotai/Kimi-K3.1-Pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":132000,\"provider\":\"digitalocean\",\"providerModelId\":\"kimi-k3.1-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/kimi-k3p1-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"inference-net\",\"providerModelId\":\"moonshotai/kimi-k3.1-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"modal\",\"providerModelId\":\"vercelaigateway--ep-kimi-k3-1-pro-server.us-west.modal.direct\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"moonshotai\",\"providerModelId\":\"kimi-k3.1-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"morph\",\"providerModelId\":\"morph-kimik31\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"nebius\",\"providerModelId\":\"moonshotai/Kimi-K3.1-Pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"parasail\",\"providerModelId\":\"moonshotai/Kimi-K3.1-Pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"pareto\",\"providerModelId\":\"moonshotai/kimi-k3.1-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"particle\",\"providerModelId\":\"moonshotai/kimi-k3.1-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"relace\",\"providerModelId\":\"moonshotai/kimi-k3.1-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"runware\",\"providerModelId\":\"moonshotai:kimi@k3.1-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"togetherai\",\"providerModelId\":\"moonshotai/Kimi-K3.1-Pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"wafer\",\"providerModelId\":\"Kimi-K3.1-Pro\"}]},{\"slug\":\"moonshotai/kimi-k3.1-pro-highspeed\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"alibaba\",\"providerModelId\":\"kimi-k3.1-pro-prime\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"bedrock\",\"providerModelId\":\"global.moonshotai.kimi-k3.1\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/routers/kimi-k3p1-pro-ultrafast\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"moonshotai\",\"providerModelId\":\"kimi-k3.1-pro-highspeed\"}]},{\"slug\":\"morph/morph-v3-fast\",\"providers\":[{\"contextWindowTokens\":81920,\"maxOutputTokens\":16384,\"provider\":\"morph\",\"providerModelId\":\"morph-v3-fast\"}]},{\"slug\":\"morph/morph-v3-large\",\"providers\":[{\"contextWindowTokens\":81920,\"maxOutputTokens\":16384,\"provider\":\"morph\",\"providerModelId\":\"morph-v3-large\"}]},{\"slug\":\"nace-ai/drex-max-v1.2\",\"providers\":[{\"contextWindowTokens\":262144,\"provider\":\"nace-ai\",\"providerModelId\":\"drex-max-v1.2\"}]},{\"slug\":\"nvidia/nemotron-3-super-120b-a12b\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":32000,\"provider\":\"bedrock\",\"providerModelId\":\"nvidia.nemotron-super-3-120b\"}]},{\"slug\":\"nvidia/nemotron-3-ultra-550b-a55b\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":65000,\"provider\":\"baseten\",\"providerModelId\":\"nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":65000,\"provider\":\"deepinfra\",\"providerModelId\":\"nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B\"}]},{\"slug\":\"nvidia/nemotron-3.5-lightning\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":131072,\"provider\":\"deepinfra\",\"providerModelId\":\"nvidia/NVIDIA-Nemotron-3.5-Lightning\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":131072,\"provider\":\"runinfra\",\"providerModelId\":\"nemotron-3-5-lightning-30b\"}]},{\"slug\":\"nvidia/nemotron-3.5-lightning-free\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":65000,\"provider\":\"nvidia\",\"providerModelId\":\"private/nemotron-3.5-lightning-30b-a3b\"}]},{\"slug\":\"nvidia/nemotron-3.5-super-vl\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"baseten\",\"providerModelId\":\"nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"deepinfra\",\"providerModelId\":\"nvidia/NVIDIA-Nemotron-3.5-Super-VL\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"togetherai\",\"providerModelId\":\"nvidia/NVIDIA-Nemotron-3.5-Super-VL\"}]},{\"slug\":\"nvidia/nemotron-nano-12b-v2-vl\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":131072,\"provider\":\"bedrock\",\"providerModelId\":\"nvidia.nemotron-nano-12b-v2\"}]},{\"slug\":\"nvidia/nemotron-nano-9b-v2\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":131072,\"provider\":\"bedrock\",\"providerModelId\":\"nvidia.nemotron-nano-9b-v2\"}]},{\"slug\":\"openai/gpt-4.1\",\"providers\":[{\"contextWindowTokens\":1047576,\"maxOutputTokens\":32768,\"provider\":\"azure\",\"providerModelId\":\"gpt-4.1\"},{\"contextWindowTokens\":1047576,\"maxOutputTokens\":32768,\"provider\":\"openai\",\"providerModelId\":\"gpt-4.1\"}]},{\"slug\":\"openai/gpt-4.1-fast\",\"providers\":[{\"contextWindowTokens\":1047576,\"maxOutputTokens\":32768,\"provider\":\"openai\",\"providerModelId\":\"gpt-4.1\"}]},{\"slug\":\"openai/gpt-4.1-mini\",\"providers\":[{\"contextWindowTokens\":1047576,\"maxOutputTokens\":32768,\"provider\":\"azure\",\"providerModelId\":\"gpt-4.1-mini\"},{\"contextWindowTokens\":1047576,\"maxOutputTokens\":32768,\"provider\":\"openai\",\"providerModelId\":\"gpt-4.1-mini\"}]},{\"slug\":\"openai/gpt-4.1-mini-fast\",\"providers\":[{\"contextWindowTokens\":1047576,\"maxOutputTokens\":32768,\"provider\":\"openai\",\"providerModelId\":\"gpt-4.1-mini\"}]},{\"slug\":\"openai/gpt-4.1-nano\",\"providers\":[{\"contextWindowTokens\":1047576,\"maxOutputTokens\":32768,\"provider\":\"azure\",\"providerModelId\":\"gpt-4.1-nano\"}]},{\"slug\":\"openai/gpt-4o\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":16384,\"provider\":\"azure\",\"providerModelId\":\"gpt-4o\"},{\"contextWindowTokens\":128000,\"maxOutputTokens\":16384,\"provider\":\"openai\",\"providerModelId\":\"gpt-4o\"}]},{\"slug\":\"openai/gpt-4o-fast\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":16384,\"provider\":\"openai\",\"providerModelId\":\"gpt-4o\"}]},{\"slug\":\"openai/gpt-4o-mini\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":16384,\"provider\":\"azure\",\"providerModelId\":\"gpt-4o-mini\"},{\"contextWindowTokens\":128000,\"maxOutputTokens\":16384,\"provider\":\"openai\",\"providerModelId\":\"gpt-4o-mini\"}]},{\"slug\":\"openai/gpt-4o-mini-fast\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":16384,\"provider\":\"openai\",\"providerModelId\":\"gpt-4o-mini\"}]},{\"slug\":\"openai/gpt-5\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5\"}]},{\"slug\":\"openai/gpt-5-codex\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5-codex\"}]},{\"slug\":\"openai/gpt-5-mini\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5-mini\"}]},{\"slug\":\"openai/gpt-5-nano\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5-nano\"}]},{\"slug\":\"openai/gpt-5.1-codex\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.1-codex\"}]},{\"slug\":\"openai/gpt-5.1-codex-max\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.1-codex-max\"}]},{\"slug\":\"openai/gpt-5.1-codex-mini\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.1-codex-mini\"}]},{\"slug\":\"openai/gpt-5.1-thinking\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.1\"},{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.1\"}]},{\"slug\":\"openai/gpt-5.1-thinking-fast\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.1\"}]},{\"slug\":\"openai/gpt-5.2\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.2\"},{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.2\"}]},{\"slug\":\"openai/gpt-5.2-fast\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.2\"}]},{\"slug\":\"openai/gpt-5.2-codex\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.2-codex\"}]},{\"slug\":\"openai/gpt-5.2-pro\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.2-pro\"}]},{\"slug\":\"openai/gpt-5.3-codex\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.3-codex\"},{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.3-codex\"}]},{\"slug\":\"openai/gpt-5.3-codex-fast\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.3-codex\"}]},{\"slug\":\"openai/gpt-5.4\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.4\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.4\"}]},{\"slug\":\"openai/gpt-5.4-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.4\"}]},{\"slug\":\"openai/gpt-5.4-mini\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.4-mini\"},{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.4-mini\"}]},{\"slug\":\"openai/gpt-5.4-mini-fast\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.4-mini\"}]},{\"slug\":\"openai/gpt-5.4-nano\",\"providers\":[{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.4-nano\"},{\"contextWindowTokens\":400000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.4-nano\"}]},{\"slug\":\"openai/gpt-5.4-pro\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.4-pro\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.4-pro\"}]},{\"slug\":\"openai/gpt-5.5\",\"providers\":[{\"contextWindowTokens\":272000,\"maxOutputTokens\":272000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.5\"},{\"contextWindowTokens\":272000,\"maxOutputTokens\":272000,\"provider\":\"bedrock\",\"providerModelId\":\"openai.gpt-5.5\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.5\"}]},{\"slug\":\"openai/gpt-5.5-fast\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.5\"}]},{\"slug\":\"openai/gpt-5.5-pro\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.5-pro\"}]},{\"slug\":\"openai/gpt-5.6-luna\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.6-luna\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.openai.gpt-5.6-luna\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.6-luna\"}]},{\"slug\":\"openai/gpt-5.6-luna-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.6-luna\"}]},{\"slug\":\"openai/gpt-5.6-sol\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.6-sol\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.openai.gpt-5.6-sol\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.6-sol\"}]},{\"slug\":\"openai/gpt-5.6-sol-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.6-sol\"}]},{\"slug\":\"openai/gpt-5.6-terra\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-5.6-terra\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.openai.gpt-5.6-terra\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.6-terra\"}]},{\"slug\":\"openai/gpt-5.6-terra-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-5.6-terra\"}]},{\"slug\":\"openai/gpt-6-astra\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-6-astra\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.openai.gpt-6-astra\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6-astra\"}]},{\"slug\":\"openai/gpt-6-astra-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6-astra\"}]},{\"slug\":\"openai/gpt-6-luna\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-6-luna\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.openai.gpt-6-luna\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6-luna\"}]},{\"slug\":\"openai/gpt-6-luna-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6-luna\"}]},{\"slug\":\"openai/gpt-6-luna-decisions\",\"providers\":[{\"contextWindowTokens\":1050000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6-luna\"}]},{\"slug\":\"openai/gpt-6-sol\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-6-sol\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.openai.gpt-6-sol\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6-sol\"}]},{\"slug\":\"openai/gpt-6-sol-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6-sol\"}]},{\"slug\":\"openai/gpt-6.1-sol\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-6.1-sol\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.openai.gpt-6.1-sol\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6.1-sol\"}]},{\"slug\":\"openai/gpt-6.1-sol-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6.1-sol\"}]},{\"slug\":\"openai/gpt-6.1-terra\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-6.1-terra\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.openai.gpt-6.1-terra\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6.1-terra\"}]},{\"slug\":\"openai/gpt-6.1-terra-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6.1-terra\"}]},{\"slug\":\"openai/gpt-6.2-astra\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-6.2-astra\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.openai.gpt-6.2-astra\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6.2-astra\"}]},{\"slug\":\"openai/gpt-6.2-astra-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6.2-astra\"}]},{\"slug\":\"openai/gpt-6.2-sol\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"azure\",\"providerModelId\":\"gpt-6.2-sol\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.openai.gpt-6.2-sol\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6.2-sol\"}]},{\"slug\":\"openai/gpt-6.2-sol-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6.2-sol\"}]},{\"slug\":\"openai/gpt-6.3-astra\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.openai.gpt-6.3-astra\"},{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6.3-astra\"}]},{\"slug\":\"openai/gpt-6.3-astra-fast\",\"providers\":[{\"contextWindowTokens\":1050000,\"maxOutputTokens\":128000,\"provider\":\"openai\",\"providerModelId\":\"gpt-6.3-astra\"}]},{\"slug\":\"openai/gpt-oss-120b\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":131072,\"provider\":\"baseten\",\"providerModelId\":\"openai/gpt-oss-120b\"},{\"contextWindowTokens\":128000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"openai.gpt-oss-120b-1:0\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":131000,\"provider\":\"cerebras\",\"providerModelId\":\"gpt-oss-120b\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":32768,\"provider\":\"groq\",\"providerModelId\":\"openai/gpt-oss-120b\"},{\"contextWindowTokens\":131000,\"maxOutputTokens\":131000,\"provider\":\"nebius\",\"providerModelId\":\"openai/gpt-oss-120b\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":131000,\"provider\":\"parasail\",\"providerModelId\":\"parasail-gpt-oss-120b\"}]},{\"slug\":\"openai/gpt-oss-20b\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":8192,\"provider\":\"bedrock\",\"providerModelId\":\"openai.gpt-oss-20b-1:0\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":8192,\"provider\":\"deepinfra\",\"providerModelId\":\"openai/gpt-oss-20b\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":32768,\"provider\":\"groq\",\"providerModelId\":\"openai/gpt-oss-20b\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":8192,\"provider\":\"parasail\",\"providerModelId\":\"openai/gpt-oss-20b\"}]},{\"slug\":\"openai/gpt-oss-safeguard-120b\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":16000,\"provider\":\"bedrock\",\"providerModelId\":\"openai.gpt-oss-safeguard-120b\"}]},{\"slug\":\"openai/gpt-oss-safeguard-20b\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":16000,\"provider\":\"bedrock\",\"providerModelId\":\"openai.gpt-oss-safeguard-20b\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":65536,\"provider\":\"groq\",\"providerModelId\":\"openai/gpt-oss-safeguard-20b\"}]},{\"slug\":\"openai/gpt-realtime-2.1\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":32000,\"provider\":\"openai\",\"providerModelId\":\"gpt-realtime-2.1\"}]},{\"slug\":\"openai/o1\",\"providers\":[{\"contextWindowTokens\":200000,\"maxOutputTokens\":100000,\"provider\":\"azure\",\"providerModelId\":\"o1\"}]},{\"slug\":\"openai/o3-mini\",\"providers\":[{\"contextWindowTokens\":200000,\"maxOutputTokens\":100000,\"provider\":\"azure\",\"providerModelId\":\"o3-mini\"}]},{\"slug\":\"openai/o4-mini\",\"providers\":[{\"contextWindowTokens\":200000,\"maxOutputTokens\":100000,\"provider\":\"azure\",\"providerModelId\":\"o4-mini\"}]},{\"slug\":\"paperinstruments/ultramarine-1-flash\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131000,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/ultramarine-1-flash-us\"}]},{\"slug\":\"parallel/parallel-decisions-fast\",\"providers\":[{\"contextWindowTokens\":32000,\"provider\":\"parallel\",\"providerModelId\":\"fast\"}]},{\"slug\":\"particle/particle-1\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"particle\",\"providerModelId\":\"particle-ai/particle-1\"}]},{\"slug\":\"perplexity/pplx-decider-flash-v1.2\",\"providers\":[{\"contextWindowTokens\":262144,\"provider\":\"perplexity\",\"providerModelId\":\"pplx-decider-flash-v1.2\"}]},{\"slug\":\"perplexity/pplx-decider-flash-v1.3\",\"providers\":[{\"contextWindowTokens\":262144,\"provider\":\"perplexity\",\"providerModelId\":\"pplx-decider-flash-v1.3\"}]},{\"slug\":\"perplexity/pplx-decider-v1.2\",\"providers\":[{\"contextWindowTokens\":262144,\"provider\":\"perplexity\",\"providerModelId\":\"pplx-decider-v1.2\"}]},{\"slug\":\"perplexity/pplx-decider-v1.3\",\"providers\":[{\"contextWindowTokens\":262144,\"provider\":\"perplexity\",\"providerModelId\":\"pplx-decider-v1.3\"}]},{\"slug\":\"perplexity/pplx-embed-v1-0.6b\",\"providers\":[{\"contextWindowTokens\":32000,\"provider\":\"perplexity\",\"providerModelId\":\"pplx-embed-v1-0.6b\"}]},{\"slug\":\"perplexity/pplx-embed-v1-4b\",\"providers\":[{\"contextWindowTokens\":32000,\"provider\":\"perplexity\",\"providerModelId\":\"pplx-embed-v1-4b\"}]},{\"slug\":\"perplexity/sonar\",\"providers\":[{\"contextWindowTokens\":127000,\"maxOutputTokens\":8000,\"provider\":\"perplexity\",\"providerModelId\":\"perplexity/sonar\"}]},{\"slug\":\"quiverai/arrow-2\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":131072,\"provider\":\"quiverai\",\"providerModelId\":\"arrow-2\"}]},{\"slug\":\"quiverai/arrow-2-telos\",\"providers\":[{\"contextWindowTokens\":131072,\"maxOutputTokens\":131072,\"provider\":\"quiverai\",\"providerModelId\":\"arrow-2-telos\"}]},{\"slug\":\"recursive/flint-v1.1\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"recursive\",\"providerModelId\":\"RecursiveSI/flint\"}]},{\"slug\":\"reflection/beam\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"baseten\",\"providerModelId\":\"reflection/Beam-1.0\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"nebius\",\"providerModelId\":\"reflection/beam\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"reflection\",\"providerModelId\":\"Beam-1.0-501B-A23B\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"togetherai\",\"providerModelId\":\"reflection/Beam-1.0-501B-A23B\"}]},{\"slug\":\"reflection/beam-contributor\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"reflection\",\"providerModelId\":\"Beam-1.0-501B-A23B-contributor\"}]},{\"slug\":\"sakana/fugu-max\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"sakana\",\"providerModelId\":\"fugu-max-v1.0\"}]},{\"slug\":\"sakana/fugu-ultra\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"sakana\",\"providerModelId\":\"fugu-ultra\"}]},{\"slug\":\"sakana/fugu-ultra-v2\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"sakana\",\"providerModelId\":\"fugu-ultra-v2.0\"}]},{\"slug\":\"sakana/namazu\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":256000,\"provider\":\"sakana\",\"providerModelId\":\"sakana-namazu\"}]},{\"slug\":\"scaledown/extract-1\",\"providers\":[{\"contextWindowTokens\":1000000,\"provider\":\"scaledown\",\"providerModelId\":\"extract-1\"}]},{\"slug\":\"scaledown/scaledown-extract-1\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"scaledown\",\"providerModelId\":\"extract-1\"}]},{\"slug\":\"scaledown/scaledown-summarize-1\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000,\"provider\":\"scaledown\",\"providerModelId\":\"summarize-1\"}]},{\"slug\":\"scaledown/toolcall\",\"providers\":[{\"contextWindowTokens\":1000000,\"provider\":\"scaledown\",\"providerModelId\":\"toolcall\"}]},{\"slug\":\"stealth/glyph-cluster\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":256000,\"provider\":\"stealth\",\"providerModelId\":\"stealth/glyph-cluster\"}]},{\"slug\":\"stepfun/step-3.7-flash\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":256000,\"provider\":\"stepfun\",\"providerModelId\":\"step-3.7-flash\"}]},{\"slug\":\"stepfun/step-5\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"stepfun\",\"providerModelId\":\"step-5\"}]},{\"slug\":\"stepfun/step-5-preview\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"stepfun\",\"providerModelId\":\"step-5-preview\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":64000,\"provider\":\"tencent\",\"providerModelId\":\"step-5-preview\"}]},{\"slug\":\"subquadratic/subq-savant-1.4\",\"providers\":[{\"contextWindowTokens\":4194304,\"maxOutputTokens\":4194304,\"provider\":\"subquadratic\",\"providerModelId\":\"subq-savant-1.4\"}]},{\"slug\":\"subquadratic/subq-snap-1.2\",\"providers\":[{\"contextWindowTokens\":393216,\"provider\":\"subquadratic\",\"providerModelId\":\"subq-snap-1.2\"}]},{\"slug\":\"tencent/hy-mt2-lite\",\"providers\":[{\"contextWindowTokens\":8000,\"maxOutputTokens\":4000,\"provider\":\"tencent\",\"providerModelId\":\"hy-mt2-lite\"}]},{\"slug\":\"tencent/hy-mt2-plus\",\"providers\":[{\"contextWindowTokens\":8000,\"maxOutputTokens\":4000,\"provider\":\"tencent\",\"providerModelId\":\"hy-mt2-plus\"}]},{\"slug\":\"tencent/hy-mt2-pro\",\"providers\":[{\"contextWindowTokens\":8000,\"maxOutputTokens\":4000,\"provider\":\"tencent\",\"providerModelId\":\"hy-mt2-pro\"}]},{\"slug\":\"tencent/hy3\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"novita\",\"providerModelId\":\"tencent/hy3\"},{\"contextWindowTokens\":256000,\"maxOutputTokens\":128000,\"provider\":\"tencent\",\"providerModelId\":\"hy3\"}]},{\"slug\":\"tencent/hy4\",\"providers\":[{\"contextWindowTokens\":1024000,\"maxOutputTokens\":64000,\"provider\":\"tencent\",\"providerModelId\":\"hy4\"}]},{\"slug\":\"tencent/hy4-flash\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":64000,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/hy4-flash\"},{\"contextWindowTokens\":1024000,\"maxOutputTokens\":64000,\"provider\":\"tencent\",\"providerModelId\":\"hy4-flash\"}]},{\"slug\":\"tencent/hy4-preview\",\"providers\":[{\"contextWindowTokens\":1024000,\"maxOutputTokens\":64000,\"provider\":\"tencent\",\"providerModelId\":\"hy4-preview\"}]},{\"slug\":\"thinkingmachines/inkling\",\"providers\":[{\"contextWindowTokens\":256000,\"maxOutputTokens\":256000,\"provider\":\"thinkingmachines\",\"providerModelId\":\"thinkingmachines/Inkling:peft:262144:sampling-nvfp4\"}]},{\"slug\":\"thinkingmachines/inkling-2-mini\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"boundless\",\"providerModelId\":\"thinkingmachines/inkling-2-mini\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1000000,\"provider\":\"deepinfra\",\"providerModelId\":\"thinkingmachines/Inkling-2-Mini\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/inkling-2-mini\"}]},{\"slug\":\"thinkingmachines/inkling-2-small\",\"providers\":[{\"contextWindowTokens\":262144,\"maxOutputTokens\":262144,\"provider\":\"deepinfra\",\"providerModelId\":\"thinkingmachines/Inkling-2-Small\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/inkling-2-small\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"modal\",\"providerModelId\":\"vercelaigateway--ep-inkling-2-small-server.us-west.modal.direct\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":262144,\"provider\":\"nebius\",\"providerModelId\":\"thinkingmachines/Inkling-2-Small\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":262144,\"provider\":\"togetherai\",\"providerModelId\":\"thinkingmachines/Inkling-2-Small\"}]},{\"slug\":\"thinkingmachines/inkling-small\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"deepinfra\",\"providerModelId\":\"thinkingmachines/Inkling-Small\"},{\"contextWindowTokens\":64000,\"maxOutputTokens\":64000,\"provider\":\"thinkingmachines\",\"providerModelId\":\"thinkingmachines/Inkling-Small:peft:262144:sampling-nvfp4\"}]},{\"slug\":\"typesafe-ai/jev\",\"providers\":[{\"contextWindowTokens\":32000,\"provider\":\"typesafe-ai\",\"providerModelId\":\"jev-latest\"}]},{\"slug\":\"typesafe-ai/jev-1.13.0\",\"providers\":[{\"contextWindowTokens\":32000,\"provider\":\"digitalocean\",\"providerModelId\":\"typesafe-jev-1.13.0\"}]},{\"slug\":\"typesafe-ai/jev-1.14.0\",\"providers\":[{\"contextWindowTokens\":32000,\"provider\":\"typesafe-ai\",\"providerModelId\":\"jev-1.14.0\"}]},{\"slug\":\"voyage/rerank-2.5\",\"providers\":[{\"contextWindowTokens\":32000,\"maxOutputTokens\":32000,\"provider\":\"voyage\",\"providerModelId\":\"rerank-2.5\"}]},{\"slug\":\"voyage/rerank-2.5-lite\",\"providers\":[{\"contextWindowTokens\":32000,\"maxOutputTokens\":32000,\"provider\":\"voyage\",\"providerModelId\":\"rerank-2.5-lite\"}]},{\"slug\":\"voyage/rerank-3\",\"providers\":[{\"contextWindowTokens\":32000,\"maxOutputTokens\":32000,\"provider\":\"voyage\",\"providerModelId\":\"rerank-3\"}]},{\"slug\":\"voyage/rerank-3-lite\",\"providers\":[{\"contextWindowTokens\":32000,\"maxOutputTokens\":32000,\"provider\":\"voyage\",\"providerModelId\":\"rerank-3-lite\"}]},{\"slug\":\"voyage/voyage-4\",\"providers\":[{\"contextWindowTokens\":32000,\"provider\":\"voyage\",\"providerModelId\":\"voyage-4\"}]},{\"slug\":\"voyage/voyage-4-large\",\"providers\":[{\"contextWindowTokens\":32000,\"provider\":\"voyage\",\"providerModelId\":\"voyage-4-large\"}]},{\"slug\":\"voyage/voyage-4-lite\",\"providers\":[{\"contextWindowTokens\":32000,\"provider\":\"voyage\",\"providerModelId\":\"voyage-4-lite\"}]},{\"slug\":\"spacexai/grok-4.20-multi-agent\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-multi-agent-0309\"}]},{\"slug\":\"xai/grok-4.20-multi-agent\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-multi-agent-0309\"}]},{\"slug\":\"spacexai/grok-4.20-multi-agent-beta\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-multi-agent-beta-0309\"}]},{\"slug\":\"xai/grok-4.20-multi-agent-beta\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-multi-agent-beta-0309\"}]},{\"slug\":\"spacexai/grok-4.20-non-reasoning\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"vertex\",\"providerModelId\":\"xai/grok-4.20-non-reasoning\"},{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-0309-non-reasoning\"}]},{\"slug\":\"xai/grok-4.20-non-reasoning\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"vertex\",\"providerModelId\":\"xai/grok-4.20-non-reasoning\"},{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-0309-non-reasoning\"}]},{\"slug\":\"spacexai/grok-4.20-non-reasoning-beta\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-beta-0309-non-reasoning\"}]},{\"slug\":\"xai/grok-4.20-non-reasoning-beta\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-beta-0309-non-reasoning\"}]},{\"slug\":\"spacexai/grok-4.20-reasoning\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"vertex\",\"providerModelId\":\"xai/grok-4.20-reasoning\"},{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-0309-reasoning\"}]},{\"slug\":\"xai/grok-4.20-reasoning\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"vertex\",\"providerModelId\":\"xai/grok-4.20-reasoning\"},{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-0309-reasoning\"}]},{\"slug\":\"spacexai/grok-4.20-reasoning-beta\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-beta-0309-reasoning\"}]},{\"slug\":\"xai/grok-4.20-reasoning-beta\",\"providers\":[{\"contextWindowTokens\":2000000,\"maxOutputTokens\":2000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.20-beta-0309-reasoning\"}]},{\"slug\":\"spacexai/grok-4.3\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"vertex\",\"providerModelId\":\"xai/grok-4.3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.3\"}]},{\"slug\":\"xai/grok-4.3\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"vertex\",\"providerModelId\":\"xai/grok-4.3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.3\"}]},{\"slug\":\"spacexai/grok-4.5\",\"providers\":[{\"contextWindowTokens\":500000,\"maxOutputTokens\":500000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.5\"}]},{\"slug\":\"xai/grok-4.5\",\"providers\":[{\"contextWindowTokens\":500000,\"maxOutputTokens\":500000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.5\"}]},{\"slug\":\"spacexai/grok-4.6\",\"providers\":[{\"contextWindowTokens\":500000,\"maxOutputTokens\":500000,\"provider\":\"bedrock\",\"providerModelId\":\"global.xai.grok-4.6\"},{\"contextWindowTokens\":500000,\"maxOutputTokens\":500000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.6\"}]},{\"slug\":\"xai/grok-4.6\",\"providers\":[{\"contextWindowTokens\":500000,\"maxOutputTokens\":500000,\"provider\":\"bedrock\",\"providerModelId\":\"global.xai.grok-4.6\"},{\"contextWindowTokens\":500000,\"maxOutputTokens\":500000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.6\"}]},{\"slug\":\"spacexai/grok-4.7\",\"providers\":[{\"contextWindowTokens\":524288,\"maxOutputTokens\":524288,\"provider\":\"bedrock\",\"providerModelId\":\"global.xai.grok-4.7\"},{\"contextWindowTokens\":524288,\"maxOutputTokens\":500000,\"provider\":\"vertex\",\"providerModelId\":\"xai/grok-4.7\"},{\"contextWindowTokens\":500000,\"maxOutputTokens\":500000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.7\"}]},{\"slug\":\"xai/grok-4.7\",\"providers\":[{\"contextWindowTokens\":524288,\"maxOutputTokens\":524288,\"provider\":\"bedrock\",\"providerModelId\":\"global.xai.grok-4.7\"},{\"contextWindowTokens\":524288,\"maxOutputTokens\":500000,\"provider\":\"vertex\",\"providerModelId\":\"xai/grok-4.7\"},{\"contextWindowTokens\":500000,\"maxOutputTokens\":500000,\"provider\":\"xai\",\"providerModelId\":\"grok-4.7\"}]},{\"slug\":\"xiaomi/mimo-v2.6-flash\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"boundless\",\"providerModelId\":\"xiaomi/mimo-v2.6-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"deepinfra\",\"providerModelId\":\"XiaomiMiMo/MiMo-V2.6-Flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"xiaomimimo/mimo-v2.6-flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"tencent\",\"providerModelId\":\"mimo-v2.6-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"xiaomi\",\"providerModelId\":\"mimo-v2.6-flash\"}]},{\"slug\":\"xiaomi/mimo-v2.6-pro\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"deepinfra\",\"providerModelId\":\"XiaomiMiMo/MiMo-V2.6-Pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"xiaomimimo/mimo-v2.6-pro\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"tencent\",\"providerModelId\":\"mimo-v2.6-pro\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"xiaomi\",\"providerModelId\":\"mimo-v2.6-pro\"}]},{\"slug\":\"xiaomi/mimo-v2.6-pro-ultraspeed\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"xiaomi\",\"providerModelId\":\"mimo-v2.6-pro-ultraspeed\"}]},{\"slug\":\"zai/glm-4.5\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":96000,\"provider\":\"zai\",\"providerModelId\":\"glm-4.5\"}]},{\"slug\":\"zai/glm-4.5-air\",\"providers\":[{\"contextWindowTokens\":128000,\"maxOutputTokens\":96000,\"provider\":\"zai\",\"providerModelId\":\"glm-4.5-air\"}]},{\"slug\":\"zai/glm-4.5v\",\"providers\":[{\"contextWindowTokens\":65536,\"maxOutputTokens\":16384,\"provider\":\"novita\",\"providerModelId\":\"zai-org/glm-4.5v\"},{\"contextWindowTokens\":66000,\"maxOutputTokens\":16000,\"provider\":\"zai\",\"providerModelId\":\"glm-4.5v\"}]},{\"slug\":\"zai/glm-4.6\",\"providers\":[{\"contextWindowTokens\":202752,\"maxOutputTokens\":202752,\"provider\":\"deepinfra\",\"providerModelId\":\"zai-org/GLM-4.6\"},{\"contextWindowTokens\":204800,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"zai-org/glm-4.6\"},{\"contextWindowTokens\":200000,\"maxOutputTokens\":96000,\"provider\":\"zai\",\"providerModelId\":\"glm-4.6\"}]},{\"slug\":\"zai/glm-4.7\",\"providers\":[{\"contextWindowTokens\":200000,\"maxOutputTokens\":120000,\"provider\":\"bedrock\",\"providerModelId\":\"zai.glm-4.7\"},{\"contextWindowTokens\":202752,\"maxOutputTokens\":120000,\"provider\":\"deepinfra\",\"providerModelId\":\"zai-org/GLM-4.7\"},{\"contextWindowTokens\":204800,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"zai-org/glm-4.7\"},{\"contextWindowTokens\":200000,\"maxOutputTokens\":120000,\"provider\":\"zai\",\"providerModelId\":\"glm-4.7\"}]},{\"slug\":\"zai/glm-4.7-flash\",\"providers\":[{\"contextWindowTokens\":200000,\"maxOutputTokens\":131000,\"provider\":\"bedrock\",\"providerModelId\":\"zai.glm-4.7-flash\"},{\"contextWindowTokens\":200000,\"maxOutputTokens\":131000,\"provider\":\"zai\",\"providerModelId\":\"glm-4.7-flash\"}]},{\"slug\":\"zai/glm-4.7-flashx\",\"providers\":[{\"contextWindowTokens\":200000,\"maxOutputTokens\":128000,\"provider\":\"zai\",\"providerModelId\":\"GLM-4.7-FlashX\"}]},{\"slug\":\"zai/glm-5\",\"providers\":[{\"contextWindowTokens\":202800,\"maxOutputTokens\":131100,\"provider\":\"bedrock\",\"providerModelId\":\"zai.glm-5\"},{\"contextWindowTokens\":202800,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"zai-org/glm-5\"},{\"contextWindowTokens\":202800,\"maxOutputTokens\":131100,\"provider\":\"zai\",\"providerModelId\":\"glm-5\"}]},{\"slug\":\"zai/glm-5-turbo\",\"providers\":[{\"contextWindowTokens\":202800,\"maxOutputTokens\":131100,\"provider\":\"zai\",\"providerModelId\":\"glm-5-turbo\"}]},{\"slug\":\"zai/glm-5.1\",\"providers\":[{\"contextWindowTokens\":204800,\"maxOutputTokens\":131072,\"provider\":\"novita\",\"providerModelId\":\"zai-org/glm-5.1\"},{\"contextWindowTokens\":202800,\"maxOutputTokens\":64000,\"provider\":\"zai\",\"providerModelId\":\"glm-5.1\"}]},{\"slug\":\"zai/glm-5.2\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"alibaba\",\"providerModelId\":\"glm-5.2\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"baseten\",\"providerModelId\":\"zai-org/GLM-5.2\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"deepinfra\",\"providerModelId\":\"zai-org/GLM-5.2\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":52429,\"provider\":\"digitalocean\",\"providerModelId\":\"glm-5.2\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"friendli\",\"providerModelId\":\"zai-org/GLM-5.2\"},{\"contextWindowTokens\":1024000,\"maxOutputTokens\":1024000,\"provider\":\"nebius\",\"providerModelId\":\"zai-org/GLM-5.2\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"novita\",\"providerModelId\":\"zai-org/glm-5.2\"},{\"contextWindowTokens\":262144,\"maxOutputTokens\":128000,\"provider\":\"parasail\",\"providerModelId\":\"zai-org/GLM-5.2\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"runware\",\"providerModelId\":\"zai:glm@5.2-vercel\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"streamlake\",\"providerModelId\":\"ep-l9wr6k-1784102823433037573\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"tencent\",\"providerModelId\":\"glm-5.2\"},{\"contextWindowTokens\":256000,\"maxOutputTokens\":128000,\"provider\":\"togetherai\",\"providerModelId\":\"zai-org/GLM-5.2\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"wafer\",\"providerModelId\":\"GLM-5.2\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"zai\",\"providerModelId\":\"GLM-5.2\"}]},{\"slug\":\"zai/glm-5.2-fast\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"alibaba\",\"providerModelId\":\"glm-5.2-fast-preview\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"baseten\",\"providerModelId\":\"zai-org/GLM-5.2-Fast\"}]},{\"slug\":\"zai/glm-5.3\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"alibaba\",\"providerModelId\":\"glm-5.3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"baseten\",\"providerModelId\":\"zai-org/GLM-5.3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.zai.glm-5.3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"crusoe\",\"providerModelId\":\"zai-org/GLM-5.3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"deepinfra\",\"providerModelId\":\"zai-org/GLM-5.3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"digitalocean\",\"providerModelId\":\"glm-5.3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":262144,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/glm-5p3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"friendli\",\"providerModelId\":\"zai-org/GLM-5.3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"inference-net\",\"providerModelId\":\"glm-5.3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":128000,\"provider\":\"mistral\",\"providerModelId\":\"zai-glm-5-3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"modal\",\"providerModelId\":\"vercelaigateway--ep-glm-5-3-server.us-west.modal.direct\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"morph\",\"providerModelId\":\"morph-glm53-744b\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"novita\",\"providerModelId\":\"zai-org/glm-5.3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"parasail\",\"providerModelId\":\"parasail-glm-53\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"piris\",\"providerModelId\":\"z-ai/glm-5.3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"relace\",\"providerModelId\":\"z-ai/glm-5.3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"runinfra\",\"providerModelId\":\"glm-5-3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"runware\",\"providerModelId\":\"zai:glm@5.3-vercel\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"sail-research\",\"providerModelId\":\"zai-org/GLM-5.3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"scx-ai\",\"providerModelId\":\"GLM-5.3\"},{\"contextWindowTokens\":1024000,\"maxOutputTokens\":128000,\"provider\":\"streamlake\",\"providerModelId\":\"GLM-5.3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"subconscious\",\"providerModelId\":\"subconscious/glm-5.3-marathon\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"telnyx\",\"providerModelId\":\"zai-org/GLM-5.3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"tencent\",\"providerModelId\":\"glm-5.3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"togetherai\",\"providerModelId\":\"zai-org/GLM-5.3\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"wafer\",\"providerModelId\":\"GLM-5.3\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"zai\",\"providerModelId\":\"glm-5.3\"}]},{\"slug\":\"zai/glm-5.3-fast\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"alibaba\",\"providerModelId\":\"glm-5.3-prime\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":262144,\"provider\":\"baseten\",\"providerModelId\":\"zai-org/GLM-5.3-Fast\"}]},{\"slug\":\"zai/glm-5.3-flash\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131000,\"provider\":\"baseten\",\"providerModelId\":\"zai-org/GLM-5.3-Flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"boundless\",\"providerModelId\":\"z-ai/glm-5.3-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"deepinfra\",\"providerModelId\":\"zai-org/GLM-5.3-Flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"digitalocean\",\"providerModelId\":\"glm-5.3-flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131000,\"provider\":\"fireworks\",\"providerModelId\":\"accounts/fireworks/models/glm-5p3-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131000,\"provider\":\"friendli\",\"providerModelId\":\"zai-org/GLM-5.3-Flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":128000,\"provider\":\"inference-net\",\"providerModelId\":\"glm-5.3-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":128000,\"provider\":\"mistral\",\"providerModelId\":\"zai-glm-5-3-flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"modal\",\"providerModelId\":\"vercelaigateway--ep-glm-5-3-flash-nvfp4-server.us-west.modal.direct\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"morph\",\"providerModelId\":\"morph-glm53flash\"},{\"contextWindowTokens\":1048576,\"provider\":\"nebius\",\"providerModelId\":\"zai-org/GLM-5.3-Flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"novita\",\"providerModelId\":\"zai-org/glm-5.3-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"parasail\",\"providerModelId\":\"parasail-glm-53-flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"pareto\",\"providerModelId\":\"z-ai/glm-5.3-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"particle\",\"providerModelId\":\"z-ai/glm-5.3-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"piris\",\"providerModelId\":\"z-ai/glm-5.3-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"relace\",\"providerModelId\":\"z-ai/glm-5.3-flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"runinfra\",\"providerModelId\":\"zai-org/GLM-5.3-Flash\"},{\"contextWindowTokens\":131072,\"maxOutputTokens\":131072,\"provider\":\"runware\",\"providerModelId\":\"zai:glm@5.3-flash-vercel\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"sail-research\",\"providerModelId\":\"zai-org/GLM-5.3-Flash\"},{\"contextWindowTokens\":1024000,\"maxOutputTokens\":128000,\"provider\":\"streamlake\",\"providerModelId\":\"GLM-5.3-Flash\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"telnyx\",\"providerModelId\":\"zai-org/GLM-5.3-Flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"tencent\",\"providerModelId\":\"glm-5.3-flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"togetherai\",\"providerModelId\":\"zai-org/GLM-5.3-Flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":1000000,\"provider\":\"wafer\",\"providerModelId\":\"GLM-5.3-Flash\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131000,\"provider\":\"zai\",\"providerModelId\":\"glm-5.3-flash\"}]},{\"slug\":\"zai/glm-5.3-flashx\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"zai\",\"providerModelId\":\"glm-5.3-flashx\"}]},{\"slug\":\"zai/glm-5.3-flashx-legal\",\"providers\":[{\"contextWindowTokens\":1000000,\"maxOutputTokens\":131072,\"provider\":\"zai\",\"providerModelId\":\"glm-5.3-flashx-legal\"}]},{\"slug\":\"zai/glm-5.4\",\"providers\":[{\"contextWindowTokens\":1048576,\"maxOutputTokens\":262144,\"provider\":\"baseten\",\"providerModelId\":\"zai-org/GLM-5.4\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"bedrock\",\"providerModelId\":\"global.zai.glm-5.4\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"friendli\",\"providerModelId\":\"zai-org/GLM-5.4\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":128000,\"provider\":\"mistral\",\"providerModelId\":\"zai-glm-5-4\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"modal\",\"providerModelId\":\"vercelaigateway--ep-glm-5-4-server.us-west.modal.direct\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":1048576,\"provider\":\"nebius\",\"providerModelId\":\"zai-org/GLM-5.4\"},{\"contextWindowTokens\":1048576,\"maxOutputTokens\":131072,\"provider\":\"scx-ai\",\"providerModelId\":\"GLM-5.4\"},{\"contextWindowTokens\":1000000,\"maxOutputTokens\":128000,\"provider\":\"zai\",\"providerModelId\":\"glm-5.4\"}]},{\"slug\":\"zai/glm-5v-turbo\",\"providers\":[{\"contextWindowTokens\":200000,\"maxOutputTokens\":128000,\"provider\":\"zai\",\"providerModelId\":\"glm-5v-turbo\"}]}],\"providerAliases\":{\"blackForestLabs\":\"bfl\"},\"version\":1},\"sandboxPreparedArtifacts\":{\"entries\":[{\"artifact\":{\"provider\":null},\"nodeId\":\"__root__\",\"providerName\":\"default\"},{\"artifact\":{\"provider\":null},\"nodeId\":\"subagents/analysis_agent\",\"providerName\":\"default\"},{\"artifact\":{\"provider\":null},\"nodeId\":\"subagents/data_collectors\",\"providerName\":\"default\"},{\"artifact\":{\"provider\":null},\"nodeId\":\"subagents/evidence_correlator\",\"providerName\":\"default\"},{\"artifact\":{\"provider\":null},\"nodeId\":\"subagents/release_note_writer\",\"providerName\":\"default\"}],\"kind\":\"eve-sandbox-prepared-artifacts\",\"version\":2}}");
const agentEntry = createAgentEntry(agentEntryData);
installEveWorkflowQueueNamespace(agentEntry.agentName);
installBundledCompiledArtifacts({
	...artifacts,
	agentEntry
});
object({ assessments: array(object({
	unitId: string(),
	changeTitle: string(),
	summary: string(),
	customerImpact: _enum([
		"customer_facing",
		"internal_only",
		"uncertain"
	]),
	implementationStatus: _enum([
		"merged",
		"completed",
		"in_progress",
		"reverted",
		"unknown"
	]),
	releaseStatus: _enum([
		"confirmed_released",
		"reported_released",
		"limited_rollout",
		"not_released",
		"rolled_back",
		"unknown"
	]),
	availability: _enum([
		"all_users",
		"plan_limited",
		"beta_limited",
		"internal_only",
		"unknown"
	]),
	customerAction: _enum([
		"required",
		"not_required",
		"unknown"
	]),
	recommendation: _enum([
		"customer_notes",
		"internal_briefing",
		"exclude",
		"hold_for_review"
	]),
	confidence: _enum([
		"high",
		"medium",
		"low"
	]),
	rationale: string(),
	evidence: array(object({
		recordId: string(),
		quote: string(),
		supports: _enum([
			"implementation",
			"release_status",
			"availability",
			"rollback",
			"customer_impact",
			"customer_action"
		])
	})),
	contradictions: array(string()),
	missingInformation: array(string())
})) });
defineWorkflowTool({
	description: `
    Analyze normalized release evidence.

    Receives GitHub, Slack and Jira evidence records,
    deterministic correlation groups and semantic decisions.

    Builds compact analysis units and delegates product-change
    assessment to the analysis_agent specialist.

    Returns structured assessments with verified supporting
    quotations.

    Does not collect data or generate release notes.
  `,
	inputSchema: object({
		records: array(unknown()).max(1e3),
		deterministicGroups: array(unknown()).default([]),
		semanticDecisions: array(unknown()).default([]),
		maxUnits: number().int().min(1).max(30).default(15)
	}),
	execute: execute$2
});
async function execute$2({ records, deterministicGroups, semanticDecisions, maxUnits }, ctx) {
	throw new Error("You attempted to execute workflow execute function directly. To start a workflow, use start(execute) from eve/workflow/api");
}
execute$2.workflowId = "workflow//./agent/tools/analyze_release_evidence//execute";
const CandidateRecordSchema = object({
	id: string(),
	source: string(),
	kind: string(),
	title: string(),
	description: string(),
	context: string(),
	url: string().nullable(),
	createdAt: string().nullable(),
	updatedAt: string().nullable()
});
const CandidateSchema = object({
	candidateId: string(),
	lexicalScore: number(),
	sharedTerms: array(string()),
	left: CandidateRecordSchema,
	right: CandidateRecordSchema
});
const EvidenceQuoteSchema = object({
	recordId: string(),
	quote: string().max(300)
});
object({ decisions: array(object({
	candidateId: string(),
	decision: _enum([
		"related",
		"not_related",
		"uncertain"
	]),
	confidence: _enum(["medium", "low"]),
	rationale: string().max(500),
	evidence: array(EvidenceQuoteSchema).max(4)
})).max(20) });
defineWorkflowTool({
	description: `
    Review candidate cross-source evidence relationships using
    the evidence_correlator subagent.

    Only use after deterministic correlation and candidate
    generation have completed.

    Returns suggested relationships, not confirmed facts.

    Does not collect external data or generate release notes.
  `,
	inputSchema: object({ candidates: array(CandidateSchema).max(20) }),
	execute: execute$1
});
async function execute$1({ candidates }, ctx) {
	throw new Error("You attempted to execute workflow execute function directly. To start a workflow, use start(execute) from eve/workflow/api");
}
execute$1.workflowId = "workflow//./agent/tools/review_correlation_candidates//execute";
const BASE_URL = "https://api.github.com";
const DEFAULT_TIMEOUT_MS = 1e4;
function emptyPage() {
	return {
		items: [],
		pagesFetched: 0,
		truncated: false
	};
}
function repoPath(owner, repo) {
	return `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
}
async function request(url, timeoutMs = DEFAULT_TIMEOUT_MS) {
	const headers = {
		Accept: "application/vnd.github+json",
		"X-GitHub-Api-Version": "2022-11-28",
		"User-Agent": "eve-release-notes-agent"
	};
	if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
	const response = await fetch(url, {
		headers,
		signal: AbortSignal.timeout(timeoutMs)
	});
	if (!response.ok) {
		const message = await response.text();
		throw new Error(`GitHub API ${response.status}: ${message.slice(0, 300)}`);
	}
	const data = await response.json();
	const link = response.headers.get("link") ?? "";
	return {
		data,
		hasNext: /<[^>]+>;\s*rel="next"/.test(link)
	};
}
async function githubGet(path, params = {}) {
	const url = new URL(`${BASE_URL}${path}`);
	for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
	return (await request(url)).data;
}
async function githubPaginate(path, params = {}, options = 2) {
	const { maxPages = 2, perPage = 50, shouldStop } = typeof options === "number" ? { maxPages: options } : options;
	const items = [];
	let pagesFetched = 0;
	let truncated = false;
	for (let page = 1; page <= maxPages; page++) {
		const url = new URL(`${BASE_URL}${path}`);
		for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
		url.searchParams.set("per_page", String(perPage));
		url.searchParams.set("page", String(page));
		const result = await request(url);
		if (!Array.isArray(result.data)) throw new Error(`Invalid array response: ${path}`);
		items.push(...result.data);
		pagesFetched = page;
		if (shouldStop?.(result.data)) {
			truncated = false;
			break;
		}
		if (!result.hasNext || result.data.length < perPage) {
			truncated = false;
			break;
		}
		truncated = page === maxPages;
	}
	return {
		items,
		pagesFetched,
		truncated
	};
}
async function getRepository(owner, repo) {
	return githubGet(repoPath(owner, repo));
}
async function listPullRequests(owner, repo, since, until, maxPages) {
	const start = Date.parse(since);
	const end = Date.parse(until);
	const result = await githubPaginate(`${repoPath(owner, repo)}/pulls`, {
		state: "all",
		sort: "updated",
		direction: "desc"
	}, {
		maxPages,
		perPage: 50,
		shouldStop: (pageItems) => {
			if (pageItems.length === 0) return true;
			const last = pageItems[pageItems.length - 1];
			return Boolean(last?.updated_at && Date.parse(last.updated_at) < start);
		}
	});
	const items = result.items.filter((pr) => [
		pr.created_at,
		pr.updated_at,
		pr.closed_at,
		pr.merged_at
	].some((date) => {
		if (!date) return false;
		const time = Date.parse(date);
		return time >= start && time <= end;
	}));
	return {
		...result,
		items
	};
}
async function getPullRequest(owner, repo, number) {
	return githubGet(`${repoPath(owner, repo)}/pulls/${number}`);
}
async function getPRCommits(owner, repo, number, maxPages) {
	return githubPaginate(`${repoPath(owner, repo)}/pulls/${number}/commits`, {}, maxPages);
}
async function getPRReviews(owner, repo, number, maxPages) {
	return githubPaginate(`${repoPath(owner, repo)}/pulls/${number}/reviews`, {}, maxPages);
}
async function getPRReviewComments(owner, repo, number, maxPages) {
	return githubPaginate(`${repoPath(owner, repo)}/pulls/${number}/comments`, {}, maxPages);
}
async function getPRDiscussionComments(owner, repo, number, maxPages) {
	return githubPaginate(`${repoPath(owner, repo)}/issues/${number}/comments`, {}, maxPages);
}
async function listCommits(owner, repo, since, until, maxPages) {
	return githubPaginate(`${repoPath(owner, repo)}/commits`, {
		since,
		until
	}, {
		maxPages,
		perPage: 50
	});
}
async function listIssues(owner, repo, since, maxPages, until) {
	const start = Date.parse(since);
	const end = until ? Date.parse(until) : Number.POSITIVE_INFINITY;
	const result = await githubPaginate(`${repoPath(owner, repo)}/issues`, {
		state: "all",
		since,
		sort: "updated",
		direction: "desc"
	}, {
		maxPages,
		perPage: 50
	});
	const items = result.items.filter((issue) => {
		if (issue.pull_request) return false;
		const updated = Date.parse(issue.updated_at ?? issue.created_at ?? "");
		return Number.isFinite(updated) && updated >= start && updated <= end;
	});
	return {
		...result,
		items
	};
}
function asObject(value) {
	if (typeof value === "object" && value !== null && !Array.isArray(value)) return value;
	return {};
}
function asArray(value) {
	return Array.isArray(value) ? value : [];
}
function asString(value) {
	return typeof value === "string" ? value : null;
}
function asNumber(value) {
	return typeof value === "number" ? value : null;
}
function normalizeActor(value, fallbackName) {
	const user = asObject(value);
	const login = asString(user.login);
	const name = asString(user.name) ?? fallbackName ?? null;
	if (!login && !name && !user.id) return null;
	return {
		id: user.id != null ? String(user.id) : null,
		name,
		username: login,
		avatarUrl: asString(user.avatar_url),
		url: asString(user.html_url)
	};
}
function normalizeLabels(value) {
	return asArray(value).map((item) => asString(asObject(item).name)).filter((name) => name !== null);
}
function emptyTimestamps() {
	return {
		createdAt: null,
		updatedAt: null,
		closedAt: null,
		mergedAt: null,
		authoredAt: null,
		committedAt: null
	};
}
function unknownLifecycle() {
	return {
		isMerged: null,
		deploymentStatus: "unknown",
		customerAvailability: "unknown",
		rollbackStatus: "unknown",
		customerFacing: "unknown"
	};
}
function pageItems(value) {
	return asArray(asObject(value).items);
}
function normalizeFile(value) {
	const file = asObject(value);
	return {
		filename: asString(file.filename),
		status: asString(file.status),
		additions: asNumber(file.additions),
		deletions: asNumber(file.deletions),
		changes: asNumber(file.changes),
		patch: (asString(file.patch) ?? "").slice(0, 2500),
		blobUrl: asString(file.blob_url)
	};
}
function normalizePRCommit(value) {
	const item = asObject(value);
	const commit = asObject(item.commit);
	const author = asObject(commit.author);
	return {
		sha: asString(item.sha),
		message: asString(commit.message),
		author: normalizeActor(item.author, asString(author.name)),
		authoredAt: asString(author.date),
		url: asString(item.html_url)
	};
}
function normalizeReview(value) {
	const review = asObject(value);
	return {
		id: review.id != null ? String(review.id) : null,
		author: normalizeActor(review.user),
		state: asString(review.state),
		body: asString(review.body),
		submittedAt: asString(review.submitted_at),
		commitId: asString(review.commit_id),
		url: asString(review.html_url)
	};
}
function normalizeComment(value) {
	const comment = asObject(value);
	return {
		id: comment.id != null ? String(comment.id) : null,
		author: normalizeActor(comment.user),
		body: asString(comment.body),
		path: asString(comment.path),
		line: asNumber(comment.line),
		originalLine: asNumber(comment.original_line),
		commitId: asString(comment.commit_id),
		createdAt: asString(comment.created_at),
		updatedAt: asString(comment.updated_at),
		url: asString(comment.html_url)
	};
}
function normalizePullRequests({ repository, items, details, collectedAt }) {
	const detailMap = /* @__PURE__ */ new Map();
	for (const value of details) {
		const detail = asObject(value);
		const number = asNumber(detail.number);
		if (number !== null) detailMap.set(number, detail);
	}
	return items.map((value) => {
		const listing = asObject(value);
		const number = asNumber(listing.number) ?? 0;
		const enrichment = detailMap.get(number) ?? {};
		const detailsData = asObject(enrichment.details);
		const pr = {
			...listing,
			...detailsData
		};
		const user = pr.user;
		const mergedAt = asString(pr.merged_at);
		const files = pageItems(enrichment.files);
		const commits = pageItems(enrichment.commits);
		const reviews = pageItems(enrichment.reviews);
		const reviewComments = pageItems(enrichment.reviewComments);
		const discussionComments = pageItems(enrichment.discussionComments);
		const timestamps = emptyTimestamps();
		timestamps.createdAt = asString(pr.created_at);
		timestamps.updatedAt = asString(pr.updated_at);
		timestamps.closedAt = asString(pr.closed_at);
		timestamps.mergedAt = mergedAt;
		const detailError = asString(enrichment.error);
		return {
			id: `github:${repository}:pull_request:${number}`,
			source: "github",
			kind: "pull_request",
			repository,
			externalId: `${repository}#${number}`,
			title: asString(pr.title) ?? "",
			description: asString(pr.body),
			url: asString(pr.html_url),
			author: normalizeActor(user),
			providerStatus: asString(pr.state),
			labels: normalizeLabels(pr.labels),
			timestamps,
			lifecycle: {
				...unknownLifecycle(),
				isMerged: Object.prototype.hasOwnProperty.call(pr, "merged_at") ? mergedAt !== null : null
			},
			content: {
				isDraft: pr.draft === true,
				head: {
					branch: asString(asObject(pr.head).ref),
					sha: asString(asObject(pr.head).sha)
				},
				base: {
					branch: asString(asObject(pr.base).ref),
					sha: asString(asObject(pr.base).sha)
				},
				additions: asNumber(pr.additions),
				deletions: asNumber(pr.deletions),
				changedFiles: asNumber(pr.changed_files),
				commitCount: asNumber(pr.commits),
				files: files.map(normalizeFile),
				commits: commits.map(normalizePRCommit),
				reviews: reviews.map(normalizeReview),
				reviewComments: reviewComments.map(normalizeComment),
				discussionComments: discussionComments.map(normalizeComment),
				requestedReviewers: asArray(pr.requested_reviewers).map((reviewer) => normalizeActor(reviewer)).filter((actor) => actor !== null),
				enrichmentError: detailError
			},
			provenance: {
				provider: "github",
				apiUrl: `https://api.github.com/repos/${repository}/pulls/${number}`,
				collectedAt
			},
			scope: {
				type: "repository",
				id: repository,
				name: repository
			}
		};
	});
}
function normalizeCommits(repository, items, collectedAt) {
	return items.map((value) => {
		const item = asObject(value);
		const commit = asObject(item.commit);
		const author = asObject(commit.author);
		const committer = asObject(commit.committer);
		const sha = asString(item.sha);
		if (!sha) throw new Error("GitHub commit is missing its SHA.");
		const message = asString(commit.message) ?? "";
		const timestamps = emptyTimestamps();
		timestamps.authoredAt = asString(author.date);
		timestamps.committedAt = asString(committer.date);
		timestamps.createdAt = timestamps.authoredAt ?? timestamps.committedAt;
		const parents = asArray(item.parents).map((parent) => {
			const p = asObject(parent);
			return {
				sha: asString(p.sha),
				url: asString(p.html_url) ?? asString(p.url)
			};
		});
		return {
			id: `github:${repository}:commit:${sha}`,
			source: "github",
			kind: "commit",
			scope: {
				type: "repository",
				id: repository,
				name: repository
			},
			repository,
			externalId: sha,
			title: message.split("\n")[0],
			description: message,
			url: asString(item.html_url),
			author: normalizeActor(item.author, asString(author.name)),
			providerStatus: null,
			labels: [],
			timestamps,
			lifecycle: unknownLifecycle(),
			content: {
				sha,
				message,
				gitAuthor: {
					name: asString(author.name),
					email: asString(author.email)
				},
				gitCommitter: {
					name: asString(committer.name),
					email: asString(committer.email)
				},
				parents,
				verification: asObject(commit.verification)
			},
			provenance: {
				provider: "github",
				apiUrl: `https://api.github.com/repos/${repository}/commits/${sha}`,
				collectedAt
			}
		};
	});
}
function normalizeIssues(repository, items, collectedAt) {
	return items.map((value) => {
		const issue = asObject(value);
		const number = asNumber(issue.number);
		if (number === null) throw new Error("GitHub issue is missing its issue number.");
		const timestamps = emptyTimestamps();
		timestamps.createdAt = asString(issue.created_at);
		timestamps.updatedAt = asString(issue.updated_at);
		timestamps.closedAt = asString(issue.closed_at);
		const milestone = asObject(issue.milestone);
		const assignees = asArray(issue.assignees).map((user) => normalizeActor(user)).filter((actor) => actor !== null);
		return {
			id: `github:${repository}:issue:${number}`,
			source: "github",
			kind: "issue",
			scope: {
				type: "repository",
				id: repository,
				name: repository
			},
			repository,
			externalId: `${repository}#${number}`,
			title: asString(issue.title) ?? "",
			description: asString(issue.body),
			url: asString(issue.html_url),
			author: normalizeActor(issue.user),
			providerStatus: asString(issue.state),
			labels: normalizeLabels(issue.labels),
			timestamps,
			lifecycle: unknownLifecycle(),
			content: {
				number,
				commentsCount: asNumber(issue.comments),
				assignees,
				milestone: milestone.title ? {
					title: asString(milestone.title),
					state: asString(milestone.state),
					number: asNumber(milestone.number)
				} : null,
				stateReason: asString(issue.state_reason),
				locked: issue.locked === true
			},
			provenance: {
				provider: "github",
				apiUrl: `https://api.github.com/repos/${repository}/issues/${number}`,
				collectedAt
			}
		};
	});
}
function normalizeGitHubCollection(input) {
	const repositoryData = asObject(input.repository);
	const dateRange = asObject(input.dateRange);
	const prData = asObject(input.pullRequests);
	const commitData = asObject(input.commits);
	const issueData = asObject(input.issues);
	const collection = asObject(input.collection);
	const repository = asString(repositoryData.full_name) ?? "unknown/unknown";
	const collectedAt = asString(collection.collectedAt) ?? (/* @__PURE__ */ new Date()).toISOString();
	const pullRequests = normalizePullRequests({
		repository,
		items: asArray(prData.items),
		details: asArray(prData.details),
		collectedAt
	});
	const commits = normalizeCommits(repository, asArray(commitData.items), collectedAt);
	const issues = normalizeIssues(repository, asArray(issueData.items), collectedAt);
	const records = [
		...pullRequests,
		...commits,
		...issues
	];
	const warnings = asArray(collection.warnings).filter((warning) => typeof warning === "string");
	for (const pr of pullRequests) {
		const error = asString(pr.content.enrichmentError);
		if (error) warnings.push(`PR ${pr.externalId}: ${error}`);
	}
	return {
		schemaVersion: "1.0.0",
		repository: {
			fullName: repository,
			url: asString(repositoryData.html_url),
			metadata: repositoryData
		},
		dateRange: {
			since: asString(dateRange.since) ?? "",
			until: asString(dateRange.until) ?? ""
		},
		records,
		statistics: {
			total: records.length,
			pullRequests: pullRequests.length,
			commits: commits.length,
			issues: issues.length
		},
		collection: {
			collectedAt,
			complete: warnings.length === 0,
			warnings: [...new Set(warnings)]
		}
	};
}
async function getPRFiles(owner, repo, number, maxPages = 1) {
	const result = await githubPaginate(`${repoPath(owner, repo)}/pulls/${number}/files`, {}, {
		maxPages: Math.min(maxPages, 1),
		perPage: 30
	});
	return {
		...result,
		items: result.items.map(({ patch: _patch, ...file }) => file)
	};
}
async function mapLimit$1(items, limit, fn) {
	const results = new Array(items.length);
	let index = 0;
	await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
		while (index < items.length) {
			const current = index++;
			results[current] = await fn(items[current]);
		}
	}));
	return results;
}
async function collectGitHubRepository({ repository, since, until, maxPages = 1, maxDetailedPullRequests = 5, includeCodeReviews = false, includePRCommits = false }) {
	const parts = repository.replace(/^https?:\/\/github\.com\//, "").replace(/\.git$/, "").replace(/\/$/, "").split("/");
	if (parts.length !== 2 || !parts[0] || !parts[1]) throw new Error("Invalid GitHub repository.");
	const [owner, repo] = parts;
	const start = Date.parse(since);
	const end = Date.parse(until);
	if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) throw new Error("Invalid date range.");
	const warnings = [];
	if (!process.env.GITHUB_TOKEN) warnings.push("GITHUB_TOKEN is not set; using unauthenticated GitHub rate limits.");
	const [repositoryInfo, pullRequests, commits, issues] = await Promise.all([
		getRepository(owner, repo),
		listPullRequests(owner, repo, since, until, maxPages),
		listCommits(owner, repo, since, until, maxPages),
		listIssues(owner, repo, since, maxPages, until)
	]);
	const selectedPRs = [...pullRequests.items].sort((a, b) => {
		const aMerged = a.merged_at ? 1 : 0;
		const bMerged = b.merged_at ? 1 : 0;
		if (aMerged !== bMerged) return bMerged - aMerged;
		return Date.parse(b.updated_at ?? 0) - Date.parse(a.updated_at ?? 0);
	}).slice(0, maxDetailedPullRequests);
	const pullRequestDetails = await mapLimit$1(selectedPRs, 4, async (pr) => {
		try {
			const number = pr.number;
			const details = await getPullRequest(owner, repo, number);
			const hasFiles = (details?.changed_files ?? 1) > 0;
			const hasDiscussionComments = (details?.comments ?? 0) > 0;
			const hasReviewComments = (details?.review_comments ?? 0) > 0;
			const [files, prCommits, reviews, reviewComments, discussionComments] = await Promise.all([
				hasFiles ? getPRFiles(owner, repo, number, 1) : Promise.resolve(emptyPage()),
				includePRCommits ? getPRCommits(owner, repo, number, 1) : Promise.resolve(emptyPage()),
				includeCodeReviews ? getPRReviews(owner, repo, number, 1) : Promise.resolve(emptyPage()),
				includeCodeReviews && hasReviewComments ? getPRReviewComments(owner, repo, number, 1) : Promise.resolve(emptyPage()),
				hasDiscussionComments ? getPRDiscussionComments(owner, repo, number, 1) : Promise.resolve(emptyPage())
			]);
			return {
				number,
				details,
				files,
				commits: prCommits,
				reviews,
				reviewComments,
				discussionComments
			};
		} catch (error) {
			return {
				number: pr.number,
				error: error instanceof Error ? error.message : String(error)
			};
		}
	});
	if (pullRequests.truncated || commits.truncated || issues.truncated) warnings.push("One or more repository listings are truncated.");
	if (pullRequests.items.length > selectedPRs.length) warnings.push("Not all pull requests have been enriched with details.");
	return normalizeGitHubCollection({
		repository: repositoryInfo,
		dateRange: {
			since,
			until
		},
		pullRequests: {
			total: pullRequests.items.length,
			items: pullRequests.items,
			details: pullRequestDetails,
			pagination: {
				pagesFetched: pullRequests.pagesFetched,
				truncated: pullRequests.truncated
			}
		},
		commits: {
			total: commits.items.length,
			items: commits.items,
			pagination: {
				pagesFetched: commits.pagesFetched,
				truncated: commits.truncated
			}
		},
		issues: {
			total: issues.items.length,
			items: issues.items,
			pagination: {
				pagesFetched: issues.pagesFetched,
				truncated: issues.truncated
			}
		},
		collection: {
			collectedAt: (/* @__PURE__ */ new Date()).toISOString(),
			warnings
		}
	});
}
const API_VERSION = "3";
function getJiraConfig() {
	const baseUrl = process.env.JIRA_BASE_URL?.replace(/\/+$/, "");
	const email = process.env.JIRA_EMAIL;
	const token = process.env.JIRA_API_TOKEN;
	if (!baseUrl || !email || !token) throw new Error("JIRA_BASE_URL, JIRA_EMAIL and JIRA_API_TOKEN must be configured.");
	if (new URL(baseUrl).protocol !== "https:") throw new Error("Jira Cloud must use an HTTPS URL.");
	return {
		baseUrl,
		authorization: "Basic " + Buffer$1.from(`${email}:${token}`).toString("base64")
	};
}
async function jiraGet(path, params = {}) {
	const { baseUrl, authorization } = getJiraConfig();
	const url = new URL(`${baseUrl}/rest/api/${API_VERSION}/${path.replace(/^\/+/, "")}`);
	for (const [key, value] of Object.entries(params)) url.searchParams.set(key, value);
	const response = await fetch(url, {
		method: "GET",
		headers: {
			Authorization: authorization,
			Accept: "application/json"
		},
		signal: AbortSignal.timeout(2e4)
	});
	if (response.status === 429) throw new Error(`Jira rate limit reached. Retry after ${response.headers.get("Retry-After") ?? "an unspecified interval"}.`);
	if (!response.ok) {
		const error = await response.text();
		throw new Error(`Jira API ${response.status}: ${error.slice(0, 400)}`);
	}
	return response.json();
}
function getJiraBrowseUrl(issueKey) {
	const { baseUrl } = getJiraConfig();
	return `${baseUrl}/browse/${encodeURIComponent(issueKey)}`;
}
const ISSUE_FIELDS = [
	"summary",
	"description",
	"issuetype",
	"status",
	"priority",
	"assignee",
	"reporter",
	"creator",
	"created",
	"updated",
	"resolutiondate",
	"labels",
	"components",
	"fixVersions",
	"versions",
	"project",
	"duedate",
	"environment",
	"parent",
	"issuelinks",
	"attachment",
	"subtasks"
];
function getJqlDate(milliseconds) {
	return new Date(milliseconds).toISOString().slice(0, 10);
}
async function searchIssues({ projectKey, since, until, maxPages }) {
	const start = Date.parse(since);
	const end = Date.parse(until);
	if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) throw new Error("Invalid Jira date range.");
	const oneDay = 864e5;
	const lowerDate = getJqlDate(start - oneDay);
	const upperDate = getJqlDate(end + 2 * oneDay);
	const jql = [
		`project = ${projectKey}`,
		`updated >= "${lowerDate}"`,
		`updated < "${upperDate}"`
	].join(" AND ") + " ORDER BY updated DESC";
	const items = [];
	let nextPageToken;
	let pagesFetched = 0;
	let truncated = false;
	for (let page = 1; page <= maxPages; page++) {
		const params = {
			jql,
			maxResults: "100",
			fields: ISSUE_FIELDS.join(",")
		};
		if (nextPageToken) params.nextPageToken = nextPageToken;
		const response = await jiraGet("search/jql", params);
		if (!Array.isArray(response.issues)) throw new Error("Invalid Jira search response.");
		items.push(...response.issues);
		pagesFetched = page;
		nextPageToken = response.nextPageToken || void 0;
		truncated = Boolean(nextPageToken);
		if (!nextPageToken) {
			if (response.isLast === false) truncated = true;
			break;
		}
	}
	return {
		items: items.filter((issue) => {
			const updated = Date.parse(issue.fields.updated ?? "");
			return Number.isFinite(updated) && updated >= start && updated <= end;
		}),
		jql,
		pagesFetched,
		truncated
	};
}
async function getIssueDetails(issueKey) {
	return jiraGet(`issue/${encodeURIComponent(issueKey)}`, { fields: ISSUE_FIELDS.join(",") });
}
async function getIssueComments(issueKey, maxPages = 5) {
	const items = [];
	let startAt = 0;
	let pagesFetched = 0;
	let total = 0;
	let truncated = false;
	for (let page = 1; page <= maxPages; page++) {
		const response = await jiraGet(`issue/${encodeURIComponent(issueKey)}/comment`, {
			startAt: String(startAt),
			maxResults: "100",
			orderBy: "created"
		});
		if (!Array.isArray(response.comments)) throw new Error(`Invalid comments response for ${issueKey}`);
		items.push(...response.comments);
		total = response.total;
		pagesFetched = page;
		startAt = response.startAt + response.comments.length;
		if (startAt >= total || response.comments.length === 0) break;
		truncated = true;
	}
	return {
		items,
		total,
		pagesFetched,
		truncated
	};
}
async function getIssueChangelog(issueKey, maxPages = 5) {
	const items = [];
	let startAt = 0;
	let pagesFetched = 0;
	let total = 0;
	let truncated = false;
	for (let page = 1; page <= maxPages; page++) {
		const response = await jiraGet(`issue/${encodeURIComponent(issueKey)}/changelog`, {
			startAt: String(startAt),
			maxResults: "100"
		});
		if (!Array.isArray(response.values)) throw new Error(`Invalid changelog response for ${issueKey}`);
		items.push(...response.values);
		total = response.total;
		pagesFetched = page;
		startAt = response.startAt + response.values.length;
		if (response.isLast || startAt >= total) break;
		truncated = true;
	}
	return {
		items,
		total,
		pagesFetched,
		truncated
	};
}
function adfToText(value) {
	if (typeof value === "string") return value;
	const chunks = [];
	function visit(node) {
		if (Array.isArray(node)) {
			for (const child of node) visit(child);
			return;
		}
		if (typeof node !== "object" || node === null) return;
		const obj = node;
		if (obj.type === "text" && typeof obj.text === "string") {
			chunks.push(obj.text);
			return;
		}
		if (obj.type === "hardBreak") {
			chunks.push("\n");
			return;
		}
		if (Array.isArray(obj.content)) visit(obj.content);
		if ([
			"paragraph",
			"heading",
			"listItem",
			"blockquote"
		].includes(String(obj.type))) chunks.push("\n");
	}
	visit(value);
	return chunks.join("").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim() || null;
}
async function capture(task) {
	try {
		return {
			data: await task(),
			error: null
		};
	} catch (error) {
		return {
			data: null,
			error: error instanceof Error ? error.message : String(error)
		};
	}
}
async function mapLimit(items, limit, mapper) {
	const results = new Array(items.length);
	let nextIndex = 0;
	await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
		while (true) {
			const index = nextIndex++;
			if (index >= items.length) return;
			results[index] = await mapper(items[index]);
		}
	}));
	return results;
}
async function collectIssueDetails(issue, maxPages) {
	const key = issue.key;
	const [details, comments, changelog] = await Promise.all([
		capture(() => getIssueDetails(key)),
		capture(() => getIssueComments(key, maxPages)),
		capture(() => getIssueChangelog(key, maxPages))
	]);
	const errors = [
		details.error,
		comments.error,
		changelog.error
	].filter((error) => error !== null);
	const issueData = details.data ?? issue;
	const fields = issueData.fields ?? {};
	const commentItems = comments.data?.items ?? [];
	return {
		key,
		url: getJiraBrowseUrl(key),
		issue: issueData,
		descriptionText: adfToText(fields.description),
		comments: {
			...comments.data,
			items: commentItems.map((comment) => ({
				...comment,
				bodyText: adfToText(comment.body)
			}))
		},
		changelog: changelog.data,
		errors,
		pagination: {
			commentsTruncated: comments.data?.truncated ?? false,
			changelogTruncated: changelog.data?.truncated ?? false
		}
	};
}
async function collectJiraProject({ projectKey, since, until, maxPages = 5, maxDetailedIssues = 10 }) {
	if (!/^[A-Z][A-Z0-9_]*$/.test(projectKey)) throw new Error("Invalid Jira project key.");
	const search = await searchIssues({
		projectKey,
		since,
		until,
		maxPages
	});
	const selectedIssues = search.items.slice(0, maxDetailedIssues);
	const details = await mapLimit(selectedIssues, 3, (issue) => collectIssueDetails(issue, maxPages));
	const warnings = [];
	if (search.truncated) warnings.push("Jira search reached the pagination limit.");
	if (search.items.length > selectedIssues.length) warnings.push(`Only ${selectedIssues.length} of ${search.items.length} tickets were enriched.`);
	for (const result of details) {
		if (result.errors.length > 0) warnings.push(`${result.key}: ${result.errors.join("; ")}`);
		if (result.pagination.commentsTruncated || result.pagination.changelogTruncated) warnings.push(`${result.key}: comments or changelog reached the pagination limit.`);
	}
	return {
		source: "jira",
		project: { key: projectKey },
		dateRange: {
			since,
			until
		},
		search: {
			jql: search.jql,
			total: search.items.length,
			pagesFetched: search.pagesFetched,
			truncated: search.truncated,
			items: search.items
		},
		enrichedTickets: {
			total: details.length,
			items: details
		},
		collection: {
			collectedAt: (/* @__PURE__ */ new Date()).toISOString(),
			complete: warnings.length === 0,
			warnings
		}
	};
}
function slackTimestamp(value) {
	const seconds = Number(value);
	if (!Number.isFinite(seconds)) return null;
	const date = /* @__PURE__ */ new Date(seconds * 1e3);
	return Number.isNaN(date.getTime()) ? null : date.toISOString();
}
function normalizeSlackActor(message) {
	const userId = asString(message.user) ?? asString(message.bot_id);
	if (!userId) return null;
	return {
		id: userId,
		name: null,
		username: null,
		avatarUrl: null,
		url: null
	};
}
function normalizeSlackCollection(input) {
	const data = asObject(input);
	const channel = asObject(data.channel);
	const channelId = asString(channel.id) ?? "unknown";
	const channelName = asString(channel.name) ?? "unknown";
	const messagesData = asObject(data.messages);
	const threadsData = asObject(data.threads);
	const entries = [];
	const seen = /* @__PURE__ */ new Set();
	for (const value of asArray(messagesData.items)) {
		const message = asObject(value);
		const ts = asString(message.ts);
		if (!ts) continue;
		const identity = `${channelId}:${ts}`;
		if (seen.has(identity)) continue;
		seen.add(identity);
		const replyCount = asNumber(message.reply_count) ?? 0;
		entries.push({
			message: value,
			parentTs: asString(message.thread_ts) ?? (replyCount > 0 ? ts : null),
			parent: null,
			isReply: false
		});
	}
	for (const value of asArray(threadsData.items)) {
		const thread = asObject(value);
		const parentTs = asString(thread.parentTs) ?? asString(asObject(thread.parent).ts);
		const parent = thread.parent ?? null;
		for (const reply of asArray(thread.replies)) {
			const ts = asString(asObject(reply).ts);
			if (!ts) continue;
			const identity = `${channelId}:${ts}`;
			if (seen.has(identity)) continue;
			seen.add(identity);
			entries.push({
				message: reply,
				parentTs,
				parent,
				isReply: true
			});
		}
	}
	const collectedAt = asString(asObject(data.collection).collectedAt) ?? (/* @__PURE__ */ new Date()).toISOString();
	return entries.map((entry) => {
		const message = asObject(entry.message);
		const ts = asString(message.ts) ?? "";
		const text = asString(message.text);
		const timestamp = slackTimestamp(ts);
		const edited = asObject(message.edited);
		const timestamps = emptyTimestamps();
		timestamps.createdAt = timestamp;
		timestamps.authoredAt = timestamp;
		timestamps.updatedAt = slackTimestamp(edited.ts);
		const replyCount = asNumber(message.reply_count) ?? 0;
		const threadRootTs = entry.parentTs ?? asString(message.thread_ts);
		return {
			id: `slack:${channelId}:message:${ts}`,
			source: "slack",
			kind: "message",
			scope: {
				type: "channel",
				id: channelId,
				name: channelName
			},
			externalId: `${channelId}:${ts}`,
			title: text?.split("\n")[0] || "Slack message",
			description: text,
			url: null,
			author: normalizeSlackActor(message),
			providerStatus: asString(message.subtype),
			labels: [],
			timestamps,
			lifecycle: unknownLifecycle(),
			content: {
				channelId,
				channelName,
				messageType: asString(message.type),
				subtype: asString(message.subtype),
				threadRootTs,
				isThreadReply: entry.isReply,
				replyCount,
				files: asArray(message.files),
				attachments: asArray(message.attachments),
				blocks: asArray(message.blocks),
				reactions: asArray(message.reactions)
			},
			provenance: {
				provider: "slack",
				apiUrl: entry.isReply ? "https://slack.com/api/conversations.replies" : "https://slack.com/api/conversations.history",
				collectedAt
			}
		};
	});
}
function normalizeJiraActor(value) {
	const user = asObject(value);
	const id = asString(user.accountId) ?? asString(user.key) ?? asString(user.name);
	const name = asString(user.displayName);
	if (!id && !name) return null;
	return {
		id: id ?? null,
		name: name ?? null,
		username: asString(user.name),
		avatarUrl: asString(asObject(user.avatarUrls)["48x48"]),
		url: asString(user.self)
	};
}
function normalizeComments(value) {
	const comments = asObject(value);
	return {
		total: asNumber(comments.total) ?? 0,
		pagesFetched: asNumber(comments.pagesFetched) ?? 0,
		truncated: comments.truncated === true,
		items: asArray(comments.items).map((item) => {
			const comment = asObject(item);
			return {
				id: asString(comment.id),
				author: normalizeJiraActor(comment.author),
				body: asString(comment.bodyText) ?? adfToText(comment.body),
				createdAt: asString(comment.created),
				updatedAt: asString(comment.updated),
				visibility: comment.visibility ?? null
			};
		})
	};
}
function normalizeChangelog(value) {
	const changelog = asObject(value);
	return {
		total: asNumber(changelog.total) ?? 0,
		pagesFetched: asNumber(changelog.pagesFetched) ?? 0,
		truncated: changelog.truncated === true,
		items: asArray(changelog.items).map((item) => {
			const history = asObject(item);
			return {
				id: asString(history.id),
				author: normalizeJiraActor(history.author),
				createdAt: asString(history.created),
				changes: asArray(history.items).map((change) => {
					const field = asObject(change);
					return {
						field: asString(field.field),
						fieldId: asString(field.fieldId),
						from: asString(field.from),
						fromString: asString(field.fromString),
						to: asString(field.to),
						toString: asString(field.toString)
					};
				})
			};
		})
	};
}
function normalizeJiraCollection(input) {
	const data = asObject(input);
	const projectKey = asString(asObject(data.project).key) ?? "unknown";
	const search = asObject(data.search);
	const enrichedTickets = asObject(data.enrichedTickets);
	const collectedAt = asString(asObject(data.collection).collectedAt) ?? (/* @__PURE__ */ new Date()).toISOString();
	const enrichmentMap = /* @__PURE__ */ new Map();
	for (const value of asArray(enrichedTickets.items)) {
		const enriched = asObject(value);
		const key = asString(enriched.key);
		if (key) enrichmentMap.set(key, enriched);
	}
	return asArray(search.items).map((value) => {
		const searchIssue = asObject(value);
		const key = asString(searchIssue.key) ?? "unknown";
		const enrichment = enrichmentMap.get(key) ?? {};
		const issue = Object.keys(asObject(enrichment.issue)).length > 0 ? asObject(enrichment.issue) : searchIssue;
		const fields = asObject(issue.fields);
		const timestamps = emptyTimestamps();
		timestamps.createdAt = asString(fields.created);
		timestamps.updatedAt = asString(fields.updated);
		timestamps.closedAt = asString(fields.resolutiondate);
		const status = asObject(fields.status);
		const issueType = asObject(fields.issuetype);
		const priority = asObject(fields.priority);
		const description = asString(enrichment.descriptionText) ?? adfToText(fields.description);
		const errors = asArray(enrichment.errors).filter((error) => typeof error === "string");
		const comments = normalizeComments(enrichment.comments);
		const changelog = normalizeChangelog(enrichment.changelog);
		return {
			id: `jira:${projectKey}:ticket:${key}`,
			source: "ticket_tracker",
			kind: "ticket",
			scope: {
				type: "project",
				id: projectKey,
				name: projectKey
			},
			externalId: key,
			title: asString(fields.summary) ?? "",
			description,
			url: asString(enrichment.url) ?? asString(issue.self),
			author: normalizeJiraActor(fields.reporter),
			providerStatus: asString(status.name),
			labels: asArray(fields.labels).filter((label) => typeof label === "string"),
			timestamps,
			lifecycle: unknownLifecycle(),
			content: {
				issueType: asString(issueType.name),
				status: {
					name: asString(status.name),
					category: asString(asObject(status.statusCategory).name)
				},
				priority: asString(priority.name),
				assignee: normalizeJiraActor(fields.assignee),
				reporter: normalizeJiraActor(fields.reporter),
				creator: normalizeJiraActor(fields.creator),
				components: asArray(fields.components),
				fixVersions: asArray(fields.fixVersions),
				affectedVersions: asArray(fields.versions),
				dueDate: asString(fields.duedate),
				environmentText: adfToText(fields.environment),
				parent: fields.parent ?? null,
				issueLinks: asArray(fields.issuelinks),
				subtasks: asArray(fields.subtasks),
				attachments: asArray(fields.attachment),
				comments,
				changelog,
				enrichmentAvailable: Object.keys(enrichment).length > 0,
				enrichmentErrors: errors
			},
			provenance: {
				provider: "jira",
				apiUrl: asString(issue.self),
				collectedAt
			}
		};
	});
}
const SLACK_API = "https://slack.com/api";
async function slackRequest(method, params) {
	const token = process.env.SLACK_BOT_TOKEN;
	if (!token) throw new Error("SLACK_BOT_TOKEN is not configured.");
	const body = new URLSearchParams(params);
	const response = await fetch(`${SLACK_API}/${method}`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${token}`,
			"Content-Type": "application/x-www-form-urlencoded"
		},
		body,
		signal: AbortSignal.timeout(2e4)
	});
	if (response.status === 429) {
		const retryAfter = response.headers.get("Retry-After");
		throw new Error(`Slack rate limit reached. Retry after ${retryAfter ?? "unknown"} seconds.`);
	}
	if (!response.ok) throw new Error(`Slack HTTP error: ${response.status}`);
	const data = await response.json();
	if (!data.ok) throw new Error([
		`Method: ${method}`,
		`Error: ${data.error ?? "Unknown error"}`,
		`Needed scopes: ${data.needed ?? "Not provided"}`,
		`Provided scopes: ${data.provided ?? "Not provided"}`
	].join("\n"));
	return data;
}
async function slackPaginate(method, params, collectionKey, maxPages = 5, pageSize = 15) {
	const items = [];
	let cursor;
	let pagesFetched = 0;
	let truncated = false;
	for (let page = 1; page <= maxPages; page++) {
		const response = await slackRequest(method, {
			...params,
			limit: String(pageSize),
			...cursor ? { cursor } : {}
		});
		const pageItems = response[collectionKey];
		if (!Array.isArray(pageItems)) throw new Error(`Expected ${collectionKey} in Slack ${method} response.`);
		items.push(...pageItems);
		pagesFetched = page;
		cursor = response.response_metadata?.next_cursor || void 0;
		truncated = Boolean(cursor);
		if (!cursor) break;
	}
	return {
		items,
		pagesFetched,
		truncated
	};
}
async function listChannels(maxPages = 10) {
	return slackPaginate("conversations.list", {
		types: "public_channel",
		exclude_archived: "true"
	}, "channels", maxPages, 200);
}
async function findChannel(channelName) {
	const identifier = channelName.trim();
	const name = identifier.replace(/^#/, "").trim().toLowerCase();
	const result = await listChannels();
	const channel = result.items.find((item) => item.id === identifier || item.name.toLowerCase() === name);
	if (!channel) throw new Error(`Channel "${identifier}" was not found or is not accessible to the Slack app.`);
	if (channel.is_member === false) throw new Error(`The Slack bot is not a member of #${channel.name}. Invite it to the channel.`);
	return {
		channel,
		pagination: {
			pagesFetched: result.pagesFetched,
			truncated: result.truncated
		}
	};
}
function toSlackTimestamp(date) {
	const milliseconds = Date.parse(date);
	if (!Number.isFinite(milliseconds)) throw new Error(`Invalid date: ${date}`);
	return (milliseconds / 1e3).toFixed(6);
}
async function getChannelHistory(channelId, since, until, maxPages = 5) {
	const result = await slackPaginate("conversations.history", {
		channel: channelId,
		oldest: toSlackTimestamp(since),
		latest: toSlackTimestamp(until),
		inclusive: "true"
	}, "messages", maxPages);
	const start = Date.parse(since);
	const end = Date.parse(until);
	const items = result.items.filter((message) => {
		const timestamp = Number(message.ts) * 1e3;
		return Number.isFinite(timestamp) && timestamp >= start && timestamp <= end;
	});
	items.sort((a, b) => Number(a.ts) - Number(b.ts));
	return {
		...result,
		items
	};
}
async function getThreadReplies(channelId, threadTs, since, until, maxPages = 5) {
	const result = await slackPaginate("conversations.replies", {
		channel: channelId,
		ts: threadTs,
		oldest: (Date.parse(since) / 1e3).toFixed(6),
		latest: (Date.parse(until) / 1e3).toFixed(6),
		inclusive: "true"
	}, "messages", maxPages);
	const replies = result.items.filter((message) => message.ts !== threadTs);
	replies.sort((a, b) => Number(a.ts) - Number(b.ts));
	return {
		...result,
		items: replies
	};
}
async function collectSlackChannel({ channelName, since, until, maxPages = 5, maxThreadRoots = 5 }) {
	const start = Date.parse(since);
	const end = Date.parse(until);
	if (!Number.isFinite(start) || !Number.isFinite(end) || start > end) throw new Error("Invalid date range.");
	const { channel, pagination: channelPagination } = await findChannel(channelName);
	const history = await getChannelHistory(channel.id, since, until, maxPages);
	const threadRoots = history.items.filter((message) => (message.reply_count ?? 0) > 0);
	const selectedRoots = threadRoots.slice(0, maxThreadRoots);
	const threads = [];
	const warnings = [];
	for (const root of selectedRoots) try {
		const result = await getThreadReplies(channel.id, root.ts, since, until, maxPages);
		threads.push({
			parentTs: root.ts,
			parent: root,
			replies: result.items,
			pagination: {
				pagesFetched: result.pagesFetched,
				truncated: result.truncated
			}
		});
		if (result.truncated) warnings.push(`Thread ${root.ts} has additional pages.`);
	} catch (error) {
		const message = error instanceof Error ? error.message : String(error);
		warnings.push(`Failed to collect thread ${root.ts}: ${message}`);
		threads.push({
			parentTs: root.ts,
			parent: root,
			replies: [],
			error: message
		});
	}
	if (history.truncated) warnings.push("Channel history reached the page limit.");
	if (channelPagination.truncated) warnings.push("Channel discovery reached the page limit.");
	if (threadRoots.length > selectedRoots.length) warnings.push(`Only ${selectedRoots.length} of ${threadRoots.length} threads were collected.`);
	return {
		source: "slack",
		channel: {
			id: channel.id,
			name: channel.name,
			isPrivate: channel.is_private ?? false
		},
		dateRange: {
			since,
			until
		},
		messages: {
			total: history.items.length,
			items: history.items,
			pagination: {
				pagesFetched: history.pagesFetched,
				truncated: history.truncated
			}
		},
		threads: {
			total: threadRoots.length,
			collected: threads.length,
			items: threads
		},
		collection: {
			collectedAt: (/* @__PURE__ */ new Date()).toISOString(),
			complete: warnings.length === 0,
			warnings
		}
	};
}
object({
	drafts: array(object({
		unitId: string(),
		title: string(),
		body: string(),
		evidenceRecordIds: array(string())
	})),
	warnings: array(string())
});
const MAX_LOG_LENGTH = 12e3;
const SECRET_KEY = /token|secret|password|authorization|api[-_]?key|credential/i;
function redact(value, seen = /* @__PURE__ */ new WeakSet()) {
	if (typeof value === "bigint") return value.toString();
	if (value instanceof Error) return {
		name: value.name,
		message: value.message,
		stack: value.stack
	};
	if (Array.isArray(value)) return value.map((item) => redact(item, seen));
	if (typeof value !== "object" || value === null) return value;
	if (seen.has(value)) return "[Circular]";
	seen.add(value);
	return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, SECRET_KEY.test(key) ? "[REDACTED]" : redact(item, seen)]));
}
/** Structured debug output for eve's local log stream (`eve dev` / `eve logs`). */
function debugLog(label, value, always = false) {
	if (!always && process.env.NODE_ENV === "production" && process.env.EVE_DEBUG !== "true") return;
	let detail = "";
	if (value !== void 0) {
		try {
			detail = JSON.stringify(redact(value));
		} catch {
			detail = String(value);
		}
		if (detail.length > MAX_LOG_LENGTH) detail = `${detail.slice(0, MAX_LOG_LENGTH)}… [truncated]`;
	}
	console.log(`[eve-debug] ${(/* @__PURE__ */ new Date()).toISOString()} ${label}${detail ? ` ${detail}` : ""}`);
}
function getWarnings(value) {
	if (!value || typeof value !== "object") return [];
	const root = value;
	const directWarnings = root.warnings;
	if (Array.isArray(directWarnings)) return directWarnings.filter((item) => typeof item === "string");
	const collection = root.collection;
	if (collection && typeof collection === "object") {
		const warnings = collection.warnings;
		if (Array.isArray(warnings)) return warnings.filter((item) => typeof item === "string");
	}
	return [];
}
function sourceSuccess(records, warnings = []) {
	return {
		status: warnings.length > 0 ? "partial" : "success",
		records,
		warnings
	};
}
function sourceFailure(error) {
	return {
		status: "failed",
		records: [],
		warnings: [error instanceof Error ? error.message : String(error)]
	};
}
const InputSchema = object({
	since: string().min(10),
	until: string().min(10),
	github: object({ repository: string().min(1).optional() }).nullish(),
	slack: object({ channelName: string().min(1).optional() }).nullish(),
	jira: object({ projectKey: string().min(1).optional() }).nullish()
}).strict().refine((input) => Boolean(input.github?.repository || input.slack?.channelName || input.jira?.projectKey), { message: "At least one data source must be provided." });
async function collectGithubStep(repository, since, until) {
	debugLog("collectGithubStep:start", {
		repository,
		since,
		until
	});
	try {
		const result = await collectGitHubRepository({
			repository,
			since,
			until
		});
		const stepResult = sourceSuccess(result.records, getWarnings(result));
		debugLog("collectGithubStep:finish", stepResult);
		return stepResult;
	} catch (error) {
		debugLog("collectGithubStep:error", error);
		return sourceFailure(error);
	}
}
async function collectSlackStep(channelName, since, until) {
	debugLog("collectSlackStep:start", {
		channelName,
		since,
		until
	});
	try {
		const raw = await collectSlackChannel({
			channelName,
			since,
			until
		});
		const stepResult = sourceSuccess(normalizeSlackCollection(raw), getWarnings(raw));
		debugLog("collectSlackStep:finish", stepResult);
		return stepResult;
	} catch (error) {
		debugLog("collectSlackStep:error", error);
		return sourceFailure(error);
	}
}
async function collectJiraStep(projectKey, since, until) {
	debugLog("collectJiraStep:start", {
		projectKey,
		since,
		until
	});
	try {
		const raw = await collectJiraProject({
			projectKey,
			since,
			until
		});
		const stepResult = sourceSuccess(normalizeJiraCollection(raw), getWarnings(raw));
		debugLog("collectJiraStep:finish", stepResult);
		return stepResult;
	} catch (error) {
		debugLog("collectJiraStep:error", error);
		return sourceFailure(error);
	}
}
const SemanticDecisionSchema = object({
	candidateId: string(),
	recordAId: string(),
	recordBId: string(),
	decision: _enum([
		"related",
		"not_related",
		"uncertain"
	]),
	confidence: _enum(["low", "medium"]),
	rationale: string(),
	evidence: object({
		recordAQuote: string(),
		recordBQuote: string()
	}).nullable()
});
object({ decisions: array(SemanticDecisionSchema) });
async function getGeneratedAtStep() {
	return (/* @__PURE__ */ new Date()).toISOString();
}
async function saveReleasePackageFiles(ctx, input) {
	const sandbox = await ctx.getSandbox();
	const safeCallId = input.callId.replace(/[^a-zA-Z0-9_-]/g, "_");
	const filename = `release-notes-${input.audience}-${safeCallId}`;
	const markdownPath = `/workspace/${filename}.md`;
	const jsonPath = `/workspace/${filename}.json`;
	await sandbox.writeTextFile({
		path: markdownPath,
		content: input.markdown
	});
	await sandbox.writeTextFile({
		path: jsonPath,
		content: input.json
	});
	return {
		markdownPath,
		jsonPath,
		status: "saved"
	};
}
defineWorkflowTool({
	description: "Collect release evidence from GitHub, Slack and Jira, correlate it, and analyze customer-facing product changes.",
	inputSchema: InputSchema,
	execute
});
async function execute(input, ctx) {
	throw new Error("You attempted to execute workflow execute function directly. To start a workflow, use start(execute) from eve/workflow/api");
}
f("step//./agent/tools/run_release_analysis//collectGithubStep", withWorkflowStepScope(collectGithubStep));
f("step//./agent/tools/run_release_analysis//collectGithubStep:eve-authorization", withWorkflowStepAuthorization(collectGithubStep));
f("step//./agent/tools/run_release_analysis//collectSlackStep", withWorkflowStepScope(collectSlackStep));
f("step//./agent/tools/run_release_analysis//collectSlackStep:eve-authorization", withWorkflowStepAuthorization(collectSlackStep));
f("step//./agent/tools/run_release_analysis//collectJiraStep", withWorkflowStepScope(collectJiraStep));
f("step//./agent/tools/run_release_analysis//collectJiraStep:eve-authorization", withWorkflowStepAuthorization(collectJiraStep));
f("step//./agent/tools/run_release_analysis//getGeneratedAtStep", withWorkflowStepScope(getGeneratedAtStep));
f("step//./agent/tools/run_release_analysis//getGeneratedAtStep:eve-authorization", withWorkflowStepAuthorization(getGeneratedAtStep));
f("step//./agent/tools/run_release_analysis//saveReleasePackageFiles", withWorkflowStepScope(saveReleasePackageFiles));
f("step//./agent/tools/run_release_analysis//saveReleasePackageFiles:eve-authorization", withWorkflowStepAuthorization(saveReleasePackageFiles));
execute.workflowId = "workflow//./agent/tools/run_release_analysis//execute";
const POST = Bi("globalThis.__private_workflows = new Map();\n(function () {\nvar completeLegacyDriverStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//completeLegacyDriverStep\");\nvar interruptLegacySessionStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//interruptLegacySessionStep\");\nvar prepareLegacySessionStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//prepareLegacySessionStep\");\nconst SESSION_INBOX_CONTEXT_KEY = `eve.sessionInbox`;\nconst SESSION_INBOX_SESSION_ID_METADATA_KEY = `sessionId`;\nfunction sessionCommandHookToken(e) {\n	return `eve:session:${e}:inbox`;\n}\nconst SESSION_INBOX_HOOK_TOKEN_PREFIX = `eve:inbox:v1:`;\nfunction sessionInboxHookToken(e) {\n	return `${SESSION_INBOX_HOOK_TOKEN_PREFIX}${e}`;\n}\nasync function claimHookOwnership(e) {\n	let t;\n	try {\n		t = await e.getConflict();\n	} catch (t) {\n		return await disposeAndThrow(e, t);\n	}\n	if (t !== null) return await disposeAndThrow(e, createHookConflictError(e.token, t.runId));\n}\nasync function disposeHook(e) {\n	await e.dispose();\n}\nasync function disposeAndThrow(e, t) {\n	try {\n		await disposeHook(e);\n	} catch {}\n	throw t;\n}\nfunction isHookConflictError(e) {\n	return typeof e == `object` && !!e && `name` in e && e.name === `HookConflictError`;\n}\nfunction isHookForceClaimedError(e) {\n	return typeof e == `object` && !!e && `name` in e && e.name === `HookForceClaimedError` && `claimedByRunId` in e && typeof e.claimedByRunId == `string`;\n}\nfunction createHookConflictError(e, t) {\n	let n = ` (run \"${t}\")`;\n	return Object.assign(Error(`Hook token \"${e}\" is already in use${n}`), {\n		conflictingRunId: t,\n		name: `HookConflictError`,\n		token: e\n	});\n}\nvar e$1 = Object.create;\nvar t$1 = Object.defineProperty;\nvar n$1 = Object.getOwnPropertyDescriptor;\nvar r$1 = Object.getOwnPropertyNames;\nvar i$1 = Object.getPrototypeOf;\nvar a$1 = Object.prototype.hasOwnProperty;\nvar o$1 = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports);\nvar s$1 = (e, i, o, s) => {\n	if (i && typeof i == `object` || typeof i == `function`) for (var c = r$1(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a$1.call(e, d) && d !== o && t$1(e, d, {\n		get: ((e) => i[e]).bind(null, d),\n		enumerable: !(s = n$1(i, d)) || s.enumerable\n	});\n	return e;\n};\nvar c = (n, r, o) => (o = n == null ? {} : e$1(i$1(n)), s$1(r || !n || !n.__esModule || !a$1.call(n, `default`) ? t$1(o, `default`, {\n	value: n,\n	enumerable: !0\n}) : o, n));\nvar u$1 = c(o$1(((e, t) => {\n	var n = 1e3, r = n * 60, i = r * 60, a = i * 24, o = a * 7, s = a * 365.25;\n	t.exports = function(e, t) {\n		t ||= {};\n		var n = typeof e;\n		if (n === `string` && e.length > 0) return c(e);\n		if (n === `number` && isFinite(e)) return t.long ? u(e) : l(e);\n		throw Error(`val is not a non-empty string or a valid number. val=` + JSON.stringify(e));\n	};\n	function c(e) {\n		if (e = String(e), !(e.length > 100)) {\n			var t = /^(-?(?:\\d+)?\\.?\\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(e);\n			if (t) {\n				var c = parseFloat(t[1]);\n				switch ((t[2] || `ms`).toLowerCase()) {\n					case `years`:\n					case `year`:\n					case `yrs`:\n					case `yr`:\n					case `y`: return c * s;\n					case `weeks`:\n					case `week`:\n					case `w`: return c * o;\n					case `days`:\n					case `day`:\n					case `d`: return c * a;\n					case `hours`:\n					case `hour`:\n					case `hrs`:\n					case `hr`:\n					case `h`: return c * i;\n					case `minutes`:\n					case `minute`:\n					case `mins`:\n					case `min`:\n					case `m`: return c * r;\n					case `seconds`:\n					case `second`:\n					case `secs`:\n					case `sec`:\n					case `s`: return c * n;\n					case `milliseconds`:\n					case `millisecond`:\n					case `msecs`:\n					case `msec`:\n					case `ms`: return c;\n					default: return;\n				}\n			}\n		}\n	}\n	function l(e) {\n		var t = Math.abs(e);\n		return t >= a ? Math.round(e / a) + `d` : t >= i ? Math.round(e / i) + `h` : t >= r ? Math.round(e / r) + `m` : t >= n ? Math.round(e / n) + `s` : e + `ms`;\n	}\n	function u(e) {\n		var t = Math.abs(e);\n		return t >= a ? d(e, t, a, `day`) : t >= i ? d(e, t, i, `hour`) : t >= r ? d(e, t, r, `minute`) : t >= n ? d(e, t, n, `second`) : e + ` ms`;\n	}\n	function d(e, t, n, r) {\n		var i = t >= n * 1.5;\n		return Math.round(e / n) + ` ` + r + (i ? `s` : ``);\n	}\n}))(), 1);\nfunction d$1(e) {\n	let t = f$1(e);\n	if (Number.isNaN(t.getTime())) throw Error(typeof e == `object` ? `Invalid date: the Date object does not hold a valid time.` : `Invalid duration: ${JSON.stringify(e)} ends past the latest time a Date can represent.`);\n	return t;\n}\nfunction f$1(e) {\n	if (typeof e == `string`) {\n		let t = (0, u$1.default)(e);\n		if (typeof t != `number` || t < 0) throw Error(`Invalid duration: \"${e}\". Expected a valid duration string like \"1s\", \"1m\", \"1h\", etc.`);\n		return new Date(Date.now() + t);\n	}\n	if (typeof e == `number`) {\n		if (e < 0 || !Number.isFinite(e)) throw Error(`Invalid duration: ${e}. Expected a non-negative finite number of milliseconds.`);\n		return new Date(Date.now() + e);\n	}\n	if (e instanceof Date || e && typeof e == `object` && typeof e.getTime == `function`) return e instanceof Date ? e : new Date(e.getTime());\n	throw Error(`Invalid duration parameter. Expected a duration string, number (milliseconds), or Date object.`);\n}\nconst p$1 = {\n	USER_ERROR: `USER_ERROR`,\n	RUNTIME_ERROR: `RUNTIME_ERROR`,\n	CORRUPTED_EVENT_LOG: `CORRUPTED_EVENT_LOG`,\n	REPLAY_DIVERGENCE: `REPLAY_DIVERGENCE`,\n	MAX_DELIVERIES_EXCEEDED: `MAX_DELIVERIES_EXCEEDED`,\n	MAX_EVENTS_EXCEEDED: `MAX_EVENTS_EXCEEDED`,\n	REPLAY_TIMEOUT: `REPLAY_TIMEOUT`,\n	STREAM_ERROR: `STREAM_ERROR`,\n	WORLD_CONTRACT_ERROR: `WORLD_CONTRACT_ERROR`,\n	DEPLOYMENT_MISMATCH: `DEPLOYMENT_MISMATCH`,\n	WORKFLOW_NOT_REGISTERED: `WORKFLOW_NOT_REGISTERED`\n};\nfunction m$1(e) {\n	return typeof e == `object` && !!e && `name` in e && `message` in e;\n}\nfunction h$1(e, t) {\n	if (t.length === 0) return e;\n	let n = [e];\n	return t.forEach((e, r) => {\n		let i = r === t.length - 1, a = i ? `╰▶ ` : `├▶ `, o = i ? `   ` : `│  `;\n		`${e.label}: ${e.value}`.split(`\n`).forEach((e, t) => {\n			n.push(`${t === 0 ? a : o}${e}`);\n		});\n	}), n.join(`\n`);\n}\nfunction g$1(e, t) {\n	let n = [];\n	return e && n.push({\n		label: `hint`,\n		value: e\n	}), t && n.push({\n		label: `docs`,\n		value: `https://workflow-sdk.dev/err/${t}`\n	}), n;\n}\nconst y$1 = {\n	NODE_JS_MODULE_IN_WORKFLOW: `node-js-module-in-workflow`,\n	START_INVALID_WORKFLOW_FUNCTION: `start-invalid-workflow-function`,\n	SERIALIZATION_FAILED: `serialization-failed`,\n	WEBHOOK_INVALID_RESPOND_WITH_VALUE: `webhook-invalid-respond-with-value`,\n	WEBHOOK_RESPONSE_NOT_SENT: `webhook-response-not-sent`,\n	FETCH_IN_WORKFLOW_FUNCTION: `fetch-in-workflow`,\n	TIMEOUT_FUNCTIONS_IN_WORKFLOW: `timeout-in-workflow`,\n	HOOK_CONFLICT: `hook-conflict`,\n	HOOK_FORCE_CLAIMED: `hook-force-claimed`,\n	RATE_LIMIT_MAX_WAIT: `rate-limit-max-wait`,\n	CORRUPTED_EVENT_LOG: `corrupted-event-log`,\n	REPLAY_DIVERGENCE: `replay-divergence`,\n	STEP_NOT_REGISTERED: `step-not-registered`,\n	WORKFLOW_NOT_REGISTERED: `workflow-not-registered`,\n	RUNTIME_DECRYPTION_FAILED: `runtime-decryption-failed`,\n	DEPLOYMENT_MISMATCH: `deployment-mismatch`,\n	MAX_EVENTS_EXCEEDED: `max-events-exceeded`,\n	REPLAY_TIMEOUT: `replay-timeout`\n};\nvar b$1 = class extends Error {\n	cause;\n	constructor(e, t) {\n		let n = h$1(e, g$1(void 0, t?.slug));\n		super(n, { cause: t?.cause }), t?.cause !== void 0 && (this.cause = t.cause), t?.cause instanceof Error && (this.stack = `${this.stack}\\nCaused by: ${t.cause.stack}`);\n	}\n	static is(e) {\n		return m$1(e) && e.name === `WorkflowError`;\n	}\n};\nvar x$1 = class extends b$1 {\n	status;\n	code;\n	url;\n	retryAfter;\n	field;\n	reason;\n	constructor(e, t) {\n		super(e, { cause: t?.cause }), this.name = `WorkflowWorldError`, this.status = t?.status, this.code = t?.code, this.url = t?.url, this.retryAfter = t?.retryAfter, this.field = t?.field, this.reason = t?.reason;\n	}\n	static is(e) {\n		return m$1(e) && e.name === `WorkflowWorldError`;\n	}\n};\nvar C$1 = class extends b$1 {\n	runId;\n	stage;\n	constructor(e, t, n) {\n		let r = m$1(n) ? n.message : n === void 0 ? `unknown error` : String(n);\n		super(`Could not confirm whether workflow run \"${e}\" was ${t === `queue` ? `queued` : `admitted`}: ${r}. Retrying with the same hook token is safe while the token is held: it never admits a second run while the first one holds it.`, { cause: n }), this.name = `WorkflowStartError`, this.runId = e, this.stage = t;\n	}\n	static is(e) {\n		return m$1(e) && e.name === `WorkflowStartError`;\n	}\n};\nvar O$1 = class extends b$1 {\n	constructor(e, t) {\n		super(e, { ...t }), this.name = `WorkflowRuntimeError`;\n	}\n	static is(e) {\n		return m$1(e) && e.name === `WorkflowRuntimeError`;\n	}\n};\nvar k$1 = class extends O$1 {\n	constructor(e, t) {\n		super(e, {\n			cause: t?.cause,\n			slug: y$1.RUNTIME_DECRYPTION_FAILED\n		}), this.name = `RuntimeDecryptionError`, t?.context !== void 0 && (this.context = t.context);\n	}\n	static is(e) {\n		return m$1(e) && e.name === `RuntimeDecryptionError`;\n	}\n};\nvar j$1 = class extends b$1 {\n	token;\n	conflictingRunId;\n	kind;\n	constructor(e, t, n) {\n		super(n?.kind === `start` ? `No run was created: workflow run \"${t}\" already owns this hook token` : `Hook token \"${e}\" is already in use by another workflow${t ? ` (run \"${t}\")` : ``}`, { slug: y$1.HOOK_CONFLICT }), this.name = `HookConflictError`, this.token = e, t !== void 0 && (this.conflictingRunId = t), n?.kind !== void 0 && (this.kind = n.kind);\n	}\n	static is(e) {\n		return m$1(e) && e.name === `HookConflictError`;\n	}\n};\nvar M$1 = class extends b$1 {\n	token;\n	claimedByRunId;\n	claimedByHookId;\n	constructor(e, t, n) {\n		super(`Hook token \"${e}\" was force-claimed by another workflow (run \"${t}\")`, { slug: y$1.HOOK_FORCE_CLAIMED }), this.name = `HookForceClaimedError`, this.token = e, this.claimedByRunId = t, n !== void 0 && (this.claimedByHookId = n);\n	}\n	static is(e) {\n		return m$1(e) && e.name === `HookForceClaimedError`;\n	}\n};\nvar N$1 = class extends b$1 {\n	key;\n	wouldAcquireAt;\n	constructor(e, t) {\n		super(`Rate limit \"${e}\" has no slot within the call's maxWait` + (t ? ` (next slot at ${t.toISOString()})` : ``), { slug: y$1.RATE_LIMIT_MAX_WAIT }), this.name = `RateLimitMaxWaitError`, this.key = e, t !== void 0 && (this.wouldAcquireAt = t);\n	}\n	static is(e) {\n		return m$1(e) && e.name === `RateLimitMaxWaitError`;\n	}\n};\nvar z$1 = class extends x$1 {\n	constructor(e, t) {\n		super(e, {\n			code: p$1.STREAM_ERROR,\n			cause: t?.cause,\n			url: t?.url,\n			status: t?.status\n		}), this.name = `StreamError`;\n	}\n	static is(e) {\n		return m$1(e) && e.name === `StreamError`;\n	}\n};\nvar W = class extends Error {\n	fatal = !0;\n	constructor(e) {\n		super(e), this.name = `FatalError`;\n	}\n	static is(e) {\n		return m$1(e) ? e.name === `FatalError` || e.fatal === !0 : !1;\n	}\n};\nvar G = class extends Error {\n	retryAfter;\n	constructor(e, t = {}) {\n		super(e), this.name = `RetryableError`, this.retryAfter = t.retryAfter === void 0 ? new Date(Date.now() + 1e3) : d$1(t.retryAfter);\n	}\n	static is(e) {\n		return m$1(e) && e.name === `RetryableError`;\n	}\n};\nconst K = Symbol.for(`@workflow/errors//FatalError`);\nconst q = Symbol.for(`@workflow/errors//RetryableError`);\nconst J = Symbol.for(`@workflow/errors//HookConflictError`);\nconst Y = Symbol.for(`@workflow/errors//HookForceClaimedError`);\nconst X = Symbol.for(`@workflow/errors//RateLimitMaxWaitError`);\nconst Z = Symbol.for(`@workflow/errors//RuntimeDecryptionError`);\nconst Q = Symbol.for(`@workflow/errors//StreamError`);\nconst $ = Symbol.for(`@workflow/errors//WorkflowStartError`);\ntypeof globalThis < `u` && (Object.hasOwn(globalThis, K) || Object.defineProperty(globalThis, K, {\n	value: W,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, q) || Object.defineProperty(globalThis, q, {\n	value: G,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, J) || Object.defineProperty(globalThis, J, {\n	value: j$1,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, Y) || Object.defineProperty(globalThis, Y, {\n	value: M$1,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, X) || Object.defineProperty(globalThis, X, {\n	value: N$1,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, Z) || Object.defineProperty(globalThis, Z, {\n	value: k$1,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, Q) || Object.defineProperty(globalThis, Q, {\n	value: z$1,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, $) || Object.defineProperty(globalThis, $, {\n	value: C$1,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}));\nconst WORKFLOW_CONTEXT_SYMBOL = Symbol.for(`WORKFLOW_CONTEXT`);\nconst WORKFLOW_CREATE_HOOK = Symbol.for(`WORKFLOW_CREATE_HOOK`);\nconst WORKFLOW_GET_STREAM_ID = Symbol.for(`WORKFLOW_GET_STREAM_ID`);\nconst WORKFLOW_SLEEP = Symbol.for(`WORKFLOW_SLEEP`);\nconst STREAM_NAME_SYMBOL = Symbol.for(`WORKFLOW_STREAM_NAME`);\nconst workflowGlobal = globalThis;\nworkflowGlobal[Symbol.for(`@workflow/errors//FatalError`)];\nworkflowGlobal[Symbol.for(`@workflow/errors//RetryableError`)];\nworkflowGlobal[Symbol.for(`@workflow/errors//RateLimitMaxWaitError`)];\nfunction createHook(e) {\n	let t = workflowGlobal[WORKFLOW_CREATE_HOOK];\n	if (t === void 0) throw Error(\"`createHook()` can only be called inside a workflow function\");\n	let n = t(e);\n	let r = n.getConflict.bind(n);\n	return n.getConflict = async () => {\n		try {\n			return await r();\n		} catch (e) {\n			if (j$1.is(e) && typeof e.conflictingRunId == `string`) return { runId: e.conflictingRunId };\n			throw e;\n		}\n	}, n;\n}\nfunction getWorkflowMetadata() {\n	let e = workflowGlobal[WORKFLOW_CONTEXT_SYMBOL];\n	if (e === void 0) throw Error(\"`getWorkflowMetadata()` can only be called inside a workflow or step function\");\n	return e;\n}\nfunction getWritable(e = {}) {\n	let t = workflowGlobal[WORKFLOW_GET_STREAM_ID];\n	if (t === void 0) throw Error(\"`getWritable()` can only be called inside a workflow function\");\n	let n = t(e.namespace);\n	return Object.create(globalThis.WritableStream.prototype, { [STREAM_NAME_SYMBOL]: {\n		value: n,\n		writable: !1\n	} });\n}\nfunction sleep$2(e) {\n	let t = workflowGlobal[WORKFLOW_SLEEP];\n	if (t === void 0) throw Error(\"`sleep()` can only be called inside a workflow function\");\n	return t(e);\n}\nfunction workflowInboxTransport(e) {\n	return {\n		open: (t, { claimedAtStart: n, force: r }) => createHook(n ? { token: sessionInboxHookToken(t) } : {\n			token: sessionInboxHookToken(t),\n			metadata: { [SESSION_INBOX_SESSION_ID_METADATA_KEY]: e },\n			...r && { experimental_force: !0 }\n		}),\n		confirm: (e) => claimHookOwnership(e),\n		dispose: (e) => disposeHook(e),\n		isTakenOver: (e) => isHookForceClaimedError(e),\n		ownerRunId: () => getWorkflowMetadata().workflowRunId\n	};\n}\nconst CHANNEL_CONTEXT_KEY_NAME = `eve.channel`;\nconst SESSION_CALLBACK_CONTEXT_KEY_NAME = `eve.sessionCallback`;\nconst EARLIER_REMOTE_CALLER_CONTEXT_KEY_NAME = `eve.earlierRemoteCaller`;\nconst STUB_CONTEXT_KEY = `eve.toolStubs`;\nfunction eveGlobal(e, t) {\n	return globalThis[Symbol.for(e)] ??= t();\n}\nconst keyRegistry = eveGlobal(`eve.context-key-registry`, () => new Map());\nvar ContextKey = class {\n	name;\n	codec;\n	constructor(e, t = {}) {\n		this.name = e, this.codec = t.codec;\n		let n = keyRegistry.get(e);\n		if (n !== void 0 && n.codec === void 0 != (this.codec === void 0)) throw Error(`ContextKey name collision: \"${e}\" is already registered ${n.codec ? `with` : `without`} a codec, but a key ${this.codec ? `with` : `without`} a codec is being registered under the same name. This silently breaks context serialization — use a distinct name.`);\n		keyRegistry.set(e, this);\n	}\n};\nconst AuthKey = new ContextKey(`eve.auth`);\nnew ContextKey(STUB_CONTEXT_KEY);\nnew ContextKey(`eve.initiatorAuth`);\nnew ContextKey(`eve.steeredBy`);\nnew ContextKey(`eve.sessionId`);\nnew ContextKey(`eve.conversationId`);\nnew ContextKey(SESSION_INBOX_CONTEXT_KEY);\nnew ContextKey(`eve.continuationToken`);\nconst ContinuationHookTokensKey = new ContextKey(`eve.continuationHookTokens`);\nconst ChannelRequestIdKey = new ContextKey(`eve.channelRequestId`);\nnew ContextKey(`eve.internal.localDevRequest`);\nconst OccurrenceIdKey = new ContextKey(`eve.scheduleOccurrenceId`);\nconst ScheduleIdKey = new ContextKey(`eve.scheduleId`);\nconst ScheduleInstanceKey = new ContextKey(`eve.scheduleInstance`);\nnew ContextKey(`eve.sessionTitle`);\nnew ContextKey(`eve.channelDelivery`);\nnew ContextKey(`eve.turnDeliveryIds`);\nnew ContextKey(`eve.historyState`);\nnew ContextKey(`eve.disabledProviderTools`);\nnew ContextKey(`eve.modelMaxOutputTokens`);\nnew ContextKey(`eve.channelInstrumentation`);\nnew ContextKey(`eve.parentSession`);\nnew ContextKey(`eve.sessionPredecessor`);\nnew ContextKey(`eve.traceRoot`);\nnew ContextKey(`eve.parentTraceContext`);\nnew ContextKey(`eve.sessionTraceSeed`);\nnew ContextKey(`eve.otelTraceEnabled`);\nnew ContextKey(`eve.capabilities`);\nnew ContextKey(SESSION_CALLBACK_CONTEXT_KEY_NAME);\nnew ContextKey(EARLIER_REMOTE_CALLER_CONTEXT_KEY_NAME);\nnew ContextKey(`eve.session`);\nnew ContextKey(`eve.sandbox`);\nnew ContextKey(`eve.internal.sandboxTerminalCleanup`);\nnew ContextKey(`eve.internal.handleEvent`);\nnew ContextKey(`eve.internal.toolChannel`);\nnew ContextKey(`eve.dynamicSubagentAgentConfig`);\nnew ContextKey(`eve.agentSessionRuntimeOverrides`);\nnew ContextKey(`eve.dynamicSkillSandbox`);\nnew ContextKey(`eve.pendingDataPublications`);\nnew ContextKey(`eve.connectionRegistry`);\nfunction sessionHookTokens(e) {\n	let t = e.serializedContext[ContinuationHookTokensKey.name];\n	let n = new Set([sessionCommandHookToken(e.sessionState.sessionId)]);\n	if (Array.isArray(t)) for (let e of t) typeof e == `string` && e.length > 0 && n.add(e);\n	return e.sessionState.continuationToken !== `` && n.add(e.sessionState.continuationToken), [...n];\n}\nfunction isInterrupt(e) {\n	return e.kind === `cancel` || e.kind === `clear` || e.kind === `reset` || e.kind === `session-timeout` || e.kind === `session-failure`;\n}\nfunction isDelivery(e) {\n	return e.kind === `send` || e.kind === `deliver`;\n}\nfunction createSessionInbox(e) {\n	let t = [];\n	let n = [];\n	let r = new Set();\n	let i = new Set();\n	let a = new Set();\n	let o;\n	let s;\n	let c;\n	let l = new Map();\n	let u = new Set();\n	let d = new Set();\n	let f = new Set();\n	let p = !1;\n	let notify = () => {\n		for (let e of r) e();\n		r.clear();\n	};\n	let wait = () => new Promise((e) => r.add(e));\n	let closed = () => t.every((e) => e.closed || e.stopping);\n	let gated = () => s !== void 0 && t.length > 0;\n	let hasReadable = () => !gated() && n.length > 0;\n	let throwIfFailed = () => {\n		if (o !== void 0) throw o.error;\n	};\n	let observe = (e, t, n) => {\n		for (let r of t) if (n(r)) for (let t of e) t(r);\n	};\n	let openHandover = () => {\n		s = void 0, observe(a, n, isDelivery), notify();\n	};\n	let blockedOnHandover = () => {\n		if (gated()) {\n			for (let e of d) e();\n			d.clear();\n		}\n	};\n	let acceptHandover = (e) => {\n		let t = s;\n		if (t === void 0) {\n			acceptLatePart(e);\n			return;\n		}\n		if (e.attemptKey !== t.attemptKey || e.index < t.nextPart || t.parts.has(e.index)) return;\n		t.parts.set(e.index, e);\n		let r = [];\n		for (;;) {\n			let e = t.parts.get(t.nextPart);\n			if (e === void 0) break;\n			if (e.final === !0) {\n				c = {\n					attemptKey: t.attemptKey,\n					payloadCount: t.nextPart,\n					appliedAtMs: Date.now()\n				}, observe(i, r, isInterrupt), openHandover();\n				return;\n			}\n			t.parts.delete(t.nextPart), t.nextPart += 1, n.splice(t.index, 0, ...e.payloads), t.index += e.payloads.length, r.push(...e.payloads);\n		}\n		observe(i, r, isInterrupt), notify();\n	};\n	let acceptLatePart = (e) => {\n		let t = l.get(e.attemptKey);\n		t !== void 0 && (e.final === !0 ? l.delete(e.attemptKey) : t.has(e.index) || (t.add(e.index), n.push(...e.payloads), observe(a, e.payloads, isDelivery), observe(i, e.payloads, isInterrupt), notify()));\n	};\n	let pump = async (r) => {\n		let s = r.hook[Symbol.asyncIterator]();\n		try {\n			for (; !r.stopping;) {\n				let e = await s.next();\n				if (e.done) break;\n				let t = e.value;\n				for (let e of f) e();\n				f.clear(), t.kind === `workflow-batch` ? (n.push(...t.messages), notify()) : t.kind === `handover` ? acceptHandover(t) : (n.push(t), gated() || observe(a, [t], isDelivery), observe(i, [t], isInterrupt), notify());\n			}\n		} catch (n) {\n			if (r.stopping || r.replaced) return;\n			if (e.isTakenOver(n)) {\n				let e = t.indexOf(r);\n				e >= 0 && t.splice(e, 1), u.add(r.token);\n				for (let e of f) e();\n				f.clear();\n			} else o = { error: n };\n		} finally {\n			r.closed = !0, notify();\n		}\n	};\n	let stop = async () => {\n		let r = t.splice(0);\n		s = void 0, l.clear(), u.clear(), p = !0;\n		for (let e of r) e.stopping = !0;\n		notify(), await Promise.all(r.map(({ hook: t }) => e.dispose(t))), n.splice(0), notify();\n	};\n	let claimSessionHook = async (n, r = {}) => {\n		if (!n) throw Error(`A session alias requires a nonempty continuation token.`);\n		let i = r.force === !0;\n		let a = t.find((e) => e.token === n);\n		if (a !== void 0 && !i) return await a.registered;\n		if (!i && u.has(n)) return;\n		if (a === void 0 && t.length >= 256) throw Error(`A session may claim at most 256 addresses.`);\n		let o = {\n			token: n,\n			hook: e.open(n, {\n				force: i,\n				claimedAtStart: r.claimedAtStart === !0\n			}),\n			stopping: !1,\n			closed: !1,\n			replaced: !1\n		};\n		a === void 0 ? t.push(o) : (a.replaced = !0, t.splice(t.indexOf(a), 1, o)), p = !1;\n		try {\n			let confirm = () => e.confirm(o.hook);\n			o.registered = r.confirmAfter?.then(confirm, confirm) ?? confirm(), await o.registered, u.delete(n), pump(o);\n		} catch (e) {\n			throw a === void 0 || a.closed ? t.splice(t.indexOf(o), 1) : (a.replaced = !1, t.splice(t.indexOf(o), 1, a)), e;\n		}\n	};\n	return {\n		ownerRunId: () => e.ownerRunId(),\n		get handoverObservation() {\n			return c;\n		},\n		get claimedTokens() {\n			return t.map(({ token: e }) => e);\n		},\n		get awaitingHandover() {\n			return s !== void 0;\n		},\n		async whenHandoverSettled() {\n			for (; s !== void 0;) await wait();\n		},\n		abandonHandover(e) {\n			let t = s;\n			if (t?.attemptKey !== e) return;\n			let r = new Set(Array.from({ length: t.nextPart }, (e, t) => t));\n			let a = [...t.parts.values()].sort((e, t) => e.index - t.index);\n			let o = a.flatMap((e) => e.final === !0 ? [] : e.payloads);\n			for (let e of a) r.add(e.index);\n			n.splice(t.index, 0, ...o), l.set(e, r), observe(i, o, isInterrupt), openHandover();\n		},\n		whenBlockedOnHandover() {\n			return new Promise((e) => d.add(e));\n		},\n		whenArrival() {\n			return new Promise((e) => f.add(e));\n		},\n		get takenOver() {\n			return u.size > 0 && t.length === 0;\n		},\n		claimSessionHook,\n		async claimSessionHooks(e, t = {}) {\n			t.handover !== void 0 && (s = {\n				attemptKey: t.handover,\n				index: n.length,\n				nextPart: 0,\n				parts: new Map()\n			});\n			let r = await Promise.allSettled([...new Set(e)].map((e) => claimSessionHook(e, t)));\n			for (let e of r) if (e.status === `rejected`) throw e.reason;\n		},\n		async whenTakenOver(e) {\n			for (e?.addEventListener(`abort`, notify, { once: !0 }); t.length > 0 || u.size === 0;) {\n				if (throwIfFailed(), p) throw Error(`The session inbox was disposed before a takeover.`);\n				if (e?.aborted === !0) throw e.reason;\n				await wait();\n			}\n		},\n		async next() {\n			for (;;) {\n				if (throwIfFailed(), hasReadable()) return n.shift();\n				if (closed()) return;\n				blockedOnHandover(), await wait();\n			}\n		},\n		drain() {\n			return throwIfFailed(), gated() ? [] : n.splice(0);\n		},\n		takeLeading(e) {\n			throwIfFailed();\n			let t = [];\n			if (gated()) return t;\n			for (let r = n[0]; r !== void 0 && e(r); r = n[0]) t.push(r), n.shift();\n			return t;\n		},\n		hasPending() {\n			return throwIfFailed(), hasReadable();\n		},\n		async whenPending() {\n			for (; o === void 0 && !hasReadable() && !closed();) blockedOnHandover(), await wait();\n		},\n		onInterrupt(e) {\n			return i.add(e), () => i.delete(e);\n		},\n		onDelivery(e) {\n			if (a.add(e), !gated()) for (let t of n) isDelivery(t) && e(t);\n			return () => a.delete(e);\n		},\n		restore(e) {\n			if (t.length === 0) throw Error(`Cannot restore session commands before reclaiming the session hooks.`);\n			n.unshift(...e), s !== void 0 && (s.index += e.length), notify();\n		},\n		async dispose() {\n			await stop();\n		}\n	};\n}\nfunction isWorkflowMessage(e) {\n	return e.kind === `agent-started` || e.kind === `agent-sent` || e.kind === `started` || e.kind === `report` || e.kind === `reply` || e.kind === `request` || e.kind === `withdraw` || e.kind === `usage` || e.kind === `outcome`;\n}\nconst REACTIONS_STATE_KEY = `eve.reactions`;\nfunction pendingContinuation(e, t) {\n	let n = e[REACTIONS_STATE_KEY];\n	if (n?.sessionEnd === void 0) return t !== void 0 && n?.continuation?.turnId === t ? n.continuation.delivery : void 0;\n}\nfunction pendingSessionEnd(e) {\n	return e[REACTIONS_STATE_KEY]?.sessionEnd;\n}\nfunction isObject$1(e) {\n	return typeof e == `object` && !!e && !Array.isArray(e);\n}\nfunction isNonEmptyString(e) {\n	return typeof e == `string` && e.length > 0;\n}\nfunction readNonEmptyString(e) {\n	return isNonEmptyString(e) ? e : void 0;\n}\nfunction isObject(e) {\n	return typeof e == `object` && !!e && !Array.isArray(e);\n}\nconst TABLES = {\n	call: `calls`,\n	change: `changes`,\n	child: `children`,\n	delivery: `deliveries`,\n	interaction: `interactions`,\n	part: `parts`,\n	response: `responses`,\n	run: `runs`,\n	task: `tasks`,\n	turn: `turns`\n};\nfunction rowOf(e, t, n) {\n	return e[TABLES[t]][n];\n}\nfunction refOf(e) {\n	if (isObject(e)) {\n		if (`turnId` in e) return {\n			family: `turn`,\n			id: e.turnId\n		};\n		if (`runId` in e) return {\n			family: `run`,\n			id: e.runId\n		};\n		if (`changeId` in e) return {\n			family: `change`,\n			id: e.changeId\n		};\n		if (`callId` in e) return {\n			family: `call`,\n			id: e.callId\n		};\n		if (`taskId` in e) return {\n			family: `task`,\n			id: e.taskId\n		};\n		if (`responseId` in e) return {\n			family: `response`,\n			id: e.responseId\n		};\n		if (`interactionId` in e) return {\n			family: `interaction`,\n			id: e.interactionId\n		};\n	}\n}\nfunction parentOf(e, t) {\n	switch (t.family) {\n		case `run`: return refOf(rowOf(e, `run`, t.id)?.owner);\n		case `change`: {\n			let n = rowOf(e, `change`, t.id)?.turnId;\n			return n === void 0 ? void 0 : {\n				family: `turn`,\n				id: n\n			};\n		}\n		case `call`: {\n			let n = rowOf(e, `call`, t.id);\n			if (n === void 0) return;\n			if (n.taskId !== void 0) return {\n				family: `task`,\n				id: n.taskId\n			};\n			let r = refOf(n.owner);\n			if (r?.family !== `run`) return r;\n			let i = rowOf(e, `run`, r.id);\n			return i?.status === `settled` && i.outcome === `completed` ? refOf(i.owner) : r;\n		}\n		case `interaction`: return refOf(rowOf(e, `interaction`, t.id)?.subject);\n		case `response`: {\n			let n = rowOf(e, `response`, t.id)?.interactionId;\n			return n === void 0 ? void 0 : {\n				family: `interaction`,\n				id: n\n			};\n		}\n		case `delivery`: {\n			let n = rowOf(e, `delivery`, t.id);\n			return n?.status === `consumed` && n.turnId !== void 0 ? {\n				family: `turn`,\n				id: n.turnId\n			} : void 0;\n		}\n		case `child`: return refOf(rowOf(e, `child`, t.id)?.owner);\n		case `part`: {\n			let n = rowOf(e, `part`, t.id);\n			return n?.runId === void 0 ? n?.turnId === void 0 ? void 0 : {\n				family: `turn`,\n				id: n.turnId\n			} : {\n				family: `run`,\n				id: n.runId\n			};\n		}\n		case `turn`:\n		case `task`: return;\n	}\n}\nfunction ancestors(e, t) {\n	let n = [];\n	let r = new Set([`${t.family}:${t.id}`]);\n	let i = parentOf(e, t);\n	for (; i !== void 0 && !r.has(`${i.family}:${i.id}`);) r.add(`${i.family}:${i.id}`), n.push(i), i = parentOf(e, i);\n	return n;\n}\nfunction ownerOf(e, t, n) {\n	return t.family === n ? t.id : ancestors(e, t).find((e) => e.family === n)?.id;\n}\nfunction activeTurn(e) {\n	if (e.session.status === `ended`) return;\n	let t = e.session.latestTurnId;\n	let n = t === void 0 ? void 0 : e.turns[t];\n	return n !== void 0 && n.status !== `settled` ? n : void 0;\n}\nfunction openInteractions(e, t = {}) {\n	return e.session.status === `ended` ? [] : Object.values(e.interactions).filter((n) => {\n		if (n.status !== `open` || t.kind !== void 0 && n.request.kind !== t.kind) return !1;\n		let r = t.about;\n		if (r === void 0) return !0;\n		if (`callId` in r) {\n			let t = e.calls[r.callId];\n			return `callId` in n.subject && n.subject.callId === r.callId || n.origin?.call?.callId === r.callId || t?.taskId !== void 0 && interactionOwner(e, n).taskId === t.taskId;\n		}\n		return `taskId` in r ? interactionOwner(e, n).taskId === r.taskId : `turnId` in r ? interactionOwner(e, n).turnId === r.turnId : sameSubject(n.subject, r);\n	}).sort((e, t) => e.introducedAt - t.introducedAt);\n}\nfunction interactionOwner(e, t) {\n	let n = {\n		family: `interaction`,\n		id: t.interactionId\n	};\n	let r = {};\n	for (let t of [\n		`turn`,\n		`task`,\n		`run`,\n		`change`\n	]) {\n		let i = ownerOf(e, n, t);\n		i !== void 0 && (r[`${t}Id`] = i);\n	}\n	return r;\n}\nfunction sameSubject(e, t) {\n	let [n, r] = Object.entries(e)[0] ?? [];\n	let [i, a] = Object.entries(t)[0] ?? [];\n	return n === i && r === a;\n}\nfunction formatDuration(e) {\n	if (e < 1e3) return `${String(Math.max(0, Math.round(e)))}ms`;\n	let t = Math.round(e / 1e3);\n	let n = Math.floor(t / 3600);\n	let r = Math.floor(t % 3600 / 60);\n	let i = t % 60;\n	let a = [];\n	return n > 0 && a.push(`${String(n)}h`), r > 0 && a.push(`${String(r)}m`), i > 0 && a.push(`${String(i)}s`), a.join(` `);\n}\nconst TASK_WAIT_TOOL_NAME = `eve__task_wait`;\nconst TASK_CANCEL_TOOL_NAME = `eve__task_cancel`;\nconst UNKNOWN_TASK_CODE = `UNKNOWN_TASK`;\nconst TASK_SYSTEM_BLOCK_OPENING = [\n	`Tasks`,\n	`- A call that returns \"Started task <id>\" is a task: it keeps working while you continue. Every agent call is a task.`,\n	`- Each result arrives once, in a <task_result> message. Until then you know nothing about it, so don't guess or report its result.`,\n	`- Ending your reply doesn't end your turn. While tasks work, eve holds your turn and calls you again with each result.`\n];\nconst TASK_SYSTEM_BLOCK_CLOSING = [`- Don't redo work you delegated. Never use sleep or shell commands to wait for a task.`, `- To correct or continue an agent, or any task that accepts more input, call its tool again with its taskId. A new message never stops your tasks: answer it if it asks you something, decide whether it changes the work, then keep each task, correct an agent by taskId, or stop a task with ${TASK_CANCEL_TOOL_NAME}.`];\n[\n	...TASK_SYSTEM_BLOCK_OPENING,\n	`- If the person asked for the result, or you have nothing to tell them until it arrives, call ${TASK_WAIT_TOOL_NAME}. Start every independent task first, then wait; do not send an interim confirmation in place of the requested result.`,\n	`- If the person should hear from you now, for example to confirm work is underway when they don't need the result yet, reply. When results arrive, report them without repeating yourself.`,\n	...TASK_SYSTEM_BLOCK_CLOSING\n].join(`\n`);\n[\n	...TASK_SYSTEM_BLOCK_OPENING,\n	`- Only your final reply reaches your caller. While tasks work, call ${TASK_WAIT_TOOL_NAME} instead of replying. Start every independent task first, then wait.`,\n	...TASK_SYSTEM_BLOCK_CLOSING\n].join(`\n`);\nconst TASK_RESULT_TAG = `<task_result`;\nconst UNREADABLE_TASK_ERROR = `The task's state could not be read.`;\nfunction renderUnknownCancelTaskError(e) {\n	return `No task \"${e}\" is in this session. Copy an id from a \"Started task\" receipt or the [Tasks] note.`;\n}\nfunction renderTaskCancelResult(e, t) {\n	return t.status === `already_finished` ? `${e} had no work to stop.` : t.resumable ? `Stopped ${e}'s current work; it won't report back. To give it new work, call ${t.tool} again with taskId ${e}.` : `Stopped ${e}; it won't report back.`;\n}\nfunction renderTaskWaitResult(e, t) {\n	switch (e.status) {\n		case `settled`: return renderSettledWait(e.settled, e.working);\n		case `timeout`: return `Stopped waiting after ${formatDuration(t)}; ${countWorking(e.working)}. ${resultsArriveLater(e.working.length)}`;\n		case `interrupt`: return `A new message arrived, so the wait ended after ${formatDuration(t)}; ${countWorking(e.working)}. Read the message, answer it if it asks you something, and decide whether it changes this work: ${interruptChoices(e.working.length)}`;\n	}\n}\nfunction renderSettledWait(e, t) {\n	if (e.length === 0 && t.length === 0) return `No tasks are working.`;\n	let n = [];\n	if (e.length > 0) {\n		let t = e.map((e) => `${e.id} ${e.status}`);\n		let r = e.length === 1 ? `its result follows` : `their results follow`;\n		n.push(`${joinList(t)}; ${r}.`);\n	}\n	if (t.length > 0) {\n		n.push(`${capitalize(countWorking(t))}: ${t.join(`, `)}.`);\n		let e = t.length === 1 ? `its result` : `their results`;\n		n.push(`If your reply needs ${e}, call ${TASK_WAIT_TOOL_NAME} again before replying.`);\n	}\n	return n.join(` `);\n}\nfunction countWorking(e) {\n	return e.length === 1 ? `1 task is still working` : `${String(e.length)} tasks are still working`;\n}\nfunction resultsArriveLater(e) {\n	return e === 1 ? `Its result arrives before your turn ends; wait again only if you need it now.` : `Their results arrive before your turn ends; wait again only if you need them now.`;\n}\nfunction interruptChoices(e) {\n	return `${e === 1 ? `keep the task` : `keep the tasks`}, call an agent again with its taskId to correct it, or stop a task with ${TASK_CANCEL_TOOL_NAME}.`;\n}\nRegExp(`${TASK_RESULT_TAG} id=\"([^\"]*)\" tool=\"([^\"]*)\" status=\"(completed|failed)\">([\\\\s\\\\S]*?)</task_result>`, `g`);\nfunction joinList(e) {\n	return e.length <= 1 ? e.join(``) : `${e.slice(0, -1).join(`, `)} and ${e.at(-1)}`;\n}\nfunction capitalize(e) {\n	return e.charAt(0).toUpperCase() + e.slice(1);\n}\nconst RUNNING_WORK_STATE_KEY = `eve.work`;\nfunction readRunningWork(e) {\n	let t = e?.[RUNNING_WORK_STATE_KEY];\n	if (t === void 0) return {\n		calls: [],\n		tasks: []\n	};\n	if (!isObject$1(t) || t.version !== 1 || t.calls !== void 0 && !Array.isArray(t.calls) || t.tasks !== void 0 && !Array.isArray(t.tasks)) throw Error(`Corrupt running-work record: invalid version or shape.`);\n	return {\n		calls: Array.isArray(t.calls) ? Array.from(t.calls) : [],\n		tasks: Array.isArray(t.tasks) ? Array.from(t.tasks) : []\n	};\n}\nconst EMPTY_TABLE = { tasks: [] };\nfunction readTaskTable(e) {\n	let t = readRunningWork(e).tasks;\n	return t.length === 0 ? EMPTY_TABLE : { tasks: t.flatMap((e) => {\n		let t = decodeTaskRecord(e);\n		return t === void 0 ? [] : [t];\n	}) };\n}\nfunction findTask(e, t) {\n	return e.tasks.find((e) => e.id === t);\n}\nfunction isActiveTaskRun(e, t, n) {\n	let r = findTask(e, t);\n	return r?.cancelled !== !0 && r?.run?.runId === n;\n}\nfunction isTaskWorking(e) {\n	return e.calls.length > 0;\n}\nfunction workingTasks(e) {\n	return e.tasks.filter(isTaskWorking);\n}\nfunction unsettledResponseInteractionIds(e) {\n	return new Set(Object.values(e.responses).filter((e) => e.status !== `settled`).map((e) => e.interactionId));\n}\nfunction waitsOnParentInteraction(e, t) {\n	let n = t.request.signIn?.waitsOn;\n	if (n === void 0) return !1;\n	let r = e.interactions[n];\n	return r !== void 0 && r.status === `open` && interactionOwner(e, r).taskId === void 0;\n}\nfunction tasksAwaitingPerson(e, t, n = new Set()) {\n	let r = unsettledResponseInteractionIds(e);\n	let i = new Set(Object.values(e.responses).flatMap((t) => {\n		let r = n.has(t.deliveryId) ? e.interactions[t.interactionId] : void 0;\n		let i = r === void 0 ? void 0 : interactionOwner(e, r).taskId;\n		return i === void 0 ? [] : [i];\n	}));\n	return workingTasks(t).filter((t) => t.kind === `agent` && !i.has(t.id) && openInteractions(e, { about: { taskId: t.id } }).some((t) => !waitsOnParentInteraction(e, t) && !r.has(t.interactionId)));\n}\nfunction idleTasks(e) {\n	return e.tasks.filter(isResumableTaskIdle).slice(-10);\n}\nfunction tasksWithResults(e) {\n	return e.tasks.filter((e) => e.results.length > 0);\n}\nfunction taskWaitResult(e, t) {\n	let n = tasksWithResults(e).map((e) => ({\n		id: e.id,\n		status: e.results.at(-1).status\n	}));\n	let r = workingTasks(e).map((e) => e.id);\n	if (n.length > 0 || r.length === 0) return {\n		settled: n,\n		status: `settled`,\n		working: r\n	};\n	if (t.interrupted) return {\n		status: `interrupt`,\n		working: r\n	};\n	if (t.timedOut) return {\n		status: `timeout`,\n		working: r\n	};\n}\nfunction taskCancelResult(e, t) {\n	let n = findTask(e, t);\n	if (n !== void 0) return {\n		resumable: n.resumable && n.kind !== `agent`,\n		status: isTaskWorking(n) ? `cancelled` : `already_finished`,\n		tool: n.name\n	};\n}\nfunction liveRuns(e) {\n	let t = readRunningWork(e);\n	let n = [];\n	if (Array.isArray(t?.calls)) for (let e of t.calls) isObject$1(e) && isObject$1(e.address) && isNonEmptyString(e.address.runId) && isNonEmptyString(e.address.hookToken) && n.push({\n		hookToken: e.address.hookToken,\n		runId: e.address.runId\n	});\n	return [...n, ...liveTaskRuns(readTaskTable(e))];\n}\nfunction liveTaskRuns(e) {\n	return e.tasks.flatMap((e) => e.run === void 0 ? [] : [toRunAddress(e.run)]);\n}\nfunction toRunAddress(e) {\n	return {\n		hookToken: e.hookToken,\n		runId: e.runId\n	};\n}\nfunction isResumableTaskIdle(e) {\n	return e.resumable && !e.cancelled && e.run !== void 0 && !isTaskWorking(e);\n}\nfunction decodeTaskRecord(e) {\n	if (isTaskRecord(e)) return e;\n	if (isObject$1(e) && isNonEmptyString(e.id) && isNonEmptyString(e.name)) return {\n		calls: [],\n		id: e.id,\n		kind: e.kind === `agent` ? `agent` : `tool`,\n		name: e.name,\n		results: [{\n			error: UNREADABLE_TASK_ERROR,\n			status: `failed`\n		}],\n		resumable: !1\n	};\n}\nfunction isTaskRecord(e) {\n	return isObject$1(e) && isNonEmptyString(e.id) && isNonEmptyString(e.name) && (e.kind === `agent` || e.kind === `tool`) && typeof e.resumable == `boolean` && Array.isArray(e.calls) && Array.from(e.calls).every(isTaskCall) && Array.isArray(e.results) && Array.from(e.results).every(isTaskResult) && (e.run === void 0 || isTaskRun(e.run)) && (e.held === void 0 || Array.isArray(e.held) && Array.from(e.held).every(isTaskRunCommand));\n}\nfunction isTaskRunCommand(e) {\n	return isObject$1(e) ? e.kind === `cancel` || e.kind === `call` && isObject$1(e.call) && isNonEmptyString(e.call.callId) : !1;\n}\nfunction isTaskResult(e) {\n	return !isObject$1(e) || e.calls !== void 0 && (!Array.isArray(e.calls) || !Array.from(e.calls).every(isTaskCall)) ? !1 : e.status === `completed` ? `output` in e : e.status === `failed` && typeof e.error == `string`;\n}\nfunction isTaskRun(e) {\n	return isObject$1(e) && isNonEmptyString(e.runId) && isNonEmptyString(e.hookToken) && typeof e.started == `boolean` && (e.usage === void 0 || isObject$1(e.usage));\n}\nfunction isTaskCall(e) {\n	return isObject$1(e) && isNonEmptyString(e.callId) && typeof e.turnId == `string`;\n}\nconst SESSION_STATE_KEYS = {\n	nextTaskHold: `eve.harness.nextTaskHold`,\n	hitlRequests: `eve.runtime.hitl.requests`,\n	reportedSessionUsage: `eve.harness.reportedSessionUsage`,\n	sessionProjection: `eve.harness.sessionProjection`,\n	turnClientContext: `eve.harness.turnClientContext`,\n	turnInterruptions: `eve.turn-interruptions`,\n	turnState: `eve.harness.turnState`\n};\nfunction sessionStateSlot(e) {\n	return {\n		key: e,\n		read: (t) => t?.[e],\n		write(t, n) {\n			let r = { ...t };\n			return n === void 0 ? delete r[e] : r[e] = n, Object.keys(r).length === 0 ? void 0 : r;\n		}\n	};\n}\nconst nextTaskHold = sessionStateSlot(SESSION_STATE_KEYS.nextTaskHold);\nSESSION_STATE_KEYS.turnInterruptions;\nconst EMPTY_TURN_STATE = {\n	batches: [],\n	remembered: {}\n};\nconst TURN_STATE = sessionStateSlot(SESSION_STATE_KEYS.turnState);\nfunction readTurnState(e) {\n	let t = TURN_STATE.read(e);\n	if (t === void 0) return EMPTY_TURN_STATE;\n	if (!Array.isArray(t.batches) || `suspended` in t) throw Error(`Session state \"${TURN_STATE.key}\" holds a pre-v20 turn shape without batches; migrate the checkpoint before reading it.`);\n	return t;\n}\nfunction taskToolResult(e, t, n) {\n	return {\n		callId: e,\n		kind: `tool-result`,\n		output: n,\n		toolName: t\n	};\n}\nconst ZERO = {\n	cacheReadTokens: 0,\n	cacheWriteTokens: 0,\n	inputTokens: 0,\n	outputTokens: 0\n};\nfunction dictionary(e) {\n	return Object.assign(Object.create(null), e);\n}\nfunction emptySessionView() {\n	return {\n		calls: dictionary(),\n		changes: dictionary(),\n		children: dictionary(),\n		data: [],\n		deliveries: dictionary(),\n		interactions: dictionary(),\n		parts: dictionary(),\n		position: 0,\n		responses: dictionary(),\n		runs: dictionary(),\n		session: {\n			status: `new`,\n			turnCount: 0\n		},\n		tasks: dictionary(),\n		turns: dictionary(),\n		usage: {\n			byKind: dictionary(),\n			total: ZERO\n		}\n	};\n}\nfunction initialSessionProjection() {\n	return {\n		counters: {\n			changes: 0,\n			runs: 0\n		},\n		view: emptySessionView()\n	};\n}\nfunction activeTurnIdOf(e) {\n	return activeTurn(e.view)?.turnId;\n}\nfunction latestTurnIdOf(e) {\n	return e.view.session.latestTurnId;\n}\nfunction openRunOf(e, t) {\n	let n;\n	for (let r of Object.values(e.view.runs)) {\n		if (r.status === `settled` || !(`turnId` in r.owner) || r.owner.turnId !== t) continue;\n		let e = r.step ?? 0;\n		(n === void 0 || e >= n.step) && (n = {\n			runId: r.runId,\n			step: e\n		});\n	}\n	return n?.runId;\n}\nfunction turnSequence(e) {\n	let t = /^turn_(\\d+)$/.exec(e);\n	return t === null ? void 0 : Number(t[1]);\n}\nfunction turnCoordinates(e) {\n	let t = activeTurnIdOf(e);\n	if (t !== void 0) return turnCoordinatesOf(e, t);\n	let n = e.view.session.turnCount;\n	return {\n		sequence: n,\n		stepIndex: 0,\n		turnId: `turn_${n}`\n	};\n}\nfunction turnCoordinatesOf(e, t) {\n	let n = e.view.turns[t]?.runs ?? 0;\n	let { latestTurnId: r, turnCount: i } = e.view.session;\n	return {\n		sequence: (t === r ? Math.max(0, i - 1) : void 0) ?? turnSequence(t) ?? Math.max(0, i - 1),\n		stepIndex: Math.max(0, n - 1),\n		turnId: t\n	};\n}\nfunction openRequests(e) {\n	return e === void 0 ? [] : openInteractions(e).filter((e) => e.request.kind !== `sign-in`);\n}\nfunction openSignIns(e) {\n	return e === void 0 ? [] : openInteractions(e, { kind: `sign-in` });\n}\nconst SESSION_PROJECTION_STATE_KEY = SESSION_STATE_KEYS.sessionProjection;\nfunction storedProjection(e) {\n	let t = e?.[SESSION_PROJECTION_STATE_KEY];\n	if (t === void 0) return initialSessionProjection();\n	let n = initialSessionProjection();\n	let r = {\n		counters: t.counters ?? n.counters,\n		view: t.view === void 0 ? n.view : t.view.data === void 0 ? {\n			...t.view,\n			data: []\n		} : t.view,\n		usageWindow: t.usageWindow\n	};\n	return t.outputStarted === void 0 ? r : {\n		...r,\n		outputStarted: t.outputStarted\n	};\n}\nfunction turnPosition(e) {\n	let { sequence: t, stepIndex: n } = turnCoordinates(e);\n	let r = activeTurnIdOf(e);\n	let i = {\n		sessionStarted: e.view.session.status !== `new`,\n		sequence: t,\n		stepIndex: n,\n		turnId: r ?? ``\n	};\n	if (r === void 0) return i;\n	e.outputStarted === r && (i.assistantOutputStarted = !0);\n	let a = openRunOf(e, r);\n	return a !== void 0 && (i.runId = a), i;\n}\nfunction activeTurnId(e) {\n	return e.turnId === `` ? `turn_${e.sequence}` : e.turnId;\n}\nfunction isBetweenTurns(e) {\n	return activeTurnIdOf(e) === void 0;\n}\nfunction queuedInput(e) {\n	return readTurnState(e).queued;\n}\nvar settleCancelledTurnStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//settleCancelledTurnStep\");\nfunction readDurableSession(e) {\n	if (e.version !== 2 || e.snapshot?.session === void 0) throw Error(`Unsupported session checkpoint. Start a new session on this deployment.`);\n	return e.snapshot.session;\n}\nfunction addTokenUsage(e, t) {\n	return {\n		cacheReadTokens: e.cacheReadTokens + t.cacheReadTokens,\n		cacheWriteTokens: e.cacheWriteTokens + t.cacheWriteTokens,\n		costUsd: e.costUsd === void 0 && t.costUsd === void 0 ? void 0 : (e.costUsd ?? 0) + (t.costUsd ?? 0),\n		inputTokens: e.inputTokens + t.inputTokens,\n		outputTokens: e.outputTokens + t.outputTokens\n	};\n}\nfunction sameTokenUsage(e, t) {\n	return t !== void 0 && e.inputTokens === t.inputTokens && e.outputTokens === t.outputTokens && e.cacheReadTokens === t.cacheReadTokens && e.cacheWriteTokens === t.cacheWriteTokens && e.costUsd === t.costUsd;\n}\nfunction usageSince(e, t) {\n	return t === void 0 ? e : {\n		cacheReadTokens: e.cacheReadTokens - t.cacheReadTokens,\n		cacheWriteTokens: e.cacheWriteTokens - t.cacheWriteTokens,\n		costUsd: e.costUsd === void 0 ? void 0 : e.costUsd - (t.costUsd ?? 0),\n		inputTokens: e.inputTokens - t.inputTokens,\n		outputTokens: e.outputTokens - t.outputTokens\n	};\n}\nfunction defined(e) {\n	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));\n}\n[...new Set([\n	`image/gif`,\n	`image/jpeg`,\n	`image/png`,\n	`image/webp`\n])];\nconst INVALID_JSON_VALUE_CANDIDATE = Symbol(`invalid-json-value-candidate`);\nfunction parseJsonValue(e) {\n	let t = normalizeJsonValueCandidate(e);\n	if (t === INVALID_JSON_VALUE_CANDIDATE) throw TypeError(`Expected a JSON-serializable value.`);\n	return t;\n}\nfunction parseJsonObject(e) {\n	let t = parseJsonValue(e);\n	if (!isJsonObjectValue(t)) throw TypeError(`Expected a JSON-serializable object.`);\n	return t;\n}\nfunction normalizeJsonValueCandidate(e, t = new WeakSet()) {\n	if (e === null || typeof e == `boolean` || typeof e == `string`) return e;\n	if (typeof e == `number`) return Number.isFinite(e) ? e : INVALID_JSON_VALUE_CANDIDATE;\n	if (Array.isArray(e)) {\n		let n = [];\n		for (let r of e) {\n			let e = normalizeJsonValueCandidate(r, t);\n			if (e === INVALID_JSON_VALUE_CANDIDATE) return INVALID_JSON_VALUE_CANDIDATE;\n			n.push(e);\n		}\n		return n;\n	}\n	if (typeof e != `object` || e === void 0 || !isPlainObject$1(e) || t.has(e)) return INVALID_JSON_VALUE_CANDIDATE;\n	t.add(e);\n	let n = {};\n	for (let [r, i] of Object.entries(e)) {\n		if (i === void 0) continue;\n		let e = normalizeJsonValueCandidate(i, t);\n		if (e === INVALID_JSON_VALUE_CANDIDATE) return INVALID_JSON_VALUE_CANDIDATE;\n		r === `__proto__` ? Object.defineProperty(n, r, {\n			configurable: !0,\n			enumerable: !0,\n			value: e,\n			writable: !0\n		}) : n[r] = e;\n	}\n	return t.delete(e), n;\n}\nfunction isJsonObjectValue(e) {\n	return e !== null && !Array.isArray(e) && typeof e == `object`;\n}\nfunction isPlainObject$1(e) {\n	let t = Object.getPrototypeOf(e);\n	return t === null || Object.getPrototypeOf(t) === null;\n}\nfunction principalOf$1(e) {\n	if (e != null) return defined({\n		id: e.principalId,\n		issuer: e.issuer,\n		type: e.principalType\n	});\n}\nfunction controlDeliveryOf(e) {\n	let t = principalOf$1(e.auth);\n	return t === void 0 ? { deliveryId: e.deliveryId } : {\n		deliveryId: e.deliveryId,\n		principal: t\n	};\n}\nvar settleControlDeliveryStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//settleControlDeliveryStep\");\nfunction createTurnControl() {\n	return {\n		cancellation: new AbortController(),\n		steering: new AbortController()\n	};\n}\nfunction nextTurnControl(e) {\n	return {\n		cancellation: e.cancellation.signal.aborted ? new AbortController() : e.cancellation,\n		steering: e.steering.signal.aborted ? new AbortController() : e.steering\n	};\n}\nvar notifyTurnCallerStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//notifyTurnCallerStep\");\nvar notifyCancelledTaskCallerStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//notifyCancelledTaskCallerStep\");\nvar resolveInitialTurnCallerStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//resolveInitialTurnCallerStep\");\nvar cancelTasksStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//cancelTasksStep\");\nvar retireIdleTasksStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//retireIdleTasksStep\");\nfunction hasDelegatedSessionContext(e) {\n	if (e[`eve.sessionCallback`] !== void 0) return !0;\n	let t = e[`eve.channel`];\n	return typeof t == `object` && !!t && Reflect.get(t, `kind`) === `subagent`;\n}\nconst ANONYMOUS_PRINCIPAL = `anonymous`;\nfunction principalOf(e) {\n	return e == null || e.principalType === `anonymous` ? ANONYMOUS_PRINCIPAL : JSON.stringify([\n		e.authenticator,\n		e.issuer ?? null,\n		e.principalType,\n		e.principalId\n	]);\n}\nconst EVENT_CHANNEL_KINDS = new Set([`channel-subscriptions`, `mcp-events`]);\nfunction isEventChannelKind(e) {\n	return EVENT_CHANNEL_KINDS.has(e);\n}\nfunction isSteeringDelivery(e, t, n) {\n	if (e.deliveryMetadata?.some(({ channelKind: e }) => isEventChannelKind(e)) || e.reply === !0) return !1;\n	let r = n?.paused === !0 || n?.heldOnPerson === !0;\n	let i = e.principalPolicy === `retain` && e.auth != null && principalOf(e.auth) !== \"anonymous\";\n	return (n?.heldOnPerson === !0 || (e.turnPolicy ?? `steer`) === `steer`) && (e.caller === void 0 || e.caller.callId === t.callerCallId) && (e.auth === void 0 || principalOf(e.auth) === t.principal || !r && i);\n}\nfunction isSteeringMessage(e, t, n) {\n	return isSteeringDelivery(e, t, n) && e.payloads.some((e) => e.message !== void 0 && e.answers === void 0);\n}\nfunction canCoalesceFollowup(e, t, n) {\n	return e === \"anonymous\" || n.reply === !0 || principalOf(n.auth) !== e ? !1 : t === void 0 || n.caller === void 0 || n.caller.callId === t;\n}\nfunction cancelsRunningTurn(e, t) {\n	return e.kind === `reset` || e.kind === `session-failure` ? !0 : t.control ? !1 : e.kind === `clear` ? !0 : e.kind === `cancel` ? e.turnId == null || e.turnId === t.expectedTurnId : !1;\n}\nfunction isSessionLimitContinuationRequestId(e) {\n	return /:limit:(?:usage|input|output):\\d+$/u.test(e) || /:limit:token-cost:\\d+(?:\\.\\d+)?(?:e[+-]?\\d+)?$/iu.test(e);\n}\nfunction isWorkflowToolRun(e) {\n	return isObject$1(e) && isNonEmptyString(e.callId) && isNonEmptyString(e.toolName) && isObject$1(e.origin) && isNonEmptyString(e.origin.turnId) && typeof e.origin.stepIndex == `number` && Number.isSafeInteger(e.origin.stepIndex) && e.origin.stepIndex >= 0 && isObject$1(e.address) && isNonEmptyString(e.address.runId) && isNonEmptyString(e.address.hookToken);\n}\nfunction parseRuns(e) {\n	if (!e.every(isWorkflowToolRun)) throw Error(`Corrupt workflow tool run registry: invalid run.`);\n	let t = new Set();\n	for (let n of e) {\n		let e = JSON.stringify([n.origin.turnId, n.callId]);\n		if (t.has(e)) throw Error(`Corrupt workflow tool run registry: Run identities must be unique.`);\n		t.add(e);\n	}\n	return e.map(copyWorkflowToolRun);\n}\nfunction copyWorkflowToolRun(e) {\n	return {\n		...e,\n		origin: { ...e.origin },\n		address: { ...e.address }\n	};\n}\nfunction readRuns(e) {\n	return parseRuns(readRunningWork(e).calls);\n}\nfunction getBlockingWorkflowToolRuns(e, t) {\n	return readRuns(e).filter((e) => t === void 0 || e.origin.turnId === t);\n}\nfunction findBlockingWorkflowToolRun(e, t, n) {\n	let r = getBlockingWorkflowToolRuns(e, n).filter((e) => e.callId === t);\n	return r.length === 1 ? r[0] : void 0;\n}\nfunction isInboxToolResultFromRecordedWorkflowToolRun(e, t) {\n	let n = findBlockingWorkflowToolRun(e, t.callId);\n	return n !== void 0 && n.toolName === t.toolName;\n}\nfunction workflowToolContinuations(e, t) {\n	return getBlockingWorkflowToolRuns(e, t).map((e) => ({\n		callId: e.callId,\n		kind: `workflow-tool`,\n		onSteer: `keep`,\n		version: 1,\n		waiting: { hookTokens: [e.address.hookToken] }\n	}));\n}\nfunction isTaskRunMessage(e) {\n	return e.from.taskId === void 0 ? !1 : e.kind === `started` || e.kind === `reply` || e.kind === `usage` || e.kind === `outcome`;\n}\nfunction sessionTaskTable(e) {\n	return readTaskTable(e.sessionState.snapshot.session.state);\n}\nasync function cancelWorkingTasks(e, t, n = {}) {\n	let r = workingTasks(sessionTaskTable(e)).map((e) => e.id);\n	let i = n.turnCalls === !0 && mayWaitOnWorkflowToolRuns(e);\n	(r.length !== 0 || i) && await e.advance((e) => cancelTasksStep({\n		...e,\n		reason: t,\n		taskIds: r,\n		turnCalls: i\n	}));\n}\nasync function retireIdleTasks$1(e) {\n	idleTasks(sessionTaskTable(e)).length !== 0 && await e.advance(retireIdleTasksStep);\n}\nfunction canSupersedeWaitingTasks(e, t, n) {\n	return e.payloads.some((e) => e.message !== void 0) ? pendingSessionEnd(t) === void 0 && !hasDelegatedSessionContext(t) && !(e.deliveryMetadata ?? []).some((e) => e.hook !== void 0) && isSteeringDelivery(e, n, { heldOnPerson: !0 }) : !1;\n}\nfunction mayWaitOnWorkflowToolRuns(e) {\n	try {\n		return getBlockingWorkflowToolRuns(e.sessionState.snapshot?.session?.state).length > 0;\n	} catch {\n		return !0;\n	}\n}\nasync function answerTaskCancel(e, t) {\n	let n = taskCancelResult(sessionTaskTable(e), t.taskId);\n	if (n === void 0) {\n		let e = {\n			code: UNKNOWN_TASK_CODE,\n			message: renderUnknownCancelTaskError(t.taskId)\n		};\n		return {\n			...taskToolResult(t.callId, TASK_CANCEL_TOOL_NAME, e),\n			isError: !0\n		};\n	}\n	return n.status === `cancelled` && await e.advance((e) => cancelTasksStep({\n		...e,\n		reason: `task-cancel`,\n		taskIds: [t.taskId]\n	})), taskToolResult(t.callId, TASK_CANCEL_TOOL_NAME, renderTaskCancelResult(t.taskId, n));\n}\nfunction isSubagentAdapterState(e) {\n	if (typeof e != `object` || !e) return !1;\n	let t = e;\n	return typeof t.callId == `string` && t.callId.length > 0 && typeof t.parentContinuationToken == `string` && t.parentContinuationToken.length > 0 && typeof t.parentSessionId == `string` && typeof t.subagentName == `string` && t.subagentName.length > 0;\n}\nfunction resolveLocalInitialTurnCaller(e) {\n	let t = e[CHANNEL_CONTEXT_KEY_NAME];\n	if (typeof t != `object` || !t || Reflect.get(t, `kind`) !== \"subagent\" || !isSubagentAdapterState(Reflect.get(t, `state`))) return;\n	let n = Reflect.get(t, `state`);\n	return {\n		callId: n.callId,\n		...typeof n.replyId == `string` && { replyId: n.replyId },\n		replyTo: {\n			kind: `hook`,\n			token: n.parentContinuationToken\n		},\n		subagentName: n.subagentName\n	};\n}\nvar emitDataStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//emitDataStep\");\nfunction requireToolStubs(e) {\n	if (e === void 0) throw Error(`This host can't serve tool stubs; run the stubbed eval on Workflow.`);\n	return e;\n}\nasync function runServingToolStubs(e, t, n, r) {\n	return t === void 0 || t.rootSessionId !== void 0 ? await r() : await requireToolStubs(e).serve(t, n, r);\n}\nasync function callToolStub(e, t, n) {\n	return await requireToolStubs(e).call(t, n);\n}\nconst inputTextKey = `__eveInputText`;\nfunction attachInputText(e, t) {\n	return t !== void 0 && (e[\"__eveInputText\"] = t), e;\n}\nfunction readInputText(e) {\n	return e?.[inputTextKey];\n}\nvar ingestDeliveryStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//ingestDeliveryStep\");\nfunction isStaleRelayedOrBudgetAnswer(e, t) {\n	if (e.session.status === `new`) return !1;\n	let n = e.interactions[t];\n	return n === void 0 ? isSessionLimitContinuationRequestId(t) : n.status === `settled` && n.request.kind === `budget`;\n}\nasync function ingestDelivery(e) {\n	if (routesToChildren(e.delivery, e.sessionState)) return await ingestDeliveryStep(e);\n	let t = waitingTasks(e, e.delivery, e.turn);\n	return t.length === 0 ? {\n		delivery: e.delivery,\n		kind: `queue`,\n		stateDelta: {}\n	} : await ingestDeliveryStep({\n		...e,\n		route: !1,\n		waiting: t\n	});\n}\nfunction waitingTasks(e, t, n) {\n	if (n === void 0 || !canSupersedeWaitingTasks(t, e.serializedContext, n)) return [];\n	let r = readDurableSession(e.sessionState);\n	let i = new Set((t.deliveryMetadata ?? []).map((e) => e.deliveryId));\n	return tasksAwaitingPerson(storedProjection(r.state).view, readTaskTable(r.state), i);\n}\nfunction routesToChildren(e, t) {\n	if (t.hasProxyInputRequests) return !0;\n	let n = e.payloads.flatMap((e) => e.answers ?? []);\n	if (n.length === 0) return !1;\n	let r = storedProjection(readDurableSession(t).state).view;\n	return n.some((e) => isStaleRelayedOrBudgetAnswer(r, e.interactionId));\n}\nfunction validateDeliveryIdempotencyKey(e) {\n	if (e !== void 0 && (typeof e != `string` || e.length === 0 || e.length > 256)) throw Error(`idempotencyKey must be a nonempty string of at most 256 characters.`);\n}\nconst PRE_V27_ANSWERS_KEY = `inputResponses`;\nfunction withoutPreV27Answers(e) {\n	if (!(PRE_V27_ANSWERS_KEY in e)) return e;\n	let { [PRE_V27_ANSWERS_KEY]: t, ...n } = e;\n	return n;\n}\nvar SessionInboxPayloadError = class extends Error {\n	constructor(e) {\n		super(e), this.name = `SessionInboxPayloadError`;\n	}\n};\nfunction decodeSessionInboxPayload(e) {\n	if (typeof e != `object` || !e || !(`kind` in e)) throw new SessionInboxPayloadError(`Session inbox payload must be an object with a kind.`);\n	let t = e;\n	if (t.kind === `send` || t.kind === `deliver`) try {\n		validateDeliveryIdempotencyKey(t.idempotencyKey);\n	} catch (e) {\n		throw new SessionInboxPayloadError(e.message);\n	}\n	switch (t.kind) {\n		case `send`: {\n			if (t.payload === null || typeof t.payload != `object`) throw new SessionInboxPayloadError(`Session send payload must be an object.`);\n			let n = e;\n			return {\n				idempotencyKey: n.idempotencyKey,\n				auth: n.auth,\n				schedule: n.schedule,\n				title: n.title,\n				caller: n.caller,\n				deliveryMetadata: n.delivery === void 0 ? void 0 : [{\n					...n.delivery,\n					payloadIndex: 0\n				}],\n				kind: `deliver`,\n				payloads: [withoutPreV27Answers(n.payload)],\n				requestId: n.requestId,\n				turnPolicy: n.turnPolicy,\n				...n.principalPolicy !== void 0 && { principalPolicy: n.principalPolicy },\n				...n.steeredBy !== void 0 && { steeredBy: n.steeredBy },\n				...n.reply === !0 && { reply: !0 }\n			};\n		}\n		case `deliver`: {\n			if (!Array.isArray(t.payloads)) throw new SessionInboxPayloadError(`Session delivery payloads must be an array.`);\n			let n = e;\n			return {\n				...n,\n				payloads: n.payloads.map(withoutPreV27Answers)\n			};\n		}\n		case `session-prewarm`:\n			if (typeof t.expectedOwnerRunId != `string` || typeof t.targetDeploymentId != `string` || t.targetDeploymentId.length === 0 || t.targetDeploymentId === `latest`) throw new SessionInboxPayloadError(`Invalid session prewarm hint.`);\n			return e;\n		case `cancel`:\n		case `clear`:\n		case `compact`:\n		case `reset`:\n			if (typeof t.deliveryId != `string` || t.deliveryId.length === 0) throw new SessionInboxPayloadError(`Session controls require a nonempty deliveryId.`);\n			return e;\n		case `emit-data`: {\n			let n = t.data !== null && typeof t.data == `object` ? t.data : void 0;\n			if (n === void 0 || typeof n.kind != `string` || n.kind.trim().length === 0 || n.id !== void 0 && (typeof n.id != `string` || n.id.length === 0) || !(`value` in n) || n.value === void 0) throw new SessionInboxPayloadError(`Session emit-data command needs a valid custom data payload.`);\n			return e;\n		}\n		case `session-timeout`: return e;\n		default: throw new SessionInboxPayloadError(`This session does not support the ${JSON.stringify(t.kind)} command.`);\n	}\n}\nvar settleDuplicateDeliveryStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//settleDuplicateDeliveryStep\");\nvar reportDroppedWirePayloadStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//reportDroppedWirePayloadStep\");\nasync function admitSessionInboxPayload(e, t) {\n	if (e.kind === `session-failure`) throw Error(e.error);\n	if (e.kind === `runtime-action-result`) return {\n		kind: `runtime-action-result`,\n		payload: e\n	};\n	if (isWorkflowMessage(e)) return {\n		kind: `workflow`,\n		message: e\n	};\n	if (e.kind === `authorization-callback`) return t.queue.enqueueAuthorization(e.payloads), { kind: `consumed` };\n	if (e.kind === `subagent-interaction`) return { kind: `consumed` };\n	let n;\n	try {\n		n = decodeSessionInboxPayload(e);\n	} catch (t) {\n		if (!(t instanceof SessionInboxPayloadError)) throw t;\n		await reportDroppedWirePayloadStep({\n			detail: t.message,\n			family: `session-inbox`\n		});\n		let n = unsupportedControl(e, t.message);\n		return n === void 0 ? { kind: `consumed` } : {\n			kind: `unsupported`,\n			settlement: n\n		};\n	}\n	switch (n.kind) {\n		case `session-prewarm`: return n.expectedOwnerRunId === t.inbox.ownerRunId() && t.queue.prepareOnDeployment(n.targetDeploymentId), { kind: `consumed` };\n		case `emit-data`:\n			if (t.emitData === void 0) throw Error(`Session admission received emit-data without an emitData handler.`);\n			return await t.emitData(n.data), { kind: `consumed` };\n		case `deliver`: {\n			let e = t.queue.enqueueDelivery(n);\n			return e === void 0 ? (await t.cursor.advance((e) => settleDuplicateDeliveryStep({\n				...e,\n				delivery: n\n			})), { kind: `consumed` }) : {\n				admission: e,\n				kind: `delivery`\n			};\n		}\n		case `clear`: return t.queue.enqueueControl(`clear`, controlOrigin(n)), { kind: `cancel` };\n		case `compact`: return t.queue.enqueueControl(`compact`, controlOrigin(n)), { kind: `consumed` };\n		case `session-timeout`: return n.ownerRunId === t.inbox.ownerRunId() && t.queue.enqueueControl(`expired`), { kind: `consumed` };\n		case `reset`: return t.queue.enqueueControl(`reset`, controlOrigin(n)), { kind: `cancel` };\n		case `cancel`: {\n			let e = controlOrigin(n);\n			return e === void 0 ? { kind: `cancel` } : {\n				kind: `cancel`,\n				origin: e\n			};\n		}\n	}\n}\nfunction controlOrigin(e) {\n	return e.auth === void 0 ? { deliveryId: e.deliveryId } : {\n		auth: e.auth,\n		deliveryId: e.deliveryId\n	};\n}\nfunction unsupportedControl(e, t) {\n	let { auth: n, deliveryId: r, kind: i } = e;\n	return typeof r != `string` || r.length === 0 ? void 0 : {\n		control: controlDeliveryOf(typeof n == `object` && n ? {\n			auth: n,\n			deliveryId: r\n		} : { deliveryId: r }),\n		outcome: `failed`,\n		reason: t,\n		source: typeof i == `string` && i.length > 0 ? i : `unknown`\n	};\n}\nasync function nextTurnDelivery(e) {\n	let { inbox: t, cursor: n, queue: r } = e;\n	let i;\n	for (;;) {\n		let a = pendingSessionEnd(n.serializedContext);\n		if (a !== void 0) return {\n			kind: `end`,\n			...a\n		};\n		let o = r.takeNext({ freshSequence: t.hasPending() ? void 0 : i });\n		if (o?.kind === `control`) return o.origin === void 0 ? { kind: o.control } : {\n			kind: o.control,\n			origin: o.origin\n		};\n		if (o?.kind === `turn`) {\n			let e = await n.advance((e) => ingestDelivery({\n				...e,\n				delivery: o.delivery\n			}));\n			let t = pendingSessionEnd(n.serializedContext);\n			if (t !== void 0) return {\n				kind: `end`,\n				...t\n			};\n			if (e.kind === `cancel-turn`) return { kind: `cancel-turn` };\n			if (e.kind === `consumed`) continue;\n			return {\n				...o,\n				delivery: e.delivery\n			};\n		}\n		if (r.pendingCount === 0 && !t.hasPending()) {\n			let e = pendingContinuation(n.serializedContext, latestTurnIdOf(storedProjection(readDurableSession(n.sessionState).state)));\n			if (e !== void 0) {\n				if (t.awaitingHandover) {\n					await t.whenHandoverSettled();\n					continue;\n				}\n				if (r.enqueueDelivery(e) !== void 0) continue;\n			}\n		}\n		if (!t.hasPending()) {\n			let e = r.takePrewarmDeployment();\n			if (e !== void 0) return {\n				kind: `prewarm`,\n				targetDeploymentId: e\n			};\n		}\n		t.hasPending() || await e.whileWaiting?.();\n		let s = r.pendingCount === 0;\n		let c = await t.next();\n		if (c === void 0) return { kind: `closed` };\n		let l = await admitSessionInboxPayload(c, e);\n		if (i = s && l.kind === `delivery` ? l.admission.sequence : void 0, l.kind === `workflow`) return {\n			kind: `workflow`,\n			message: l.message\n		};\n		if (l.kind === `unsupported`) {\n			await e.ignore(l.settlement);\n			continue;\n		}\n		if (l.kind !== `cancel`) continue;\n		let u = storedProjection(readDurableSession(n.sessionState).state);\n		let d = u.view;\n		let f = c.kind === `cancel` && c.turnId !== void 0 && c.turnId !== activeTurnIdOf(u);\n		if (!f && openRequests(d).some((e) => e.request.kind === `budget`)) return {\n			kind: `cancel-turn`,\n			origin: l.origin\n		};\n		if (!f && e.hasWorkingTasks()) return {\n			kind: `cancel-working-tasks`,\n			origin: l.origin\n		};\n		l.origin !== void 0 && await e.ignore({\n			control: controlDeliveryOf(l.origin),\n			outcome: `ignored`,\n			source: `cancel`\n		});\n	}\n}\nfunction coalesceDeliveries(e) {\n	let [t, ...n] = e;\n	if (t === void 0) throw Error(`Cannot coalesce an empty delivery batch.`);\n	let r = t.auth;\n	let i = t.caller;\n	let a = t.steeredBy;\n	let o = [...t.payloads];\n	let s = [...t.deliveryMetadata ?? []];\n	for (let e of n) {\n		let t = o.length;\n		if (e.auth !== void 0 && (r = e.auth), e.caller !== void 0) {\n			if (i !== void 0 && i.callId !== e.caller.callId) throw Error(`Cannot coalesce deliveries from different turns.`);\n			i = e.caller;\n		}\n		a = e.steeredBy, o.push(...e.payloads), s.push(...(e.deliveryMetadata ?? []).map((e) => ({\n			...e,\n			payloadIndex: e.payloadIndex + t\n		})));\n	}\n	let c = {\n		...t,\n		auth: r,\n		caller: i,\n		deliveryMetadata: s.length === 0 ? void 0 : s,\n		payloads: o\n	};\n	let l = c;\n	return a === void 0 ? delete l.steeredBy : l.steeredBy = a, c;\n}\nfunction selectDeliveryPayloads(e, t) {\n	let n = t.flatMap(({ index: t }, n) => (e.deliveryMetadata ?? []).filter((e) => e.payloadIndex === t).map((e) => ({\n		...e,\n		payloadIndex: n\n	})));\n	return {\n		...e,\n		payloads: t.map(({ payload: e }) => e),\n		deliveryMetadata: n.length === 0 ? void 0 : n\n	};\n}\nvar SessionInputQueue = class {\n	entries = [];\n	admittedKeys;\n	nextSequence = 0;\n	prewarmDeploymentId;\n	prepareOnDeployment(e) {\n		this.prewarmDeploymentId = e;\n	}\n	takePrewarmDeployment() {\n		let e = this.prewarmDeploymentId;\n		return this.prewarmDeploymentId = void 0, e;\n	}\n	constructor(e) {\n		this.admittedKeys = new Set(e);\n	}\n	get admittedDeliveryKeys() {\n		return [...this.admittedKeys];\n	}\n	isDuplicate(e) {\n		return e.idempotencyKey !== void 0 && this.admittedKeys.has(e.idempotencyKey);\n	}\n	get pendingCount() {\n		return this.entries.length;\n	}\n	get nextAdmission() {\n		return this.nextSequence;\n	}\n	enqueueDelivery(e) {\n		if (this.isDuplicate(e)) return;\n		e.idempotencyKey !== void 0 && (this.admittedKeys.add(e.idempotencyKey), this.admittedKeys.size > 1024 && this.admittedKeys.delete(this.admittedKeys.values().next().value)), this.prewarmDeploymentId = void 0;\n		let t = {\n			delivery: e,\n			sequence: this.nextSequence++\n		};\n		return this.entries.push({\n			...t,\n			kind: `delivery`\n		}), t;\n	}\n	enqueueControl(e, t) {\n		let n = {\n			control: e,\n			kind: `control`,\n			sequence: this.nextSequence++\n		};\n		t !== void 0 && (n.origin = t), this.entries.push(n);\n	}\n	enqueueAuthorization(e) {\n		for (let t of e) {\n			let e = authorizationAttemptId(t);\n			e !== void 0 && (this.entries.some((t) => t.kind === `authorization` && t.attemptId === e) || this.entries.push({\n				attemptId: e,\n				kind: `authorization`,\n				payload: t,\n				sequence: this.nextSequence++\n			}));\n		}\n	}\n	takeAuthorizations(e) {\n		let t = this.entries.filter((t) => t.kind === `authorization` && e.has(t.attemptId));\n		if (!(t.length === 0 || new Set(t.map((e) => e.attemptId)).size < e.size)) return this.retain((e) => !t.includes(e)), t.map((e) => e.payload);\n	}\n	delivery(e) {\n		return this.queued(e)?.delivery;\n	}\n	context(e) {\n		return this.queued(e)?.context;\n	}\n	replaceDelivery(e, t, n = this.context(e)) {\n		let r = this.entries.findIndex((t) => t.kind === `delivery` && t.sequence === e);\n		r < 0 || (t === void 0 ? this.entries.splice(r, 1) : this.entries[r] = {\n			...n !== void 0 && { context: n },\n			delivery: t,\n			kind: `delivery`,\n			sequence: e\n		});\n	}\n	queued(e) {\n		return this.entries.find((t) => t.kind === `delivery` && t.sequence === e);\n	}\n	takeSteering(e, t, n) {\n		let r = this.entries.filter((r) => r.kind === `delivery` && e.has(r.sequence) && isSteeringDelivery(r.delivery, t, {\n			heldOnPerson: n?.heldSince !== void 0 && r.sequence >= n.heldSince || n?.heldOnPersonSequences?.has(r.sequence) === !0,\n			paused: n?.paused\n		}));\n		let senderOf = ({ delivery: e }) => e.auth === void 0 ? t.principal : principalOf(e.auth);\n		let i = r[0];\n		if (i === void 0) return;\n		let a = r.findIndex((e) => senderOf(e) !== senderOf(i));\n		let o = a === -1 ? r : r.slice(0, a);\n		return this.retain((e) => e.kind !== `delivery` || !o.includes(e)), {\n			...contextOf(o),\n			delivery: combine(o),\n			handoffEligible: !1,\n			kind: `turn`,\n			sequences: o.map(({ sequence: e }) => e)\n		};\n	}\n	takeNext(e) {\n		this.retain((e) => e.kind !== `authorization`);\n		let t = this.entries.shift();\n		if (t === void 0) return;\n		if (t.kind === `control`) return t.origin === void 0 ? {\n			control: t.control,\n			kind: `control`\n		} : {\n			control: t.control,\n			kind: `control`,\n			origin: t.origin\n		};\n		let n = [t, ...this.takeFollowingDeliveriesFrom(t)];\n		let r = n.map(({ sequence: e }) => e);\n		let i = combine(n);\n		return {\n			...contextOf(n),\n			delivery: i,\n			handoffEligible: r.length === 1 && r[0] === e?.freshSequence && i.caller === void 0 && this.entries.length === 0,\n			kind: `turn`,\n			sequences: r\n		};\n	}\n	takeFollowingDeliveriesFrom(e) {\n		let t = principalOf(e.delivery.auth);\n		let n = [];\n		if (e.delivery.reply === !0) return n;\n		let r = e.delivery.caller?.callId;\n		for (;;) {\n			let e = this.entries[0];\n			if (e?.kind !== `delivery` || !canCoalesceFollowup(t, r, e.delivery)) break;\n			n.push(e), this.entries.shift(), r ??= e.delivery.caller?.callId;\n		}\n		return n;\n	}\n	retain(e) {\n		let t = this.entries.filter(e);\n		this.entries.splice(0, this.entries.length, ...t);\n	}\n};\nfunction contextOf(e) {\n	let t = e.flatMap((e) => e.context === void 0 ? [] : [e.context]);\n	return t.length === 0 ? {} : { context: t };\n}\nfunction combine(e) {\n	return e.length === 1 ? e[0].delivery : coalesceDeliveries(e.map(({ delivery: e }) => e));\n}\nfunction authorizationAttemptId(e) {\n	let t = e.authorizationCallback;\n	return typeof t?.attemptId == `string` ? t.attemptId : void 0;\n}\nfunction readSerializedSessionSchedule(e) {\n	let t = e[ScheduleIdKey.name];\n	if (typeof t != `string`) return;\n	let n = e[ScheduleInstanceKey.name];\n	let r = e[OccurrenceIdKey.name];\n	return {\n		definition: t,\n		instance: typeof n == `string` ? n : void 0,\n		occurrenceId: typeof r == `string` ? r : void 0\n	};\n}\nfunction isUnattendedTurn(e) {\n	return e?.instance !== void 0;\n}\nfunction turnCapabilities(e, t) {\n	return {\n		...e,\n		requestInput: e?.requestInput === !0 && !isUnattendedTurn(t)\n	};\n}\nfunction resolveTurnPrincipal(e, t) {\n	let n = e?.delivery?.auth;\n	return principalOf(n === void 0 ? t[AuthKey.name] : n);\n}\nfunction formatEarlierRemoteCallerInputError(e) {\n	return `This session needs a person's answer, but its caller's deployment speaks eve remote agent protocol ${String(e)}, which can't receive approvals, questions, or sign-ins from protocol 3. Upgrade the caller's deployment to the same eve release.`;\n}\nfunction isAgentSessionMessage(e) {\n	return e.kind === `agent-started` || e.kind === `agent-sent`;\n}\nfunction runMessageBatchBudget() {\n	let e = 0;\n	let t = !1;\n	return (n) => {\n		let r = serializedLength(n);\n		return t && e + r > 64e3 ? !1 : (e += r, t = !0, !0);\n	};\n}\nfunction serializedLength(e) {\n	try {\n		return JSON.stringify(e)?.length ?? 0;\n	} catch {\n		return 1 / 0;\n	}\n}\nfunction isWorkflowToolRunControlMessage(e) {\n	if (typeof e != `object` || !e) return !1;\n	let { call: t, kind: n, reason: r, requestId: i, response: a } = e;\n	switch (n) {\n		case `interrupt`: return !0;\n		case `cancel`:\n		case `end`: return typeof r == `string`;\n		case `call`: return isWorkflowToolRunCall(t);\n		case `answer`: return typeof i == `string` && isWorkflowToolRunAnswer(a);\n		case `withdrawn`: return typeof i == `string`;\n		default: return !1;\n	}\n}\nfunction isWorkflowToolRunAskDecision(e) {\n	return e.kind === `answer` || e.kind === `withdrawn`;\n}\nfunction isWorkflowToolRunAnswer(e) {\n	if (typeof e != `object` || !e) return !1;\n	let { optionId: t, responder: n, status: r, text: i } = e;\n	return r === `answered` && (t === void 0 || typeof t == `string`) && (n === void 0 || isPrincipal(n)) && (i === void 0 || typeof i == `string`);\n}\nfunction isPrincipal(e) {\n	if (typeof e != `object` || !e) return !1;\n	let { id: t, type: n, issuer: r } = e;\n	return typeof t == `string` && typeof n == `string` && (r === void 0 || typeof r == `string`);\n}\nfunction isWorkflowToolRunCall(e) {\n	if (typeof e != `object` || !e) return !1;\n	let { agentContext: t, auth: n, callId: r, input: i, sequence: a, stepIndex: o, turnId: s } = e;\n	return typeof t == `object` && !!t && typeof n == `object` && !!n && typeof r == `string` && typeof i == `object` && !!i && typeof a == `number` && typeof o == `number` && typeof s == `string`;\n}\nfunction createChannelReader(e, t) {\n	return {\n		channel: e,\n		iterator: t[Symbol.asyncIterator](),\n		landed: []\n	};\n}\nasync function raceChannelReads(e, t) {\n	for (;;) {\n		for (let t of e) {\n			if (t.failure !== void 0) throw t.failure.error;\n			let e = t.landed.shift();\n			if (e !== void 0) return {\n				channel: t.channel,\n				next: e\n			};\n		}\n		let n = [];\n		for (let t of e) t.pending ??= t.iterator.next().then((e) => {\n			t.landed.push(e), t.pending = void 0;\n		}, (e) => {\n			t.failure = { error: e }, t.pending = void 0;\n		}), n.push(t.pending);\n		if (t !== void 0 && n.push(t), await Promise.race(n) === `cancel`) return `cancel`;\n	}\n}\nvar resumeHookStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//resumeHookStep\");\nfunction openWorkflowToolRunOwnerInbox() {\n	let e = [];\n	let t;\n	let n = 0;\n	async function* read() {\n		for (;;) if (e.length > 0) {\n			let t = runMessageBatchBudget();\n			let n = e.findIndex((e) => !t(e));\n			yield e.splice(0, n === -1 ? e.length : n);\n		} else await new Promise((e) => {\n			t = e;\n		});\n	}\n	return {\n		owner: {\n			get sent() {\n				return n;\n			},\n			async send(r) {\n				e.push(r), n += 1;\n				let i = t;\n				t = void 0, i?.();\n			}\n		},\n		reader: createChannelReader(`workflow`, read())\n	};\n}\nasync function deliverWorkflowRelay(e, t) {\n	await t(), e.request.event.childSessionId === e.from.runId && await resumeHookStep(e.replyTo, null, { ifPresent: !0 });\n}\nvar withdrawWorkflowToolRunQuestionStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//withdrawWorkflowToolRunQuestionStep\");\nvar withdrawFinishedRunQuestionsStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//withdrawFinishedRunQuestionsStep\");\nfunction relayEvent(e, t) {\n	return {\n		data: defined(t),\n		type: e\n	};\n}\nfunction normalizeSerializableError(e) {\n	return e instanceof Error ? {\n		...Object.fromEntries(Object.entries(e)),\n		cause: e.cause === void 0 ? void 0 : normalizeSerializableError(e.cause),\n		message: e.message,\n		name: e.name,\n		stack: e.stack\n	} : e;\n}\nfunction exhaustedStepError(e) {\n	return isRecord(e) && e.name === `FatalError` && typeof e.message == `string` && /^Step \".+\" (?:failed after \\d+ retr(?:y|ies):|exceeded max retries \\(\\d+ retr(?:y|ies)\\))/.test(e.message) && e.cause !== void 0 ? e.cause : e;\n}\nfunction rebuildSerializableError(e) {\n	if (!isRecord(e)) return Error(String(e));\n	let t = typeof e.message == `string` ? e.message : String(e);\n	let n = Error(t);\n	typeof e.name == `string` && (n.name = e.name), typeof e.stack == `string` && (n.stack = e.stack), `cause` in e && (n.cause = isRecord(e.cause) ? rebuildSerializableError(e.cause) : e.cause);\n	let r = n;\n	for (let [t, n] of Object.entries(e)) t !== `message` && t !== `name` && t !== `stack` && t !== `cause` && (r[t] = n);\n	return n;\n}\nfunction isRecord(e) {\n	return typeof e == `object` && !!e;\n}\nfunction workflowToolRunOutcomeToToolResult(e) {\n	let { from: t, result: n } = e;\n	return n.status === `completed` ? {\n		callId: t.callId,\n		kind: `tool-result`,\n		output: n.output,\n		toolName: t.toolName\n	} : {\n		callId: t.callId,\n		...n.status === `failed` && { errorName: rebuildSerializableError(n.error).name },\n		isError: !0,\n		kind: `tool-result`,\n		output: n.status === `failed` ? workflowToolRunFailureOutput(e) : n.reason ?? `The workflow tool run was cancelled.`,\n		toolName: t.toolName\n	};\n}\nfunction workflowToolRunFailureOutput(e) {\n	if (e.result.status !== `failed`) throw TypeError(`Expected a failed workflow outcome.`);\n	let t = parseJsonValueOrUndefined(e.result.error);\n	return t !== void 0 && typeof t == `object` && t && !Array.isArray(t) && typeof Reflect.get(t, `code`) == `string` ? t : errorMessage(e.result.error);\n}\nfunction errorMessage(e) {\n	if (typeof e == `object` && e && `message` in e) {\n		let t = e.message;\n		if (typeof t == `string`) return t;\n	}\n	return String(e);\n}\nfunction parseJsonValueOrUndefined(e) {\n	try {\n		return parseJsonValue(e);\n	} catch {\n		return;\n	}\n}\nfunction workflowAskPayload(e) {\n	let { from: t, replyTo: n } = e;\n	let r = e.request.request;\n	if (typeof r.prompt != `string` || r.prompt.length === 0) throw TypeError(\"A workflow tool run request needs a non-empty `prompt`.\");\n	let i = {\n		kind: `question`,\n		prompt: r.prompt\n	};\n	return r.allowFreeform !== void 0 && (i.allowFreeform = r.allowFreeform), r.display !== void 0 && (i.display = r.display), r.title !== void 0 && (i.title = r.title), r.options !== void 0 && (i.options = [...r.options]), r.initialOptionId !== void 0 && (i.initialOptionId = r.initialOptionId), {\n		callId: t.callId,\n		childSessionId: t.runId,\n		events: [relayEvent(`interaction.opened`, {\n			interactionId: n,\n			origin: {\n				call: {\n					callId: t.callId,\n					input: t.input,\n					name: t.toolName\n				},\n				interactionId: n,\n				sessionId: t.runId\n			},\n			request: i,\n			subject: { callId: t.callId }\n		})],\n		kind: `subagent-interaction`,\n		route: { childContinuationToken: n },\n		subagentName: t.toolName\n	};\n}\nvar runProxySubagentEventStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//runProxySubagentEventStep\");\nfunction isAppliedRunMessage(e) {\n	return isAgentSessionMessage(e) || e.kind === `report` || isTaskRunMessage(e);\n}\nfunction takeLeadingAppliedRunMessages(e, t = runMessageBatchBudget()) {\n	return e.takeLeading((e) => isWorkflowMessage(e) && isAppliedRunMessage(e) && t(e));\n}\nasync function handleWorkflowToolRunMessage(e) {\n	let { message: t } = e;\n	switch (t.kind) {\n		case `started`:\n		case `reply`:\n		case `usage`: return;\n		case `outcome`: return await handleWorkflowToolRunOutcome({\n			...e,\n			message: t\n		});\n		case `request`:\n			await handleWorkflowToolRunRequest({\n				...e,\n				message: t\n			});\n			return;\n		case `withdraw`:\n			await handleWorkflowToolRunWithdraw({\n				...e,\n				message: t\n			});\n			return;\n	}\n}\nasync function handleWorkflowToolRunOutcome(e) {\n	let { cursor: t, message: n } = e;\n	let r = t.sessionState.snapshot.session.state;\n	if (findBlockingWorkflowToolRun(r, n.from.callId, n.from.turnId)?.address.runId !== n.from.runId) return;\n	let i = workflowToolRunOutcomeToToolResult(n);\n	if (isInboxToolResultFromRecordedWorkflowToolRun(r, i)) {\n		if (t.sessionState.hasProxyInputRequests) {\n			let { runId: e } = n.from;\n			await t.advance((t) => withdrawFinishedRunQuestionsStep({\n				...t,\n				runId: e\n			}));\n		}\n		return i;\n	}\n}\nasync function handleWorkflowToolRunRequest(e) {\n	let { cursor: t, message: n } = e;\n	let { runId: r, taskId: i } = n.from;\n	let a = t.sessionState.snapshot.session.state;\n	if (i !== void 0 && (!isActiveTaskRun(readTaskTable(a), i, r) || storedProjection(a).view?.tasks[i]?.status === `ended`)) return;\n	let { request: o } = n;\n	o.kind === `relay` ? await deliverWorkflowRelay({\n		...n,\n		request: o\n	}, async () => {\n		await t.advance((e) => runProxySubagentEventStep({\n			hookPayload: o.event,\n			runId: r,\n			...e\n		}));\n	}) : await t.advance((e) => runProxySubagentEventStep({\n		hookPayload: workflowAskPayload({\n			...n,\n			request: o\n		}),\n		runId: r,\n		workflowAsk: createWorkflowAskRoute(o),\n		...e\n	}));\n}\nasync function handleWorkflowToolRunWithdraw(e) {\n	let { cursor: t, message: n } = e;\n	await t.advance((e) => withdrawWorkflowToolRunQuestionStep({\n		...e,\n		control: n.control,\n		requestId: n.replyTo,\n		runId: n.from.runId\n	}));\n}\nfunction createWorkflowAskRoute(e) {\n	return { control: e.control };\n}\nvar publishDispatchedCallsStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//publishDispatchedCallsStep\");\nvar interruptWorkflowToolRun = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//interruptWorkflowToolRun\");\nfunction answersDeliveryId(e) {\n	return `answers_${e}`;\n}\nconst TURN_CANCELLED_ERROR_NAME = `TurnCancelledError`;\nvar TurnCancelledError = class extends Error {\n	constructor(e = `The turn was cancelled.`) {\n		super(e), this.name = TURN_CANCELLED_ERROR_NAME;\n	}\n};\nvar mapHeldAnswersStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//mapHeldAnswersStep\");\nvar ActiveTurn = class {\n	tracked = new Map();\n	runtimeResults = [];\n	controller;\n	#e;\n	#t;\n	expectedTurnId;\n	input;\n	identity;\n	unsubscribe;\n	unsubscribeDelivery;\n	steeringController;\n	caller;\n	compacted = !1;\n	constructor(e, t, n = createTurnControl()) {\n		this.controller = n.cancellation, this.steeringController = n.steering, this.input = e, this.caller = t.caller, this.#t = t.control === !0, this.identity = {\n			callerCallId: t.caller?.callId,\n			principal: t.principal\n		}, this.expectedTurnId = activeTurnId(turnPosition(storedProjection(readDurableSession(e.cursor.sessionState).state))), this.unsubscribe = e.inbox.onInterrupt((e) => {\n			this.cancelsThisTurn(e) && this.abort();\n		}), this.unsubscribeDelivery = e.inbox.onDelivery(this.signalSteering);\n	}\n	signalSteering = (e) => {\n		let t;\n		try {\n			t = decodeSessionInboxPayload(e);\n		} catch {\n			return;\n		}\n		t.kind === `deliver` && !this.input.queue.isDuplicate(t) && isSteeringMessage(t, this.identity, { paused: this.awaitsPerson }) && !this.input.cursor.sessionState.hasProxyInputRequests && this.steeringController.abort();\n	};\n	get awaitsPerson() {\n		let { state: e } = readDurableSession(this.input.cursor.sessionState);\n		let t = storedProjection(e).view;\n		return openRequests(t).length > 0 || openSignIns(t).length > 0;\n	}\n	get signal() {\n		return this.controller.signal;\n	}\n	dispose() {\n		this.unsubscribe(), this.unsubscribeDelivery();\n	}\n	get steeringSignal() {\n		return this.steeringController.signal;\n	}\n	resetSteering() {\n		this.steeringController.signal.aborted && (this.unsubscribeDelivery(), this.steeringController = new AbortController(), this.unsubscribeDelivery = this.input.inbox.onDelivery(this.signalSteering));\n	}\n	steersNow(e) {\n		let t = this.input.queue.delivery(e);\n		return t !== void 0 && (this.input.queue.context(e) !== void 0 || isSteeringMessage(t, this.identity, { paused: this.awaitsPerson }));\n	}\n	forget(e) {\n		this.tracked.delete(e);\n	}\n	async admitBoundary(e = !1) {\n		let t = this.input.inbox.drain();\n		for (let n of t) await this.admit(n, e);\n	}\n	takeSteering(e) {\n		let t = new Set(e?.heldOnPersonSequences);\n		for (let e of this.tracked.keys()) this.input.queue.context(e) !== void 0 && t.add(e);\n		let n = this.input.queue.takeSteering(new Set(this.tracked.keys()), this.identity, {\n			...e,\n			...t.size > 0 && { heldOnPersonSequences: t },\n			paused: this.awaitsPerson\n		});\n		for (let e of n?.sequences ?? []) this.forget(e);\n		if (this.resetSteering(), !this.input.cursor.sessionState.hasProxyInputRequests && [...this.tracked.keys()].some((e) => this.steersNow(e)) && this.steeringController.abort(), n === void 0) return;\n		let { context: r, delivery: i } = n;\n		return i.caller !== void 0 && (this.caller = i.caller), r === void 0 ? { delivery: i } : {\n			context: r,\n			delivery: i\n		};\n	}\n	takeBoundaryMessages(e) {\n		let t = [];\n		let n = [];\n		for (let r of this.runtimeResults) {\n			let i = asBoundaryMessage(r);\n			i === void 0 || e !== void 0 && !e(i) ? n.push(r) : t.push(i);\n		}\n		return this.runtimeResults.splice(0, this.runtimeResults.length, ...n), t;\n	}\n	takeAppliedRunMessages() {\n		let e = runMessageBatchBudget();\n		let t = [];\n		for (let n = this.runtimeResults[0]; n !== void 0; n = this.runtimeResults[0]) {\n			if (n === `cancelled` || n.kind !== `workflow` || !isAppliedRunMessage(n.message) || !e(n.message)) return t;\n			t.push(n.message), this.runtimeResults.shift();\n		}\n		return [...t, ...takeLeadingAppliedRunMessages(this.input.inbox, e)];\n	}\n	async nextRuntimeEvent(e) {\n		for (;;) {\n			let t = this.reportSteering();\n			if (this.signal.aborted || pendingSessionEnd(this.input.cursor.serializedContext) !== void 0) return this.abort(), `cancelled`;\n			if (t) return { kind: `steering` };\n			let n = this.runtimeResults.shift();\n			if (n !== void 0) return n;\n			let r = await this.waitForInboxOrTimer(e);\n			if (r !== void 0) return {\n				callId: r,\n				kind: `timeout`\n			};\n			let i = await this.input.inbox.next();\n			if (i === void 0) throw Error(`Session inbox closed before runtime actions completed.`);\n			if (await this.admit(i)) return { kind: `input` };\n			if (pendingSessionEnd(this.input.cursor.serializedContext) !== void 0) return this.abort(), `cancelled`;\n		}\n	}\n	async takeAnswers(e) {\n		for (let [t, n] of this.tracked) {\n			let r = this.input.queue.delivery(t);\n			if (r === void 0) continue;\n			let i = r.payloads.flatMap((e) => e.answers ?? []);\n			if (i.length === 0) continue;\n			if (!i.some((t) => e.has(t.interactionId))) {\n				if (n.mappedForHeldRequest) continue;\n				n.mappedForHeldRequest = !0;\n				let t = r;\n				let i = await this.input.cursor.advance((n) => mapHeldAnswersStep({\n					delivery: t,\n					requestIds: [...e],\n					...n\n				}));\n				if (i.delivery === void 0) continue;\n				r = i.delivery;\n			}\n			this.forget(t);\n			let a = this.input.queue.context(t);\n			let o = isSteeringDelivery(r, this.identity, { heldOnPerson: !0 }) ? void 0 : splitAnswers(r);\n			return this.input.queue.replaceDelivery(t, o?.rest), o === void 0 ? a === void 0 ? { delivery: r } : {\n				context: [a],\n				delivery: r\n			} : { delivery: o.answers };\n		}\n	}\n	async waitForInboxOrTimer(e) {\n		if (e.length === 0 || this.input.inbox.hasPending()) return;\n		let t = this.input.inbox.whenPending().then(() => void 0);\n		return await Promise.race([t, ...e]);\n	}\n	cancelsThisTurn(e) {\n		return cancelsRunningTurn(e, {\n			control: this.#t,\n			expectedTurnId: this.expectedTurnId\n		});\n	}\n	async admit(e, t = !1) {\n		let n = await admitSessionInboxPayload(e, this.input);\n		switch (n.kind) {\n			case `delivery`: return t || await this.ingest(n.admission.sequence);\n			case `runtime-action-result`: return this.runtimeResults.push({\n				kind: `runtime-action-result`,\n				results: n.payload.results\n			}), !1;\n			case `workflow`: return this.runtimeResults.push({\n				kind: `workflow`,\n				message: n.message\n			}), !1;\n			case `cancel`:\n				if ((!t || e.kind !== `cancel`) && this.cancelsThisTurn(e) && this.#e === void 0) this.#e ??= n.origin, this.abort();\n				else if (n.origin !== void 0) {\n					let e = controlDeliveryOf(n.origin);\n					await this.input.cursor.advance((t) => settleControlDeliveryStep({\n						...t,\n						settlement: {\n							control: e,\n							outcome: `ignored`,\n							source: `cancel`\n						}\n					}));\n				}\n				return !1;\n			case `unsupported`: {\n				let { settlement: e } = n;\n				return await this.input.cursor.advance((t) => settleControlDeliveryStep({\n					...t,\n					settlement: e\n				})), !1;\n			}\n			case `consumed`: return e.kind === `authorization-callback`;\n		}\n	}\n	async ingest(e) {\n		let t = this.input.queue.delivery(e);\n		if (t === void 0) return !1;\n		let n = await this.input.cursor.advance((e) => ingestDelivery({\n			...e,\n			delivery: t,\n			turn: this.identity\n		}));\n		return n.kind === `cancel-turn` || n.kind === `consumed` ? (this.input.queue.replaceDelivery(e, void 0), n.kind === `cancel-turn` && this.abort(), !1) : (this.input.queue.replaceDelivery(e, n.delivery, n.kind === `steer` ? n.context : void 0), this.tracked.set(e, {\n			mappedForHeldRequest: !1,\n			reportedSteering: !1\n		}), !0);\n	}\n	reportSteering() {\n		let e = !1;\n		for (let [t, n] of this.tracked) this.input.queue.delivery(t) === void 0 ? this.forget(t) : !n.reportedSteering && this.steersNow(t) && (n.reportedSteering = !0, e = !0);\n		return e;\n	}\n	get cancelledBy() {\n		return this.#e;\n	}\n	abort() {\n		this.controller.signal.aborted || this.controller.abort(new TurnCancelledError());\n	}\n};\nfunction asBoundaryMessage(e) {\n	if (e !== `cancelled` && e.kind === `workflow` && (e.message.from.taskId !== void 0 || isAgentSessionMessage(e.message))) return e.message;\n}\nfunction splitAnswers(e) {\n	let t = e.payloads.flatMap((e, t) => e.answers === void 0 ? [] : [{\n		index: t,\n		payload: { answers: e.answers }\n	}]);\n	let n = e.payloads.flatMap((e, t) => {\n		if (e.message === void 0) return [];\n		let { answers: n, ...r } = e;\n		return [{\n			index: t,\n			payload: r\n		}];\n	});\n	let r = selectDeliveryPayloads(e, t);\n	let i = new Set(n.map(({ index: e }) => e));\n	return {\n		answers: {\n			...r,\n			deliveryMetadata: r.deliveryMetadata?.map((e) => ({\n				...e,\n				deliveryId: i.has(t[e.payloadIndex].index) ? answersDeliveryId(e.deliveryId) : e.deliveryId\n			}))\n		},\n		rest: n.length === 0 ? void 0 : selectDeliveryPayloads(e, n)\n	};\n}\nfunction resolveRuntimeActionResultsForCallIds(e) {\n	let t = new Set(e.pendingCallIds);\n	let n = new Map();\n	for (let r of e.results) t.has(r.callId) && n.set(r.callId, r);\n	let r = [];\n	for (let t of e.pendingCallIds) {\n		let e = n.get(t);\n		if (e === void 0) return;\n		r.push(e);\n	}\n	return r;\n}\nvar startTaskToolCallsStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//startTaskToolCallsStep\");\nfunction hasDelegatedCallerContext(e) {\n	if (earlierRemoteCaller(e) !== void 0) return !1;\n	if (e[`eve.sessionCallback`] !== void 0) return !0;\n	let t = e[`eve.channel`];\n	return typeof t == `object` && !!t && Reflect.get(t, `kind`) === `subagent`;\n}\nfunction earlierRemoteCaller(e) {\n	let t = e[EARLIER_REMOTE_CALLER_CONTEXT_KEY_NAME];\n	return typeof t == `number` ? t : void 0;\n}\nfunction wakeTaskHold(e) {\n	let { session: t } = e.snapshot;\n	let n = nextTaskHold.read(t.state);\n	return n === void 0 ? e : {\n		...e,\n		snapshot: { session: {\n			...t,\n			state: nextTaskHold.write(t.state, {\n				...n,\n				woke: !0\n			})\n		} }\n	};\n}\nvar SessionExecution = class {\n	input;\n	observedHandoverAttemptKey;\n	constructor(e) {\n		this.input = e;\n	}\n	get cursor() {\n		return this.input.cursor;\n	}\n	async runTurn(e, t = {}) {\n		let { cursor: n } = this.input;\n		let r = isBetweenTurns(storedProjection(n.sessionState.snapshot.session.state));\n		let i = new ActiveTurn(this.input, {\n			caller: t.caller,\n			control: e?.control !== void 0,\n			principal: resolveTurnPrincipal(r ? e : void 0, n.serializedContext)\n		}, t.control);\n		try {\n			let t = await this.runTurnSteps(i, e);\n			return await this.handleBoundaryMessages(i.takeBoundaryMessages(), t.kind === `done`), t.kind === `park` && t.settled !== void 0 && await cancelWorkingTasks(this.input.cursor, `turn-ended`), {\n				...t,\n				...i.caller !== void 0 && { caller: i.caller },\n				...i.compacted && { compacted: !0 }\n			};\n		} finally {\n			i.dispose();\n		}\n	}\n	async handleBoundaryMessages(e, t = !1, n) {\n		let r = [];\n		for (let i of e) isAppliedRunMessage(i) ? t && isAgentSessionMessage(i) || r.push(i) : (await this.applyRunMessages(r, n), r = [], await handleWorkflowToolRunMessage({\n			cursor: this.input.cursor,\n			message: i\n		}));\n		await this.applyRunMessages(r, n);\n	}\n	async applyRunMessages(e, t) {\n		if (e.length === 0) return;\n		let { cancelled: n } = await this.input.cursor.advance((n) => this.input.host.applyRunMessages({\n			...n,\n			canCancelTurn: t !== void 0,\n			messages: e\n		}));\n		(n || pendingSessionEnd(this.input.cursor.serializedContext) !== void 0) && t?.abort();\n	}\n	async runTurnSteps(e, t) {\n		let n = t;\n		let r = e.caller;\n		for (;;) {\n			let { cursor: t } = this.input;\n			let i = r;\n			r = void 0;\n			let a = this.input.inbox.handoverObservation;\n			let o = a?.attemptKey === this.observedHandoverAttemptKey ? void 0 : a;\n			let s = n;\n			let c = s !== void 0 && `taskWake` in s;\n			let l = await t.advanceWithHistory((t) => {\n				let run = (n) => this.input.host.runTurnStep({\n					...t,\n					handover: o,\n					abortSignal: e.signal,\n					caller: i,\n					input: c ? s.input : s,\n					sessionState: c ? wakeTaskHold(t.sessionState) : t.sessionState,\n					recover: n,\n					steeringSignal: e.steeringSignal\n				});\n				return run().catch((t) => {\n					let n = exhaustedStepError(t);\n					let r = isObject$1(n) ? readNonEmptyString(n.name) : void 0;\n					return run({\n						error: r === void 0 ? {} : { name: r },\n						...e.signal.aborted && { stopped: !0 }\n					});\n				});\n			});\n			o !== void 0 && (this.observedHandoverAttemptKey = o.attemptKey), l.compacted === !0 && (e.compacted = !0);\n			let u = this.input.queue.nextAdmission;\n			let d = l.action === `parked` && l.settled !== void 0;\n			await e.admitBoundary(d);\n			let f = l.action === `done`;\n			if (await this.handleBoundaryMessages(e.takeBoundaryMessages(), f, f ? void 0 : e), l.action === `cancelled` || !d && l.action !== `done` && !isBetweenTurns(storedProjection(t.sessionState.snapshot.session.state)) && pendingSessionEnd(t.serializedContext) !== void 0) return await this.finishCancelledTurn(e);\n			let p = l.action === `paused` && l.on === `calls`;\n			if (!d && !p && e.signal.aborted) return await this.finishCancelledTurn(e);\n			switch (l.action) {\n				case `done`: return {\n					isError: l.isError,\n					kind: `done`,\n					output: l.output ?? ``,\n					usage: l.usage,\n					usageDelta: l.usageDelta\n				};\n				case `parked`: return {\n					kind: `park`,\n					settled: l.settled\n				};\n				case `paused`: {\n					let t = await this.resume(e, l, u);\n					if (t === `cancelled`) return await this.finishCancelledTurn(e);\n					n = t;\n					continue;\n				}\n				case `continue`:\n					n = this.withSteering(e, {});\n					continue;\n			}\n		}\n	}\n	withSteering(e, t) {\n		let n = e.takeSteering();\n		if (n !== void 0 || t.runtimeResults !== void 0) return {\n			...t,\n			...n\n		};\n	}\n	async resume(e, t, n) {\n		let r = earlierRemoteCaller(this.input.cursor.serializedContext);\n		if (t.on === `interaction` && r !== void 0) throw Error(formatEarlierRemoteCallerInputError(r));\n		if (t.on === `interaction` && t.requestIds.length > 0 && turnCapabilities(this.input.capabilities, readSerializedSessionSchedule(this.input.cursor.serializedContext))?.requestInput !== !0 && !hasDelegatedCallerContext(this.input.cursor.serializedContext)) throw Error(`This session cannot request human input, so it cannot wait for a tool approval or question. Configure unattended tools with an approval policy that does not require human input.`);\n		let i = t.on === `interaction` ? {\n			attemptIds: new Set(t.attemptIds),\n			requestIds: new Set(t.requestIds)\n		} : void 0;\n		let a = t.on === `calls` ? await this.startCallWait(t) : void 0;\n		let o = !1;\n		for (;;) {\n			if (e.signal.aborted || pendingSessionEnd(this.input.cursor.serializedContext) !== void 0) return e.abort(), `cancelled`;\n			if (i !== void 0) {\n				let t = this.input.queue.takeAuthorizations(i.attemptIds);\n				if (t !== void 0) return { delivery: {\n					kind: `deliver`,\n					payloads: t\n				} };\n				let r = await e.takeAnswers(i.requestIds);\n				if (r !== void 0) return r;\n				let a = e.takeSteering({ heldSince: n });\n				if (a !== void 0) return a;\n			}\n			if (t.on === `tasks`) {\n				let t = taskWaitResult(sessionTaskTable(this.input.cursor), {\n					interrupted: o,\n					timedOut: !1\n				});\n				if (t !== void 0) {\n					let n = this.withSteering(e, {});\n					return t.status === `settled` ? {\n						taskWake: !0,\n						input: n\n					} : n;\n				}\n			}\n			let r = await a?.ready(o);\n			if (r !== void 0) return this.withSteering(e, { runtimeResults: r });\n			let s = await e.nextRuntimeEvent(a?.timers() ?? []);\n			if (s === `cancelled`) return s;\n			switch (s.kind) {\n				case `steering`:\n					o || await a?.interrupt(), o = !0;\n					continue;\n				case `timeout`:\n					a?.timedOut(s.callId);\n					continue;\n				case `runtime-action-result`:\n					a?.acceptInbox(s.results);\n					continue;\n				case `workflow`: {\n					let t = await this.handleWorkflowMessage(s.message, e);\n					t !== void 0 && a?.acceptRun(t, s.message);\n					continue;\n				}\n				case `input`: continue;\n			}\n		}\n	}\n	async startCallWait(e) {\n		let t = e.dispatch ? await this.dispatchRuns() : [];\n		let n = new CallWait(this.input, e.callIds, t);\n		return await n.answerTaskToolCalls(e.taskToolCalls), n;\n	}\n	async dispatchRuns() {\n		let { cursor: e } = this.input;\n		let t = await e.advance(({ serializedContext: e, sessionState: t }) => this.input.host.dispatchRuns({\n			serializedContext: e,\n			sessionState: t,\n			workflowToolRunOwner: { inbox: sessionInboxHookToken(sessionCommandHookToken(this.input.sessionId)) }\n		}));\n		let { executing: n, refused: r, started: i } = t.pending;\n		return (n.length > 0 || i.length > 0 || r.length > 0) && await e.advance((e) => publishDispatchedCallsStep({\n			...e,\n			pending: t.pending\n		})), t.results;\n	}\n	async handleWorkflowMessage(e, t) {\n		if (isAppliedRunMessage(e)) {\n			let n = t?.takeAppliedRunMessages() ?? takeLeadingAppliedRunMessages(this.input.inbox);\n			await this.applyRunMessages([e, ...n], t);\n		} else return await handleWorkflowToolRunMessage({\n			cursor: this.input.cursor,\n			message: e\n		});\n	}\n	async cancelTurnWork() {\n		await cancelWorkingTasks(this.input.cursor, `turn-cancelled`, { turnCalls: !0 });\n	}\n	async finishCancelledTurn(e) {\n		await this.handleBoundaryMessages(e.takeBoundaryMessages(isAgentSessionMessage)), await this.cancelTurnWork();\n		let t = e.cancelledBy;\n		return t === void 0 ? {\n			cancelled: !0,\n			kind: `park`\n		} : {\n			cancelled: !0,\n			cancelledBy: controlDeliveryOf(t),\n			kind: `park`\n		};\n	}\n};\nvar CallWait = class {\n	cursor;\n	until;\n	callIds;\n	results = [];\n	acceptedAtMs = new Map();\n	delegatedUsage = new Map();\n	taskWaits = [];\n	constructor(e, t, n) {\n		this.cursor = e.cursor, this.until = e.host.until, this.callIds = t;\n		let r = Date.now();\n		for (let e of n) this.accept(e, r);\n	}\n	async ready(e) {\n		this.taskWaits = await this.resolveTaskWaits(e);\n		let t = resolveRuntimeActionResultsForCallIds({\n			pendingCallIds: this.callIds,\n			results: this.results\n		});\n		if (t === void 0) return;\n		let n = t.flatMap((e) => {\n			let t = this.delegatedUsage.get(e.callId);\n			return t === void 0 ? [] : [[e.callId, t]];\n		});\n		return {\n			acceptedAtMsByCallId: Object.fromEntries(t.map((e) => [e.callId, this.acceptedAtMs.get(e.callId)])),\n			...n.length > 0 && { delegatedUsage: Object.fromEntries(n) },\n			results: t\n		};\n	}\n	timers() {\n		return this.taskWaits.flatMap((e) => e.timer === void 0 ? [] : [e.timer]);\n	}\n	timedOut(e) {\n		for (let t of this.taskWaits) t.callId === e && (t.timedOut = !0);\n	}\n	acceptInbox(e) {\n		let t = this.cursor.sessionState.snapshot.session.state;\n		let n = Date.now();\n		for (let r of e) r.kind === `tool-result` && isInboxToolResultFromRecordedWorkflowToolRun(t, r) && this.accept(r, n);\n	}\n	acceptRun(e, t) {\n		this.accept(e), t.kind === `outcome` && t.usage !== void 0 && this.delegatedUsage.set(e.callId, t.usage);\n	}\n	async interrupt() {\n		let e = this.cursor.sessionState.snapshot.session.state;\n		let t = this.callIds.flatMap((t) => {\n			if (this.acceptedAtMs.has(t)) return [];\n			let n = findBlockingWorkflowToolRun(e, t);\n			return n === void 0 ? [] : [n.address];\n		});\n		await Promise.all(t.map((e) => interruptWorkflowToolRun(e)));\n	}\n	async answerTaskToolCalls(e) {\n		let t = [];\n		let n = e.length === 0 ? 0 : await startTaskToolCallsStep();\n		for (let r of e) r.kind === \"eve__task_wait\" ? t.push(startTaskWait(r, n, this.until)) : this.accept(await answerTaskCancel(this.cursor, r));\n		this.taskWaits = t, this.taskWaits = await this.resolveTaskWaits(!1);\n	}\n	accept(e, t = Date.now()) {\n		this.results.push(e), this.acceptedAtMs.set(e.callId, t);\n	}\n	async resolveTaskWaits(e) {\n		let t = sessionTaskTable(this.cursor);\n		let n = [];\n		for (let r of this.taskWaits) {\n			let i = taskWaitResult(t, {\n				interrupted: e,\n				timedOut: r.timedOut\n			});\n			if (i === void 0) {\n				n.push(r);\n				continue;\n			}\n			let a = renderTaskWaitResult(i, Date.now() - r.startedAtMs);\n			this.accept(taskToolResult(r.callId, TASK_WAIT_TOOL_NAME, a));\n		}\n		return n;\n	}\n};\nfunction startTaskWait(e, t, n) {\n	let { callId: r, timeoutMs: i } = e;\n	let a = i === void 0 ? void 0 : n(t + i).then(() => r);\n	return {\n		callId: r,\n		startedAtMs: t,\n		timedOut: i === 0,\n		timer: a\n	};\n}\nfunction isPlainObject(e) {\n	if (typeof e != `object` || !e || Array.isArray(e)) return !1;\n	let t = Object.getPrototypeOf(e);\n	return t === null || Object.getPrototypeOf(t) === null;\n}\nfunction isDictionary(e) {\n	return Object.getPrototypeOf(e) === null;\n}\nfunction objectLike(e, t) {\n	let n = Object.fromEntries(t);\n	return isDictionary(e) ? Object.assign(Object.create(null), n) : n;\n}\nfunction applyValueDelta(e, t) {\n	if (t === void 0) return e;\n	switch (t.kind) {\n		case `value`: return t.value;\n		case `array`: {\n			if (!Array.isArray(e)) throw deltaMismatch(`an array`);\n			let n = e.slice(0, t.length);\n			for (let [e, r] of Object.entries(t.set ?? {})) n[Number(e)] = r;\n			for (let [r, i] of Object.entries(t.patch ?? {})) n[Number(r)] = applyValueDelta(e[Number(r)], i);\n			return n;\n		}\n		case `object`: {\n			if (!isPlainObject(e)) throw deltaMismatch(`an object`);\n			let n = Object.keys(e);\n			let r = t.set ?? {};\n			let i = t.patch ?? {};\n			return objectLike(e, (t.keys ?? impliedKeys(n, r)).map((t) => Object.hasOwn(r, t) ? [t, r[t]] : Object.hasOwn(i, t) ? [t, applyValueDelta(e[t], i[t])] : [t, e[t]]));\n		}\n	}\n}\nfunction impliedKeys(e, t) {\n	let n = new Set(e);\n	let r = Object.keys(t).filter((e) => !n.has(e));\n	return r.length === 0 ? e : [...e, ...r];\n}\nfunction deltaMismatch(e) {\n	return Error(`Value delta does not match its base: expected ${e}.`);\n}\nfunction applySessionStateDelta(e, t) {\n	return {\n		serializedContext: applyValueDelta(e.serializedContext, t.serializedContext),\n		sessionState: applyValueDelta(e.sessionState, t.sessionState),\n		history: applyValueDelta(e.history, t.history)\n	};\n}\nvar SessionStateCursor = class {\n	sessionWritable;\n	inbox;\n	values;\n	adopted = 0;\n	running = 0;\n	constructor(e) {\n		this.inbox = e.inbox, this.sessionWritable = e.sessionWritable, this.values = {\n			history: e.history,\n			serializedContext: e.serializedContext,\n			sessionState: e.sessionState\n		};\n	}\n	get serializedContext() {\n		return this.values.serializedContext;\n	}\n	get sessionState() {\n		return this.values.sessionState;\n	}\n	get history() {\n		return this.values.history;\n	}\n	async advance(e) {\n		let { serializedContext: t, sessionState: n } = this.values;\n		return await this.adopt(() => e({\n			serializedContext: t,\n			sessionState: n,\n			sessionWritable: this.sessionWritable\n		}), { withHistory: !1 });\n	}\n	async advanceWithHistory(e) {\n		return await this.adopt(() => e({\n			...this.values,\n			sessionWritable: this.sessionWritable\n		}), { withHistory: !0 });\n	}\n	async advanceBeside(e, t) {\n		let n = this.values;\n		let r = this.adopted;\n		let i = await e({\n			serializedContext: n.serializedContext,\n			sessionState: n.sessionState,\n			sessionWritable: this.sessionWritable\n		});\n		if (!t() || this.adopted !== r || this.running > 0) return !1;\n		if (i.stateDelta.history !== void 0) throw Error(`A session step that was not given the history cannot change it.`);\n		let a = applySessionStateDelta(n, i.stateDelta);\n		let o = new Set(sessionHookTokens(n));\n		return !sessionHookTokens(a).some((e) => !o.has(e)) && (this.values = a, this.adopted++, !0);\n	}\n	async adopt(e, t) {\n		let n = this.values;\n		this.running++;\n		try {\n			let r = await e();\n			if (!t.withHistory && r.stateDelta.history !== void 0) throw Error(`A session step that was not given the history cannot change it.`);\n			let i = applySessionStateDelta(n, r.stateDelta);\n			let a = new Set(sessionHookTokens(n));\n			let o = sessionHookTokens(i).filter((e) => !a.has(e));\n			if (o.length > 0 && await this.inbox.claimSessionHooks(o), this.values !== n) throw Error(`Session state changed while a step ran, so its state delta cannot apply.`);\n			return this.values = i, this.adopted++, r;\n		} finally {\n			this.running--;\n		}\n	}\n};\nvar terminateChildSessionsStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//terminateChildSessionsStep\");\nvar reportChildSessionTeardownFailureStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//reportChildSessionTeardownFailureStep\");\nconst REPORTED_SESSION_USAGE_STATE_KEY = SESSION_STATE_KEYS.reportedSessionUsage;\nconst NO_USAGE = {\n	cacheReadTokens: 0,\n	cacheWriteTokens: 0,\n	inputTokens: 0,\n	outputTokens: 0\n};\nfunction sessionUsage(e) {\n	return storedProjection(e.state).view.usage.total;\n}\nfunction takeSessionUsageDelta(e) {\n	let t = sessionUsage(e);\n	return {\n		delta: usageSince(t, reportedUsage(e.state)),\n		session: withReported(e, t)\n	};\n}\nfunction reportedUsage(e) {\n	return e?.[REPORTED_SESSION_USAGE_STATE_KEY] ?? NO_USAGE;\n}\nfunction withReported(e, t) {\n	return {\n		...e,\n		state: {\n			...e.state,\n			[REPORTED_SESSION_USAGE_STATE_KEY]: t\n		}\n	};\n}\nvar closeSessionStreamStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//closeSessionStreamStep\");\nvar emitTerminalSessionCompletionStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//emitTerminalSessionCompletionStep\");\nvar reportSessionSandboxCleanupFailureStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//reportSessionSandboxCleanupFailureStep\");\nvar endSessionSandboxStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//endSessionSandboxStep\");\nvar emitTerminalSessionFailureStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//emitTerminalSessionFailureStep\");\nvar openSubscriptionStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//openSubscriptionStep\");\nvar publishOpenOutcomeStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//publishOpenOutcomeStep\");\nvar publishSubscriptionOwnerStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//publishSubscriptionOwnerStep\");\nvar joinKeyStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//joinKeyStep\");\nvar leaveKeyStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//leaveKeyStep\");\nvar indexKeyStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//indexKeyStep\");\nvar unindexKeyStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//unindexKeyStep\");\nvar acknowledgeJoinStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//acknowledgeJoinStep\");\nvar forwardJoinStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//forwardJoinStep\");\nvar fanOutEventStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//fanOutEventStep\");\nvar retireOwnersStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//retireOwnersStep\");\nvar retireSessionSubscriptionsStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//retireSessionSubscriptionsStep\");\nvar reportSessionSubscriptionRetireFailureStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//reportSessionSubscriptionRetireFailureStep\");\nvar startSubscriptionDeliveryStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//startSubscriptionDeliveryStep\");\nvar dispatchSubscriptionStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//dispatchSubscriptionStep\");\nvar closeSubscriptionStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//closeSubscriptionStep\");\nfunction mayHaveLiveRuns(e) {\n	try {\n		return liveRuns(e.snapshot?.session?.state).length > 0;\n	} catch {\n		return !0;\n	}\n}\nasync function finalizeSession(e, t) {\n	let { serializedContext: n, sessionState: r } = t.cursor;\n	let i = r?.sessionId ?? n[`eve.sessionId`];\n	if (r !== void 0 && mayHaveLiveRuns(r)) try {\n		await terminateChildSessionsStep({ sessionState: r });\n	} catch (e) {\n		await reportChildSessionTeardownFailureStep({\n			error: normalizeSerializableError(e),\n			parentSessionId: r.sessionId\n		}).catch(() => void 0);\n	}\n	if (r !== void 0) try {\n		await endSessionSandboxStep({\n			reason: e.kind === `done` || e.kind === `ended` ? `completed` : e.kind,\n			serializedContext: n,\n			sessionState: r\n		});\n	} catch (t) {\n		await reportSessionSandboxCleanupFailureStep({\n			error: normalizeSerializableError(t),\n			outcome: e.kind,\n			sessionId: r.sessionId\n		}).catch(() => void 0);\n	}\n	if (r?.snapshot.session.rootSessionId === void 0) try {\n		await retireSessionSubscriptionsStep({ sessionId: i });\n	} catch (e) {\n		await reportSessionSubscriptionRetireFailureStep({\n			error: normalizeSerializableError(e),\n			sessionId: i\n		}).catch(() => void 0);\n	}\n	let a = r?.snapshot.session;\n	let o = a === void 0 ? void 0 : sessionUsage(a);\n	let s = storedProjection(a?.state);\n	let c = latestTurnIdOf(s);\n	let l = c === void 0 ? void 0 : turnCoordinatesOf(s, c);\n	let u = settledResult(e, t);\n	if (e.kind === `done` && t.caller !== void 0) {\n		let [n, r] = await Promise.allSettled([closeSessionStreamStep({ sessionWritable: t.sessionWritable }), notifyTurnCallerStep({\n			caller: t.caller,\n			lifecycle: `terminal`,\n			sessionId: i,\n			settled: {\n				...u.isError && { isError: !0 },\n				output: u.output,\n				usage: u.turnUsage\n			}\n		})]);\n		if (n.status === `rejected`) throw n.reason;\n		if (r.status === `rejected`) throw r.reason;\n		return entryResult(e, u);\n	}\n	if (e.kind === `expired` || e.kind === `ended` ? await emitTerminalSessionCompletionStep({\n		cause: e.kind === `ended` ? e.cause : void 0,\n		control: e.kind === `expired` ? e.control : void 0,\n		settles: e.settles,\n		projection: s,\n		sessionState: r,\n		sessionWritable: t.sessionWritable,\n		serializedContext: n,\n		turn: l && {\n			id: l.turnId,\n			sequence: l.sequence\n		},\n		usage: o\n	}) : e.kind === `failed` ? await emitTerminalSessionFailureStep({\n		error: normalizeSerializableError(e.error),\n		sessionState: r,\n		projection: s,\n		sessionWritable: t.sessionWritable,\n		serializedContext: n,\n		turnId: e.turnId ?? l?.turnId,\n		usage: o\n	}) : await closeSessionStreamStep({ sessionWritable: t.sessionWritable }), t.caller !== void 0) {\n		if (e.kind === `ended` && e.cancelled !== void 0) {\n			let n = {\n				caller: t.caller,\n				lifecycle: `terminal`,\n				sessionId: i\n			};\n			await notifyCancelledTaskCallerStep(e.cancelled.usage === void 0 ? n : {\n				...n,\n				usage: e.cancelled.usage\n			});\n		} else {\n			let e = {\n				output: u.output,\n				usage: u.turnUsage\n			};\n			u.isError && (e.isError = !0), await notifyTurnCallerStep({\n				caller: t.caller,\n				lifecycle: `terminal`,\n				sessionId: i,\n				settled: e\n			});\n		}\n	}\n	return entryResult(e, u);\n}\nfunction entryResult(e, t) {\n	return e.kind === `done` ? {\n		isError: e.action.isError,\n		output: e.action.output,\n		usage: e.action.usage,\n		usageDelta: e.action.usageDelta\n	} : {\n		isError: t.isError,\n		output: t.output,\n		usage: t.sessionUsage,\n		usageDelta: t.turnUsage\n	};\n}\nfunction settledResult(e, t) {\n	let n = t.cursor.sessionState?.snapshot.session;\n	let r = n === void 0 || t.caller === void 0 ? {} : {\n		sessionUsage: sessionUsage(n),\n		turnUsage: takeSessionUsageDelta(n).delta\n	};\n	switch (e.kind) {\n		case `done`: return {\n			isError: e.action.isError === !0,\n			output: e.action.output,\n			sessionUsage: e.action.usage,\n			turnUsage: e.action.usageDelta\n		};\n		case `ended`: return e.cancelled === void 0 ? e.settled === void 0 ? t.caller === void 0 ? {\n			isError: !1,\n			output: ``\n		} : {\n			isError: !0,\n			output: `The session ended before the delegated task completed.`,\n			...r\n		} : {\n			isError: e.settled.isError === !0,\n			output: e.settled.output,\n			...n !== void 0 && { sessionUsage: sessionUsage(n) },\n			...e.settled.usage !== void 0 && { turnUsage: e.settled.usage }\n		} : {\n			isError: !0,\n			output: `The agent invocation was cancelled.`,\n			...n !== void 0 && { sessionUsage: sessionUsage(n) },\n			...e.cancelled.usage !== void 0 && { turnUsage: e.cancelled.usage }\n		};\n		case `expired`: return t.caller === void 0 ? {\n			isError: !1,\n			output: ``\n		} : {\n			isError: !0,\n			output: `The session ended before the delegated task completed.`,\n			...r\n		};\n		case `failed`: return {\n			isError: !0,\n			output: normalizeSerializableError(e.error),\n			...r\n		};\n	}\n}\nvar prewarmSessionStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//prewarmSessionStep\");\nvar stopIdleSessionSandboxStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//stopIdleSessionSandboxStep\");\nfunction createSafeOuterWorkflowError() {\n	let e = Error(`Agent workflow failed. Inspect the private session trace for details.`);\n	return e.name = `EveWorkflowFailure`, e;\n}\nconst RETAINED = {\n	adoptTakeover: async () => {\n		throw Error(`A session its host keeps in one place can't be taken over.`);\n	},\n	awaitAnchoredResult: async () => {\n		throw Error(`A session its host keeps in one place never moves, so nothing anchors it.`);\n	},\n	disposeAnchor: async () => {},\n	tryCompactionTransfer: async () => ({\n		kind: `retained`,\n		reason: `same-deployment`\n	}),\n	tryPrewarmTransfer: async () => ({\n		kind: `retained`,\n		reason: `same-deployment`\n	}),\n	tryTransfer: async () => ({\n		kind: `retained`,\n		reason: `same-deployment`\n	})\n};\nasync function runPreparedSession(e, t, n) {\n	let r = e.serializedContext[STUB_CONTEXT_KEY];\n	r !== void 0 && r.rootSessionId === void 0 && (e.serializedContext[\"eve.toolStubs\"] = {\n		...r,\n		rootSessionId: e.sessionId\n	});\n	let i = new SessionStateCursor({\n		history: e.history,\n		inbox: t,\n		sessionWritable: e.sessionWritable,\n		serializedContext: e.serializedContext,\n		sessionState: e.sessionState\n	});\n	let a = { caller: e.caller };\n	let o = n.moves ?? RETAINED;\n	let s = {\n		output: ``,\n		isError: !0\n	};\n	let c;\n	let l = !1;\n	try {\n		return s = await runServingToolStubs(n.toolStubs, r, e.sessionId, async () => {\n			try {\n				c = await runSessionLoop(e, {\n					cursor: i,\n					host: n,\n					inbox: t,\n					progress: a\n				});\n			} finally {\n				await t.dispose();\n			}\n			return c.kind === `transferred` ? e.anchor.kind === `self` ? (s = await o.awaitAnchoredResult(), s) : { output: `` } : (l = !0, s = await finalizeSession(c.outcome, {\n				caller: a.caller,\n				cursor: i,\n				sessionWritable: e.sessionWritable\n			}), s);\n		}), s;\n	} catch (t) {\n		throw l || await finalizeSession({\n			error: t,\n			kind: `failed`,\n			turnId: a.turnId\n		}, {\n			caller: a.caller,\n			cursor: i,\n			sessionWritable: e.sessionWritable\n		}), createSafeOuterWorkflowError();\n	} finally {\n		await t.dispose(), await reportResultToAnchor(e, s, o, c);\n	}\n}\nasync function failSession(e) {\n	let t;\n	try {\n		t = e.serializedContext[\"eve.sessionCallback\"] === void 0 ? resolveLocalInitialTurnCaller(e.serializedContext) : await resolveInitialTurnCallerStep({ serializedContext: e.serializedContext });\n	} catch {}\n	throw await finalizeSession({\n		error: e.error,\n		kind: `failed`\n	}, {\n		caller: t,\n		cursor: {\n			serializedContext: e.serializedContext,\n			sessionState: e.sessionState\n		},\n		sessionWritable: e.sessionWritable\n	}), createSafeOuterWorkflowError();\n}\nasync function reportResultToAnchor(e, t, n, r) {\n	switch (e.anchor.kind) {\n		case `self`:\n			await n.disposeAnchor(), await e.anchor.notify?.(t);\n			return;\n		case `successor`:\n			if (r?.kind === `transferred`) return;\n			await e.anchor.notify(t);\n			return;\n	}\n}\nasync function runSessionLoop(e, t) {\n	let { cursor: n, host: r, inbox: i, progress: a } = t;\n	let o = r.moves ?? RETAINED;\n	let s = new SessionInputQueue(e.admittedDeliveryKeys);\n	let c = [];\n	let l = [];\n	let started = () => storedProjection(n.sessionState.snapshot.session.state).view.session.status !== `new`;\n	let emitData = async (e) => {\n		started() ? await n.advance((t) => emitDataStep({\n			...t,\n			data: e\n		})) : l.push(e);\n	};\n	let u = new SessionExecution({\n		capabilities: e.capabilities,\n		cursor: n,\n		emitData,\n		host: r,\n		inbox: i,\n		queue: s,\n		sessionId: e.sessionId\n	});\n	let d = e.sessionTimeoutControl;\n	let f;\n	let p;\n	let m = Promise.resolve();\n	let h = !0;\n	let g = !1;\n	let ignore = async (e) => {\n		started() ? await n.advance((t) => settleControlDeliveryStep({\n			...t,\n			settlement: e\n		})) : c.push(e);\n	};\n	let settleUnstarted = async () => {\n		if (started()) {\n			for (let e of c.splice(0)) await n.advance((t) => settleControlDeliveryStep({\n				...t,\n				settlement: e\n			}));\n			for (let e of l.splice(0)) await n.advance((t) => emitDataStep({\n				...t,\n				data: e\n			}));\n		}\n	};\n	let expired = (e) => ({\n		kind: `expired`,\n		...e && { control: e },\n		...c.length > 0 && { settles: c.splice(0) }\n	});\n	let hookEnded = (e, t) => ({\n		cause: { hook: e },\n		kind: `ended`,\n		...t?.cancelled !== void 0 && { cancelled: t.cancelled },\n		...t?.settled !== void 0 && { settled: t.settled },\n		...c.length > 0 && { settles: c.splice(0) }\n	});\n	let _;\n	let v;\n	let sandboxMayBeRunning = () => readDurableSession(n.sessionState).sandboxState?.running ?? _;\n	let sessionBusy = () => s.pendingCount > 0 || workingTasks(sessionTaskTable(n)).length > 0 || !isBetweenTurns(storedProjection(n.sessionState.snapshot.session.state));\n	let beforeInbox = async (e) => await Promise.race([i.whenPending().then(() => !1), e.then(() => !0)]);\n	let stopSandboxOnceIdle = async () => {\n		for (; !i.hasPending();) {\n			if (!h) {\n				if (!await beforeInbox(m)) return;\n				continue;\n			}\n			let e = sandboxMayBeRunning();\n			if (e === void 0 && (v = void 0), e === void 0 || v === `attempted` || sessionBusy()) return;\n			if (i.awaitingHandover) {\n				if (!await beforeInbox(i.whenHandoverSettled())) return;\n			} else {\n				if (e.idleTimeoutMs > 0 && (v ??= r.until(Date.now() + e.idleTimeoutMs), !await beforeInbox(v) || i.hasPending())) return;\n				v = `attempted`, _ = void 0, await n.advance(({ serializedContext: e, sessionState: t }) => stopIdleSessionSandboxStep({\n					serializedContext: e,\n					sessionState: t\n				})).catch(() => void 0);\n				return;\n			}\n		}\n	};\n	let nextParkedActivity = async () => {\n		for (;;) {\n			if (p !== void 0) throw p.error;\n			let e = nextTurnDelivery({\n				cursor: n,\n				emitData,\n				hasWorkingTasks: () => workingTasks(sessionTaskTable(n)).length > 0,\n				ignore,\n				inbox: i,\n				queue: s,\n				whileWaiting: stopSandboxOnceIdle\n			});\n			let t = f === void 0 ? await e : await Promise.race([f, e]);\n			if (t.kind === `prewarm`) {\n				if (h && l.length === 0 && a.caller === void 0 && workingTasks(sessionTaskTable(n)).length === 0 && s.pendingCount === 0 && !i.hasPending()) {\n					let e = d?.getDeadline();\n					let n = await o.tryPrewarmTransfer(transferState(), t.targetDeploymentId, e);\n					if (n.kind === `transferred`) return n;\n				}\n			} else if (t.kind === `workflow`) await u.handleWorkflowMessage(t.message);\n			else if (t.kind === `cancel-working-tasks`) {\n				if (await cancelWorkingTasks(n, `turn-cancelled`), t.origin !== void 0) {\n					let e = controlDeliveryOf(t.origin);\n					await n.advance((t) => settleControlDeliveryStep({\n						...t,\n						settlement: {\n							control: e,\n							outcome: `applied`,\n							source: `cancel`\n						}\n					}));\n				}\n			} else if (!(t.kind === `expired` && d !== void 0 && ((s.pendingCount > 0 || i.hasPending()) && d.recordActivity(), await d.handleTimerElapsed() === `extended`))) return t;\n		}\n	};\n	let y = e.initialTurnControl ?? (e.anchor.kind === `self` ? createTurnControl() : void 0);\n	let b = !1;\n	let runTurn = async (e) => {\n		let t = a.caller;\n		let r = y;\n		y = void 0, v = void 0, a.turnId = e?.control === void 0 ? turnCoordinates(storedProjection(n.sessionState.snapshot.session.state)).turnId : void 0;\n		let i = await u.runTurn(e, {\n			caller: t,\n			control: r\n		});\n		return r !== void 0 && (y ??= nextTurnControl(r)), a.turnId = void 0, d?.recordActivity(), i.caller !== void 0 && (a.caller = i.caller), i.compacted === !0 && (b = !0), i;\n	};\n	let transferState = () => ({\n		admittedDeliveryKeys: s.admittedDeliveryKeys,\n		history: n.history,\n		serializedContext: n.serializedContext,\n		sessionState: n.sessionState\n	});\n	let compactionHandoffReady = () => b && a.caller === void 0 && workingTasks(sessionTaskTable(n)).length === 0;\n	let tryCompactionHandoff = async () => {\n		if (!compactionHandoffReady() || s.pendingCount > 0 || i.hasPending()) return;\n		let e = await o.tryCompactionTransfer(transferState());\n		return e.kind === `transferred` ? e : void 0;\n	};\n	let runDeliveredTurn = async (e) => {\n		let t = l.length > 0 ? { kind: `continue` } : await o.tryTransfer(e, transferState());\n		if (t.kind === `transferred`) return t;\n		e.delivery.caller !== void 0 && (a.caller = e.delivery.caller);\n		let n = e.context === void 0 ? {} : { context: e.context };\n		return {\n			action: await runTurn({\n				...n,\n				delivery: e.delivery\n			}),\n			kind: `action`\n		};\n	};\n	let settleCancelledTurn = async (e, t) => {\n		let r = await n.advanceWithHistory((n) => settleCancelledTurnStep({\n			...n,\n			control: t,\n			reportUsage: e\n		}));\n		return a.caller = void 0, r;\n	};\n	let awaitPrewarmedAction = async () => {\n		for (;;) {\n			let e = await nextParkedActivity();\n			switch (g = !1, e.kind) {\n				case `reset`: return {\n					kind: `terminal`,\n					outcome: expired(e.origin && controlDeliveryOf(e.origin))\n				};\n				case `end`: return {\n					kind: `terminal`,\n					outcome: hookEnded(e.hook)\n				};\n				case `closed`: return i.takenOver ? await o.adoptTakeover() : {\n					kind: `terminal`,\n					outcome: expired()\n				};\n				case `transferred`: return e;\n				case `expired`: return {\n					kind: `terminal`,\n					outcome: expired()\n				};\n				case `clear`:\n				case `compact`:\n					e.origin !== void 0 && await ignore({\n						control: controlDeliveryOf(e.origin),\n						outcome: `ignored`,\n						source: e.kind\n					});\n					continue;\n				case `turn`: return await runDeliveredTurn(e);\n				case `cancel-turn`: continue;\n			}\n		}\n	};\n	let runInitialAction = async () => {\n		if (e.retireIdleTasks === !0) {\n			await retireIdleTasks$1(n);\n			let e = pendingSessionEnd(n.serializedContext);\n			if (e !== void 0) return {\n				kind: `terminal`,\n				outcome: hookEnded(e.hook)\n			};\n		}\n		if (e.compactFirst === !0) {\n			await runTurn({ control: `compact` }), b = !1;\n			let e = pendingSessionEnd(n.serializedContext);\n			if (e !== void 0) return {\n				kind: `terminal`,\n				outcome: hookEnded(e.hook)\n			};\n		}\n		switch (e.start.kind) {\n			case `first-message`: return g = !0, h = !1, m = n.advanceBeside(async ({ serializedContext: e, sessionState: t }) => {\n				let n = await prewarmSessionStep({\n					serializedContext: e,\n					sessionState: t\n				});\n				return _ = n.sandboxRunning, n;\n			}, () => g).then(() => void 0, () => void 0).finally(() => {\n				h = !0;\n			}), await awaitPrewarmedAction();\n			case `parked`: return {\n				action: { kind: `park` },\n				kind: `action`\n			};\n			case `turn`: {\n				let { input: t } = e.start;\n				return {\n					action: await runTurn(t === void 0 ? void 0 : { delivery: t }),\n					kind: `action`\n				};\n			}\n		}\n	};\n	let x = !1;\n	let armTimer = () => {\n		if (x || d === void 0) return;\n		x = !0;\n		let e = d.start().then(() => (f === e && (f = void 0), new Promise(() => {})), (t) => {\n			throw f === e && (p = { error: t }), t;\n		});\n		e.catch(() => void 0), f = e;\n	};\n	try {\n		e.start.kind !== `turn` && armTimer();\n		let t = await runInitialAction();\n		if (t.kind !== `action`) return t;\n		let r = t.action;\n		for (;;) {\n			if (r.kind === `done`) return {\n				kind: `terminal`,\n				outcome: {\n					action: r,\n					kind: `done`\n				}\n			};\n			if (await settleUnstarted(), r.cancelled === !0) {\n				let { caller: t } = a;\n				let i = await settleCancelledTurn(t !== void 0, r.cancelledBy);\n				let o = pendingSessionEnd(n.serializedContext);\n				if (o !== void 0) return a.caller = t, {\n					kind: `terminal`,\n					outcome: hookEnded(o.hook, { cancelled: { usage: i.usage } })\n				};\n				if (t !== void 0) {\n					let n = {\n						caller: t,\n						sessionId: e.sessionId\n					};\n					await notifyCancelledTaskCallerStep(i.usage === void 0 ? n : {\n						...n,\n						usage: i.usage\n					});\n				}\n			} else {\n				let t = pendingSessionEnd(n.serializedContext);\n				if (t !== void 0) return {\n					kind: `terminal`,\n					outcome: hookEnded(t.hook, { settled: r.settled })\n				};\n				r.settled !== void 0 && (a.caller !== void 0 && await notifyTurnCallerStep({\n					caller: a.caller,\n					lifecycle: `parked`,\n					sessionId: e.sessionId,\n					settled: r.settled\n				}), a.caller = void 0);\n			}\n			let t = await tryCompactionHandoff();\n			if (t !== void 0) return t;\n			armTimer(), y ??= createTurnControl();\n			let s = await nextParkedActivity();\n			switch (s.kind) {\n				case `reset`: return {\n					kind: `terminal`,\n					outcome: resetOutcome(s.origin)\n				};\n				case `end`: return {\n					kind: `terminal`,\n					outcome: hookEnded(s.hook)\n				};\n				case `closed`: return i.takenOver ? await o.adoptTakeover() : {\n					kind: `terminal`,\n					outcome: { kind: `expired` }\n				};\n				case `transferred`: return s;\n				case `expired`: return {\n					kind: `terminal`,\n					outcome: { kind: `expired` }\n				};\n				case `clear`:\n				case `compact`:\n					s.kind === `clear` && await cancelWorkingTasks(n, `turn-cancelled`, { turnCalls: !0 }), r = await runTurn(s.origin === void 0 ? { control: s.kind } : {\n						control: s.kind,\n						controlDelivery: controlDeliveryOf(s.origin)\n					});\n					continue;\n				case `cancel-turn`:\n					await u.cancelTurnWork(), await settleCancelledTurn(!1, s.origin === void 0 ? void 0 : controlDeliveryOf(s.origin)), d?.recordActivity(), r = {\n						...r,\n						settled: void 0\n					};\n					continue;\n				case `turn`: {\n					let e = await runDeliveredTurn(s);\n					if (e.kind !== `action`) return e;\n					r = e.action;\n					continue;\n				}\n			}\n		}\n	} finally {\n		g = !1, await m, await d?.dispose();\n	}\n}\nfunction resetOutcome(e) {\n	return e === void 0 ? { kind: `expired` } : {\n		control: controlDeliveryOf(e),\n		kind: `expired`\n	};\n}\nfunction e(t, n) {\n	let r = typeof t;\n	if (r !== typeof n) return !1;\n	let i = Array.isArray(t);\n	if (i !== Array.isArray(n)) return !1;\n	if (i) {\n		let r = t.length;\n		if (r !== n.length) return !1;\n		for (let i = 0; i < r; i++) if (!e(t[i], n[i])) return !1;\n		return !0;\n	}\n	if (r === `object`) {\n		if (!t || !n) return t === n;\n		let r = Object.keys(t), i = Object.keys(n);\n		if (r.length !== i.length) return !1;\n		for (let i of r) if (!Object.prototype.hasOwnProperty.call(n, i) || !e(t[i], n[i])) return !1;\n		return !0;\n	}\n	return t === n;\n}\nfunction t(e) {\n	return encodeURI(n(e)).replace(/#/g, `%23`);\n}\nfunction n(e) {\n	return e.replace(/~/g, `~0`).replace(/\\//g, `~1`);\n}\nconst r = /^[A-Za-z0-9._~!$&'()*+,;=:@/?-]$/;\nconst i = /^%[0-9A-Fa-f]{2}$/;\nconst a = /^[A-Za-z0-9._~-]$/;\nfunction o(e) {\n	let t = ``;\n	for (let n = 0; n < e.length;) {\n		let o = e[n], s = e.slice(n, n + 3);\n		if (o === `%` && i.test(s)) {\n			let e = String.fromCharCode(parseInt(s.slice(1), 16));\n			t += a.test(e) ? e : s.toUpperCase(), n += 3;\n			continue;\n		}\n		let c = String.fromCodePoint(e.codePointAt(n));\n		t += r.test(c) ? c : encodeURIComponent(c), n += c.length;\n	}\n	return t;\n}\nfunction s(e, t) {\n	let n = new URL(e, t.href);\n	return n.hash = n.hash ? o(n.hash.slice(1)) : ``, n;\n}\nconst l = {\n	prefixItems: !0,\n	items: !0,\n	allOf: !0,\n	anyOf: !0,\n	oneOf: !0\n};\nconst u = {\n	$defs: !0,\n	definitions: !0,\n	properties: !0,\n	patternProperties: !0,\n	dependentSchemas: !0\n};\nconst d = {\n	id: !0,\n	$id: !0,\n	$ref: !0,\n	$schema: !0,\n	$anchor: !0,\n	$vocabulary: !0,\n	$comment: !0,\n	default: !0,\n	enum: !0,\n	const: !0,\n	required: !0,\n	dependentRequired: !0,\n	type: !0,\n	maximum: !0,\n	minimum: !0,\n	exclusiveMaximum: !0,\n	exclusiveMinimum: !0,\n	multipleOf: !0,\n	maxLength: !0,\n	minLength: !0,\n	pattern: !0,\n	format: !0,\n	maxItems: !0,\n	minItems: !0,\n	uniqueItems: !0,\n	maxProperties: !0,\n	minProperties: !0\n};\nlet f = typeof self < `u` && self.location && self.location.origin !== `null` ? new URL(self.location.origin + self.location.pathname + location.search) : new URL(`https://github.com/cfworker`);\nfunction p(e, n = Object.create(null), r = f, i = ``) {\n	if (e && typeof e == `object` && !Array.isArray(e)) {\n		let t = e.$id || e.id;\n		if (t) {\n			let a = s(t, r);\n			a.hash.length > 1 ? n[a.href] = e : (a.hash = ``, i === `` ? r = a : p(e, n, r));\n		}\n	} else if (e !== !0 && e !== !1) return n;\n	let a = r.href + (i ? `#` + i : ``);\n	if (n[a] !== void 0 && n[a] !== e) throw Error(`Duplicate schema URI \"${a}\".`);\n	if (n[a] = e, e === !0 || e === !1) return n;\n	if (e.__absolute_uri__ === void 0 && Object.defineProperty(e, \"__absolute_uri__\", {\n		enumerable: !1,\n		value: a\n	}), e.$ref && e.__absolute_ref__ === void 0) {\n		let t = s(e.$ref, r);\n		Object.defineProperty(e, \"__absolute_ref__\", {\n			enumerable: !1,\n			value: t.href\n		});\n	}\n	if (e.$recursiveRef && e.__absolute_recursive_ref__ === void 0) {\n		let t = s(e.$recursiveRef, r);\n		Object.defineProperty(e, \"__absolute_recursive_ref__\", {\n			enumerable: !1,\n			value: t.href\n		});\n	}\n	if (e.$anchor) {\n		let t = s(`#` + e.$anchor, r);\n		n[t.href] = e;\n	}\n	for (let a in e) {\n		if (d[a]) continue;\n		let o = `${i}/${t(a)}`, s = e[a];\n		if (Array.isArray(s)) {\n			if (l[a]) {\n				let e = s.length;\n				for (let t = 0; t < e; t++) p(s[t], n, r, `${o}/${t}`);\n			}\n		} else if (u[a]) for (let e in s) p(s[e], n, r, `${o}/${t(e)}`);\n		else p(s, n, r, o);\n	}\n	return n;\n}\nconst m = /^(\\d\\d\\d\\d)-(\\d\\d)-(\\d\\d)$/;\nconst ee = [\n	0,\n	31,\n	28,\n	31,\n	30,\n	31,\n	30,\n	31,\n	31,\n	30,\n	31,\n	30,\n	31\n];\nconst h = /^(\\d\\d):(\\d\\d):(\\d\\d)(\\.\\d+)?(z|([+-])(\\d\\d):(\\d\\d))?$/i;\nconst g = /^(?=.{1,253}$)[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\\.[a-z0-9](?:[-0-9a-z]{0,61}[0-9a-z])?)*$/i;\nconst _ = /^(?:[a-z][a-z0-9+\\-.]*:)?(?:\\/?\\/(?:(?:[a-z0-9\\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\\.[a-z0-9\\-._~!$&'()*+,;=:]+)\\]|(?:(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)|(?:[a-z0-9\\-._~!$&'\"()*+,;=]|%[0-9a-f]{2})*)(?::\\d*)?(?:\\/(?:[a-z0-9\\-._~!$&'\"()*+,;=:@]|%[0-9a-f]{2})*)*|\\/(?:(?:[a-z0-9\\-._~!$&'\"()*+,;=:@]|%[0-9a-f]{2})+(?:\\/(?:[a-z0-9\\-._~!$&'\"()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\\-._~!$&'\"()*+,;=:@]|%[0-9a-f]{2})+(?:\\/(?:[a-z0-9\\-._~!$&'\"()*+,;=:@]|%[0-9a-f]{2})*)*)?(?:\\?(?:[a-z0-9\\-._~!$&'\"()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\\-._~!$&'\"()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;\nconst v = /^(?:(?:[^\\x00-\\x20\\x7f\"<>%\\\\^`{|}]|%[0-9a-f]{2})|\\{[+#./;?&=,!@|]?(?:[a-z0-9_]|%[0-9a-f]{2})+(?:\\.(?:[a-z0-9_]|%[0-9a-f]{2})+)*(?::[1-9][0-9]{0,3}|\\*)?(?:,(?:[a-z0-9_]|%[0-9a-f]{2})+(?:\\.(?:[a-z0-9_]|%[0-9a-f]{2})+)*(?::[1-9][0-9]{0,3}|\\*)?)*\\})*$/i;\nconst te = /^(?:(?:https?|ftp):\\/\\/)(?:\\S+(?::\\S*)?@)?(?:(?!10(?:\\.\\d{1,3}){3})(?!127(?:\\.\\d{1,3}){3})(?!169\\.254(?:\\.\\d{1,3}){2})(?!192\\.168(?:\\.\\d{1,3}){2})(?!172\\.(?:1[6-9]|2\\d|3[0-1])(?:\\.\\d{1,3}){2})(?:[1-9]\\d?|1\\d\\d|2[01]\\d|22[0-3])(?:\\.(?:1?\\d{1,2}|2[0-4]\\d|25[0-5])){2}(?:\\.(?:[1-9]\\d?|1\\d\\d|2[0-4]\\d|25[0-4]))|(?:(?:[a-z\\u{00a1}-\\u{ffff}0-9]+-?)*[a-z\\u{00a1}-\\u{ffff}0-9]+)(?:\\.(?:[a-z\\u{00a1}-\\u{ffff}0-9]+-?)*[a-z\\u{00a1}-\\u{ffff}0-9]+)*(?:\\.(?:[a-z\\u{00a1}-\\u{ffff}]{2,})))(?::\\d{2,5})?(?:\\/[^\\s]*)?$/iu;\nconst y = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;\nconst ne = /^(?:\\/(?:[^~/]|~0|~1)*)*$/;\nconst b = /^#(?:\\/(?:[a-z0-9_\\-.!$&'()*+,;:=@]|%[0-9a-f]{2}|~0|~1)*)*$/i;\nconst x = /^(?:0|[1-9][0-9]*)(?:#|(?:\\/(?:[^~/]|~0|~1)*)*)$/;\nconst S = /^(\"(?:[\\x20-\\x21\\x23-\\x5b\\x5d-\\x7e]|\\\\[\\x20-\\x7e])*\"|[a-z0-9.!#$%&'*+/=?^_`{|}~-]+)@(.+)$/i;\nconst C = (e) => {\n	let t = e.match(S);\n	if (!t) return !1;\n	let n = t[1], r = t[2];\n	if (!n || !r || n.length > 64 || r.length > 253 || n[0] !== `\"` && (n[0] === `.` || n.endsWith(`.`) || n.includes(`..`))) return !1;\n	if (r.startsWith(`[`) && r.endsWith(`]`)) {\n		let e = r.slice(1, -1);\n		return /^ipv6:/i.test(e) ? T.test(e.slice(5)) : w.test(e);\n	}\n	return g.test(r);\n};\nconst w = /^(?:(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)$/;\nconst T = /^((([0-9a-f]{1,4}:){7}([0-9a-f]{1,4}|:))|(([0-9a-f]{1,4}:){6}(:[0-9a-f]{1,4}|((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3})|:))|(([0-9a-f]{1,4}:){5}(((:[0-9a-f]{1,4}){1,2})|:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3})|:))|(([0-9a-f]{1,4}:){4}(((:[0-9a-f]{1,4}){1,3})|((:[0-9a-f]{1,4})?:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9a-f]{1,4}:){3}(((:[0-9a-f]{1,4}){1,4})|((:[0-9a-f]{1,4}){0,2}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9a-f]{1,4}:){2}(((:[0-9a-f]{1,4}){1,5})|((:[0-9a-f]{1,4}){0,3}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(([0-9a-f]{1,4}:){1}(((:[0-9a-f]{1,4}){1,6})|((:[0-9a-f]{1,4}){0,4}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:))|(:(((:[0-9a-f]{1,4}){1,7})|((:[0-9a-f]{1,4}){0,5}:((25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)(\\.(25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)){3}))|:)))$/i;\nconst re = (e) => /^P(?:\\d+W|(?:(?:\\d+Y(?:\\d+M(?:\\d+D)?)?|\\d+M(?:\\d+D)?|\\d+D)(?:T(?:\\d+H(?:\\d+M(?:\\d+S)?)?|\\d+M(?:\\d+S)?|\\d+S))?|T(?:\\d+H(?:\\d+M(?:\\d+S)?)?|\\d+M(?:\\d+S)?|\\d+S)))$/.test(e);\nfunction E(e) {\n	return e.test.bind(e);\n}\nconst ie = {\n	date: O,\n	time: k.bind(void 0, !0),\n	\"date-time\": j,\n	duration: re,\n	uri: N,\n	\"uri-reference\": E(_),\n	\"uri-template\": E(v),\n	url: E(te),\n	email: C,\n	hostname: E(g),\n	ipv4: E(w),\n	ipv6: E(T),\n	regex: F,\n	uuid: E(y),\n	\"json-pointer\": E(ne),\n	\"json-pointer-uri-fragment\": E(b),\n	\"relative-json-pointer\": E(x)\n};\nfunction D(e) {\n	return e % 4 == 0 && (e % 100 != 0 || e % 400 == 0);\n}\nfunction O(e) {\n	let t = e.match(m);\n	if (!t) return !1;\n	let n = t[1], r = t[2], i = t[3];\n	if (!n || !r || !i) return !1;\n	let a = +n, o = +r, s = +i, c = o == 2 && D(a) ? 29 : ee[o];\n	return o >= 1 && o <= 12 && s >= 1 && c !== void 0 && s <= c;\n}\nfunction k(e, t) {\n	let n = t.match(h);\n	if (!n) return !1;\n	let r = n[1], i = n[2], a = n[3];\n	if (!r || !i || !a) return !1;\n	let o = +r, s = +i, c = +a, l = n[5], u = n[6], d = +(n[7] ?? 0), f = +(n[8] ?? 0);\n	if (o > 23 || s > 59 || c > 60 || d > 23 || f > 59 || e && l === void 0) return !1;\n	if (c < 60) return !0;\n	let p = u === `+` ? 1 : u === `-` ? -1 : 0;\n	return (o * 60 + s - p * (d * 60 + f) + 1440) % 1440 == 1439;\n}\nconst A = /t|\\s/i;\nfunction j(e) {\n	let [t, n, r] = e.split(A);\n	return t !== void 0 && n !== void 0 && r === void 0 && O(t) && k(!0, n);\n}\nconst M = /\\/|:/;\nconst ae = /^(?:[a-z][a-z0-9+\\-.]*:)(?:\\/?\\/(?:(?:[a-z0-9\\-._~!$&'()*+,;=:]|%[0-9a-f]{2})*@)?(?:\\[(?:(?:(?:(?:[0-9a-f]{1,4}:){6}|::(?:[0-9a-f]{1,4}:){5}|(?:[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){4}|(?:(?:[0-9a-f]{1,4}:){0,1}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){3}|(?:(?:[0-9a-f]{1,4}:){0,2}[0-9a-f]{1,4})?::(?:[0-9a-f]{1,4}:){2}|(?:(?:[0-9a-f]{1,4}:){0,3}[0-9a-f]{1,4})?::[0-9a-f]{1,4}:|(?:(?:[0-9a-f]{1,4}:){0,4}[0-9a-f]{1,4})?::)(?:[0-9a-f]{1,4}:[0-9a-f]{1,4}|(?:(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?))|(?:(?:[0-9a-f]{1,4}:){0,5}[0-9a-f]{1,4})?::[0-9a-f]{1,4}|(?:(?:[0-9a-f]{1,4}:){0,6}[0-9a-f]{1,4})?::)|[Vv][0-9a-f]+\\.[a-z0-9\\-._~!$&'()*+,;=:]+)\\]|(?:(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)|(?:[a-z0-9\\-._~!$&'()*+,;=]|%[0-9a-f]{2})*)(?::\\d*)?(?:\\/(?:[a-z0-9\\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*|\\/(?:(?:[a-z0-9\\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\\/(?:[a-z0-9\\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)?|(?:[a-z0-9\\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})+(?:\\/(?:[a-z0-9\\-._~!$&'()*+,;=:@]|%[0-9a-f]{2})*)*)(?:\\?(?:[a-z0-9\\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?(?:#(?:[a-z0-9\\-._~!$&'()*+,;=:@/?]|%[0-9a-f]{2})*)?$/i;\nfunction N(e) {\n	return M.test(e) && ae.test(e);\n}\nconst P = /[^\\\\]\\\\Z/;\nfunction F(e) {\n	if (P.test(e)) return !1;\n	try {\n		return new RegExp(e, `u`), !0;\n	} catch {\n		return !1;\n	}\n}\nvar I;\n(function(e) {\n	e[e.Flag = 1] = `Flag`, e[e.Basic = 2] = `Basic`, e[e.Detailed = 4] = `Detailed`;\n})(I ||= {});\nfunction oe(e) {\n	let t = 0, n = e.length, r = 0, i;\n	for (; r < n;) t++, i = e.charCodeAt(r++), i >= 55296 && i <= 56319 && r < n && (i = e.charCodeAt(r), (i & 64512) == 56320 && r++);\n	return t;\n}\nfunction L(e, t) {\n	return Object.prototype.hasOwnProperty.call(e, t);\n}\nfunction R(e) {\n	let t = Math.abs(e).toString().split(`e`), n = t[0], r = t[1] ?? `0`, i = n.indexOf(`.`), a = i === -1 ? 0 : n.length - i - 1;\n	return [BigInt(n.replace(`.`, ``)), Number(r) - a];\n}\nfunction se(e, t) {\n	if (!Number.isFinite(e) || !Number.isFinite(t) || t <= 0) return !1;\n	let [n, r] = R(e), [i, a] = R(t), o = r - a;\n	return o >= 0 ? n * 10n ** BigInt(o) % i == 0n : n % (i * 10n ** BigInt(-o)) == 0n;\n}\nfunction z(n, r, i = `2019-09`, a = p(r), o = !0, s = null, c = `#`, l = `#`, u = Object.create(null)) {\n	if (r === !0) return {\n		valid: !0,\n		errors: []\n	};\n	if (r === !1) return {\n		valid: !1,\n		errors: [{\n			instanceLocation: c,\n			keyword: `false`,\n			keywordLocation: c,\n			error: `False boolean schema.`\n		}]\n	};\n	let d = typeof n, f;\n	switch (d) {\n		case `boolean`:\n		case `number`:\n		case `string`:\n			f = d;\n			break;\n		case `object`:\n			f = n === null ? `null` : Array.isArray(n) ? `array` : `object`;\n			break;\n		default: throw Error(`Instances of \"${d}\" type are not supported.`);\n	}\n	let { $ref: m, $recursiveRef: ee, $recursiveAnchor: h, type: g, const: _, enum: v, required: te, not: y, anyOf: ne, allOf: b, oneOf: x, if: S, then: C, else: w, format: T, properties: re, patternProperties: E, additionalProperties: D, unevaluatedProperties: O, minProperties: k, maxProperties: A, propertyNames: j, dependentRequired: M, dependentSchemas: ae, dependencies: N, prefixItems: P, items: F, additionalItems: I, unevaluatedItems: R, contains: B, minContains: V, maxContains: H, minItems: U, maxItems: W, uniqueItems: ce, minimum: G, maximum: K, exclusiveMinimum: q, exclusiveMaximum: J, multipleOf: le, minLength: Y, maxLength: X, pattern: ue, __absolute_ref__: Z, __absolute_recursive_ref__: de } = r, Q = [];\n	if (h === !0 && s === null && (s = r), ee === `#`) {\n		let e = s === null ? a[de] : s, t = `${l}/$recursiveRef`, d = z(n, s === null ? r : s, i, a, o, e, c, t, u);\n		d.valid || Q.push({\n			instanceLocation: c,\n			keyword: `$recursiveRef`,\n			keywordLocation: t,\n			error: `A subschema had errors.`\n		}, ...d.errors);\n	}\n	if (m !== void 0) {\n		let e = a[Z || m];\n		if (e === void 0) {\n			let e = `Unresolved $ref \"${m}\".`;\n			throw Z && Z !== m && (e += `  Absolute URI \"${Z}\".`), e += `\\nKnown schemas:\\n- ${Object.keys(a).join(`\n- `)}`, Error(e);\n		}\n		let t = `${l}/$ref`, r = z(n, e, i, a, o, s, c, t, u);\n		if (r.valid || Q.push({\n			instanceLocation: c,\n			keyword: `$ref`,\n			keywordLocation: t,\n			error: `A subschema had errors.`\n		}, ...r.errors), i === `4` || i === `7`) return {\n			valid: Q.length === 0,\n			errors: Q\n		};\n	}\n	if (Array.isArray(g)) {\n		let e = g.length, t = !1;\n		for (let r = 0; r < e; r++) if (f === g[r] || g[r] === `integer` && f === `number` && n % 1 == 0 && n === n) {\n			t = !0;\n			break;\n		}\n		t || Q.push({\n			instanceLocation: c,\n			keyword: `type`,\n			keywordLocation: `${l}/type`,\n			error: `Instance type \"${f}\" is invalid. Expected \"${g.join(`\", \"`)}\".`\n		});\n	} else g === `integer` ? (f !== `number` || n % 1 || n !== n) && Q.push({\n		instanceLocation: c,\n		keyword: `type`,\n		keywordLocation: `${l}/type`,\n		error: `Instance type \"${f}\" is invalid. Expected \"${g}\".`\n	}) : g !== void 0 && f !== g && Q.push({\n		instanceLocation: c,\n		keyword: `type`,\n		keywordLocation: `${l}/type`,\n		error: `Instance type \"${f}\" is invalid. Expected \"${g}\".`\n	});\n	if (_ !== void 0 && (f === `object` || f === `array` ? e(n, _) || Q.push({\n		instanceLocation: c,\n		keyword: `const`,\n		keywordLocation: `${l}/const`,\n		error: `Instance does not match ${JSON.stringify(_)}.`\n	}) : n !== _ && Q.push({\n		instanceLocation: c,\n		keyword: `const`,\n		keywordLocation: `${l}/const`,\n		error: `Instance does not match ${JSON.stringify(_)}.`\n	})), v !== void 0 && (f === `object` || f === `array` ? v.some((t) => e(n, t)) || Q.push({\n		instanceLocation: c,\n		keyword: `enum`,\n		keywordLocation: `${l}/enum`,\n		error: `Instance does not match any of ${JSON.stringify(v)}.`\n	}) : v.some((e) => n === e) || Q.push({\n		instanceLocation: c,\n		keyword: `enum`,\n		keywordLocation: `${l}/enum`,\n		error: `Instance does not match any of ${JSON.stringify(v)}.`\n	})), y !== void 0) {\n		let e = `${l}/not`;\n		z(n, y, i, a, o, s, c, e).valid && Q.push({\n			instanceLocation: c,\n			keyword: `not`,\n			keywordLocation: e,\n			error: `Instance matched \"not\" schema.`\n		});\n	}\n	let $ = [];\n	if (ne !== void 0) {\n		let e = `${l}/anyOf`, t = Q.length, r = !1;\n		for (let [t, l] of ne.entries()) {\n			let d = Object.create(u), f = z(n, l, i, a, o, h === !0 ? s : null, c, `${e}/${t}`, d);\n			Q.push(...f.errors), r ||= f.valid, f.valid && $.push(d);\n		}\n		r ? Q.length = t : Q.splice(t, 0, {\n			instanceLocation: c,\n			keyword: `anyOf`,\n			keywordLocation: e,\n			error: `Instance does not match any subschemas.`\n		});\n	}\n	if (b !== void 0) {\n		let e = `${l}/allOf`, t = Q.length, r = !0;\n		for (let [t, l] of b.entries()) {\n			let d = Object.create(u), f = z(n, l, i, a, o, h === !0 ? s : null, c, `${e}/${t}`, d);\n			Q.push(...f.errors), r &&= f.valid, f.valid && $.push(d);\n		}\n		r ? Q.length = t : Q.splice(t, 0, {\n			instanceLocation: c,\n			keyword: `allOf`,\n			keywordLocation: e,\n			error: `Instance does not match every subschema.`\n		});\n	}\n	if (x !== void 0) {\n		let e = `${l}/oneOf`, t = Q.length, r = x.filter((t, r) => {\n			let l = Object.create(u), d = z(n, t, i, a, o, h === !0 ? s : null, c, `${e}/${r}`, l);\n			return Q.push(...d.errors), d.valid && $.push(l), d.valid;\n		}).length;\n		r === 1 ? Q.length = t : Q.splice(t, 0, {\n			instanceLocation: c,\n			keyword: `oneOf`,\n			keywordLocation: e,\n			error: `Instance does not match exactly one subschema (${r} matches).`\n		});\n	}\n	if ((f === `object` || f === `array`) && Object.assign(u, ...$), S !== void 0) {\n		let e = `${l}/if`, t = Object.create(null);\n		if (z(n, S, i, a, o, s, c, e, t).valid) {\n			if (Object.assign(u, t), C !== void 0) {\n				let t = z(n, C, i, a, o, s, c, `${l}/then`, u);\n				t.valid || Q.push({\n					instanceLocation: c,\n					keyword: `if`,\n					keywordLocation: e,\n					error: `Instance does not match \"then\" schema.`\n				}, ...t.errors);\n			}\n		} else if (w !== void 0) {\n			let t = z(n, w, i, a, o, s, c, `${l}/else`, u);\n			t.valid || Q.push({\n				instanceLocation: c,\n				keyword: `if`,\n				keywordLocation: e,\n				error: `Instance does not match \"else\" schema.`\n			}, ...t.errors);\n		}\n	}\n	if (f === `object`) {\n		if (te !== void 0) for (let e of te) L(n, e) || Q.push({\n			instanceLocation: c,\n			keyword: `required`,\n			keywordLocation: `${l}/required`,\n			error: `Instance does not have required property \"${e}\".`\n		});\n		let e = Object.keys(n);\n		if (k !== void 0 && e.length < k && Q.push({\n			instanceLocation: c,\n			keyword: `minProperties`,\n			keywordLocation: `${l}/minProperties`,\n			error: `Instance does not have at least ${k} properties.`\n		}), A !== void 0 && e.length > A && Q.push({\n			instanceLocation: c,\n			keyword: `maxProperties`,\n			keywordLocation: `${l}/maxProperties`,\n			error: `Instance does not have at least ${A} properties.`\n		}), j !== void 0) {\n			let e = `${l}/propertyNames`;\n			for (let r in n) {\n				let n = `${c}/${t(r)}`, l = z(r, j, i, a, o, s, n, e);\n				l.valid || Q.push({\n					instanceLocation: c,\n					keyword: `propertyNames`,\n					keywordLocation: e,\n					error: `Property name \"${r}\" does not match schema.`\n				}, ...l.errors);\n			}\n		}\n		if (M !== void 0) {\n			let e = `${l}/dependantRequired`;\n			for (let t in M) if (L(n, t)) {\n				let r = M[t];\n				for (let i of r) L(n, i) || Q.push({\n					instanceLocation: c,\n					keyword: `dependentRequired`,\n					keywordLocation: e,\n					error: `Instance has \"${t}\" but does not have \"${i}\".`\n				});\n			}\n		}\n		if (ae !== void 0) for (let [e, r] of Object.entries(ae)) {\n			let d = `${l}/dependentSchemas`;\n			if (L(n, e)) {\n				let l = z(n, r, i, a, o, s, c, `${d}/${t(e)}`, u);\n				l.valid || Q.push({\n					instanceLocation: c,\n					keyword: `dependentSchemas`,\n					keywordLocation: d,\n					error: `Instance has \"${e}\" but does not match dependant schema.`\n				}, ...l.errors);\n			}\n		}\n		if (N !== void 0) {\n			let e = `${l}/dependencies`;\n			for (let r in N) if (L(n, r)) {\n				let l = N[r];\n				if (Array.isArray(l)) for (let t of l) L(n, t) || Q.push({\n					instanceLocation: c,\n					keyword: `dependencies`,\n					keywordLocation: e,\n					error: `Instance has \"${r}\" but does not have \"${t}\".`\n				});\n				else {\n					let u = z(n, l, i, a, o, s, c, `${e}/${t(r)}`);\n					u.valid || Q.push({\n						instanceLocation: c,\n						keyword: `dependencies`,\n						keywordLocation: e,\n						error: `Instance has \"${r}\" but does not match dependant schema.`\n					}, ...u.errors);\n				}\n			}\n		}\n		let r = Object.create(null), d = !1;\n		if (re !== void 0) {\n			let e = `${l}/properties`;\n			for (let [l, f] of Object.entries(re)) {\n				if (!L(n, l)) continue;\n				let p = `${c}/${t(l)}`, m = z(n[l], f, i, a, o, s, p, `${e}/${t(l)}`);\n				if (r[l] = !0, m.valid) u[l] = !0;\n				else if (d = o, Q.push({\n					instanceLocation: c,\n					keyword: `properties`,\n					keywordLocation: e,\n					error: `Property \"${l}\" does not match schema.`\n				}, ...m.errors), d) break;\n			}\n		}\n		if (!d && E !== void 0) {\n			let e = `${l}/patternProperties`;\n			for (let [l, f] of Object.entries(E)) {\n				let p = new RegExp(l, `u`);\n				for (let m in n) {\n					if (!p.test(m)) continue;\n					let ee = `${c}/${t(m)}`, h = z(n[m], f, i, a, o, s, ee, `${e}/${t(l)}`);\n					r[m] = !0, h.valid ? u[m] = !0 : (d = o, Q.push({\n						instanceLocation: c,\n						keyword: `patternProperties`,\n						keywordLocation: e,\n						error: `Property \"${m}\" matches pattern \"${l}\" but does not match associated schema.`\n					}, ...h.errors));\n				}\n			}\n		}\n		if (!d && D !== void 0) {\n			let e = `${l}/additionalProperties`;\n			for (let l in n) {\n				if (r[l]) continue;\n				let f = `${c}/${t(l)}`, p = z(n[l], D, i, a, o, s, f, e);\n				p.valid ? u[l] = !0 : (d = o, Q.push({\n					instanceLocation: c,\n					keyword: `additionalProperties`,\n					keywordLocation: e,\n					error: `Property \"${l}\" does not match additional properties schema.`\n				}, ...p.errors));\n			}\n		} else if (!d && O !== void 0) {\n			let e = `${l}/unevaluatedProperties`;\n			for (let r in n) if (!u[r]) {\n				let l = `${c}/${t(r)}`, d = z(n[r], O, i, a, o, s, l, e);\n				d.valid ? u[r] = !0 : Q.push({\n					instanceLocation: c,\n					keyword: `unevaluatedProperties`,\n					keywordLocation: e,\n					error: `Property \"${r}\" does not match unevaluated properties schema.`\n				}, ...d.errors);\n			}\n		}\n	} else if (f === `array`) {\n		W !== void 0 && n.length > W && Q.push({\n			instanceLocation: c,\n			keyword: `maxItems`,\n			keywordLocation: `${l}/maxItems`,\n			error: `Array has too many items (${n.length} > ${W}).`\n		}), U !== void 0 && n.length < U && Q.push({\n			instanceLocation: c,\n			keyword: `minItems`,\n			keywordLocation: `${l}/minItems`,\n			error: `Array has too few items (${n.length} < ${U}).`\n		});\n		let t = n.length, r = 0, d = !1;\n		if (P !== void 0) {\n			let e = `${l}/prefixItems`, f = Math.min(P.length, t);\n			for (; r < f; r++) {\n				let t = z(n[r], P[r], i, a, o, s, `${c}/${r}`, `${e}/${r}`);\n				if (u[r] = !0, !t.valid && (d = o, Q.push({\n					instanceLocation: c,\n					keyword: `prefixItems`,\n					keywordLocation: e,\n					error: `Items did not match schema.`\n				}, ...t.errors), d)) break;\n			}\n		}\n		if (F !== void 0) {\n			let e = `${l}/items`;\n			if (Array.isArray(F)) {\n				let l = Math.min(F.length, t);\n				for (; r < l; r++) {\n					let t = z(n[r], F[r], i, a, o, s, `${c}/${r}`, `${e}/${r}`);\n					if (u[r] = !0, !t.valid && (d = o, Q.push({\n						instanceLocation: c,\n						keyword: `items`,\n						keywordLocation: e,\n						error: `Items did not match schema.`\n					}, ...t.errors), d)) break;\n				}\n			} else for (; r < t; r++) {\n				let t = z(n[r], F, i, a, o, s, `${c}/${r}`, e);\n				if (u[r] = !0, !t.valid && (d = o, Q.push({\n					instanceLocation: c,\n					keyword: `items`,\n					keywordLocation: e,\n					error: `Items did not match schema.`\n				}, ...t.errors), d)) break;\n			}\n			if (!d && I !== void 0) {\n				let e = `${l}/additionalItems`;\n				for (; r < t; r++) {\n					let t = z(n[r], I, i, a, o, s, `${c}/${r}`, e);\n					u[r] = !0, t.valid || (d = o, Q.push({\n						instanceLocation: c,\n						keyword: `additionalItems`,\n						keywordLocation: e,\n						error: `Items did not match additional items schema.`\n					}, ...t.errors));\n				}\n			}\n		}\n		if (B !== void 0) {\n			if (t === 0 && V === void 0) Q.push({\n				instanceLocation: c,\n				keyword: `contains`,\n				keywordLocation: `${l}/contains`,\n				error: `Array is empty. It must contain at least one item matching the schema.`\n			});\n			else if (V !== void 0 && t < V) Q.push({\n				instanceLocation: c,\n				keyword: `minContains`,\n				keywordLocation: `${l}/minContains`,\n				error: `Array has less items (${t}) than minContains (${V}).`\n			});\n			else {\n				let e = `${l}/contains`, r = Q.length, d = 0;\n				for (let r = 0; r < t; r++) {\n					let t = z(n[r], B, i, a, o, s, `${c}/${r}`, e);\n					t.valid ? (u[r] = !0, d++) : Q.push(...t.errors);\n				}\n				d >= (V || 0) && (Q.length = r), V === void 0 && d === 0 ? Q.splice(r, 0, {\n					instanceLocation: c,\n					keyword: `contains`,\n					keywordLocation: e,\n					error: `Array does not contain item matching schema.`\n				}) : V !== void 0 && d < V ? Q.push({\n					instanceLocation: c,\n					keyword: `minContains`,\n					keywordLocation: `${l}/minContains`,\n					error: `Array must contain at least ${V} items matching schema. Only ${d} items were found.`\n				}) : H !== void 0 && d > H && Q.push({\n					instanceLocation: c,\n					keyword: `maxContains`,\n					keywordLocation: `${l}/maxContains`,\n					error: `Array may contain at most ${H} items matching schema. ${d} items were found.`\n				});\n			}\n		}\n		if (!d && R !== void 0) {\n			let e = `${l}/unevaluatedItems`;\n			for (; r < t; r++) {\n				if (u[r]) continue;\n				let t = z(n[r], R, i, a, o, s, `${c}/${r}`, e);\n				u[r] = !0, t.valid || Q.push({\n					instanceLocation: c,\n					keyword: `unevaluatedItems`,\n					keywordLocation: e,\n					error: `Items did not match unevaluated items schema.`\n				}, ...t.errors);\n			}\n		}\n		if (ce) for (let r = 0; r < t; r++) {\n			let i = n[r], a = typeof i == `object` && !!i;\n			for (let o = 0; o < t; o++) {\n				if (r === o) continue;\n				let t = n[o];\n				(i === t || a && typeof t == `object` && t && e(i, t)) && (Q.push({\n					instanceLocation: c,\n					keyword: `uniqueItems`,\n					keywordLocation: `${l}/uniqueItems`,\n					error: `Duplicate items at indexes ${r} and ${o}.`\n				}), r = 2 ** 53 - 1, o = 2 ** 53 - 1);\n			}\n		}\n	} else if (f === `number`) i === `4` ? (G !== void 0 && (q === !0 && n <= G || n < G) && Q.push({\n		instanceLocation: c,\n		keyword: `minimum`,\n		keywordLocation: `${l}/minimum`,\n		error: `${n} is less than ${q ? `or equal to ` : ``} ${G}.`\n	}), K !== void 0 && (J === !0 && n >= K || n > K) && Q.push({\n		instanceLocation: c,\n		keyword: `maximum`,\n		keywordLocation: `${l}/maximum`,\n		error: `${n} is greater than ${J ? `or equal to ` : ``} ${K}.`\n	})) : (G !== void 0 && n < G && Q.push({\n		instanceLocation: c,\n		keyword: `minimum`,\n		keywordLocation: `${l}/minimum`,\n		error: `${n} is less than ${G}.`\n	}), K !== void 0 && n > K && Q.push({\n		instanceLocation: c,\n		keyword: `maximum`,\n		keywordLocation: `${l}/maximum`,\n		error: `${n} is greater than ${K}.`\n	}), q !== void 0 && n <= q && Q.push({\n		instanceLocation: c,\n		keyword: `exclusiveMinimum`,\n		keywordLocation: `${l}/exclusiveMinimum`,\n		error: `${n} is less than ${q}.`\n	}), J !== void 0 && n >= J && Q.push({\n		instanceLocation: c,\n		keyword: `exclusiveMaximum`,\n		keywordLocation: `${l}/exclusiveMaximum`,\n		error: `${n} is greater than or equal to ${J}.`\n	})), le !== void 0 && (se(n, le) || Q.push({\n		instanceLocation: c,\n		keyword: `multipleOf`,\n		keywordLocation: `${l}/multipleOf`,\n		error: `${n} is not a multiple of ${le}.`\n	}));\n	else if (f === `string`) {\n		let e = Y === void 0 && X === void 0 ? 0 : oe(n);\n		Y !== void 0 && e < Y && Q.push({\n			instanceLocation: c,\n			keyword: `minLength`,\n			keywordLocation: `${l}/minLength`,\n			error: `String is too short (${e} < ${Y}).`\n		}), X !== void 0 && e > X && Q.push({\n			instanceLocation: c,\n			keyword: `maxLength`,\n			keywordLocation: `${l}/maxLength`,\n			error: `String is too long (${e} > ${X}).`\n		}), ue !== void 0 && !new RegExp(ue, `u`).test(n) && Q.push({\n			instanceLocation: c,\n			keyword: `pattern`,\n			keywordLocation: `${l}/pattern`,\n			error: `String does not match pattern.`\n		}), T !== void 0 && ie[T] && !ie[T](n) && Q.push({\n			instanceLocation: c,\n			keyword: `format`,\n			keywordLocation: `${l}/format`,\n			error: `String does not match format \"${T}\".`\n		});\n	}\n	return {\n		valid: Q.length === 0,\n		errors: Q\n	};\n}\nvar B = class {\n	schema;\n	draft;\n	shortCircuit;\n	lookup;\n	constructor(e, t = `2019-09`, n = !0) {\n		this.schema = e, this.draft = t, this.shortCircuit = n, this.lookup = p(e);\n	}\n	validate(e) {\n		return z(e, this.schema, this.draft, this.lookup, this.shortCircuit);\n	}\n	addSchema(e, t) {\n		t && (e = {\n			...e,\n			$id: t\n		}), p(e, this.lookup);\n	}\n};\nconst schema = { $ref: `#` };\nconst schemaList = {\n	type: `array`,\n	minItems: 1,\n	items: schema\n};\nconst propertyName = {\n	type: `string`,\n	not: { enum: Object.getOwnPropertyNames(Object.prototype) }\n};\nconst schemaMap = {\n	type: `object`,\n	propertyNames: propertyName,\n	additionalProperties: schema\n};\nconst strings = {\n	type: `array`,\n	uniqueItems: !0,\n	items: propertyName\n};\nconst nonnegativeInteger = {\n	type: `integer`,\n	minimum: 0\n};\nconst jsonType = { enum: [\n	`array`,\n	`boolean`,\n	`integer`,\n	`null`,\n	`number`,\n	`object`,\n	`string`\n] };\nnew B({ anyOf: [{ type: `boolean` }, {\n	type: `object`,\n	additionalProperties: !1,\n	properties: {\n		type: { anyOf: [jsonType, {\n			type: `array`,\n			minItems: 1,\n			uniqueItems: !0,\n			items: jsonType\n		}] },\n		const: { type: [\n			`string`,\n			`number`,\n			`boolean`,\n			`null`\n		] },\n		enum: {\n			type: `array`,\n			minItems: 1,\n			uniqueItems: !0,\n			items: { type: [\n				`string`,\n				`number`,\n				`boolean`,\n				`null`\n			] }\n		},\n		title: { type: `string` },\n		description: { type: `string` },\n		default: !0,\n		minimum: { type: `number` },\n		maximum: { type: `number` },\n		exclusiveMinimum: { type: `number` },\n		exclusiveMaximum: { type: `number` },\n		minLength: nonnegativeInteger,\n		maxLength: nonnegativeInteger,\n		pattern: {\n			type: `string`,\n			format: `regex`\n		},\n		minItems: nonnegativeInteger,\n		maxItems: nonnegativeInteger,\n		items: schema,\n		prefixItems: schemaList,\n		contains: schema,\n		minProperties: nonnegativeInteger,\n		maxProperties: nonnegativeInteger,\n		properties: schemaMap,\n		propertyNames: schema,\n		required: strings,\n		additionalProperties: schema,\n		allOf: schemaList,\n		anyOf: schemaList,\n		oneOf: schemaList,\n		not: schema,\n		if: schema,\n		then: schema,\n		else: schema\n	}\n}] }, `2020-12`);\nfunction createStubValidator(e) {\n	return new B(structuredClone(e), `2020-12`);\n}\nvar StubPlayback = class {\n	rules;\n	results = new Map();\n	positions = new Map();\n	constructor(e) {\n		this.rules = e.map((e) => ({\n			...e,\n			constraints: Object.entries(e.match ?? {}).map(([t, n]) => {\n				try {\n					return {\n						property: t,\n						validator: createStubValidator(n)\n					};\n				} catch (n) {\n					throw Error(`Could not create validator for matcher \"${t}\" in tool stub \"${e.id}\".`, { cause: n });\n				}\n			})\n		}));\n	}\n	get matchedRuleCount() {\n		return this.positions.size;\n	}\n	call(e) {\n		let t = this.results.get(e.callId);\n		if (t !== void 0) return t;\n		if (this.results.size >= 1e4) return {\n			kind: `error`,\n			error: `Tool stub session exceeded 10,000 calls. Start a new eval session.`\n		};\n		let n = this.rules.filter((t) => t.tool === e.tool);\n		if (e.persistent && n.some((e) => e.constraints.length > 0)) return this.record(e, {\n			kind: `error`,\n			error: `Persistent tool \"${e.tool}\" requires an unconditional stub.`\n		});\n		let r = n.find((t) => t.constraints.every(({ property: t, validator: n }) => isObject$1(e.input) && Object.hasOwn(e.input, t) && n.validate(e.input[t]).valid));\n		if (r === void 0) return this.record(e, { kind: `real` });\n		let i = r.outcomes ?? [r.outcome];\n		let a = Math.min(this.positions.get(r.id) ?? 0, i.length - 1);\n		return this.positions.set(r.id, a + 1), this.record(e, {\n			kind: `stub`,\n			ruleId: r.id,\n			position: a,\n			outcome: i[a]\n		});\n	}\n	record(e, t) {\n		return this.results.set(e.callId, t), t;\n	}\n	fail(e, t) {\n		return this.results.get(e)?.kind === `stub` ? {\n			kind: `error`,\n			error: t\n		} : { kind: `real` };\n	}\n};\nvar publishStubResultStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//publishStubResultStep\");\nvar publishStubFailureStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//publishStubFailureStep\");\nvar callToolStubStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//callToolStubStep\");\nvar reportStubFailureStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//reportStubFailureStep\");\nvar failStubSessionStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//failStubSessionStep\");\nasync function withStubPlayback(e, t, n) {\n	if (e === void 0 || e.rootSessionId !== void 0) return await n();\n	let r;\n	try {\n		r = new StubPlayback(e.rules);\n	} catch (e) {\n		throw await publishStubFailureStep(e instanceof Error ? e.message : `Could not create tool stub validators.`), e;\n	}\n	let i = createHook({ token: e.token });\n	let a = !1;\n	let serve = async () => {\n		for await (let e of i) {\n			let t = r.matchedRuleCount;\n			let n = e.kind === `failure` ? r.fail(e.callId, e.error) : r.call(e.call);\n			n.kind === `error` && !a && (await publishStubFailureStep(n.error), a = !0), await publishStubResultStep({\n				callId: e.kind === `call` ? e.call.callId : `${e.callId}:failure`,\n				result: n,\n				matchedRuleId: n.kind === `stub` && r.matchedRuleCount > t ? n.ruleId : void 0\n			});\n		}\n		throw Error(`Tool stub playback ended before its session.`);\n	};\n	try {\n		await claimHookOwnership(i);\n		let e = n();\n		let r = serve().catch(async () => (await publishStubFailureStep(`Tool stub playback failed.`), await failStubSessionStep(t), await e));\n		return await Promise.race([e, r]);\n	} finally {\n		await disposeHook(i);\n	}\n}\nconst workflowToolStubs = {\n	serve: (e, t, n) => withStubPlayback(e, t, n),\n	call: (e, t) => callToolStubStep(e, t),\n	fail: (e, t, n) => reportStubFailureStep(e, t, n)\n};\nvar startSuccessorStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//startSuccessorStep\");\nvar hasRunEndedStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//hasRunEndedStep\");\nvar prepareSuccessorStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//prepareSuccessorStep\");\nvar reportSessionHandoffRetainedStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//reportSessionHandoffRetainedStep\");\nvar recordSessionOwnerStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//recordSessionOwnerStep\");\nvar signalSessionOwnerActivationStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//signalSessionOwnerActivationStep\");\nvar reportSessionTakenOverOutsideAttemptStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//reportSessionTakenOverOutsideAttemptStep\");\nvar reportHandoverPartStuckStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//reportHandoverPartStuckStep\");\nvar sendSessionHandoverPartStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//sendSessionHandoverPartStep\");\nvar signalSessionAnchorStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//signalSessionAnchorStep\");\nvar readSessionStreamTailStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//readSessionStreamTailStep\");\nvar endRetiredTaskRunsStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//endRetiredTaskRunsStep\");\nfunction watchRunEnd(e) {\n	let t = !1;\n	return {\n		ended: (async () => {\n			for (let n = !0; !t && (n || await sleep$2(`10s`), !t); n = !1) if (await hasRunEndedStep({ runId: e }).catch(() => !1) && !t) return;\n			return await new Promise(() => {});\n		})(),\n		stop() {\n			t = !0;\n		}\n	};\n}\nfunction abandonHandoverIfRunEnds(e, t) {\n	e.whenBlockedOnHandover().then(() => {\n		if (!e.awaitingHandover) return;\n		let n = watchRunEnd(t.sourceRunId);\n		e.whenHandoverSettled().then(() => n.stop()), n.ended.then(() => e.abandonHandover(t.attemptKey));\n	});\n}\nfunction isRunnableContinuation(e) {\n	return e.waiting === void 0;\n}\nfunction continuationWakeAt({ waiting: e }) {\n	return (e?.hookTokens?.length ?? 0) > 0 ? void 0 : e?.wakeAt;\n}\nfunction earliestWakeAt(e) {\n	let t;\n	for (let n of e) {\n		let e = continuationWakeAt(n);\n		e !== void 0 && (t === void 0 || e < t) && (t = e);\n	}\n	return t;\n}\nfunction dueContinuations(e, t) {\n	return e.map((e) => {\n		let n = continuationWakeAt(e);\n		let { waiting: r, ...i } = e;\n		return n !== void 0 && !(n > t) ? i : e;\n	});\n}\nfunction holdsMessages(e, t) {\n	for (let n of t) if (e.interactions[n]?.request.kind === `budget`) return !0;\n	return !1;\n}\nfunction sessionWait(e, t, n) {\n	let r = dueContinuations(n, t);\n	let i = r.find(isRunnableContinuation);\n	if (i !== void 0) return {\n		kind: `runnable`,\n		continuation: i\n	};\n	let a = [];\n	r.length > 0 && a.push(`continuation`), (e.ownOpenRequestIds.size > 0 || e.hasOtherPersonWait) && a.push(`person`), e.taskCallIds.length > 0 && a.push(`tasks`);\n	let o = e.hasQueuedTurnInput && r.every((e) => e.onSteer === `cancel`) && !holdsMessages(e.tables, e.ownOpenRequestIds);\n	if (a.length > 0 && !o) {\n		let e = earliestWakeAt(r);\n		return e === void 0 ? {\n			kind: `waiting`,\n			reasons: a\n		} : {\n			kind: `waiting`,\n			reasons: a,\n			wakeAt: e\n		};\n	}\n	return e.activeTurnId === void 0 && !e.hasQueuedTurnInput ? { kind: `idle` } : { kind: `runnable` };\n}\nconst REQUESTS_KEY = SESSION_STATE_KEYS.hitlRequests;\nfunction holdsHitlRequests(e) {\n	let t = e?.[REQUESTS_KEY];\n	if (t === void 0) return !1;\n	if (!isObject$1(t) || Array.isArray(t)) return !0;\n	let { signIns: n, relays: r } = t;\n	return n !== void 0 || r !== void 0 && (!isObject$1(r) || Object.keys(r).length > 0);\n}\nfunction isSessionStateIdleForHandoff(e) {\n	let { state: t } = readDurableSession(e.sessionState);\n	let n = workflowToolContinuations(t);\n	if (holdsHitlRequests(t)) return !1;\n	let r = storedProjection(t);\n	return sessionWait({\n		activeTurnId: activeTurnIdOf(r),\n		hasQueuedTurnInput: queuedInput(t) !== void 0,\n		hasOtherPersonWait: openInteractions(r.view).length > 0,\n		ownOpenRequestIds: new Set(),\n		taskCallIds: [],\n		tables: r.view\n	}, 0, n).kind === `idle`;\n}\nfunction readAcceptedDeploymentId(e) {\n	let t = e.deliveryMetadata?.[0]?.acceptedDeploymentId;\n	if (t !== void 0 && t.length !== 0 && t !== `latest`) return e.deliveryMetadata?.every((e) => e.acceptedDeploymentId === t) ? t : void 0;\n}\nasync function claimHandoffHooks(e, t) {\n	let n = sessionCommandHookToken(t.sessionId);\n	let r = t.hookTokens.filter((e) => e !== n);\n	let i = t.attemptKey === void 0 ? { force: !0 } : {\n		force: !0,\n		handover: t.attemptKey\n	};\n	await e.claimSessionHooks(r.length > 0 ? r : t.hookTokens, i), r.length > 0 && r.length < t.hookTokens.length && await e.claimSessionHook(n, { force: !0 });\n}\nfunction sessionAnchorToken(e) {\n	return `${e}:anchor`;\n}\nasync function claimHandoffLease(e) {\n	await claimHookOwnership(createHook({\n		minRetention: `7d`,\n		token: `eve:handoff:lease:${e}`\n	}));\n}\nfunction verdictRunId(e) {\n	return e.kind === `verdict` ? e.verdict.runId : void 0;\n}\nasync function sendSessionHandover(e) {\n	let { attemptKey: t, sessionId: n } = e;\n	let r = e.payloads.filter((e) => e.kind !== `handover`);\n	for (let [e, i] of r.entries()) if (await sendHandoverPart({\n		attemptKey: t,\n		index: e,\n		payloads: [i]\n	}, n, r.length) === `session-ended`) return;\n	await sendHandoverPart({\n		attemptKey: t,\n		final: !0,\n		index: r.length,\n		payloads: []\n	}, n, r.length);\n}\nasync function sendHandoverPart(e, t, n) {\n	for (let r = 1, i = 1;; r++) try {\n		return await sendSessionHandoverPartStep({\n			bufferedPayloadCount: n,\n			part: e,\n			sessionId: t\n		});\n	} catch (n) {\n		r === HANDOVER_PART_FAILURES_BEFORE_REPORT && await reportHandoverPartStuckStep({\n			attemptKey: e.attemptKey,\n			error: isObject$1(n) && typeof n.message == `string` ? n.message : void 0,\n			failures: r,\n			index: e.index,\n			sessionId: t\n		}).catch(() => {}), await sleep$2(i * 1e3), i = Math.min(i * 2, 60);\n	}\n}\nconst HANDOVER_PART_FAILURES_BEFORE_REPORT = 5;\nvar SessionHandoff = class {\n	input;\n	anchor;\n	incompatibleTargetDeploymentIds = new Set();\n	attempts = 0;\n	worldUnsupported = !1;\n	constructor(e) {\n		this.input = e;\n	}\n	async tryTransfer(e, t) {\n		let { delivery: n } = e;\n		let r = readAcceptedDeploymentId(n);\n		return r === void 0 ? {\n			kind: `retained`,\n			reason: `missing-deployment`\n		} : r === this.input.deploymentId ? {\n			kind: `retained`,\n			reason: `same-deployment`\n		} : this.incompatibleTargetDeploymentIds.has(r) ? {\n			kind: `retained`,\n			reason: `known-incompatible`\n		} : e.handoffEligible ? await this.transfer(t, r, { delivery: n }) : {\n			kind: `retained`,\n			reason: `busy`\n		};\n	}\n	async tryCompactionTransfer(e) {\n		let { deploymentId: t } = this.input;\n		return this.incompatibleTargetDeploymentIds.has(t) ? {\n			kind: `retained`,\n			reason: `known-incompatible`\n		} : await this.transfer(e, t, { reason: `compaction` });\n	}\n	async tryPrewarmTransfer(e, t, n) {\n		return t === this.input.deploymentId ? {\n			kind: `retained`,\n			reason: `same-deployment`\n		} : this.incompatibleTargetDeploymentIds.has(t) ? {\n			kind: `retained`,\n			reason: `known-incompatible`\n		} : await this.transfer(e, t, {\n			reason: `prewarm`,\n			sessionTimeoutDeadline: n\n		});\n	}\n	async transfer(e, t, n) {\n		let { inbox: r } = this.input;\n		if (this.worldUnsupported) return {\n			kind: `retained`,\n			reason: `unsupported-world`\n		};\n		if (r.awaitingHandover) return {\n			kind: `retained`,\n			reason: `busy`\n		};\n		if (!isSessionStateIdleForHandoff(e)) return {\n			kind: `retained`,\n			reason: `not-idle`\n		};\n		let i = getWorkflowMetadata().workflowRunId;\n		let a = this.attempts++;\n		let o = `${i}:${String(a)}`;\n		let s = r.claimedTokens;\n		let c = createHook({ token: `${i}:handoff:${String(a)}` });\n		this.ensureAnchor();\n		let l = new AbortController();\n		let u = Date.now();\n		try {\n			let a;\n			try {\n				let r = await startSuccessorStep({\n					...n,\n					activationToken: c.token,\n					anchorRunId: this.input.sessionId,\n					attemptKey: o,\n					checkpoint: {\n						...this.input.checkpoint,\n						...e,\n						version: 20\n					},\n					hookTokens: s,\n					sessionWritable: this.input.sessionWritable,\n					sourceRunId: i,\n					targetDeploymentId: t\n				});\n				if (r.kind === `not-idle`) return {\n					kind: `retained`,\n					reason: `not-idle`\n				};\n				if (r.kind === `unsupported`) return this.worldUnsupported = !0, {\n					kind: `retained`,\n					reason: `unsupported-world`\n				};\n				a = r.runId;\n			} catch (e) {\n				let n = await this.fenceAttempt(o);\n				if (n.kind !== `live`) return n.kind === `done` && await this.holdEveryToken(s), await this.reportRetained(`activation-failed`, t, e), {\n					kind: `retained`,\n					reason: `activation-failed`\n				};\n				a = n.runId;\n			}\n			let d = r.whenTakenOver(l.signal).then(() => ({ kind: `taken-over` }));\n			let f;\n			let p;\n			for (;;) {\n				let e = r.hasPending() || r.claimedTokens.length < s.length;\n				if (f === void 0 && p === void 0 && e) {\n					let e = u + 3e5 - Date.now();\n					p = sleep$2(Math.max(0, e)).then(() => ({ kind: `deadline` }));\n				}\n				let n;\n				try {\n					n = await Promise.race([\n						d,\n						c.then((e) => ({\n							kind: `verdict`,\n							verdict: e\n						})),\n						f === void 0 ? p ?? r.whenArrival().then(() => ({ kind: `arrival` })) : f.ended.then(() => ({ kind: `candidate-ended` }))\n					]);\n				} finally {\n					f?.stop();\n				}\n				if (n.kind === `taken-over`) return await this.handOver(o);\n				if (n.kind === `arrival`) continue;\n				let i = n.kind === `candidate-ended` ? a : verdictRunId(n);\n				let l = await this.fenceAttempt(o, i);\n				if (l.kind === `live`) {\n					a = l.runId, f = watchRunEnd(a);\n					continue;\n				}\n				l.kind === `done` && l.runId !== verdictRunId(n) && await this.holdEveryToken(s);\n				let m = n.kind === `verdict` ? await this.recover(n.verdict, {\n					attemptKey: o,\n					candidateRunId: a,\n					hookTokens: s,\n					targetDeploymentId: t\n				}) : this.recoverFromSilentCandidate(n.kind);\n				return await this.reportRetained(m.reason, t, m.error), {\n					kind: `retained`,\n					reason: m.reason\n				};\n			}\n		} finally {\n			l.abort(), await disposeHook(c);\n		}\n	}\n	async adoptTakeover() {\n		return await reportSessionTakenOverOutsideAttemptStep({ sessionId: this.input.sessionId }), this.ensureAnchor(), { kind: `transferred` };\n	}\n	async fenceAttempt(e, t) {\n		try {\n			await claimHandoffLease(e);\n		} catch (e) {\n			if (!isHookConflictError(e) || typeof e.conflictingRunId != `string`) throw e;\n			let n = e.conflictingRunId;\n			return n === t || await hasRunEndedStep({ runId: n }) ? {\n				kind: `done`,\n				runId: n\n			} : {\n				kind: `live`,\n				runId: n\n			};\n		}\n		return { kind: `won` };\n	}\n	async handOver(e) {\n		return await sendSessionHandover({\n			attemptKey: e,\n			payloads: this.input.inbox.drain(),\n			sessionId: this.input.sessionId\n		}), { kind: `transferred` };\n	}\n	async holdEveryToken(e) {\n		await claimHandoffHooks(this.input.inbox, {\n			hookTokens: e,\n			sessionId: this.input.sessionId\n		});\n	}\n	recoverFromSilentCandidate(e) {\n		return {\n			error: Error(e === `deadline` ? `The successor run did not report within 5 minutes.` : `The successor run ended before the handoff settled.`),\n			reason: `activation-failed`\n		};\n	}\n	async recover(e, t) {\n		let { inbox: n } = this.input;\n		switch (e.kind) {\n			case `incompatible`: return this.incompatibleTargetDeploymentIds.add(t.targetDeploymentId), e.payloads.length > 0 && n.restore(e.payloads), { reason: `checkpoint-incompatible` };\n			case `failed`: return e.claimedHooks === !0 && (await claimHandoffHooks(n, {\n				attemptKey: t.attemptKey,\n				hookTokens: t.hookTokens,\n				sessionId: this.input.sessionId\n			}), abandonHandoverIfRunEnds(n, {\n				attemptKey: t.attemptKey,\n				sourceRunId: e.runId ?? t.candidateRunId\n			})), e.payloads.length > 0 && n.restore(e.payloads), {\n				error: e.error,\n				reason: `activation-failed`\n			};\n		}\n	}\n	ensureAnchor() {\n		this.input.isInitialOwner && this.anchor === void 0 && (this.anchor = createHook({ token: sessionAnchorToken(this.input.sessionId) }));\n	}\n	async awaitAnchoredResult() {\n		if (this.anchor === void 0) throw Error(`Session anchor was never claimed.`);\n		try {\n			return await this.anchor;\n		} finally {\n			await this.disposeAnchor();\n		}\n	}\n	async disposeAnchor() {\n		if (this.anchor === void 0) return;\n		let e = this.anchor;\n		this.anchor = void 0, await disposeHook(e);\n	}\n	async reportRetained(e, t, n) {\n		await reportSessionHandoffRetainedStep({\n			error: isObject$1(n) && typeof n.message == `string` ? n.message : void 0,\n			reason: e,\n			sessionId: this.input.sessionId,\n			sourceDeploymentId: this.input.deploymentId,\n			targetDeploymentId: t\n		});\n	}\n};\nvar dispatchCoordinationStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//dispatchCoordinationStep\");\nvar applyRunMessagesStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//applyRunMessagesStep\");\nvar turnStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//turnStep\");\nfunction workflowSessionHost(e, t) {\n	return {\n		moves: new SessionHandoff({\n			checkpoint: {\n				capabilities: e.capabilities,\n				retention: e.retention,\n				sessionTimeoutMs: e.sessionTimeoutMs\n			},\n			deploymentId: e.deploymentId,\n			inbox: t,\n			isInitialOwner: e.anchor.kind === `self`,\n			sessionId: e.sessionId,\n			sessionWritable: e.sessionWritable\n		}),\n		applyRunMessages: (e) => applyRunMessagesStep(e),\n		dispatchRuns: (e) => dispatchCoordinationStep(e),\n		runTurnStep: (e) => turnStep(e),\n		until: (e) => sleep$2(new Date(e)),\n		toolStubs: workflowToolStubs\n	};\n}\nvar startSessionTimeoutStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//startSessionTimeoutStep\");\nvar signalSessionTimeoutStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//signalSessionTimeoutStep\");\nvar cancelSessionTimeoutStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//cancelSessionTimeoutStep\");\nfunction createSessionTimeoutControl(e) {\n	let { sessionId: t, timeoutMs: n } = e;\n	if (n === !1) return;\n	let r = e.deadline === void 0 ? Date.now() : e.deadline.getTime() - n;\n	let i;\n	let a;\n	let arm = async () => {\n		a ??= (async () => {\n			i = await startSessionTimeoutStep({\n				deadline: new Date(r + n),\n				ownerRunId: getWorkflowMetadata().workflowRunId,\n				token: sessionCommandHookToken(t)\n			});\n		})(), await a;\n	};\n	return {\n		getDeadline() {\n			return new Date(r + n);\n		},\n		async dispose() {\n			try {\n				await a;\n			} catch {}\n			if (i === void 0) return;\n			let e = i;\n			i = void 0, await cancelSessionTimeoutStep({ runId: e.runId });\n		},\n		async handleTimerElapsed() {\n			return Date.now() >= r + n ? `expired` : (i = void 0, a = void 0, await arm(), `extended`);\n		},\n		recordActivity() {\n			r = Date.now();\n		},\n		start: arm\n	};\n}\nasync function turnWorkflow(e) {\n	let t = await prepareLegacySessionStep(e);\n	let { sessionId: n } = t.sessionState;\n	await recordSessionOwnerStep({ sessionId: n });\n	let r = createSessionInbox(workflowInboxTransport(n));\n	try {\n		await r.claimSessionHook(sessionCommandHookToken(n));\n	} catch (e) {\n		if (isHookConflictError(e)) return;\n		throw e;\n	}\n	let { sessionWritable: i } = t.input;\n	let a;\n	try {\n		await r.claimSessionHooks(sessionHookTokens(t)), a = await interruptLegacySessionStep(t);\n	} catch (e) {\n		return await r.dispose(), await failSession({\n			error: e,\n			serializedContext: t.serializedContext,\n			sessionId: n,\n			sessionState: t.sessionState,\n			sessionWritable: i\n		});\n	}\n	let o = t.input.delivery?.idempotencyKey;\n	let s = {\n		admittedDeliveryKeys: o === void 0 ? [] : [o],\n		anchor: {\n			kind: `self`,\n			notify: (e) => completeLegacyDriverStep({\n				completionToken: t.input.completionToken,\n				history: t.history,\n				result: e,\n				serializedContext: t.serializedContext,\n				sessionState: t.sessionState,\n				sessionWritable: i\n			})\n		},\n		caller: void 0,\n		capabilities: t.input.capabilities,\n		deploymentId: t.deploymentId,\n		history: a.history,\n		start: {\n			input: t.input.delivery === void 0 ? void 0 : {\n				...t.input.delivery,\n				caller: void 0\n			},\n			kind: `turn`\n		},\n		retention: t.input.retention,\n		serializedContext: a.serializedContext,\n		sessionId: n,\n		sessionState: a.sessionState,\n		sessionTimeoutControl: createSessionTimeoutControl({\n			sessionId: n,\n			timeoutMs: t.sessionTimeoutMs\n		}),\n		sessionTimeoutMs: t.sessionTimeoutMs,\n		sessionWritable: i\n	};\n	await runPreparedSession(s, r, workflowSessionHost(s, r));\n}\nturnWorkflow.workflowId = `workflow//eve//turnWorkflow`;\nturnWorkflow.workflowId = \"workflow//eve//turnWorkflow\";\nglobalThis.__private_workflows.set(\"workflow//eve//turnWorkflow\", turnWorkflow);\nasync function callProgramAgent$1(e, t, n = t.toolName) {\n	let { message: r, model: i, outputSchema: a, reasoning: o, target: s } = e;\n	let c = i === void 0 && o === void 0 ? void 0 : {\n		...i !== void 0 && { model: i },\n		...o !== void 0 && { reasoning: o }\n	};\n	let l = await (await t.agent(s, c).send(r, {\n		outputSchema: a,\n		signal: t.abortSignal\n	})).result();\n	if (t.abortSignal.throwIfAborted(), l.status === `failed`) throw Error(`Agent \"${n}\" failed to handle the message: ${l.error.message}`);\n	if (l.status === `cancelled`) throw Error(`Agent \"${n}\" was cancelled before completing.`);\n	return a === void 0 ? l.reply ?? null : l.data ?? null;\n}\nasync function programAgentCallWorkflow(e, t) {\n	return await callProgramAgent$1(e, t);\n}\nprogramAgentCallWorkflow.workflowId = `workflow//eve//programAgentCallWorkflow`;\nprogramAgentCallWorkflow.workflowId = \"workflow//eve//programAgentCallWorkflow\";\nglobalThis.__private_workflows.set(\"workflow//eve//programAgentCallWorkflow\", programAgentCallWorkflow);\nfunction toErrorMessage(e) {\n	return e instanceof Error ? e.message : typeof e == `string` ? e : e == null ? String(e) : isObject$1(e) ? typeof e.message == `string` && e.message.length > 0 ? e.message : safeJsonStringify(e) : String(e);\n}\nfunction safeJsonStringify(e) {\n	try {\n		return JSON.stringify(e) ?? String(e);\n	} catch {\n		return String(e);\n	}\n}\nconst PROGRAM_MAX_OUTPUT_BYTES = 4194304;\nconst MAX_WORKFLOW_PROGRAM_MAX_SUBAGENTS = 128;\nconst WORKFLOW_PROGRAM_MAX_AGENT_OUTPUT_BYTES = PROGRAM_MAX_OUTPUT_BYTES;\nfunction parseWorkflowProgramOptions(e) {\n	let t = parseJsonObject(e);\n	if (!isPositiveInteger(t.maxSubagents) || t.maxSubagents > MAX_WORKFLOW_PROGRAM_MAX_SUBAGENTS) throw TypeError(`workflow maxSubagents must be an integer between 1 and ${String(MAX_WORKFLOW_PROGRAM_MAX_SUBAGENTS)}.`);\n	if (t.tools !== void 0 && typeof t.tools != `boolean`) throw TypeError(`workflow tools must be a boolean.`);\n	return t.tools === !0 ? {\n		maxSubagents: t.maxSubagents,\n		tools: !0\n	} : { maxSubagents: t.maxSubagents };\n}\nfunction isPositiveInteger(e) {\n	return typeof e == `number` && Number.isSafeInteger(e) && e > 0;\n}\nvar runWorkflowProgramStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//runWorkflowProgramStep\");\nvar createWorkflowProgramContinuationSecurityStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//createWorkflowProgramContinuationSecurityStep\");\nfunction workflowToolContextErrorMessage(e) {\n	return `ctx.${e}() requires a defineWorkflowTool() executor context. Call it inside the workflow tool body.`;\n}\nconst WORKFLOW_TOOL_RUN_CONTEXT = Symbol.for(`eve.workflow-tool-run.context`);\nfunction attachWorkflowToolRunContext(e, t) {\n	Object.defineProperty(e, WORKFLOW_TOOL_RUN_CONTEXT, {\n		enumerable: !1,\n		value: t\n	});\n}\nfunction readWorkflowToolRunContext(e, t) {\n	let n = e?.[WORKFLOW_TOOL_RUN_CONTEXT];\n	if (n === void 0) throw Error(workflowToolContextErrorMessage(t));\n	return n;\n}\nfunction findWorkflowToolRunContext(e) {\n	return typeof e == `object` && e ? e[WORKFLOW_TOOL_RUN_CONTEXT] : void 0;\n}\nconst CANCELLED = { status: `cancelled` };\nconst UNAVAILABLE = { status: `unavailable` };\nvar WorkflowToolRunAsks = class {\n	opened = 0;\n	pending = new Map();\n	withdrawing = new Set();\n	runId;\n	constructor(e) {\n		this.runId = e;\n	}\n	open(e) {\n		this.opened += 1;\n		let t = `${this.runId}-ask-${String(this.opened)}`;\n		let n;\n		let r = new Promise((e) => {\n			n = {\n				resolve: e,\n				withdraw: void 0\n			};\n		});\n		return this.pending.set(t, n), n.withdraw = e(t), {\n			answer: r,\n			requestId: t\n		};\n	}\n	withdraw(e) {\n		let t = this.pending.get(e);\n		let n = t?.withdraw;\n		if (t === void 0 || n === void 0) return;\n		t.withdraw = void 0;\n		let r = n();\n		this.withdrawing.add(r), r.then(() => this.withdrawing.delete(r));\n	}\n	withdrawAll() {\n		for (let e of this.pending.keys()) this.withdraw(e);\n	}\n	async flush() {\n		for (; this.withdrawing.size > 0;) await Promise.all(this.withdrawing);\n	}\n	settle(e) {\n		let t = e.kind === `answer` ? e.response : CANCELLED;\n		this.take(e.requestId)?.resolve(t);\n	}\n	cancelAll() {\n		for (let e of this.pending.keys()) this.take(e)?.resolve(CANCELLED);\n	}\n	take(e) {\n		let t = this.pending.get(e);\n		return this.pending.delete(e), t;\n	}\n};\nfunction ask(e, t, n = {}) {\n	let r = readWorkflowToolRunContext(e, `ask`);\n	let { initialOptionId: i } = t;\n	if (t.display === `select` && i !== void 0 && !t.options?.some((e) => e.id === i)) throw TypeError(`ctx.ask(): \\`initialOptionId\\` ${JSON.stringify(i)} must match one of the question's \\`options\\` ids.`);\n	let { capabilities: a, schedule: o } = r.agentContext;\n	if (turnCapabilities(a, o)?.requestInput !== !0) return Promise.resolve(UNAVAILABLE);\n	let s = [e.abortSignal];\n	if (n.signal !== void 0 && s.push(n.signal), s.some((e) => e.aborted)) return Promise.resolve(CANCELLED);\n	let { asks: c, control: l, owner: u } = r;\n	let d = r.from;\n	let { answer: f, requestId: p } = c.open((e) => {\n		let n = u.send({\n			kind: `request`,\n			from: d,\n			replyTo: e,\n			request: {\n				control: l,\n				kind: `ask`,\n				request: t\n			}\n		});\n		return () => n.then(() => u.send({\n			control: l,\n			from: d,\n			kind: `withdraw`,\n			replyTo: e\n		}));\n	});\n	let requestWithdrawal = () => c.withdraw(p);\n	for (let e of s) e.addEventListener(`abort`, requestWithdrawal, { once: !0 });\n	return f.finally(() => {\n		for (let e of s) e.removeEventListener(`abort`, requestWithdrawal);\n	});\n}\nasync function runJsProgram(e, t, n) {\n	if (typeof e != `string`) throw TypeError(`workflow requires a \"js\" string.`);\n	let r = {\n		...parseWorkflowProgramOptions({ maxSubagents: n.maxSubagents ?? 100 }),\n		agents: snapshotAgents(t),\n		continuationSecurity: await createWorkflowProgramContinuationSecurityStep(),\n		js: e\n	};\n	let i = {\n		callId: t.callId,\n		program: r\n	};\n	let a = {\n		completed: 0,\n		failed: 0\n	};\n	let o = 0;\n	let s = await runWorkflowProgramStep(i);\n	for (await emitProgress(t, s.progress); s.status === `interrupted`;) {\n		t.abortSignal.throwIfAborted();\n		let e = await Promise.all(s.pending.map(async ({ action: e, id: n }) => {\n			let i = await settleProgramAction(t, e, () => o++ < r.maxSubagents, r.maxSubagents);\n			return a[i.status] += 1, {\n				interruptionId: n,\n				value: i\n			};\n		}));\n		s = await runWorkflowProgramStep({\n			...i,\n			resume: {\n				continuation: s.continuation,\n				resolutions: e\n			}\n		}), await emitProgress(t, s.progress);\n	}\n	if (s.status === `completed`) return s.logs.length === 0 ? s.result : {\n		logs: [...s.logs],\n		result: s.result\n	};\n	throw Error(formatProgramFailure(s.error, a, s.logs));\n}\nasync function settleProgramAction(e, t, n, r) {\n	if (t.kind === `agent` && !n()) return {\n		status: `failed`,\n		error: `WORKFLOW_PROGRAM_SUBAGENT_LIMIT_REACHED: workflow may invoke at most ${String(r)} agents; \"${t.target}\" was not called.`\n	};\n	try {\n		return {\n			status: `completed`,\n			output: await executeProgramAction(e, t)\n		};\n	} catch (t) {\n		return e.abortSignal.throwIfAborted(), {\n			status: `failed`,\n			error: toErrorMessage(t)\n		};\n	}\n}\nasync function executeProgramAction(e, t) {\n	switch (t.kind) {\n		case `agent`: return await callProgramAgent(e, t);\n		case `ask`: {\n			let n = await e.ask(t.request, { signal: e.abortSignal });\n			return e.abortSignal.throwIfAborted(), parseJsonValue(n);\n		}\n		case `sleep`: return await sleepProgram(e, t.seconds);\n	}\n}\nasync function callProgramAgent(e, t) {\n	let { files: n, message: r, outputSchema: i } = t.input;\n	let a = n !== void 0 && n.length > 0 ? [{\n		type: `text`,\n		text: r\n	}, ...n.map((e) => ({\n		type: `file`,\n		data: e.url,\n		mediaType: e.mediaType,\n		...e.filename !== void 0 && { filename: e.filename }\n	}))] : r;\n	let o = await (await e.agent(t.target).send(a, {\n		outputSchema: i,\n		signal: e.abortSignal\n	})).result();\n	if (e.abortSignal.throwIfAborted(), o.status === `failed`) throw Error(`Agent \"${t.target}\" failed to handle the message: ${o.error.message}`);\n	if (o.status === `cancelled`) throw Error(`Agent \"${t.target}\" was cancelled before completing.`);\n	let s = i === void 0 ? o.reply ?? null : o.data ?? null;\n	let c = new TextEncoder().encode(JSON.stringify(s)).byteLength;\n	if (c > WORKFLOW_PROGRAM_MAX_AGENT_OUTPUT_BYTES) throw Error(`Agent \"${t.target}\" replied with ${String(c)} bytes of JSON, over the ${String(WORKFLOW_PROGRAM_MAX_AGENT_OUTPUT_BYTES)} byte limit for a ctx.agent() result.`);\n	return s;\n}\nasync function sleepProgram(e, t) {\n	let n = Math.ceil(t * 1e3);\n	let r = findWorkflowToolRunContext(e);\n	return await raceWithAbort(r === void 0 ? sleep$2(n) : r.host.sleep(n), e.abortSignal), e.abortSignal.throwIfAborted(), { waitedSeconds: t };\n}\nasync function raceWithAbort(e, t) {\n	t.aborted && (e.catch(() => void 0), t.throwIfAborted());\n	let onAbort;\n	let n = new Promise((e, n) => {\n		onAbort = () => n(t.reason), t.addEventListener(`abort`, onAbort, { once: !0 });\n	});\n	try {\n		await Promise.race([e, n]);\n	} finally {\n		onAbort !== void 0 && t.removeEventListener(`abort`, onAbort), e.catch(() => void 0);\n	}\n}\nasync function emitProgress(e, t) {\n	if (t.length === 0) return;\n	let n = findWorkflowToolRunContext(e);\n	if (n !== void 0) for (let e of t) await n.owner.send({\n		from: n.from,\n		kind: `report`,\n		update: e\n	});\n}\nfunction snapshotAgents(e) {\n	let t = e.agents;\n	if (t == null) return {};\n	let n = {};\n	for (let [e, r] of Object.entries(t)) n[e] = { description: r.description };\n	return n;\n}\nfunction formatProgramFailure(e, t, n) {\n	let r = [e];\n	t.completed > 0 && r.push(`Calls that completed before this are not undone.`), t.completed + t.failed > 0 && r.push(`Calls: ${String(t.completed)} completed, ${String(t.failed)} failed.`);\n	let i = r.join(` `);\n	return n.length === 0 ? i : `${i}\\nconsole output:\\n${truncateCodeUnits(n.join(`\n`), 4e3)}`;\n}\nfunction truncateCodeUnits(e, t) {\n	if (e.length <= t) return e;\n	let n = t;\n	if (n > 0) {\n		let t = e.charCodeAt(n - 1);\n		t >= 55296 && t <= 56319 && --n;\n	}\n	return `${e.slice(0, n)}...`;\n}\nasync function runWorkflowProgram(e, t) {\n	return runJsProgram(e.js, t, { maxSubagents: e.maxSubagents ?? 0 });\n}\nasync function runWorkflowProgramTask(e, t) {\n	return runWorkflowProgram(e, t);\n}\nasync function runWorkflowProgramExecute(e, t) {\n	return runWorkflowProgram(e, t);\n}\nrunWorkflowProgramTask.workflowId = `workflow//eve@1.11.0//runWorkflowProgramTask`, runWorkflowProgramExecute.workflowId = `workflow//eve@1.11.0//runWorkflowProgramExecute`;\nrunWorkflowProgramTask.workflowId = \"workflow//eve@1.11.0//runWorkflowProgramTask\";\nglobalThis.__private_workflows.set(\"workflow//eve@1.11.0//runWorkflowProgramTask\", runWorkflowProgramTask);\nrunWorkflowProgramExecute.workflowId = \"workflow//eve@1.11.0//runWorkflowProgramExecute\";\nglobalThis.__private_workflows.set(\"workflow//eve@1.11.0//runWorkflowProgramExecute\", runWorkflowProgramExecute);\nfunction ownerFieldsOf(e) {\n	return e.bundle === void 0 ? { agent: e.agent } : { bundle: e.bundle };\n}\nvar pollBashJobStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//pollBashJobStep\");\nvar cancelBashJobStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//cancelBashJobStep\");\nvar timeoutBashJobStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//timeoutBashJobStep\");\nconst POLL_INTERVALS_MS = [\n	500,\n	1e3,\n	2e3,\n	5e3\n];\nasync function bashJobTaskWorkflow(e, t) {\n	return await runBashJobTask(e, t);\n}\nasync function runBashJobTask(e, t) {\n	let n = findWorkflowToolRunContext(t);\n	if (n === void 0) throw Error(`Bash job task ran without a workflow tool run context.`);\n	let r = {\n		...ownerFieldsOf(n.agentContext),\n		sessionId: n.agentContext.sandbox.sessionId,\n		state: n.agentContext.sandbox.state\n	};\n	let i = t.session;\n	let a;\n	let o = 0;\n	for (; !t.abortSignal.aborted;) {\n		let s = await pollBashJobStep(r, i, e);\n		if (s.status === `completed`) return s.result;\n		if (t.abortSignal.aborted) break;\n		if (a ??= s.atMs, s.atMs - a >= 18e5) return await timeoutBashJobStep(r, i, e, `Command timed out after 30 minutes and was killed.`);\n		let c = POLL_INTERVALS_MS[Math.min(o, POLL_INTERVALS_MS.length - 1)];\n		if (o += 1, await sleepOrAbort(n.host.sleep(c), t.abortSignal) === `aborted`) break;\n	}\n	throw await cancelBashJobStep(r, i, e), t.abortSignal.reason ?? Error(`Bash job task cancelled.`);\n}\nfunction sleepOrAbort(e, t) {\n	return t.aborted ? (e.catch(() => {}), Promise.resolve(`aborted`)) : new Promise((n, r) => {\n		let onAbort = () => n(`aborted`);\n		t.addEventListener(`abort`, onAbort, { once: !0 }), e.then(() => {\n			t.removeEventListener(`abort`, onAbort), n(`elapsed`);\n		}, (e) => {\n			t.removeEventListener(`abort`, onAbort), t.aborted ? n(`aborted`) : r(e);\n		});\n	});\n}\nbashJobTaskWorkflow.workflowId = `workflow//eve//bashJobTaskWorkflow`;\nbashJobTaskWorkflow.workflowId = \"workflow//eve//bashJobTaskWorkflow\";\nglobalThis.__private_workflows.set(\"workflow//eve//bashJobTaskWorkflow\", bashJobTaskWorkflow);\nvar CheckpointRefusal = class extends Error {};\nfunction refuse(e) {\n	throw new CheckpointRefusal(e);\n}\nconst clientContextKey = `__eveClientContext`;\nfunction attachClientContext(e, t) {\n	return t !== void 0 && (e[clientContextKey] = t), e;\n}\nfunction readClientContext(e) {\n	return e?.[clientContextKey];\n}\nfunction isUserMessageKind(e) {\n	return e === `user` || isFrameworkMessageKind(e);\n}\nfunction isUserModelMessage(e) {\n	if (e.role !== `user`) return !1;\n	let { kind: t } = e;\n	return isUserMessageKind(t);\n}\nfunction validateHarnessModelMessages(e) {\n	let t = [];\n	for (let n of e) if (n.role !== `user`) t.push(n);\n	else {\n		if (!isUserModelMessage(n)) throw TypeError(`Expected every user-role model message to have a kind.`);\n		t.push(n);\n	}\n	return t;\n}\nfunction isFrameworkMessageKind(e) {\n	return e === `context.instruction` || e === `context.state` || e === `context.compaction` || e === `memory.load` || e === `execution.continuation` || e === `execution.retry` || e === `task.result`;\n}\nfunction normalizeHistory(e) {\n	let t = [];\n	let n = new Map();\n	let settle = () => {\n		n.size !== 0 && (t.push({\n			role: `tool`,\n			content: [...n].map(([e, t]) => ({\n				type: `tool-result`,\n				toolCallId: e,\n				toolName: t,\n				output: {\n					type: `error-text`,\n					value: `Interrupted by the session upgrade. Start this work again if it is still needed.`\n				}\n			}))\n		}), n.clear());\n	};\n	for (let r of e) {\n		let e = r;\n		if (e.role === `assistant` && Array.isArray(e.content)) e = {\n			...e,\n			content: e.content.filter((e) => e.type !== `tool-approval-request`)\n		};\n		else if (e.role === `tool` && (e = {\n			...e,\n			content: e.content.filter((e) => e.type !== `tool-approval-response`)\n		}, e.content.length === 0)) continue;\n		if (e.role !== `tool` && settle(), e.role === `assistant` && Array.isArray(e.content)) for (let t of e.content) t.type === `tool-call` && n.set(t.toolCallId, t.toolName);\n		if (e.role === `tool`) for (let t of e.content) t.type === `tool-result` && n.delete(t.toolCallId);\n		let i = e.kind;\n		t.push(e.role === `user` && !isUserMessageKind(i) ? {\n			...e,\n			kind: `user`\n		} : e);\n	}\n	return settle(), validateHarnessModelMessages(t);\n}\nfunction isPreV27CheckpointVersion(e) {\n	return typeof e == `number` && Number.isSafeInteger(e) && e >= 10 && e <= 17;\n}\nfunction importPreV27Checkpoint(e) {\n	try {\n		return {\n			kind: `pre-v27`,\n			imported: importCheckpoint(e)\n		};\n	} catch (t) {\n		if (!(t instanceof CheckpointRefusal) && !(t instanceof SessionBusy)) throw t;\n		return {\n			kind: t instanceof SessionBusy ? `busy` : `incompatible`,\n			detail: `checkpoint version ${String(e.version)}: ${t.message}`\n		};\n	}\n}\nfunction preV27Projection(e, t) {\n	let n = initialSessionProjection();\n	return {\n		...n,\n		view: {\n			...n.view,\n			position: e + 1,\n			session: {\n				status: e < 0 ? `new` : `open`,\n				turnCount: t,\n				...t > 0 && { latestTurnId: `turn_${String(t - 1)}` }\n			}\n		}\n	};\n}\nfunction withProjection(e, t) {\n	let { sessionState: n } = e;\n	let { session: r } = n.snapshot;\n	return {\n		...e,\n		sessionState: {\n			...n,\n			snapshot: {\n				...n.snapshot,\n				session: {\n					...r,\n					state: {\n						...r.state,\n						[SESSION_PROJECTION_STATE_KEY]: t\n					}\n				}\n			}\n		}\n	};\n}\nfunction importCheckpoint(e) {\n	let t = readRecord(e, `sessionState`);\n	let n = readRecord(readRecord(t, `snapshot`), `session`);\n	typeof t.sessionId != `string` && refuse(`session id is missing`);\n	let r = n.state === void 0 ? {} : readRecord(n, `state`);\n	let i = readTurnCount(t, r);\n	let a = retireIdleTasks(r[`eve.taskTable`]);\n	let o = Array.isArray(e.history) ? e.history : n.history;\n	Array.isArray(o) || refuse(`session history is missing`);\n	let s = readRecord(e, `serializedContext`);\n	let c = s[SESSION_CALLBACK_CONTEXT_KEY_NAME];\n	let l = isObject$1(c) ? s[`eve.legacyRemoteAgentCaller`] === void 0 ? 2 : 1 : void 0;\n	return {\n		checkpoint: {\n			admittedDeliveryKeys: Array.isArray(e.admittedDeliveryKeys) ? e.admittedDeliveryKeys : [],\n			...l === void 0 ? e.capabilities !== void 0 && { capabilities: e.capabilities } : { capabilities: { requestInput: !1 } },\n			history: importHistory(o),\n			...e.retention !== void 0 && { retention: e.retention },\n			serializedContext: l === void 0 ? s : {\n				...s,\n				\"eve.capabilities\": { requestInput: !1 },\n				[EARLIER_REMOTE_CALLER_CONTEXT_KEY_NAME]: l\n			},\n			sessionState: {\n				continuationToken: t.continuationToken,\n				hasProxyInputRequests: !1,\n				sessionId: t.sessionId,\n				snapshot: { session: {\n					agent: isObject$1(n.agent) ? n.agent : { system: `` },\n					continuationToken: n.continuationToken,\n					sessionId: n.sessionId,\n					...pick(n, [\n						`outputSchema`,\n						`rootSessionId`,\n						`sandboxState`\n					]),\n					state: Object.fromEntries(Object.entries(r).filter(([e]) => !e.startsWith(`eve.`)))\n				} },\n				version: 2\n			},\n			sessionTimeoutMs: e.sessionTimeoutMs,\n			version: 20\n		},\n		turnCount: i,\n		...a.length > 0 && { retiredRuns: a }\n	};\n}\nfunction readTurnCount(e, t) {\n	let n = t[SESSION_PROJECTION_STATE_KEY];\n	if (isObject$1(n)) return n.activeTurnId !== void 0 && refuse(`a turn is still open`), readCount(n.nextSequence);\n	let r = t[`eve.harness.emission`] ?? e.emissionState;\n	return isObject$1(r) || refuse(`the session's turn position is missing`), r.turnId !== `` && refuse(`a turn is still open`), readCount(r.sequence);\n}\nfunction readCount(e) {\n	return (typeof e != `number` || !Number.isSafeInteger(e) || e < 0) && refuse(`the session's turn position is malformed`), e;\n}\nfunction retireIdleTasks(e) {\n	if (e === void 0) return [];\n	isObject$1(e) && Array.isArray(e.tasks) || refuse(`task table is malformed`);\n	let t = e.tasks;\n	if (t.some((e) => isObject$1(e) && Array.isArray(e.results) && e.results.length > 0)) throw new SessionBusy(`session holds task results the model hasn't read`);\n	return t.flatMap((e) => {\n		if (isObject$1(e) && e.run === void 0 && !isWorking(e)) return [];\n		let t = isObject$1(e) ? e.run : void 0;\n		if (!isObject$1(e) || isWorking(e) || e.resumable !== !0 || e.cancelled === !0 || !isObject$1(t) || t.started !== !0 || typeof t.hookToken != `string` || typeof t.runId != `string`) throw new SessionBusy(`session holds a running task`);\n		return [{\n			hookToken: t.hookToken,\n			runId: t.runId\n		}];\n	});\n}\nfunction isWorking(e) {\n	return Array.isArray(e.held) && e.held.length > 0 || Array.isArray(e.calls) && e.calls.length > 0;\n}\nvar SessionBusy = class extends Error {};\nfunction importHistory(e) {\n	try {\n		return normalizeHistory(e);\n	} catch (e) {\n		refuse(`session history is malformed: ${e instanceof Error ? e.message : `unknown`}`);\n	}\n}\nfunction pick(e, t) {\n	return Object.fromEntries(t.flatMap((t) => e[t] === void 0 ? [] : [[t, e[t]]]));\n}\nfunction readRecord(e, t) {\n	let n = e[t];\n	return isObject$1(n) || refuse(`${t} is not an object`), n;\n}\nconst CHANNEL_AUDIENCES = [\n	`public`,\n	`private`,\n	`unknown`\n];\nfunction normalizeChannelAudience(e) {\n	return typeof e == `string` && CHANNEL_AUDIENCES.includes(e) ? e : `unknown`;\n}\nconst FRAMEWORK_CHANNEL_KINDS = new Set([\n	`http`,\n	`schedule`,\n	`subagent`\n]);\nfunction isInstrumentationChannelKind(e) {\n	return e.startsWith(`channel:`) || FRAMEWORK_CHANNEL_KINDS.has(e);\n}\nfunction normalizeInstrumentationChannelKind(e) {\n	return e !== void 0 && isInstrumentationChannelKind(e) ? e : `unknown`;\n}\nconst CONVERSATION_SPACE_TYPES = [`direct`, `shared`];\nfunction readSpaceId(e) {\n	if (typeof e != `string`) return;\n	let t = e.trim();\n	if (!(t.length === 0 || t.length > 512 || /[\\u0000-\\u001f\\u007f]/u.test(t))) return t;\n}\nfunction normalizeConversationSpace(e) {\n	if (typeof e != `object` || !e || Array.isArray(e)) return;\n	let t = e;\n	let n = readSpaceId(t.id);\n	let r = t.type;\n	if (n === void 0 || typeof r != `string` || !CONVERSATION_SPACE_TYPES.includes(r)) return;\n	let i = readSpaceId(t.workspaceId);\n	let a = t.visibility === `public` || t.visibility === `private` ? t.visibility : void 0;\n	return {\n		id: n,\n		type: r,\n		...a !== void 0 && { visibility: a },\n		...i !== void 0 && { workspaceId: i }\n	};\n}\nconst UNKNOWN_CONVERSATION_CONTEXT = {\n	audience: `unknown`,\n	channel: { kind: `unknown` },\n	environment: `production`,\n	principalType: `anonymous`\n};\nnew ContextKey(`eve.conversation`, { codec: {\n	serialize: (e) => e,\n	deserialize: (e) => {\n		if (typeof e != `object` || !e || Array.isArray(e)) return UNKNOWN_CONVERSATION_CONTEXT;\n		let t = normalizeConversationContext(e);\n		return t === void 0 ? UNKNOWN_CONVERSATION_CONTEXT : t;\n	}\n} });\nfunction normalizeConversationContext(e) {\n	if (typeof e != `object` || !e || Array.isArray(e)) return;\n	let t = e;\n	let n = normalizeConversationChannel(t.channel);\n	let r = t.environment;\n	let i = t.principalType;\n	if (n === void 0 || r !== `development` && r !== `preview` && r !== `production` || !isNonEmptyString(i)) return;\n	let a = normalizeConversationSpace(t.space);\n	return {\n		audience: normalizeChannelAudience(t.audience),\n		channel: n,\n		environment: r,\n		principalType: i,\n		...a !== void 0 && { space: a }\n	};\n}\nfunction normalizeConversationChannel(e) {\n	if (typeof e != `object` || !e || Array.isArray(e)) return;\n	let t = e;\n	return {\n		kind: normalizeInstrumentationChannelKind(typeof t.kind == `string` ? t.kind : void 0),\n		name: isNonEmptyString(t.name) ? t.name : void 0\n	};\n}\nfunction readParentLineage(e) {\n	let t = e[`eve.parentSession`];\n	let n = t?.callId;\n	let r = t?.rootSessionId;\n	let i = t?.sessionId;\n	let a = t?.turn?.id;\n	return {\n		callId: isNonEmptyString(n) ? n : void 0,\n		rootSessionId: isNonEmptyString(r) ? r : void 0,\n		sessionId: isNonEmptyString(i) ? i : void 0,\n		turnId: isNonEmptyString(a) ? a : void 0\n	};\n}\nfunction readRootSessionId(e) {\n	return readParentLineage(e).rootSessionId;\n}\nfunction readChannelRequestId(e) {\n	let t = e[ChannelRequestIdKey.name];\n	return isNonEmptyString(t) ? t : void 0;\n}\nfunction createSession(e) {\n	return {\n		compaction: {},\n		continuationToken: e.continuationToken,\n		history: [],\n		sessionId: e.sessionId,\n		...e.rootSessionId !== void 0 && { rootSessionId: e.rootSessionId },\n		...e.outputSchema !== void 0 && { outputSchema: e.outputSchema }\n	};\n}\nfunction projectToDurableSession(e) {\n	let t = e.compaction;\n	return {\n		continuationToken: e.continuationToken,\n		sessionId: e.sessionId,\n		...Object.values(t).some((e) => e !== void 0) && { compaction: t },\n		...e.rootSessionId !== void 0 && { rootSessionId: e.rootSessionId },\n		...e.outputSchema !== void 0 && { outputSchema: e.outputSchema },\n		...e.sandboxState !== void 0 && { sandboxState: e.sandboxState },\n		...e.state !== void 0 && { state: e.state }\n	};\n}\nconst PENDING_HISTORY_STATE_KEY = `eve.session.pendingHistory`;\nfunction withPendingHistory(e, t) {\n	return t === void 0 || t.length === 0 ? e : {\n		...e,\n		[PENDING_HISTORY_STATE_KEY]: t\n	};\n}\nfunction createInitialSessionValues(e) {\n	let t = createSession({\n		continuationToken: e.continuationToken,\n		outputSchema: e.outputSchema,\n		rootSessionId: e.rootSessionId,\n		sessionId: e.sessionId\n	});\n	let n = withPendingHistory(t.state, e.history);\n	let r = projectToDurableSession(n === t.state ? t : {\n		...t,\n		state: n\n	});\n	return {\n		history: t.history,\n		state: {\n			continuationToken: r.continuationToken,\n			hasProxyInputRequests: !1,\n			sessionId: r.sessionId,\n			version: 2,\n			snapshot: { session: r }\n		}\n	};\n}\nfunction stampSessionIdentity(e, t) {\n	return {\n		...e,\n		\"eve.sessionId\": t,\n		[SESSION_INBOX_CONTEXT_KEY]: { sessionId: t }\n	};\n}\nasync function prepareInitialOwner(e, t) {\n	let n = {\n		kind: `owned`,\n		timeoutControl: t.timeouts({\n			sessionId: t.sessionId,\n			timeoutMs: t.sessionTimeoutMs\n		}),\n		turnControl: createTurnControl()\n	};\n	let r = { confirmAfter: t.sessionCreation };\n	let [i, a] = await Promise.allSettled([e.claimSessionHook(sessionCommandHookToken(t.sessionId), t.startClaim === `inbox` ? {\n		...r,\n		claimedAtStart: !0\n	} : r), t.continuationToken === `` ? Promise.resolve() : e.claimSessionHook(t.continuationToken, t.startClaim === `continuation` ? {\n		...r,\n		claimedAtStart: !0\n	} : r)]);\n	if (i.status === `rejected`) throw i.reason;\n	if (a.status === `rejected`) {\n		if (isHookConflictError(a.reason)) return { kind: `alias-conflict` };\n		throw a.reason;\n	}\n	return n;\n}\nasync function bootInitialOwner(e, t, n) {\n	let r = stampSessionIdentity(e.serializedContext, t);\n	let { sessionWritable: i } = n;\n	let a = createSessionInbox(n.inboxTransport);\n	let o = e.sessionTimeoutMs ?? 2592e6;\n	let s = r[`eve.continuationToken`] || ``;\n	try {\n		let l = createInitialSessionValues({\n			continuationToken: s,\n			history: e.input.message === void 0 ? e.input.history : void 0,\n			outputSchema: e.input.outputSchema,\n			rootSessionId: readRootSessionId(r),\n			sessionId: t\n		});\n		let u = r[\"eve.sessionCallback\"] === void 0 ? Promise.resolve(hasDelegatedSessionContext(r) ? resolveLocalInitialTurnCaller(r) : void 0) : resolveInitialTurnCallerStep({ serializedContext: r });\n		let [d, f] = await Promise.allSettled([prepareInitialOwner(a, {\n			continuationToken: s,\n			sessionCreation: Promise.resolve(l),\n			sessionId: t,\n			sessionTimeoutMs: o,\n			startClaim: e.startClaim,\n			timeouts: n.timeouts\n		}), u]);\n		if (d.status === `rejected`) throw d.reason;\n		if (f.status === `rejected`) throw f.reason;\n		let p = d.value;\n		let m = f.value;\n		if (p.kind === `alias-conflict` || s !== `` && !a.claimedTokens.includes(s) && !a.hasPending()) {\n			if (e.continuationConflictCommand !== void 0) {\n				let t = {\n					command: e.continuationConflictCommand,\n					continuationToken: s\n				};\n				await n.settleContinuationConflict(t);\n			}\n			await a.dispose(), await closeSessionStreamStep({ sessionWritable: i });\n			return;\n		}\n		return {\n			inbox: a,\n			session: {\n				admittedDeliveryKeys: e.idempotencyKey === void 0 ? [] : [e.idempotencyKey],\n				anchor: { kind: `self` },\n				caller: m,\n				capabilities: r[`eve.capabilities`],\n				deploymentId: e.ownerDeploymentId,\n				history: l.history,\n				start: e.input.message === void 0 ? { kind: `first-message` } : {\n					input: createInitialDelivery(e, r),\n					kind: `turn`\n				},\n				initialTurnControl: p.turnControl,\n				retention: e.retention,\n				serializedContext: r,\n				sessionId: t,\n				sessionState: l.state,\n				sessionTimeoutControl: p.timeoutControl,\n				sessionTimeoutMs: o,\n				sessionWritable: i\n			}\n		};\n	} catch (e) {\n		return await a.dispose(), await failSession({\n			error: e,\n			serializedContext: r,\n			sessionId: t,\n			sessionState: void 0,\n			sessionWritable: i\n		});\n	}\n}\nfunction createInitialDelivery(e, t) {\n	if (e.input.message !== void 0) return {\n		auth: t[`eve.auth`],\n		idempotencyKey: e.idempotencyKey,\n		schedule: readSerializedSessionSchedule(t),\n		deliveryMetadata: t[`eve.channelDelivery`] === void 0 ? void 0 : [{\n			...t[`eve.channelDelivery`],\n			payloadIndex: 0\n		}],\n		kind: `deliver`,\n		payloads: [attachClientContext(attachInputText({\n			message: e.input.message,\n			context: e.input.context,\n			history: e.input.history,\n			outputSchema: e.input.outputSchema,\n			state: e.input.state\n		}, readInputText(e.input)), readClientContext(e.input))],\n		requestId: readChannelRequestId(t)\n	};\n}\nvar settleContinuationConflictStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//settleContinuationConflictStep\");\nconst CHECKPOINT_UPGRADES = {\n	18: (e) => withDefinitionRecords(withoutStoredPrompt(e)),\n	19: (e) => withTurnBatches(e)\n};\nconst HISTORY_STATE_KEY = `eve.historyState`;\nconst TURN_STATE_KEY = SESSION_STATE_KEYS.turnState;\nconst PROJECTION_STATE_KEY = SESSION_STATE_KEYS.sessionProjection;\nconst HITL_REQUESTS_STATE_KEY = SESSION_STATE_KEYS.hitlRequests;\nfunction withTurnBatches(e) {\n	let t = e.sessionState;\n	if (!isObject$1(t) || !isObject$1(t.snapshot)) return e;\n	let n = t.snapshot;\n	if (!isObject$1(n.session) || !isObject$1(n.session.state)) return e;\n	let r = n.session.state;\n	let i = r[TURN_STATE_KEY];\n	if (!isObject$1(i) || Array.isArray(i.batches) && i.suspended === void 0 && i.continuations === void 0 && i.programs === void 0) return e;\n	let a = r[PROJECTION_STATE_KEY];\n	let o = isObject$1(a) && isObject$1(a.view) && isObject$1(a.view.interactions) ? a.view.interactions : {};\n	let s = r[HITL_REQUESTS_STATE_KEY];\n	let c = isObject$1(s) && isObject$1(s.responders) ? s.responders : {};\n	let l = new Map();\n	if (Array.isArray(i.continuations)) for (let e of i.continuations) {\n		if (!isObject$1(e) || typeof e.callId != `string`) continue;\n		let { callId: t, ...n } = e;\n		l.set(t, n);\n	}\n	if (Array.isArray(i.programs)) for (let e of i.programs) isObject$1(e) && typeof e.callId == `string` && !l.has(e.callId) && l.set(e.callId, {\n		kind: `code-mode`,\n		onSteer: `cancel`,\n		state: e,\n		version: 1\n	});\n	let u = (Array.isArray(i.suspended) ? i.suspended : []).filter(isObject$1).map((e) => legacyStepToBatch(e, l, o, c));\n	l.size > 0 && console.warn(`[eve:checkpoint.migrations] v19 checkpoint migration dropped unmatched driver entries`, { callIds: [...l.keys()] });\n	let { continuations: d, programs: f, suspended: p, ...m } = i;\n	return {\n		...e,\n		sessionState: {\n			...t,\n			snapshot: {\n				...n,\n				session: {\n					...n.session,\n					state: {\n						...r,\n						[TURN_STATE_KEY]: {\n							...m,\n							batches: u\n						}\n					}\n				}\n			}\n		}\n	};\n}\nfunction legacyStepToBatch(e, t, n, r) {\n	let i = new Map();\n	let settled = (e) => i.get(e)?.phase.kind === `settled`;\n	let callOf = (e) => ({\n		input: isObject$1(e.input) && !Array.isArray(e.input) ? e.input : {},\n		toolName: String(e.toolName),\n		...e.version !== void 0 && { version: e.version }\n	});\n	let a = Array.isArray(e.messages) ? e.messages : [];\n	for (let e of a) if (isObject$1(e) && e.role === `assistant` && Array.isArray(e.content)) for (let t of e.content) isObject$1(t) && t.type === `tool-call` && t.providerExecuted !== !0 && typeof t.toolCallId == `string` && typeof t.toolName == `string` && i.set(t.toolCallId, {\n		call: callOf(t),\n		phase: { kind: `pending` }\n	});\n	for (let e of a) if (isObject$1(e) && (e.role === `tool` || e.role === `assistant`) && Array.isArray(e.content)) for (let t of e.content) {\n		if (!isObject$1(t) || t.type !== `tool-result` || typeof t.toolCallId != `string`) continue;\n		let e = i.get(t.toolCallId);\n		e !== void 0 && (e.phase = {\n			kind: `settled`,\n			result: t.output,\n			...t.skillLoad !== void 0 && { skillLoad: t.skillLoad }\n		});\n	}\n	let o = new Set();\n	if (Array.isArray(e.approved)) for (let t of e.approved) {\n		if (!isObject$1(t) || !isObject$1(t.call) || typeof t.call.callId != `string`) continue;\n		let e = t.call.callId;\n		o.add(e);\n		let n = Array.isArray(t.signIns) ? t.signIns.filter(isObject$1) : [];\n		let r = {\n			...t.interactionId !== void 0 && { interactionId: t.interactionId },\n			...t.responder !== void 0 && { responder: t.responder }\n		};\n		i.set(e, {\n			call: callOf(t.call),\n			phase: settled(e) ? i.get(e).phase : n.length > 0 ? {\n				...r,\n				kind: `awaiting_sign_in`,\n				signIns: n\n			} : {\n				...r,\n				kind: `ready`\n			}\n		});\n	}\n	let s = new Set(Array.isArray(e.responseAuthRequiredRequestIds) ? e.responseAuthRequiredRequestIds.filter((e) => typeof e == `string`) : []);\n	if (Array.isArray(e.requests)) for (let t of e.requests) {\n		if (!isObject$1(t) || !isObject$1(t.call) || typeof t.call.callId != `string` || typeof t.interactionId != `string`) continue;\n		let e = t.call.callId;\n		let a = Object.hasOwn(n, t.interactionId) ? n[t.interactionId] : void 0;\n		let c = isObject$1(a) && a.status === `settled`;\n		let l = !settled(e) && !o.has(e) ? c ? a.outcome === `declined` || a.outcome === `invalid` || a.outcome === `withdrawn` ? {\n			kind: `settled`,\n			result: {\n				reason: deniedApprovalReason(a),\n				type: `execution-denied`\n			}\n		} : a.outcome === `accepted` ? acceptedApprovalPhase(t.interactionId, a, r) : i.get(e)?.phase ?? { kind: `pending` } : {\n			approval: {\n				...t.callerOnly === !0 && { callerOnly: !0 },\n				interactionId: t.interactionId,\n				...t.remember !== void 0 && { remember: t.remember },\n				request: t.request,\n				...s.has(t.interactionId) && { responseAuth: !0 }\n			},\n			kind: `awaiting_approval`\n		} : i.get(e)?.phase ?? { kind: `pending` };\n		i.set(e, {\n			call: callOf(t.call),\n			phase: l\n		});\n	}\n	if (Array.isArray(e.tasks)) for (let t of e.tasks) {\n		if (!isObject$1(t) || typeof t.callId != `string`) continue;\n		let e = i.get(t.callId);\n		i.set(t.callId, {\n			call: e?.call ?? callOf(t),\n			phase: settled(t.callId) ? e.phase : {\n				kind: `running_task`,\n				task: t\n			}\n		});\n	}\n	for (let [e, n] of i) {\n		let r = t.get(e);\n		r !== void 0 && n.phase.kind !== `settled` && (n.phase = {\n			driver: r,\n			kind: `running_driver`\n		}, t.delete(e));\n	}\n	return {\n		assistant: a.flatMap((e) => {\n			if (!isObject$1(e) || e.role !== `tool` || !Array.isArray(e.content)) return [e];\n			let t = e.content.filter((e) => !isObject$1(e) || e.type !== `tool-result` || typeof e.toolCallId != `string` || !i.has(e.toolCallId));\n			return t.length === 0 ? [] : [{\n				...e,\n				content: t\n			}];\n		}),\n		...e.endsTurn === !0 && { endsTurn: !0 },\n		...e.excludedTools !== void 0 && { excludedTools: e.excludedTools },\n		key: e.event,\n		...isObject$1(e.program) && typeof e.program.callId == `string` && { owner: e.program.callId },\n		...e.requester !== void 0 && { requester: e.requester },\n		work: Object.fromEntries(i)\n	};\n}\nfunction deniedApprovalReason(e) {\n	if (typeof e.reason == `string` && e.reason.length > 0) return e.reason;\n	let t = isObject$1(e.response) ? e.response.reason : void 0;\n	return typeof t == `string` && t.length > 0 ? t : `Tool execution was denied.`;\n}\nfunction acceptedApprovalPhase(e, t, n) {\n	let r = isObject$1(t.cause) ? t.cause.responseId : void 0;\n	let i = typeof r == `string` && Object.hasOwn(n, r) ? n[r] : void 0;\n	let a = isObject$1(i) ? i.responder : void 0;\n	return {\n		interactionId: e,\n		kind: `ready`,\n		...a !== void 0 && { responder: a }\n	};\n}\nfunction withDefinitionRecords(e) {\n	let t = e.serializedContext;\n	if (!isObject$1(t)) return e;\n	let { \"eve.offeredCatalogTools\": n, [REACTIONS_STATE_KEY]: r, ...i } = t;\n	let { appended: a, ...o } = isObject$1(r) ? r : {};\n	if (n === void 0 && a === void 0) return e;\n	let s = isObject$1(o.slots) ? o.slots : {};\n	let c = isObject$1(o.latest) ? o.latest : {};\n	let l = offeredCatalogTools(n);\n	let u = heldInstructions(a, s, e.history);\n	let d = isObject$1(i[HISTORY_STATE_KEY]) ? i[HISTORY_STATE_KEY] : {};\n	return {\n		...e,\n		serializedContext: {\n			...i,\n			[REACTIONS_STATE_KEY]: {\n				...o,\n				latest: c,\n				slots: {\n					...l !== void 0 && { \"eve.catalog\": {\n						digest: ``,\n						since: typeof c[`*`] == `number` ? c[`*`] : 0,\n						value: l\n					} },\n					...s\n				}\n			},\n			...u.length > 0 && { [HISTORY_STATE_KEY]: {\n				...d,\n				announcements: {\n					...Object.fromEntries(u),\n					...d.announcements\n				}\n			} }\n		}\n	};\n}\nfunction heldInstructions(e, t, n) {\n	let r = new Set((Array.isArray(n) ? n : []).flatMap((e) => isObject$1(e) && e.kind === `context.instruction` ? [e.content] : []));\n	return Object.entries(isObject$1(e) ? e : {}).flatMap(([e, n]) => {\n		let i = t[e];\n		let a = isObject$1(i) && isObject$1(i.value) ? i.value : {};\n		return typeof n == `string` && a.role === `user` && r.has(a.content) ? [[e, n]] : [];\n	});\n}\nfunction offeredCatalogTools(e) {\n	if (!isObject$1(e)) return;\n	let t = {\n		connections: e.connections === !0,\n		searchableSkills: e.searchableSkills === !0,\n		skills: e.skills === !0,\n		tools: e.tools === !0\n	};\n	return Object.values(t).includes(!0) ? t : void 0;\n}\nfunction withoutStoredPrompt(e) {\n	let t = e.sessionState;\n	if (!isObject$1(t) || !isObject$1(t.snapshot) || !isObject$1(t.snapshot.session)) return e;\n	let { agent: n, ...r } = t.snapshot.session;\n	return {\n		...e,\n		sessionState: {\n			...t,\n			snapshot: {\n				...t.snapshot,\n				session: r\n			}\n		}\n	};\n}\nfunction migrateSessionCheckpoint(e) {\n	if (!isObject$1(e)) return {\n		kind: `incompatible`,\n		detail: `checkpoint is not an object`\n	};\n	let { version: t } = e;\n	if (isPreV27CheckpointVersion(t)) {\n		let n = importPreV27Checkpoint({\n			...e,\n			version: t\n		});\n		if (n.kind !== `pre-v27`) return n;\n		let { imported: r } = n;\n		let i = withDefinitionRecords(r.checkpoint);\n		return isCurrentCheckpoint(i) ? {\n			kind: `pre-v27`,\n			imported: {\n				...r,\n				checkpoint: i\n			}\n		} : {\n			kind: `incompatible`,\n			detail: `checkpoint version ${t} is incomplete`\n		};\n	}\n	if (typeof t != `number` || !Number.isSafeInteger(t) || t < 18 || t > 20) return {\n		kind: `incompatible`,\n		detail: `checkpoint version ${JSON.stringify(t)} is outside the supported ranges: 10-17 import, 18-20 upgrade`\n	};\n	let n = e;\n	try {\n		for (let e = t; e < 20; e++) {\n			let t = CHECKPOINT_UPGRADES[e];\n			t === void 0 && refuse(`no upgrade from checkpoint version ${e}`), n = {\n				...t(n),\n				version: e + 1\n			};\n		}\n	} catch (e) {\n		if (!(e instanceof CheckpointRefusal)) throw e;\n		return {\n			kind: `incompatible`,\n			detail: `checkpoint version ${t}: ${e.message}`\n		};\n	}\n	return isCurrentCheckpoint(n) ? {\n		kind: `current`,\n		checkpoint: n\n	} : {\n		kind: `incompatible`,\n		detail: `checkpoint version ${t} is incomplete`\n	};\n}\nfunction isCurrentCheckpoint(e) {\n	return isObject$1(e) && e.version === 20 && Array.isArray(e.admittedDeliveryKeys) && e.admittedDeliveryKeys.length <= 1024 && e.admittedDeliveryKeys.every((e) => typeof e == `string` && e.length > 0 && e.length <= 256) && Array.isArray(e.history) && isObject$1(e.serializedContext) && isObject$1(e.sessionState);\n}\nasync function workflowEntry(e) {\n	let t = e.kind === `initial` ? await bootInitialOwner(e, getWorkflowMetadata().workflowRunId, workflowOwnerPorts(getWorkflowMetadata().workflowRunId)) : await bootHandoffOwner(e);\n	return t === void 0 ? { output: `` } : { output: (await runPreparedSession(t.session, t.inbox, workflowSessionHost(t.session, t.inbox))).output };\n}\nfunction workflowOwnerPorts(e) {\n	return {\n		sessionWritable: getWritable(),\n		inboxTransport: workflowInboxTransport(e),\n		timeouts: createSessionTimeoutControl,\n		settleContinuationConflict: (e) => settleContinuationConflictStep(e)\n	};\n}\nasync function prepareSuccessor(e, t) {\n	let { sessionId: n } = e;\n	let r = migrateSessionCheckpoint(e.checkpoint);\n	if (r.kind === `busy`) {\n		await signalFailedActivation(e, Error(r.detail), { payloads: [] });\n		return;\n	}\n	let i = await prepareSuccessorStep({\n		migration: r,\n		sessionId: n,\n		source: t\n	});\n	if (r.kind === `incompatible` || i.kind === `incompatible`) {\n		await signalSessionOwnerActivationStep({\n			activation: {\n				kind: `incompatible`,\n				payloads: [],\n				reason: `checkpoint-version`,\n				runId: getWorkflowMetadata().workflowRunId\n			},\n			token: e.activationToken\n		});\n		return;\n	}\n	if (i.kind === `source-gone`) {\n		await signalFailedActivation(e, Error(`The session's previous owner no longer holds all of its addresses.`), { payloads: [] });\n		return;\n	}\n	if (r.kind === `current`) {\n		let { checkpoint: e } = r;\n		return {\n			checkpoint: e,\n			serializedContext: stampSessionIdentity(e.serializedContext, n)\n		};\n	}\n	let { checkpoint: a, retiredRuns: o, turnCount: s } = r.imported;\n	return {\n		checkpoint: a,\n		importedTurnCount: s,\n		retiredTaskRuns: o,\n		serializedContext: stampSessionIdentity(a.serializedContext, n)\n	};\n}\nasync function placeImportedSession(e, t) {\n	if (t.importedTurnCount === void 0) return t;\n	let r = preV27Projection(await readSessionStreamTailStep({ sessionId: e }), t.importedTurnCount);\n	return {\n		...t,\n		checkpoint: withProjection(t.checkpoint, r)\n	};\n}\nasync function signalFailedActivation(e, t, n) {\n	await signalSessionOwnerActivationStep({\n		activation: {\n			error: normalizeSerializableError(t),\n			kind: `failed`,\n			runId: getWorkflowMetadata().workflowRunId,\n			...n\n		},\n		token: e.activationToken\n	});\n}\nasync function bootHandoffOwner(e) {\n	let { attemptKey: t, hookTokens: n, sessionId: r, sourceRunId: i } = e;\n	if (t === void 0 || n === void 0 || i === void 0) {\n		await signalFailedActivation(e, Error(`Session handoff input is missing attemptKey, hookTokens, or sourceRunId; sources before handoff version 3 are no longer supported.`), { payloads: [] });\n		return;\n	}\n	try {\n		await claimHandoffLease(t);\n	} catch (t) {\n		if (isHookConflictError(t)) return;\n		await signalFailedActivation(e, t, { payloads: [] });\n		return;\n	}\n	let a;\n	try {\n		a = await prepareSuccessor(e, {\n			hookTokens: n,\n			runId: i\n		});\n	} catch (t) {\n		await signalFailedActivation(e, t, { payloads: [] });\n		return;\n	}\n	if (a === void 0) return;\n	let o = createSessionInbox(workflowInboxTransport(r));\n	try {\n		await claimHandoffHooks(o, {\n			attemptKey: t,\n			hookTokens: n,\n			sessionId: r\n		}), a = await placeImportedSession(r, a);\n	} catch (n) {\n		let a = o.claimedTokens.length > 0;\n		await signalFailedActivation(e, n, {\n			claimedHooks: a,\n			payloads: []\n		}), a && await handBack(o, {\n			attemptKey: t,\n			sessionId: r,\n			sourceRunId: i\n		}), await o.dispose();\n		return;\n	}\n	return abandonHandoverIfRunEnds(o, {\n		attemptKey: t,\n		sourceRunId: i\n	}), a.retiredTaskRuns !== void 0 && a.retiredTaskRuns.length > 0 && await endRetiredTaskRunsStep({\n		runs: a.retiredTaskRuns,\n		sessionId: r\n	}), await startSuccessor(e, o, a);\n}\nasync function handBack(e, t) {\n	let n = watchRunEnd(t.sourceRunId);\n	let r = new AbortController();\n	try {\n		if (await Promise.race([e.whenTakenOver(r.signal).then(() => `taken-back`), n.ended.then(() => `source-ended`)]) === `source-ended`) return;\n	} finally {\n		n.stop(), r.abort();\n	}\n	await sendSessionHandover({\n		attemptKey: t.attemptKey,\n		payloads: e.drain(),\n		sessionId: t.sessionId\n	});\n}\nasync function startSuccessor(e, t, n) {\n	let { sessionId: r } = e;\n	let { checkpoint: i, serializedContext: a } = n;\n	return {\n		inbox: t,\n		session: {\n			anchor: {\n				kind: `successor`,\n				notify: (e) => signalSessionAnchorStep({\n					result: e,\n					sessionId: r,\n					token: sessionAnchorToken(r)\n				})\n			},\n			admittedDeliveryKeys: i.admittedDeliveryKeys,\n			caller: e.delivery?.caller,\n			capabilities: i.capabilities,\n			compactFirst: n.importedTurnCount !== void 0 && i.history.length > 0,\n			deploymentId: e.ownerDeploymentId,\n			history: i.history,\n			retireIdleTasks: n.importedTurnCount === void 0 && e.reason !== `compaction`,\n			start: e.delivery === void 0 ? storedProjection(i.sessionState.snapshot.session.state).view.session.status === `new` ? { kind: `first-message` } : { kind: `parked` } : {\n				input: e.delivery,\n				kind: `turn`\n			},\n			retention: i.retention,\n			serializedContext: a,\n			sessionId: r,\n			sessionState: i.sessionState,\n			sessionTimeoutControl: createSessionTimeoutControl({\n				deadline: e.reason === `prewarm` ? e.sessionTimeoutDeadline : void 0,\n				sessionId: r,\n				timeoutMs: i.sessionTimeoutMs\n			}),\n			sessionTimeoutMs: i.sessionTimeoutMs,\n			sessionWritable: e.sessionWritable\n		}\n	};\n}\nworkflowEntry.workflowId = `workflow//eve//workflowEntry`;\nworkflowEntry.workflowId = \"workflow//eve//workflowEntry\";\nglobalThis.__private_workflows.set(\"workflow//eve//workflowEntry\", workflowEntry);\nasync function sessionTimeoutWorkflow(e) {\n	await sleep$2(e.deadline), await signalSessionTimeoutStep({\n		ownerRunId: e.ownerRunId,\n		token: e.token\n	});\n}\nsessionTimeoutWorkflow.workflowId = `workflow//eve//sessionTimeoutWorkflow`;\nsessionTimeoutWorkflow.workflowId = \"workflow//eve//sessionTimeoutWorkflow\";\nglobalThis.__private_workflows.set(\"workflow//eve//sessionTimeoutWorkflow\", sessionTimeoutWorkflow);\nasync function runAgentRouterTask(e, t) {\n	let n = await chooseTarget(e.message, descriptions(t), t.abortSignal);\n	let { reply: r, status: i } = await (await t.agent(n).send(e.message, { signal: t.abortSignal })).result();\n	if (i === `failed`) throw Error(`Agent \"${n}\" failed to handle the task.`);\n	if (i === `cancelled`) throw Error(`Agent \"${n}\" was cancelled before completing.`);\n	return r ?? null;\n}\nvar chooseTarget = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//chooseTarget\");\nfunction descriptions(e) {\n	return Object.fromEntries(Object.entries(e.agents).flatMap(([e, t]) => {\n		let n = t.description.trim();\n		return n.length === 0 ? [] : [[e, n]];\n	}));\n}\nrunAgentRouterTask.workflowId = `workflow//eve@1.11.0//runAgentRouterTask`;\nrunAgentRouterTask.workflowId = \"workflow//eve@1.11.0//runAgentRouterTask\";\nglobalThis.__private_workflows.set(\"workflow//eve@1.11.0//runAgentRouterTask\", runAgentRouterTask);\nfunction stubToolPath(e, t) {\n	return e?.agentPath === void 0 ? t : `${e.agentPath}/${t}`;\n}\nfunction findStubTarget(e, t) {\n	if (e !== void 0) return t = stubToolPath(e, t), e.rules.some((e) => e.tool === t) ? {\n		scope: e,\n		tool: t\n	} : void 0;\n}\nfunction stubCallId(e, t, n) {\n	return `${e}:${t}:${n}`;\n}\nvar ToolOutputSerializationError = class extends TypeError {\n	toolCallId;\n	toolName;\n	constructor(e) {\n		super(formatToolOutputSerializationMessage(e)), this.name = `ToolOutputSerializationError`, this.toolCallId = e.toolCallId, this.toolName = e.toolName, e.cause !== void 0 && (this.cause = e.cause);\n	}\n};\nfunction formatToolOutputSerializationMessage(e) {\n	return `${e.toolCallId === void 0 ? `Tool \"${e.toolName}\"` : `Tool \"${e.toolName}\" call \"${e.toolCallId}\"`} ${e.boundary === `execute` ? `returned a non-JSON-serializable result` : e.boundary === `toModelOutput` ? `returned a non-JSON-serializable model output` : `produced a non-JSON-serializable action result`}.${e.cause instanceof Error && e.cause.message.length > 0 ? ` ${e.cause.message}` : ``}`;\n}\nfunction withToolOutputSerializationError(e, t) {\n	try {\n		return t();\n	} catch (t) {\n		throw t instanceof ToolOutputSerializationError ? t : new ToolOutputSerializationError({\n			boundary: e.boundary,\n			cause: t,\n			toolCallId: e.toolCallId,\n			toolName: e.toolName\n		});\n	}\n}\nconst WORKFLOW_SHIM_SYMBOL = Symbol.for(`eve.in-process-workflow-shim`);\nfunction getInProcessWorkflowShim() {\n	return globalThis[WORKFLOW_SHIM_SYMBOL];\n}\nfunction activeInProcessWorkflowShim() {\n	let e = getInProcessWorkflowShim();\n	return e?.hasHost() ? e : void 0;\n}\nfunction toolStubOutput(e) {\n	if (e.throw !== void 0) {\n		let t = Error(e.throw.message);\n		throw t.name = e.throw.name ?? `Error`, t;\n	}\n	return e.response;\n}\nfunction serializeOutputSchema(e) {\n	return e == null ? e : emitJsonSchema(e, `output`);\n}\nfunction emitJsonSchema(e, t) {\n	let n = getStandardSchemaProperties(e);\n	if (n === void 0) return withoutSchemaVersion(parseJsonObject(e));\n	let r = readJsonSchemaEmitter(n, t);\n	if (r === void 0) throw Error(describeMissingEmitter(n));\n	return withoutSchemaVersion(parseJsonObject(r({ target: `draft-07` })));\n}\nfunction readJsonSchemaEmitter(e, t) {\n	let n = e.jsonSchema;\n	if (typeof n != `object` || !n) return;\n	let r = n[t];\n	return typeof r == `function` ? r : void 0;\n}\nfunction getStandardSchemaProperties(e) {\n	if (typeof e != `function` && (typeof e != `object` || !e) || !(`~standard` in e)) return;\n	let t = e[`~standard`];\n	return typeof t == `object` && t ? t : void 0;\n}\nfunction describeMissingEmitter(e) {\n	let t = typeof e.vendor == `string` ? e.vendor : `unknown`;\n	return t === `zod` ? `Zod 3 cannot emit an output JSON Schema. Upgrade to Zod 4 or provide a plain JSON Schema object.` : `Standard Schema vendor \"${t}\" does not support JSON Schema conversion. Provide a Standard Schema implementation with JSON Schema conversion or a plain JSON Schema object.`;\n}\nfunction withoutSchemaVersion(e) {\n	let { $schema: t, ...n } = e;\n	return n;\n}\nfunction normalizeAgentMessage(e) {\n	if (typeof e == `string`) {\n		if (e.trim() === ``) throw TypeError(`ctx.agent().send() requires a non-empty message.`);\n		return e;\n	}\n	if (!Array.isArray(e) || e.length === 0 || e.length > 64) throw TypeError(`ctx.agent().send() requires text or between 1 and 64 text/file parts.`);\n	let t = e.map((e) => {\n		if (e.type === `text` && typeof e.text == `string`) return {\n			type: `text`,\n			text: e.text\n		};\n		let invalidFile = () => TypeError(`ctx.agent().send() file parts require an HTTP(S) URL, not inline bytes or base64.`);\n		if (e.type !== `file` || typeof e.data != `string` && !(e.data instanceof URL)) throw invalidFile();\n		let t;\n		try {\n			t = new URL(String(e.data));\n		} catch {\n			throw invalidFile();\n		}\n		if (t.protocol !== `http:` && t.protocol !== `https:`) throw invalidFile();\n		let n = {\n			type: `file`,\n			data: t.href,\n			mediaType: e.mediaType\n		};\n		return e.filename !== void 0 && (n.filename = e.filename), n;\n	});\n	if (!t.some((e) => e.type === `file` || e.text.trim() !== ``)) throw TypeError(`ctx.agent().send() requires a non-empty message.`);\n	return t;\n}\nfunction normalizeRequestedOutputSchema(e) {\n	return isJsonObjectValue(e) && Object.keys(e).length > 0 ? e : void 0;\n}\nasync function forwardAgentSessionRequest(e) {\n	let { from: t, remote: n } = e;\n	let r = n === void 0 ? e.request : remoteRequest(e.request, e.sessionKey);\n	let i = r.route === void 0 ? void 0 : {\n		...r.route,\n		...r.route.childSessionInbox?.sessionId !== r.childSessionId && { childSessionInbox: void 0 },\n		...n !== void 0 && { remote: n }\n	};\n	await e.owner.send({\n		from: t,\n		kind: `request`,\n		replyTo: e.replyTo,\n		request: {\n			event: i === void 0 ? r : {\n				...r,\n				route: i\n			},\n			kind: `relay`\n		}\n	});\n}\nfunction remoteRequest(e, t) {\n	return {\n		...e,\n		events: e.events.map((n) => {\n			let r = remoteInteractionId(t, n.data.interactionId);\n			switch (n.type) {\n				case `interaction.opened`: {\n					let t = {\n						sessionId: e.childSessionId,\n						...n.data.origin,\n						interactionId: n.data.interactionId\n					};\n					let i = n.data.request.signIn;\n					if (i === void 0) return {\n						...n,\n						data: {\n							...n.data,\n							interactionId: r,\n							origin: t\n						}\n					};\n					let { grant: a, waitsOn: o, ...s } = i;\n					let c = {\n						...n.data.request,\n						signIn: s\n					};\n					return {\n						...n,\n						data: {\n							...n.data,\n							interactionId: r,\n							origin: t,\n							request: c\n						}\n					};\n				}\n				case `interaction.settled`: return {\n					...n,\n					data: {\n						...n.data,\n						interactionId: r\n					}\n				};\n				case `response.admitted`: return {\n					...n,\n					data: {\n						...n.data,\n						interactionId: r\n					}\n				};\n				case `response.settled`: return {\n					...n,\n					data: {\n						...n.data,\n						interactionId: r\n					}\n				};\n			}\n		})\n	};\n}\nfunction remoteInteractionId(e, t) {\n	return `${e}/${t}`;\n}\nfunction createAgentSessions(e, t) {\n	let n = [];\n	let r = [];\n	let i = 0;\n	return {\n		open: (a, o = {}) => {\n			if (typeof a != `string` || a.trim() === ``) throw TypeError(`ctx.agent() requires a non-empty agent name.`);\n			let s = `${e.from.runId}:${String(i)}`;\n			i += 1;\n			let c = new RunAgentSession({\n				key: s,\n				name: a,\n				options: o,\n				run: e,\n				sessions: n,\n				usage: t\n			});\n			return r.push(c), c;\n		},\n		close: async () => {\n			await Promise.all(r.map((e) => e.disposeHooks())), n.length !== 0 && await e.host.agentSessions.end({ sessions: n });\n		}\n	};\n}\nvar RunAgentSession = class {\n	#e;\n	#t;\n	#n;\n	#r;\n	#i;\n	#a;\n	#o;\n	#s;\n	#c = [];\n	#l = Promise.resolve();\n	#u = !1;\n	#d = Promise.resolve();\n	#f;\n	#p;\n	#m = 0;\n	#h = new Set();\n	constructor(e) {\n		this.#e = e.key, this.#t = e.name, this.#n = e.options, this.#r = e.run, this.#i = e.sessions, this.#a = e.usage;\n	}\n	async send(e, t = {}) {\n		e = normalizeAgentMessage(e);\n		let n = normalizeRequestedOutputSchema(serializeOutputSchema(t.outputSchema));\n		let r = {\n			context: this.#r.agentContext,\n			from: this.#r.from\n		};\n		let i = this.#r.auth;\n		this.#u ||= r.context.remoteAgents?.includes(this.#t) ?? !0;\n		let a = !this.#u && this.#c.length === 0;\n		let o = a ? String(this.#m++) : void 0;\n		let s = this.#u ? await this.#g() : a ? this.#f ??= this.#r.host.createHook() : this.#r.host.createHook();\n		let c = this.#_(s, n !== void 0, o, {\n			callId: r.from.callId,\n			principal: principalOf(i.current)\n		});\n		let l = {\n			auth: i,\n			callId: r.from.callId,\n			message: e,\n			outputSchema: n,\n			...o !== void 0 && { replyId: o },\n			replyTo: s.token\n		};\n		let u = this.#l.then(() => this.#C(l, r, c));\n		this.#l = u.catch(() => void 0);\n		try {\n			await u;\n		} catch (e) {\n			let t = this.#c.indexOf(c);\n			throw t >= 0 && this.#c.splice(t, 1), c.reusable ? (this.#f === c.hook && (this.#f = void 0, this.#p = void 0), await releaseHook(c.hook)) : this.#h.delete(c.hook) && await releaseHook(c.hook), e;\n		}\n		return t.signal !== void 0 && this.#T(c, t.signal), { result: () => c.ended.then(unwrapTurnEnd) };\n	}\n	async disposeHooks() {\n		let e = [...this.#h];\n		this.#h.clear(), this.#f !== void 0 && (e.push(this.#f), this.#f = void 0, this.#p = void 0), await Promise.all(e.map(releaseHook));\n	}\n	#g() {\n		let e = this.#d.then(() => this.#r.host.createRemoteReplyHook());\n		return this.#d = e.catch(() => void 0), e;\n	}\n	#_(e, t, n, r) {\n		let settle = () => {};\n		let i = new Promise((e) => {\n			settle = e;\n		});\n		let a = n !== void 0;\n		let o = {\n			ended: i,\n			expectsData: t,\n			hook: e,\n			principal: r.principal,\n			reusable: a,\n			settle,\n			turnCallId: r.callId\n		};\n		return this.#c.push(o), n === void 0 ? (this.#h.add(e), this.#x(e, t).then((e) => this.#S(o, e))) : (this.#p ??= e[Symbol.asyncIterator](), this.#y(e, this.#p, t, n).then((e) => this.#S(o, e))), o;\n	}\n	#v(e) {\n		this.#f === e && (this.#f = void 0, this.#p = void 0), releaseHook(e);\n	}\n	async #y(e, t, n, r) {\n		try {\n			for (;;) {\n				let i = await t.next();\n				if (i.done) return this.#v(e), {\n					error: Error(`Agent \"${this.#t}\" stopped reporting before its turn ended.`),\n					kind: `failed`\n				};\n				let a = i.value;\n				if (a.kind !== `runtime-action-result`) {\n					await this.#b(e.token, a);\n					continue;\n				}\n				let o = a.results.find((e) => e.kind === `subagent-result`);\n				if (o !== void 0) {\n					if (o.origin === `child` && o.replyId !== r) continue;\n					return o.origin === `child` && this.#a.record(o.outcome.usageDelta), {\n						kind: `ended`,\n						result: toAgentMessageResult(o, n)\n					};\n				}\n			}\n		} catch (t) {\n			return this.#v(e), {\n				error: t,\n				kind: `failed`\n			};\n		}\n	}\n	async #b(e, t) {\n		await forwardAgentSessionRequest({\n			from: this.#r.from,\n			owner: this.#r.owner,\n			replyTo: e,\n			request: t,\n			sessionKey: this.#e,\n			remote: this.#o === void 0 ? void 0 : await this.#o.then(({ address: e }) => e.kind === `remote` ? {\n				forwardPrincipal: e.forwardPrincipal,\n				name: e.name,\n				resolverId: e.resolverId,\n				url: e.url,\n				sessionId: e.sessionId,\n				...e.earlierProtocol !== void 0 && { earlierProtocol: e.earlierProtocol },\n				...e.dynamicBinding !== void 0 && { dynamicBinding: parseJsonValue(JSON.parse(JSON.stringify(e.dynamicBinding))) }\n			} : void 0)\n		});\n	}\n	async #x(e, t) {\n		try {\n			for await (let n of e) {\n				if (n.kind !== `runtime-action-result`) {\n					await this.#b(e.token, n);\n					continue;\n				}\n				let r = n.results.find((e) => e.kind === `subagent-result`);\n				if (r !== void 0) return r.origin === `child` && this.#a.record(r.outcome.usageDelta), {\n					kind: `ended`,\n					result: toAgentMessageResult(r, t)\n				};\n			}\n			return {\n				error: Error(`Agent \"${this.#t}\" stopped reporting before its turn ended.`),\n				kind: `failed`\n			};\n		} catch (e) {\n			return {\n				error: e,\n				kind: `failed`\n			};\n		}\n	}\n	#S(e, t) {\n		let n = this.#c.indexOf(e);\n		if (!(n < 0)) for (let r of this.#c.splice(0, n + 1)) r.settle(t), r.reusable ? r !== e && this.#v(r.hook) : this.#h.delete(r.hook) && releaseHook(r.hook);\n	}\n	async #C(e, t, n) {\n		let { from: r } = t;\n		let i = this.#c.indexOf(n);\n		let a = i > 0 ? this.#c[i - 1] : void 0;\n		n.turnCallId = a !== void 0 && a.principal === n.principal ? a.turnCallId : r.callId;\n		let o;\n		if (this.#o === void 0) {\n			let n = this.#w(e, t);\n			this.#o = n.then(({ opened: e }) => e), this.#o.catch(() => void 0), {receipt: o} = await n;\n		} else {\n			let r = await this.#o;\n			if (o = await this.#r.host.agentSessions.send({\n				...e,\n				...r,\n				context: {\n					...r.context,\n					schedule: t.context.schedule\n				},\n				callId: n.turnCallId\n			}), o.sessionId !== r.address.sessionId) {\n				let e = {\n					...r,\n					address: {\n						...r.address,\n						sessionId: o.sessionId\n					}\n				};\n				this.#i.push(e), this.#o = Promise.resolve(e), await this.#r.owner.send({\n					context: r.context,\n					from: this.#s,\n					kind: `agent-started`,\n					session: e.address\n				});\n			}\n		}\n		o.deliveryId !== void 0 && await this.#r.owner.send({\n			deliveryId: o.deliveryId,\n			from: r,\n			kind: `agent-sent`,\n			sessionId: o.sessionId\n		});\n	}\n	async #w(e, { context: t, from: n }) {\n		this.#s = n;\n		let r;\n		try {\n			let { address: i, deliveryId: a } = await this.#r.host.agentSessions.open({\n				...e,\n				context: t,\n				key: this.#e,\n				model: this.#n.model,\n				name: this.#t,\n				...this.#n.reasoning !== void 0 && { reasoning: this.#n.reasoning },\n				toolName: n.toolName\n			});\n			return r = {\n				address: i,\n				context: t,\n				key: this.#e\n			}, this.#i.push(r), await this.#r.owner.send({\n				context: t,\n				from: n,\n				kind: `agent-started`,\n				session: i\n			}), {\n				opened: r,\n				receipt: {\n					deliveryId: a,\n					sessionId: i.sessionId\n				}\n			};\n		} catch (e) {\n			throw this.#o = void 0, this.#s = void 0, r !== void 0 && await this.#r.host.agentSessions.stopLate(r).catch(() => void 0), e;\n		}\n	}\n	#T(e, t) {\n		let cancel = () => {\n			this.#c.includes(e) && this.#o !== void 0 && this.#o.then((e) => this.#r.host.agentSessions.cancelTurn(e)).catch(() => {});\n		};\n		t.aborted ? cancel() : t.addEventListener(`abort`, cancel, { once: !0 });\n	}\n};\nasync function releaseHook(e) {\n	try {\n		await e.dispose();\n	} catch {}\n}\nfunction unwrapTurnEnd(e) {\n	if (e.kind === `failed`) throw e.error;\n	return e.result;\n}\nconst NO_REPLY = {\n	data: void 0,\n	reply: void 0\n};\nfunction failedTurn(e, t = !1) {\n	return {\n		...NO_REPLY,\n		sessionEnded: t,\n		error: { message: toErrorMessage(e) },\n		status: `failed`\n	};\n}\nfunction toAgentMessageResult(e, t) {\n	if (e.origin !== `child`) return failedTurn(e.output);\n	let { outcome: n } = e;\n	switch (n.result.kind) {\n		case `failed`: return failedTurn(n.result.error, n.kind === `terminal`);\n		case `cancelled`: return {\n			...NO_REPLY,\n			sessionEnded: n.kind === `terminal`,\n			status: `cancelled`\n		};\n		case `succeeded`: {\n			let { output: e } = n.result;\n			let r = {\n				status: `completed`,\n				sessionEnded: n.kind === `terminal`\n			};\n			return t ? {\n				data: e,\n				reply: void 0,\n				...r\n			} : {\n				data: void 0,\n				reply: typeof e == `string` ? e : void 0,\n				...r\n			};\n		}\n	}\n}\nfunction createRunUsageTally(e) {\n	let t;\n	return {\n		record(n) {\n			t = t === void 0 ? n : addTokenUsage(t, n), e?.();\n		},\n		total: () => t\n	};\n}\nconst WORKFLOW_REGISTRY_GLOBAL = `__private_workflows`;\nfunction readRegisteredWorkflow(e) {\n	return globalThis[WORKFLOW_REGISTRY_GLOBAL]?.get(e);\n}\nconst INTERRUPTED_OUTPUT = { interrupted: !0 };\nvar WorkflowCallSignals = class {\n	body = new AbortController();\n	run = new AbortController();\n	asks;\n	constructor(e) {\n		this.asks = e;\n	}\n	get abortSignal() {\n		return this.body.signal;\n	}\n	get runSignal() {\n		return this.run.signal;\n	}\n	get interrupted() {\n		return this.body.signal.aborted && !this.run.signal.aborted;\n	}\n	get unwinding() {\n		return this.run.signal.aborted;\n	}\n	apply(e) {\n		switch (e.kind) {\n			case `cancel`:\n			case `end`:\n				this.asks.cancelAll(), this.run.abort(new WorkflowToolRunCancelledError(e.reason)), this.body.abort(this.run.signal.reason);\n				return;\n			case `interrupt`:\n				this.body.abort(new WorkflowToolRunInterruptedError());\n				return;\n			case `call`: return;\n		}\n	}\n};\nfunction startCallBody(e) {\n	let t = createWorkflowBodyRef(e);\n	let n = new WorkflowToolRunAsks(t.runId);\n	let r = new WorkflowCallSignals(n);\n	let i = {\n		agentContext: e.agentContext,\n		asks: n,\n		auth: e.session.auth,\n		control: e.hookToken,\n		from: t,\n		host: e.host,\n		owner: e.owner\n	};\n	let a = createRunUsageTally();\n	let o = createAgentSessions(i, a);\n	let s = createCallContext(e, r, o.open);\n	return attachWorkflowToolRunContext(s, i), {\n		asks: n,\n		close: async () => {\n			await o.close();\n		},\n		control: r,\n		outcome: executeCallBody(e, s, r, t, activeInProcessWorkflowShim()?.runBody),\n		usage: a\n	};\n}\nasync function executeCallBody(e, t, n, r, i) {\n	try {\n		let n = findStubTarget(e.agentContext.toolStubs, e.toolName);\n		if (n !== void 0) {\n			let t = await callToolStub(e.host.toolStubs, n.scope, {\n				callId: stubCallId(e.session.id, e.session.turn.id, e.callId),\n				tool: n.tool,\n				input: e.input\n			});\n			if (t.kind === `error`) throw Error(t.error);\n			if (t.kind === `stub`) return {\n				output: toolStubOutput(t.outcome),\n				status: `completed`\n			};\n		}\n		let a = resolveWorkflowEntryPoint(e);\n		let executeEntry = async () => {\n			let n = a(e.executeInput ?? e.input, t);\n			if (!isAsyncIterable(n)) return await n;\n			let i = n[Symbol.asyncIterator]();\n			let o;\n			let s = await i.next();\n			for (; s.done !== !0;) o = s.value, await e.owner.send({\n				from: r,\n				kind: `report`,\n				update: s.value\n			}), s = await i.next();\n			return s.value ?? o;\n		};\n		return {\n			output: toWorkflowOutput(e, i === void 0 ? await executeEntry() : await i(t, executeEntry)),\n			status: `completed`\n		};\n	} catch (e) {\n		return n.interrupted ? {\n			output: INTERRUPTED_OUTPUT,\n			status: `completed`\n		} : toFailedOutcome(e, n.runSignal);\n	}\n}\nfunction toWorkflowOutput(e, t) {\n	return withToolOutputSerializationError({\n		boundary: `execute`,\n		toolCallId: e.callId,\n		toolName: e.toolName\n	}, () => parseJsonValue(t ?? null));\n}\nfunction toFailedOutcome(e, t) {\n	if (t.aborted) {\n		let { reason: e } = t;\n		return {\n			reason: e instanceof Error ? e.message : String(e ?? ``),\n			status: `cancelled`\n		};\n	}\n	return {\n		error: normalizeSerializableError(e),\n		status: `failed`\n	};\n}\nfunction createWorkflowBodyRef(e) {\n	let t = {\n		callId: e.callId,\n		input: e.input,\n		runId: e.runId,\n		sequence: e.session.turn.sequence,\n		stepIndex: e.stepIndex,\n		toolName: e.toolName,\n		turnId: e.session.turn.id\n	};\n	return e.entry.entryPoint === `execute` ? t : {\n		...t,\n		taskId: e.entry.taskId\n	};\n}\nfunction resolveWorkflowEntryPoint(e) {\n	let t = e.host.resolveWorkflow?.(e.workflowId) ?? readRegisteredWorkflow(e.workflowId);\n	if (typeof t != `function`) throw Error(`Tool \"${e.toolName}\" is not registered as a workflow in this deployment (${e.workflowId}). The tool was renamed or removed after this run started.`);\n	return t;\n}\nfunction createSharedContext(e, t, n) {\n	let unavailable = (t, n) => {\n		throw Error(`ctx.${t} is not available inside a workflow tool; ${n}. Tool \"${e.toolName}\" runs as a durable workflow body, which only replays deterministic code.`);\n	};\n	return {\n		agent: t,\n		ask: n,\n		getSandbox: () => unavailable(`getSandbox()`, `pass ctx directly to a \"use step\" helper to open the session's sandbox`),\n		getToken: () => unavailable(`getToken()`, `pass ctx directly to a \"use step\" helper to resolve credentials`),\n		requireAuth: () => unavailable(`requireAuth()`, `pass ctx directly to a \"use step\" helper to request authorization`),\n		to: () => unavailable(`to()`, `pass ctx directly to a \"use step\" helper to send to a channel`),\n		emitData: () => unavailable(`emitData()`, `call sessions.emitData(ctx.session.id, ...) from a \"use step\" helper`),\n		channel: workflowToolChannel(e.agentContext),\n		toolName: e.toolName\n	};\n}\nfunction workflowToolChannel(e) {\n	let t = e.channelMetadata;\n	return {\n		continuationToken: e.continuationToken,\n		kind: normalizeInstrumentationChannelKind(t?.kind),\n		metadata: t?.metadata ?? {}\n	};\n}\nfunction createAgentsView(e) {\n	return Object.freeze(Object.fromEntries(Object.entries(e.agents).map(([e, t]) => [e, Object.freeze({ ...t })])));\n}\nfunction createCallContext(e, t, n) {\n	let r = {\n		...createSharedContext(e, n, (e, t) => ask(r, e, t)),\n		abortSignal: t.abortSignal,\n		agents: createAgentsView(e.agentContext),\n		callId: e.callId,\n		session: e.session\n	};\n	return r;\n}\nfunction isAsyncIterable(e) {\n	return typeof e == `object` && !!e && typeof e[Symbol.asyncIterator] == `function`;\n}\nvar WorkflowToolRunCancelledError = class extends Error {\n	constructor(e) {\n		super(e), this.name = `WorkflowToolRunCancelledError`;\n	}\n};\nvar WorkflowToolRunInterruptedError = class extends Error {\n	constructor() {\n		super(`A new message arrived while the turn waited on this call.`), this.name = `WorkflowToolRunInterruptedError`;\n	}\n};\nfunction createBlockingWorkflow(e, t) {\n	let n = t.createHook(e.hookToken);\n	let r;\n	let handleMessage = (n) => t.resumeHook(e.owner.inbox, n, { ifPresent: n.kind === `outcome` && n.result.status === `cancelled` });\n	return {\n		commands: createChannelReader(`control`, n),\n		register() {\n			return r ??= n.claim(), r;\n		},\n		handleMessage,\n		relay(n) {\n			if (n.length === 1) return handleMessage(n[0]);\n			let r = {\n				kind: `workflow-batch`,\n				messages: n\n			};\n			return t.resumeHook(e.owner.inbox, r);\n		}\n	};\n}\nconst agentToolServeWorkflowReference = { workflowId: `workflow//eve//agentToolServeWorkflow` };\nfunction readWorkflowFunctionId(e) {\n	if (typeof e != `function`) return;\n	let t = Reflect.get(e, `workflowId`);\n	return typeof t == `string` && t.length > 0 ? t : void 0;\n}\nasync function agentToolServeWorkflow(e, t) {\n	return await serveAgentTool(e, t);\n}\nasync function serveAgentTool(e, t) {\n	let n = t.agent(t.toolName);\n	return await serveAgentLoop(await e(), e, t, (e) => sendToAgent(n, e));\n}\nasync function agentModelsServeWorkflow(e, t) {\n	let n = await e();\n	let r = n.input.model;\n	let i = n.input.reasoning;\n	let a = r === void 0 && i === void 0 ? void 0 : {\n		...r !== void 0 && { model: r },\n		...i !== void 0 && { reasoning: i }\n	};\n	let o = t.agent(`agent`, a);\n	return await serveAgentLoop(n, e, t, (e) => {\n		if (e.input.model !== void 0 && e.input.model !== r) throw Error(`An agent task keeps the model it started with. This task has ended; start a new task to use another model.`);\n		if (e.input.reasoning !== void 0 && e.input.reasoning !== i) throw Error(`An agent task keeps the reasoning effort it started with. This task has ended; start a new task to use another reasoning effort.`);\n		return sendToAgent(o, e);\n	});\n}\nasync function serveAgentLoop(e, t, n, r) {\n	let i = r(e);\n	let a = t();\n	for (;;) {\n		let e = await Promise.race([i.result.then((e) => ({\n			kind: `result`,\n			result: e\n		})), a.then((e) => ({\n			call: e,\n			kind: `call`\n		}))]);\n		if (e.kind === `call`) i.signal.aborted && await i.result.catch(() => void 0), i = r(e.call), a = t();\n		else {\n			if (!i.signal.aborted) {\n				let o = turnReply(e.result, n.toolName);\n				let s = t();\n				if (s !== a) {\n					i = r(await a), a = s;\n					continue;\n				}\n				n.reply(o);\n			}\n			i = r(await a), a = t();\n		}\n	}\n}\nfunction turnReply(e, t) {\n	switch (e.status) {\n		case `completed`: return e.reply ?? ``;\n		case `failed`: throw Error(`The agent's turn failed: ${e.error.message}\\nThis task has ended; to retry, call ${t} without taskId.`);\n		case `cancelled`: throw Error(`The agent's turn was cancelled before it finished, so it has no result.\\nThis task has ended; to retry, call ${t} without taskId.`);\n	}\n}\nfunction sendToAgent(e, t) {\n	return {\n		result: e.send(t.input.message, { signal: t.abortSignal }).then((e) => e.result()),\n		signal: t.abortSignal\n	};\n}\nagentToolServeWorkflow.workflowId = `workflow//eve//agentToolServeWorkflow`, agentModelsServeWorkflow.workflowId = `workflow//eve@1.11.0//agentModelsServeWorkflow`;\nagentToolServeWorkflow.workflowId = \"workflow//eve//agentToolServeWorkflow\";\nglobalThis.__private_workflows.set(\"workflow//eve//agentToolServeWorkflow\", agentToolServeWorkflow);\nagentModelsServeWorkflow.workflowId = \"workflow//eve@1.11.0//agentModelsServeWorkflow\";\nglobalThis.__private_workflows.set(\"workflow//eve@1.11.0//agentModelsServeWorkflow\", agentModelsServeWorkflow);\nconst FALLBACK_AGENT_MODELS_SERVE_WORKFLOW_ID = `workflow//eve//agentModelsServeWorkflow`;\nfunction usesInWorkflowAbort(e) {\n	return e === agentToolServeWorkflowReference.workflowId || e === (readWorkflowFunctionId(agentModelsServeWorkflow) ?? FALLBACK_AGENT_MODELS_SERVE_WORKFLOW_ID);\n}\nvar InWorkflowAbortSignal = class {\n	aborted = !1;\n	onabort = null;\n	reason = void 0;\n	listeners = new Map();\n	get signal() {\n		return this;\n	}\n	addEventListener(e, t) {\n		if (e !== `abort` || t === null) return;\n		let n = typeof t == `function` ? () => t.call(this, { type: `abort` }) : () => t.handleEvent({ type: `abort` });\n		this.aborted ? n() : this.listeners.set(t, n);\n	}\n	removeEventListener(e, t) {\n		e === `abort` && t !== null && this.listeners.delete(t);\n	}\n	dispatchEvent() {\n		return !0;\n	}\n	throwIfAborted() {\n		if (this.aborted) throw this.reason;\n	}\n	abort(e) {\n		if (this.aborted) return;\n		this.aborted = !0, this.reason = e, this.onabort?.call(this, { type: `abort` });\n		let t = Array.from(this.listeners.values());\n		this.listeners.clear();\n		for (let e of t) e();\n	}\n};\nvar WorkflowServeCalls = class {\n	asks;\n	run;\n	first;\n	runRef;\n	runSession;\n	owner;\n	usage = createRunUsageTally(() => this.sendUncarriedUsage());\n	carriedUsage;\n	toolName;\n	inWorkflowAbort;\n	seenCallIds;\n	firstReceived = !1;\n	arrived = [];\n	waiting;\n	latest;\n	pendingReceive;\n	stretch;\n	unwindingCancel = !1;\n	endedBy;\n	replies = Promise.resolve();\n	constructor(e) {\n		this.runRef = createWorkflowBodyRef(e), this.asks = new WorkflowToolRunAsks(this.runRef.runId), this.runSession = e.session, this.owner = e.owner, this.toolName = e.toolName, this.inWorkflowAbort = usesInWorkflowAbort(e.workflowId), this.run = this.inWorkflowAbort ? new InWorkflowAbortSignal() : new AbortController(), this.seenCallIds = new Set([e.callId]), this.first = this.serve({\n			agentContext: e.agentContext,\n			auth: e.session.auth,\n			callId: this.runRef.callId,\n			executeInput: e.executeInput,\n			input: this.runRef.input,\n			sequence: this.runRef.sequence,\n			stepIndex: this.runRef.stepIndex,\n			turnId: this.runRef.turnId\n		}), this.waiting = [this.first], this.latest = this.first;\n	}\n	get runSignal() {\n		return this.run.signal;\n	}\n	get unwinding() {\n		return this.run.signal.aborted || this.unwindingCancel;\n	}\n	get currentSignal() {\n		return this.stretch?.signal ?? this.runSignal;\n	}\n	get current() {\n		return this.latest;\n	}\n	apply(e) {\n		switch (e.kind) {\n			case `call`:\n				this.accept(e.call);\n				return;\n			case `cancel`:\n				this.cancel(new WorkflowToolRunCancelledError(e.reason));\n				return;\n			case `end`:\n				this.end(new WorkflowToolRunCancelledError(e.reason));\n				return;\n			case `interrupt`: return;\n		}\n	}\n	receive() {\n		if (!this.firstReceived) return this.firstReceived = !0, Promise.resolve(this.first.call);\n		if (this.unwindingCancel = !1, this.pendingReceive !== void 0) return this.pendingReceive.promise;\n		if (this.endedBy !== void 0) return Promise.reject(this.endedBy);\n		let e = this.arrived.shift();\n		return e === void 0 ? (this.pendingReceive = createPendingReceive(), this.pendingReceive.promise) : (this.take(e), Promise.resolve(e.call));\n	}\n	reply(e) {\n		let t = this.waiting;\n		if (t.length === 0) return;\n		this.waiting = [], this.arrived.length === 0 && (this.stretch = void 0), this.asks.withdrawAll();\n		let n = this.replies;\n		this.replies = n.then(() => this.deliverReply(t, e));\n	}\n	assertWaiting() {\n		if (!(this.waiting.length > 0)) throw Error(`ctx.ask() needs a call waiting for a result, but tool \"${this.toolName}\" already replied to every call it received.`);\n	}\n	async flush() {\n		await this.asks.flush(), await this.replies;\n	}\n	sendUncarriedUsage() {\n		if (this.waiting.length > 0 || this.endedBy !== void 0) return;\n		let { from: e } = this.latest;\n		this.replies = this.replies.then(async () => {\n			let t = this.usage.total();\n			t === void 0 || sameTokenUsage(t, this.carriedUsage) || (this.carriedUsage = t, await this.owner.send({\n				from: e,\n				kind: `usage`,\n				usage: t\n			}));\n		});\n	}\n	accept(e) {\n		if (this.endedBy !== void 0 || this.seenCallIds.has(e.callId)) return;\n		this.seenCallIds.add(e.callId);\n		let t = this.serve(e);\n		let n = this.pendingReceive;\n		n === void 0 ? this.arrived.push(t) : (this.pendingReceive = void 0, this.take(t), n.resolve(t.call));\n	}\n	take(e) {\n		this.waiting.push(e), this.latest = e;\n	}\n	cancel(e) {\n		this.pendingReceive === void 0 && (this.unwindingCancel = !0), this.stretch?.abort(e), this.stretch = void 0, this.waiting = [], this.arrived = [];\n	}\n	end(e) {\n		this.asks.cancelAll(), this.endedBy = e, this.run.abort(e), this.stretch?.abort(e);\n		let t = this.pendingReceive;\n		this.pendingReceive = void 0, t?.reject(e);\n	}\n	serve(e) {\n		return this.stretch ??= this.inWorkflowAbort ? new InWorkflowAbortSignal() : new AbortController(), {\n			agentContext: e.agentContext,\n			agents: createAgentsView(e.agentContext),\n			call: {\n				abortSignal: this.stretch.signal,\n				callId: e.callId,\n				input: e.executeInput ?? e.input\n			},\n			from: {\n				...this.runRef,\n				callId: e.callId,\n				input: e.input,\n				sequence: e.sequence,\n				stepIndex: e.stepIndex,\n				turnId: e.turnId\n			},\n			session: {\n				...this.runSession,\n				auth: e.auth,\n				turn: {\n					id: e.turnId,\n					sequence: e.sequence\n				}\n			}\n		};\n	}\n	async deliverReply(e, t) {\n		let n = e.at(-1);\n		if (n === void 0) return;\n		let r = e.map((e) => e.from.callId);\n		let i = this.usage.total();\n		this.carriedUsage = i, await this.owner.send({\n			callIds: r,\n			from: n.from,\n			kind: `reply`,\n			output: t,\n			...i !== void 0 && { usage: i }\n		});\n	}\n};\nfunction startServeBody(e) {\n	let t = new WorkflowServeCalls(e);\n	let n = {\n		get agentContext() {\n			return t.current.agentContext;\n		},\n		asks: t.asks,\n		get auth() {\n			return t.current.session.auth;\n		},\n		control: e.hookToken,\n		get from() {\n			return t.current.from;\n		},\n		host: e.host,\n		owner: e.owner\n	};\n	let r = createAgentSessions(n, t.usage);\n	let i = createServeContext(e, t, r.open);\n	return attachWorkflowToolRunContext(i, n), {\n		asks: t.asks,\n		close: r.close,\n		control: t,\n		outcome: executeServeBody(e, t, i),\n		usage: t.usage\n	};\n}\nasync function executeServeBody(e, t, n) {\n	let r;\n	try {\n		let i = findStubTarget(e.agentContext.toolStubs, e.toolName);\n		let receive = () => t.receive();\n		r = {\n			output: toWorkflowOutput(e, i === void 0 ? await resolveWorkflowEntryPoint(e)(receive, n) : await serveStub(e.host.toolStubs, i.scope, i.tool, receive, n)),\n			status: `completed`\n		};\n	} catch (e) {\n		r = toFailedOutcome(e, t.runSignal);\n	}\n	return await t.flush(), r;\n}\nfunction createServeContext(e, t, n) {\n	let r = {\n		...createSharedContext(e, n, (e, n) => (t.assertWaiting(), ask(r, e, n))),\n		get abortSignal() {\n			return t.currentSignal;\n		},\n		get agents() {\n			return t.current.agents;\n		},\n		get callId() {\n			return t.current.from.callId;\n		},\n		get session() {\n			return t.current.session;\n		},\n		reply: (n) => t.reply(toWorkflowOutput({\n			callId: r.callId,\n			toolName: e.toolName\n		}, n))\n	};\n	return r;\n}\nfunction createPendingReceive() {\n	let e;\n	let t;\n	return {\n		promise: new Promise((n, r) => {\n			e = n, t = r;\n		}),\n		reject: t,\n		resolve: e\n	};\n}\nasync function serveStub(e, t, n, r, i) {\n	for (;;) {\n		let a = await r();\n		if (a.abortSignal.aborted) continue;\n		let o = await callToolStub(e, t, {\n			callId: stubCallId(i.session.id, i.session.turn.id, a.callId),\n			input: a.input,\n			tool: n,\n			persistent: !0\n		});\n		if (o.kind !== `stub`) throw Error(o.kind === `error` ? o.error : `Persistent stub configuration changed.`);\n		i.reply(toolStubOutput(o.outcome));\n	}\n}\nasync function runWorkflowToolRun(e, t) {\n	let n = {\n		...e,\n		runId: t.runId()\n	};\n	let r = createBlockingWorkflow(e, t);\n	let i = openWorkflowToolRunOwnerInbox();\n	let a = e.entry.entryPoint !== `execute`;\n	if (a && !await r.register()) {\n		await reportTaskStarted(n, t);\n		return;\n	}\n	let o = startWorkflowBody({\n		...n,\n		host: t,\n		owner: i.owner\n	});\n	let s = a ? reportTaskStarted(n, t) : void 0;\n	let c = o.control.runSignal;\n	let l = createChannelReader(`body`, awaitBodyOutcome(o.outcome));\n	let u = !0;\n	let d = 0;\n	let f;\n	let p;\n	let m;\n	try {\n		for (await s;;) {\n			if (o.control.unwinding && (p ??= t.sleep(3e4).then(() => `cancel`)), f !== void 0 && d >= i.owner.sent && r.commands.landed.length === 0 && r.commands.failure === void 0) {\n				m = f;\n				break;\n			}\n			let e;\n			try {\n				let t = [];\n				u && t.push(r.commands), t.push(i.reader), f === void 0 && t.push(l), e = await raceChannelReads(t, p);\n			} catch (e) {\n				if (r.commands.failure !== void 0) throw e;\n				m = {\n					status: `failed`,\n					error: normalizeSerializableError(e)\n				};\n				break;\n			}\n			if (e === `cancel`) {\n				if (!o.control.unwinding) {\n					p = void 0;\n					continue;\n				}\n				c.aborted || o.control.apply({\n					kind: `end`,\n					reason: `The task was cancelled and its serve body didn't return to receive() within 30 seconds.`\n				});\n				break;\n			}\n			if (e.next.done) {\n				if (e.channel === `control`) {\n					u = !1;\n					continue;\n				}\n				m = {\n					status: `failed`,\n					error: `Workflow body ended without an outcome.`\n				};\n				break;\n			}\n			if (e.channel === `control`) {\n				o.control.unwinding || (p = void 0), applyControlMessage(o, e.next.value);\n				continue;\n			}\n			if (e.channel === `body`) {\n				f = e.next.value;\n				continue;\n			}\n			let n = e.next.value;\n			d += n.length, n.some(isAnsweredOnControlHook) && await r.register(), await r.relay(n);\n		}\n	} finally {\n		await o.close();\n	}\n	if (c.aborted && (m = {\n		status: `cancelled`,\n		reason: c.reason instanceof Error ? c.reason.message : String(c.reason ?? ``)\n	}), m !== void 0) {\n		let e = o.usage.total();\n		await r.handleMessage({\n			from: createWorkflowBodyRef(n),\n			kind: `outcome`,\n			result: m,\n			...e !== void 0 && { usage: e }\n		});\n	}\n}\nasync function reportTaskStarted(e, t) {\n	await t.resumeHook(e.owner.inbox, {\n		from: createWorkflowBodyRef(e),\n		kind: `started`\n	}, { ifPresent: !0 });\n}\nfunction applyControlMessage(e, t) {\n	isWorkflowToolRunControlMessage(t) && (isWorkflowToolRunAskDecision(t) ? e.asks.settle(t) : e.control.apply(t));\n}\nfunction isAnsweredOnControlHook(e) {\n	return e.kind === `withdraw` || e.kind === `request` && e.request.kind === `ask`;\n}\nfunction startWorkflowBody(e) {\n	switch (e.entry.entryPoint) {\n		case `execute`:\n		case `task`: return startCallBody(e);\n		case `serve`: return startServeBody(e);\n	}\n}\nasync function* awaitBodyOutcome(e) {\n	yield await e;\n}\nvar openAgentSessionStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//openAgentSessionStep\");\nvar sendAgentSessionMessageStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//sendAgentSessionMessageStep\");\nvar createRemoteReplyTokenStep = globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//createRemoteReplyTokenStep\");\nconst workflowRunHost = {\n	runId: () => getWorkflowMetadata().workflowRunId,\n	createHook: (e) => runHookOf(createHook(e === void 0 ? void 0 : { token: e })),\n	createRemoteReplyHook: async () => runHookOf(createHook({ token: await createRemoteReplyTokenStep() })),\n	sleep: (e) => sleep$2(e),\n	resumeHook: (e, t, n) => resumeHookStep(e, t, n),\n	agentSessions: {\n		cancelTurn: globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//cancelAgentSessionTurnStep\"),\n		end: globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//endAgentSessionsStep\"),\n		open: openAgentSessionStep,\n		send: sendAgentSessionMessageStep,\n		stopLate: globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//eve@1.11.0//stopLateAgentSessionStep\")\n	},\n	toolStubs: workflowToolStubs\n};\nfunction runHookOf(e) {\n	return {\n		token: e.token,\n		[Symbol.asyncIterator]: () => e[Symbol.asyncIterator](),\n		dispose: () => disposeHook(e),\n		claim: () => e.getConflict().then((e) => e === null, (e) => {\n			if (isHookConflictError(e)) return !1;\n			throw e;\n		})\n	};\n}\nasync function workflowToolRunWorkflow(e) {\n	await runWorkflowToolRun(e, workflowRunHost);\n}\nworkflowToolRunWorkflow.workflowId = `workflow//eve//workflowToolRunWorkflow`;\nworkflowToolRunWorkflow.workflowId = \"workflow//eve//workflowToolRunWorkflow\";\nglobalThis.__private_workflows.set(\"workflow//eve//workflowToolRunWorkflow\", workflowToolRunWorkflow);\nconst SESSION_KEY_SOURCE = {\n	kind: `session`,\n	name: `session`\n};\nfunction subscriptionHookToken(e) {\n	return `eve:subscription:${e}`;\n}\nfunction subscriptionKeyHookToken(e, t) {\n	return `eve:subscription-key:${e.kind}:${encodeURIComponent(e.name)}:${encodeURIComponent(t)}`;\n}\nfunction sourceRef(e) {\n	return {\n		kind: e.kind,\n		name: e.name\n	};\n}\nasync function subscriptionWorkflow(e) {\n	let { binding: t, serializedContext: n } = e;\n	let r = createHook({\n		token: subscriptionHookToken(t.id),\n		metadata: parseJsonObject(t)\n	});\n	try {\n		await claimHookOwnership(r);\n	} catch (e) {\n		if (!isHookConflictError(e) || typeof e.conflictingRunId != `string`) throw e;\n		await publishSubscriptionOwnerStep(e.conflictingRunId);\n		return;\n	}\n	let i = await openSubscriptionStep({\n		serializedContext: n,\n		binding: t\n	});\n	if (`error` in i) {\n		await publishOpenOutcomeStep(i), await disposeHook(r);\n		return;\n	}\n	let { opened: a } = i;\n	let o = t.source.kind === `channel`;\n	let s = {\n		binding: t,\n		source: SESSION_KEY_SOURCE,\n		key: t.sessionId\n	};\n	let c = {\n		binding: t,\n		source: sourceRef(t.source),\n		key: a.key\n	};\n	let l = o ? [s, c] : [s];\n	let u = [];\n	try {\n		for (let e of l) await joinKeyStep(e), u.push(e);\n	} catch (e) {\n		throw await publishOpenOutcomeStep({ error: toErrorMessage(e) }), await closeSubscription({\n			binding: t,\n			serializedContext: n,\n			opened: a\n		}, u), await disposeHook(r), e;\n	}\n	await publishOpenOutcomeStep(i);\n	let d = a.expiresAt === null ? void 0 : sleep$2(new Date(a.expiresAt));\n	let f = [];\n	for (;;) {\n		let e = await (d === void 0 ? r : Promise.race([r, d]));\n		if (e === void 0 || e.kind === `retire`) break;\n		fromThisSubscription(t, a, e.event) && !f.includes(e.event.id) && (f.push(e.event.id), f.length > 256 && f.shift(), await startSubscriptionDeliveryStep({\n			binding: t,\n			event: e.event\n		}));\n	}\n	await closeSubscription({\n		binding: t,\n		serializedContext: n,\n		opened: a\n	}, u);\n}\nasync function closeSubscription(e, t) {\n	for (let e of t.toReversed()) await leaveKeyStep(e);\n	let n = 5e3;\n	for (; await closeSubscriptionStep(e) === `pending`;) await sleep$2(n), n = Math.min(n * 2, 36e5);\n}\nfunction fromThisSubscription(e, t, n) {\n	return e.source.kind !== `connection` || isObject$1(n.data) && n.data.subscriptionId === t.key;\n}\nasync function subscriptionKeyWorkflow(e) {\n	let { source: t, key: n } = e;\n	let r = subscriptionKeyHookToken(t, n);\n	let i = createHook({ token: r });\n	try {\n		await claimHookOwnership(i);\n	} catch (r) {\n		if (!isHookConflictError(r) || typeof r.conflictingRunId != `string`) throw r;\n		await forwardJoinStep({\n			source: t,\n			key: n,\n			bindingId: e.first,\n			ackId: e.ackId\n		});\n		return;\n	}\n	let a = new Set([e.first]);\n	await indexKeyStep(r), await acknowledgeJoinStep(e.ackId);\n	try {\n		for (; a.size > 0;) {\n			let e = await i;\n			if (e.kind === `join`) a.add(e.bindingId), await acknowledgeJoinStep(e.ackId);\n			else if (e.kind === `leave`) a.delete(e.bindingId);\n			else if (e.kind === `retire`) await retireOwnersStep({ bindingIds: [...a] }), a.clear();\n			else for (let t of await fanOutEventStep({\n				bindingIds: [...a],\n				event: e.event\n			})) a.delete(t);\n		}\n	} finally {\n		await unindexKeyStep(r);\n	}\n	await disposeHook(i);\n}\nasync function subscriptionDeliveryWorkflow(e) {\n	await dispatchSubscriptionStep(e);\n}\nsubscriptionWorkflow.workflowId = `workflow//eve//subscriptionWorkflow`, subscriptionKeyWorkflow.workflowId = `workflow//eve//subscriptionKeyWorkflow`, subscriptionDeliveryWorkflow.workflowId = `workflow//eve//subscriptionDeliveryWorkflow`;\nsubscriptionWorkflow.workflowId = \"workflow//eve//subscriptionWorkflow\";\nglobalThis.__private_workflows.set(\"workflow//eve//subscriptionWorkflow\", subscriptionWorkflow);\nsubscriptionKeyWorkflow.workflowId = \"workflow//eve//subscriptionKeyWorkflow\";\nglobalThis.__private_workflows.set(\"workflow//eve//subscriptionKeyWorkflow\", subscriptionKeyWorkflow);\nsubscriptionDeliveryWorkflow.workflowId = \"workflow//eve//subscriptionDeliveryWorkflow\";\nglobalThis.__private_workflows.set(\"workflow//eve//subscriptionDeliveryWorkflow\", subscriptionDeliveryWorkflow);\nasync function askQuestionBody(e, t) {\n	return toAskQuestionOutput(await t.ask(toAskQuestionRequest(e)));\n}\nfunction toAskQuestionRequest(e) {\n	let t = e.options?.map((e) => ({\n		description: e.description,\n		id: e.label,\n		label: e.label\n	}));\n	return {\n		allowFreeform: !0,\n		display: t === void 0 ? `text` : `select`,\n		prompt: e.question,\n		...t !== void 0 && { options: t }\n	};\n}\nfunction toAskQuestionOutput(e) {\n	switch (e.status) {\n		case `answered`: return {\n			answer: e.optionId ?? e.text ?? ``,\n			status: `answered`\n		};\n		case `cancelled`: return { interrupted: !0 };\n		case `unavailable`: return { status: `unavailable` };\n	}\n}\nasync function executeAskQuestionTool(e, t) {\n	return await askQuestionBody(e, t);\n}\nexecuteAskQuestionTool.workflowId = `workflow//eve@1.11.0//executeAskQuestionTool`;\nexecuteAskQuestionTool.workflowId = \"workflow//eve@1.11.0//executeAskQuestionTool\";\nglobalThis.__private_workflows.set(\"workflow//eve@1.11.0//executeAskQuestionTool\", executeAskQuestionTool);\nconst sleep$1 = ((...e) => {\n	let t = activeInProcessWorkflowShim();\n	return t === void 0 ? sleep$2(...e) : t.sleep(...e);\n});\nconst sleep = sleep$1;\nasync function executeSleepTool(e, t) {\n	if (t.abortSignal.aborted) return { interrupted: !0 };\n	let n = new Promise((e) => t.abortSignal.addEventListener(`abort`, () => e(`interrupted`), { once: !0 }));\n	let r = sleep(Math.ceil(e.seconds * 1e3)).then(() => `elapsed`);\n	return await Promise.race([r, n]) === `elapsed` ? { waitedSeconds: e.seconds } : { interrupted: !0 };\n}\nexecuteSleepTool.workflowId = `workflow//eve@1.11.0//executeSleepTool`;\nexecuteSleepTool.workflowId = \"workflow//eve@1.11.0//executeSleepTool\";\nglobalThis.__private_workflows.set(\"workflow//eve@1.11.0//executeSleepTool\", executeSleepTool);\n})();\n(function () {\nconst MAX_RECORDS_PER_UNIT = 8;\nfunction hash$1(value) {\n	let result = 2166136261;\n	for (let i = 0; i < value.length; i++) {\n		result ^= value.charCodeAt(i);\n		result = Math.imul(result, 16777619);\n	}\n	return (result >>> 0).toString(16);\n}\nfunction compactValue(value, depth = 0) {\n	if (depth > 5) return \"[depth limit]\";\n	if (typeof value === \"string\") return value.slice(0, 800);\n	if (value === null || typeof value === \"number\" || typeof value === \"boolean\") return value;\n	if (Array.isArray(value)) {\n		const result = value.slice(0, 8).map((item) => compactValue(item, depth + 1));\n		if (value.length > 8) result.push(`[${value.length - 8} more items omitted]`);\n		return result;\n	}\n	if (typeof value === \"object\") {\n		const source = value;\n		const output = {};\n		let count = 0;\n		for (const [key, child] of Object.entries(source)) {\n			if ([\n				\"raw\",\n				\"patch\",\n				\"avatarUrl\",\n				\"email\",\n				\"blocks\"\n			].includes(key)) continue;\n			if (count >= 20) break;\n			output[key] = compactValue(child, depth + 1);\n			count++;\n		}\n		return output;\n	}\n	return null;\n}\nfunction compactRecord(record) {\n	return {\n		id: record.id,\n		source: record.source,\n		kind: record.kind,\n		scope: record.scope,\n		externalId: record.externalId,\n		title: record.title,\n		description: record.description?.slice(0, 2500) ?? null,\n		url: record.url,\n		author: record.author,\n		providerStatus: record.providerStatus,\n		labels: record.labels.slice(0, 20),\n		timestamps: record.timestamps,\n		lifecycle: record.lifecycle,\n		content: compactValue(record.content)\n	};\n}\nfunction recordPriority(record) {\n	switch (record.kind) {\n		case \"ticket\": return 50;\n		case \"pull_request\": return 45;\n		case \"message\": return 40;\n		case \"issue\": return 30;\n		case \"commit\": return 20;\n		default: return 0;\n	}\n}\nfunction unitPriority(records) {\n	const sources = new Set(records.map((record) => record.source));\n	const hasPR = records.some((record) => record.kind === \"pull_request\");\n	const hasTicket = records.some((record) => record.kind === \"ticket\");\n	const hasSlack = records.some((record) => record.kind === \"message\");\n	return sources.size * 100 + records.length * 5 + (hasTicket ? 15 : 0) + (hasPR ? 10 : 0) + (hasSlack ? 5 : 0);\n}\nfunction relationshipKey(relationship) {\n	return [\n		...[relationship.fromRecordId, relationship.toRecordId].sort(),\n		relationship.type,\n		relationship.method,\n		relationship.reference ?? \"\"\n	].join(\"|\");\n}\nfunction buildAnalysisUnits({ records, deterministicGroups, semanticDecisions, maxUnits = 20 }) {\n	const recordIdSet = new Set();\n	for (const record of records) {\n		if (!record.id) throw new Error(\"Evidence record is missing its ID.\");\n		if (recordIdSet.has(record.id)) throw new Error(`Duplicate evidence record ID: ${record.id}`);\n		recordIdSet.add(record.id);\n	}\n	const parent = records.map((_, index) => index);\n	const indexById = new Map(records.map((record, index) => [record.id, index]));\n	function find(index) {\n		if (parent[index] !== index) parent[index] = find(parent[index]);\n		return parent[index];\n	}\n	function union(a, b) {\n		const rootA = find(a);\n		const rootB = find(b);\n		if (rootA !== rootB) parent[rootB] = rootA;\n	}\n	for (const group of deterministicGroups) {\n		if (!Array.isArray(group.recordIds)) throw new Error(`Invalid deterministic group \"${group.id}\": recordIds must be an array.`);\n		if (!Array.isArray(group.edges)) throw new Error(`Invalid deterministic group \"${group.id}\": edges must be an array.`);\n		const indexes = group.recordIds.map((id) => indexById.get(id)).filter((index) => index !== void 0);\n		if (indexes.length < 2) continue;\n		const first = indexes[0];\n		for (const next of indexes.slice(1)) union(first, next);\n	}\n	for (const decision of semanticDecisions) {\n		if (decision.decision !== \"related\") continue;\n		if (decision.recordIds.length !== 2) continue;\n		const [first, second] = decision.recordIds;\n		const firstIndex = indexById.get(first);\n		const secondIndex = indexById.get(second);\n		if (firstIndex === void 0 || secondIndex === void 0) continue;\n		union(firstIndex, secondIndex);\n	}\n	const components = new Map();\n	records.forEach((record, index) => {\n		const root = find(index);\n		const group = components.get(root) ?? [];\n		group.push(record);\n		components.set(root, group);\n	});\n	const units = [];\n	for (const component of components.values()) {\n		const ids = new Set(component.map((record) => record.id));\n		const relationships = [];\n		const relationshipKeys = new Set();\n		function addRelationship(relationship) {\n			const key = relationshipKey(relationship);\n			if (relationshipKeys.has(key)) return;\n			relationshipKeys.add(key);\n			relationships.push(relationship);\n		}\n		for (const group of deterministicGroups) for (const edge of group.edges) {\n			if (!ids.has(edge.fromRecordId) || !ids.has(edge.toRecordId)) continue;\n			addRelationship({\n				fromRecordId: edge.fromRecordId,\n				toRecordId: edge.toRecordId,\n				type: \"deterministic\",\n				method: edge.method,\n				reference: edge.matchedReference,\n				confidence: edge.confidence\n			});\n		}\n		for (const decision of semanticDecisions) {\n			if (decision.decision === \"not_related\") continue;\n			if (decision.recordIds.length !== 2) continue;\n			const [first, second] = decision.recordIds;\n			if (decision.decision === \"uncertain\") {\n				if (!ids.has(first) && !ids.has(second)) continue;\n				addRelationship({\n					fromRecordId: first,\n					toRecordId: second,\n					type: \"uncertain\",\n					method: \"llm_semantic\",\n					reference: null,\n					confidence: decision.confidence,\n					rationale: decision.rationale\n				});\n				continue;\n			}\n			if (!ids.has(first) || !ids.has(second)) continue;\n			addRelationship({\n				fromRecordId: first,\n				toRecordId: second,\n				type: \"semantic\",\n				method: \"llm_semantic\",\n				reference: null,\n				confidence: decision.confidence,\n				rationale: decision.rationale\n			});\n		}\n		const selectedRecords = [...component].sort((a, b) => {\n			return recordPriority(b) - recordPriority(a);\n		}).slice(0, MAX_RECORDS_PER_UNIT);\n		const recordIds = component.map((record) => record.id);\n		const unit = {\n			id: `change-${hash$1([...recordIds].sort().join(\"|\"))}`,\n			recordIds,\n			evidence: selectedRecords.map(compactRecord),\n			relationships,\n			omittedRecordCount: component.length - selectedRecords.length\n		};\n		units.push({\n			unit,\n			sourceRecords: component\n		});\n	}\n	units.sort((a, b) => {\n		return unitPriority(b.sourceRecords) - unitPriority(a.sourceRecords) || a.unit.id.localeCompare(b.unit.id);\n	});\n	const safeMaxUnits = Number.isInteger(maxUnits) ? Math.max(0, maxUnits) : 20;\n	const selected = units.slice(0, safeMaxUnits);\n	const omitted = units.slice(safeMaxUnits);\n	return {\n		units: selected.map((item) => item.unit),\n		totalUnits: units.length,\n		omittedUnits: omitted.length,\n		omittedUnitIds: omitted.map((item) => item.unit.id)\n	};\n}\nfunction getEnumValues(entries) {\n	const numericValues = Object.values(entries).filter((v) => typeof v === \"number\");\n	return Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);\n}\nfunction joinValues(array, separator = \"|\") {\n	return array.map((val) => stringifyPrimitive(val)).join(separator);\n}\nfunction jsonStringifyReplacer(_, value) {\n	if (typeof value === \"bigint\") return value.toString();\n	return value;\n}\nvar Cached = class {\n	constructor(getter) {\n		this._getter = getter;\n		this._value = void 0;\n	}\n	get value() {\n		const getter = this._getter;\n		if (getter !== void 0) {\n			this._value = getter();\n			this._getter = void 0;\n		}\n		return this._value;\n	}\n};\nfunction cached(getter) {\n	return new Cached(getter);\n}\nfunction nullish(input) {\n	return input === null || input === void 0;\n}\nfunction cleanRegex(source) {\n	const start = source.startsWith(\"^\") ? 1 : 0;\n	const end = source.endsWith(\"$\") ? source.length - 1 : source.length;\n	return source.slice(start, end);\n}\nfunction floatSafeRemainder(val, step) {\n	const ratio = val / step;\n	const roundedRatio = Math.round(ratio);\n	const tolerance = 4 * Number.EPSILON * Math.max(Math.abs(ratio), 1);\n	if (Math.abs(ratio - roundedRatio) < tolerance) return 0;\n	return ratio - roundedRatio;\n}\nfunction assignProp(target, prop, value) {\n	Object.defineProperty(target, prop, {\n		value,\n		writable: true,\n		enumerable: true,\n		configurable: true\n	});\n}\nfunction rawShape(def) {\n	const desc = Object.getOwnPropertyDescriptor(def, \"shape\");\n	return desc?.get ? desc.get.raw : desc?.value;\n}\nfunction sourceShape(schema) {\n	return rawShape(schema._zod.def) ?? schema._zod.def.shape;\n}\nfunction deferProp(target, key, getter) {\n	Object.defineProperty(target, key, {\n		get() {\n			const value = getter();\n			assignProp(this, key, value);\n			return value;\n		},\n		enumerable: true,\n		configurable: true\n	});\n}\nfunction putProp(target, key, value) {\n	if (key in target) assignProp(target, key, value);\n	else target[key] = value;\n}\nfunction mirrorShape(target, source, keys, wrap) {\n	const raw = sourceShape(source);\n	for (const key of keys) {\n		const desc = Object.getOwnPropertyDescriptor(raw, key);\n		if (!desc.enumerable) continue;\n		if (desc.get) deferProp(target, key, () => {\n			const value = source._zod.def.shape[key];\n			return wrap ? wrap(value, key) : value;\n		});\n		else putProp(target, key, wrap ? wrap(desc.value, key) : desc.value);\n	}\n}\nfunction mirrorProps(target, source) {\n	for (const key of Reflect.ownKeys(source)) {\n		const desc = Object.getOwnPropertyDescriptor(source, key);\n		if (!desc.enumerable) continue;\n		if (desc.get) deferProp(target, key, () => source[key]);\n		else putProp(target, key, desc.value);\n	}\n}\nfunction mergeDefs(...defs) {\n	const mergedDescriptors = {};\n	for (const def of defs) {\n		const descriptors = Object.getOwnPropertyDescriptors(def);\n		Object.assign(mergedDescriptors, descriptors);\n	}\n	return Object.defineProperties({}, mergedDescriptors);\n}\nfunction esc(str) {\n	return JSON.stringify(str);\n}\nfunction slugify(input) {\n	return input.toLowerCase().trim().replace(/[^\\w\\s-]/g, \"\").replace(/[\\s_-]+/g, \"-\").replace(/^-+|-+$/g, \"\");\n}\nconst captureStackTrace = \"captureStackTrace\" in Error ? Error.captureStackTrace : (..._args) => {};\nfunction isObject(data) {\n	return typeof data === \"object\" && data !== null && !Array.isArray(data);\n}\nconst allowsEval = cached(() => {\n	if (globalConfig.jitless) return false;\n	if (typeof navigator !== \"undefined\" && navigator?.userAgent?.includes(\"Cloudflare\")) return false;\n	try {\n		new Function(\"\");\n		return true;\n	} catch (_) {\n		return false;\n	}\n});\nfunction isPlainObject(o) {\n	if (isObject(o) === false) return false;\n	const ctor = o.constructor;\n	if (ctor === void 0) return true;\n	if (typeof ctor !== \"function\") return true;\n	const prot = ctor.prototype;\n	if (isObject(prot) === false) return false;\n	if (Object.prototype.hasOwnProperty.call(prot, \"isPrototypeOf\") === false) return false;\n	return true;\n}\nfunction shallowClone(o) {\n	if (isPlainObject(o)) return { ...o };\n	if (Array.isArray(o)) return [...o];\n	if (o instanceof Map) return new Map(o);\n	if (o instanceof Set) return new Set(o);\n	return o;\n}\nconst propertyKeyTypes = new Set([\n	\"string\",\n	\"number\",\n	\"symbol\"\n]);\nfunction escapeRegex(str) {\n	return str.replace(/[.*+?^${}()|[\\]\\\\]/g, \"\\\\$&\");\n}\nfunction clone(inst, def, params) {\n	const cl = new inst._zod.constr(def ?? inst._zod.def);\n	if (!def || params?.parent) cl._zod.parent = inst;\n	return cl;\n}\nfunction normalizeParams(_params) {\n	const params = _params;\n	if (!params) return {};\n	if (typeof params === \"string\") return { error: () => params };\n	if (params?.message !== void 0) {\n		if (params?.error !== void 0) throw new Error(\"Cannot specify both `message` and `error` params\");\n		params.error = params.message;\n	}\n	delete params.message;\n	if (typeof params.error === \"string\") return {\n		...params,\n		error: () => params.error\n	};\n	return params;\n}\nfunction stringifyPrimitive(value) {\n	if (typeof value === \"bigint\") return value.toString() + \"n\";\n	if (typeof value === \"string\") return `\"${value}\"`;\n	return `${value}`;\n}\nfunction optionalKeys(shape) {\n	return Object.keys(shape).filter((k) => {\n		return shape[k]._zod.optin !== void 0 && shape[k]._zod.optout === \"optional\";\n	});\n}\nconst NUMBER_FORMAT_RANGES = (() => ({\n	safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],\n	int32: [-2147483648, 2147483647],\n	uint32: [0, 4294967295],\n	float32: [-34028234663852886e22, 34028234663852886e22],\n	float64: [-Number.MAX_VALUE, Number.MAX_VALUE]\n}))();\nconst BIGINT_FORMAT_RANGES = {\n	int64: [BigInt(\"-9223372036854775808\"), BigInt(\"9223372036854775807\")],\n	uint64: [BigInt(0), BigInt(\"18446744073709551615\")]\n};\nfunction pick(schema, mask) {\n	const currDef = schema._zod.def;\n	const checks = currDef.checks;\n	if (checks && checks.length > 0) throw new Error(\".pick() cannot be used on object schemas containing refinements\");\n	const newShape = {};\n	mirrorShape(newShape, schema, maskedKeys(schema, mask));\n	return clone(schema, mergeDefs(currDef, {\n		shape: newShape,\n		checks: []\n	}));\n}\nfunction maskedKeys(schema, mask) {\n	const raw = sourceShape(schema);\n	const keys = [];\n	for (const key of Reflect.ownKeys(mask)) {\n		if (!Object.getOwnPropertyDescriptor(raw, key)?.enumerable) throw new Error(`Unrecognized key: \"${String(key)}\"`);\n		if (mask[key]) keys.push(key);\n	}\n	return keys;\n}\nfunction omit(schema, mask) {\n	const currDef = schema._zod.def;\n	const checks = currDef.checks;\n	if (checks && checks.length > 0) throw new Error(\".omit() cannot be used on object schemas containing refinements\");\n	const omitted = new Set(maskedKeys(schema, mask));\n	const newShape = {};\n	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)).filter((key) => !omitted.has(key)));\n	return clone(schema, mergeDefs(currDef, {\n		shape: newShape,\n		checks: []\n	}));\n}\nfunction extend(schema, shape) {\n	if (!isPlainObject(shape)) throw new Error(\"Invalid input to extend: expected a plain object\");\n	const checks = schema._zod.def.checks;\n	if (checks && checks.length > 0) {\n		const existingShape = sourceShape(schema);\n		for (const key of Reflect.ownKeys(shape)) if (Object.getOwnPropertyDescriptor(existingShape, key) !== void 0) throw new Error(\"Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.\");\n	}\n	return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));\n}\nfunction extended(schema, shape) {\n	const newShape = {};\n	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)));\n	mirrorProps(newShape, shape);\n	return newShape;\n}\nfunction safeExtend(schema, shape) {\n	if (!isPlainObject(shape)) throw new Error(\"Invalid input to safeExtend: expected a plain object\");\n	return clone(schema, mergeDefs(schema._zod.def, { shape: extended(schema, shape) }));\n}\nfunction merge(a, b) {\n	if (!b?._zod?.def) throw new Error(\"Invalid input to merge: expected an object schema. To merge a plain shape, use `.extend()`.\");\n	if (a._zod.def.checks?.length) throw new Error(\".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.\");\n	const newShape = {};\n	mirrorShape(newShape, a, Reflect.ownKeys(sourceShape(a)));\n	mirrorShape(newShape, b, Reflect.ownKeys(sourceShape(b)));\n	return clone(a, mergeDefs(a._zod.def, {\n		shape: newShape,\n		get catchall() {\n			return b._zod.def.catchall;\n		},\n		checks: b._zod.def.checks ?? []\n	}));\n}\nfunction partial(Class, schema, mask, name = \"partial\") {\n	const checks = schema._zod.def.checks;\n	if (checks && checks.length > 0) throw new Error(`.${name}() cannot be used on object schemas containing refinements`);\n	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;\n	const newShape = {};\n	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), Class && ((value, key) => selected && !selected.has(key) ? value : new Class({\n		type: \"optional\",\n		innerType: value\n	})));\n	return clone(schema, mergeDefs(schema._zod.def, {\n		shape: newShape,\n		checks: []\n	}));\n}\nfunction required(Class, schema, mask) {\n	const selected = mask ? new Set(maskedKeys(schema, mask)) : void 0;\n	const newShape = {};\n	mirrorShape(newShape, schema, Reflect.ownKeys(sourceShape(schema)), (value, key) => selected && !selected.has(key) ? value : new Class({\n		type: \"nonoptional\",\n		innerType: value\n	}));\n	return clone(schema, mergeDefs(schema._zod.def, { shape: newShape }));\n}\nfunction aborted(x, startIndex = 0) {\n	if (x.aborted === true) return true;\n	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue !== true) return true;\n	return false;\n}\nfunction explicitlyAborted(x, startIndex = 0) {\n	if (x.aborted === true) return true;\n	for (let i = startIndex; i < x.issues.length; i++) if (x.issues[i]?.continue === false) return true;\n	return false;\n}\nfunction prefixIssues(path, issues) {\n	return issues.map((iss) => {\n		var _a;\n		(_a = iss).path ?? (_a.path = []);\n		iss.path.unshift(path);\n		return iss;\n	});\n}\nfunction unwrapMessage(message) {\n	return typeof message === \"string\" ? message : message?.message;\n}\nfunction sizeCaps(defChecks) {\n	const caps = [];\n	for (const ch of defChecks ?? []) {\n		const d = ch._zod.def;\n		if (!/_(length|size)$|_equals$/.test(d.check)) break;\n		const max = d.maximum ?? d.length ?? d.size;\n		if (max >= 0) caps.push([max, ch]);\n	}\n	return caps;\n}\nfunction attachSchema(issues, start, inst) {\n	var _a;\n	for (let i = start; i < issues.length; i++) (_a = issues[i]).schema ?? (_a.schema = inst);\n}\nfunction finalizeIssue(iss, ctx, config) {\n	var _a;\n	const traits = iss.inst?._zod?.traits;\n	if (traits?.has(\"$ZodType\")) {\n		if (traits.has(\"$ZodCheck\")) (_a = iss).schema ?? (_a.schema = iss.inst);\n		else iss.schema = iss.inst;\n	}\n	const schemaError = iss.schema !== iss.inst ? iss.schema?._zod.def?.error : void 0;\n	const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(schemaError?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? \"Invalid input\";\n	const full = {};\n	for (const k of Object.keys(iss)) {\n		if (k === \"inst\" || k === \"schema\" || k === \"continue\" || k === \"input\" || k === \"__proto__\") continue;\n		full[k] = iss[k];\n	}\n	full.path ?? (full.path = []);\n	full.message = message;\n	if (ctx?.reportInput) full.input = iss.input;\n	return full;\n}\nconst highSurrogate = /[\\uD800-\\uDBFF]/;\nfunction codePointLength(str) {\n	const units = str.length;\n	if (!highSurrogate.test(str)) return units;\n	let count = units;\n	for (let i = 0; i < units - 1; i++) if ((str.charCodeAt(i) & 64512) === 55296 && (str.charCodeAt(i + 1) & 64512) === 56320) {\n		count--;\n		i++;\n	}\n	return count;\n}\nfunction getLengthableOrigin(input) {\n	if (Array.isArray(input)) return \"array\";\n	if (typeof input === \"string\") return \"string\";\n	return \"unknown\";\n}\nfunction parsedType(data) {\n	const t = typeof data;\n	switch (t) {\n		case \"number\": return Number.isNaN(data) ? \"nan\" : \"number\";\n		case \"object\": {\n			if (data === null) return \"null\";\n			if (Array.isArray(data)) return \"array\";\n			const obj = data;\n			if (obj && Object.getPrototypeOf(obj) !== Object.prototype && \"constructor\" in obj && obj.constructor) return obj.constructor.name;\n		}\n	}\n	return t;\n}\nfunction issue(...args) {\n	const [iss, input, inst] = args;\n	if (typeof iss === \"string\") return {\n		message: iss,\n		code: \"custom\",\n		input,\n		inst\n	};\n	return { ...iss };\n}\nfunction members(proto, table) {\n	for (const key in table) {\n		const desc = Object.getOwnPropertyDescriptor(table, key);\n		if (desc.get) Object.defineProperty(proto, key, {\n			...desc,\n			enumerable: false\n		});\n		else defineBound(proto, key, desc.value);\n	}\n}\nfunction own(inst, key, value, enumerable = true) {\n	Object.defineProperty(inst, key, {\n		configurable: true,\n		writable: true,\n		enumerable,\n		value\n	});\n	return value;\n}\nfunction hide(inst, key, value) {\n	return own(inst, key, value, false);\n}\nfunction derived(computes, table) {\n	for (const key in computes) {\n		const compute = computes[key];\n		Object.defineProperty(table, key, {\n			configurable: true,\n			enumerable: true,\n			get() {\n				return own(this, key, compute(this));\n			},\n			set(value) {\n				own(this, key, value);\n			}\n		});\n	}\n	return table;\n}\nfunction defineBound(proto, key, fn) {\n	Object.defineProperty(proto, key, {\n		configurable: true,\n		get() {\n			return this == null ? fn : own(this, key, fn.bind(this));\n		},\n		set(value) {\n			own(this, key, value);\n		}\n	});\n}\nfunction claim(inst, sentinel) {\n	const proto = Object.getPrototypeOf(inst);\n	return sentinel in proto ? void 0 : proto;\n}\nlet installing;\nlet broke = false;\nconst breaker = {\n	configurable: true,\n	get() {\n		broke = true;\n	}\n};\nfunction defineLazyInternal(inst, key, compute) {\n	const proto = Object.getPrototypeOf(inst._zod);\n	if (key in proto && installing !== inst._zod) {\n		installing = void 0;\n		return;\n	}\n	installing = inst._zod;\n	Object.defineProperty(proto, key, {\n		configurable: true,\n		get() {\n			Object.defineProperty(this, key, breaker);\n			const outer = broke;\n			broke = false;\n			try {\n				const value = compute(this);\n				if (broke) delete this[key];\n				else Object.defineProperty(this, key, {\n					configurable: true,\n					writable: true,\n					value\n				});\n				broke = broke || outer;\n				return value;\n			} catch (err) {\n				delete this[key];\n				broke = broke || outer;\n				throw err;\n			}\n		},\n		set(value) {\n			Object.defineProperty(this, key, {\n				configurable: true,\n				writable: true,\n				value\n			});\n		}\n	});\n}\nfunction installLazyProp(inst, key, make, enumerable) {\n	const proto = claim(inst, key);\n	if (!proto) return;\n	Object.defineProperty(proto, key, {\n		configurable: true,\n		get() {\n			const desc = {\n				configurable: true,\n				writable: true,\n				enumerable,\n				value: void 0\n			};\n			Object.defineProperty(this, key, desc);\n			desc.value = make(this);\n			Object.defineProperty(this, key, desc);\n			return desc.value;\n		},\n		set(value) {\n			Object.defineProperty(this, key, {\n				configurable: true,\n				writable: true,\n				enumerable,\n				value\n			});\n		}\n	});\n}\nconst CONSTANT_CATCH = \"~constantCatch\";\nfunction constantCatch(value) {\n	const fn = () => value;\n	fn[CONSTANT_CATCH] = true;\n	return fn;\n}\nvar _a$1;\nconst _zodDesc = {\n	value: void 0,\n	enumerable: false\n};\nlet _E = \"captureStackTrace\" in Error ? Error : null;\nfunction newError(Definition) {\n	const E = _E;\n	if (E) {\n		const saved = E.stackTraceLimit;\n		if (typeof saved === \"number\") {\n			try {\n				E.stackTraceLimit = 0;\n			} catch {\n				_E = null;\n				return new Definition();\n			}\n			try {\n				return new Definition();\n			} finally {\n				E.stackTraceLimit = saved;\n			}\n		}\n	}\n	return new Definition();\n}\nfunction $constructor(name, initializer, proto, params) {\n	const zodProto = {};\n	function Internals(def) {\n		this.def = def;\n		this.constr = _;\n		this.traits = new Set();\n	}\n	Internals.prototype = zodProto;\n	const protoMembers = proto;\n	const initialized = protoMembers && new WeakSet();\n	function init(inst, def) {\n		if (!inst._zod) {\n			_zodDesc.value = new Internals(def);\n			try {\n				Object.defineProperty(inst, \"_zod\", _zodDesc);\n			} finally {\n				_zodDesc.value = void 0;\n			}\n		} else if (inst._zod.traits.has(name)) return;\n		inst._zod.traits.add(name);\n		initializer(inst, def);\n		if (initialized) {\n			const own = Object.getPrototypeOf(inst);\n			const ctorProto = inst._zod.constr.prototype;\n			let up = own;\n			while (up && up !== ctorProto) up = Object.getPrototypeOf(up);\n			const target = up ?? own;\n			if (!initialized.has(target)) {\n				initialized.add(target);\n				members(target, protoMembers);\n			}\n		}\n		const proto = _.prototype;\n		for (const k in proto) {\n			if (!Object.prototype.hasOwnProperty.call(proto, k)) continue;\n			if (!(k in inst)) inst[k] = proto[k].bind(inst);\n		}\n	}\n	const Parent = params?.Parent ?? Object;\n	class Definition extends Parent {}\n	Object.defineProperty(Definition, \"name\", { value: name });\n	function _(def) {\n		const inst = params?.Parent ? newError(Definition) : this;\n		init(inst, def);\n		const deferred = inst._zod.deferred;\n		if (deferred) {\n			for (const fn of deferred) fn();\n			inst._zod.deferred = void 0;\n		}\n		const pp = globalThis.__zod_globalConfig?.postProcessor;\n		if (pp) pp(inst);\n		return inst;\n	}\n	Object.defineProperty(_, \"init\", { value: init });\n	Object.defineProperty(_, Symbol.hasInstance, { value: (inst) => {\n		if (params?.Parent && inst instanceof params.Parent) return true;\n		return inst?._zod?.traits?.has(name);\n	} });\n	Object.defineProperty(_, \"name\", { value: name });\n	return _;\n}\nvar $ZodAsyncError = class extends Error {\n	constructor() {\n		super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);\n	}\n};\nvar $ZodEncodeError = class extends Error {\n	constructor(name) {\n		super(`Encountered unidirectional transform during encode: ${name}`);\n		this.name = \"ZodEncodeError\";\n	}\n};\n(_a$1 = globalThis).__zod_globalConfig ?? (_a$1.__zod_globalConfig = {});\nconst globalConfig = globalThis.__zod_globalConfig;\nfunction config(newConfig) {\n	if (newConfig) Object.assign(globalConfig, newConfig);\n	return globalConfig;\n}\nfunction _getMessage() {\n	const internals = this._zod;\n	internals.message ?? (internals.message = JSON.stringify(internals.def, jsonStringifyReplacer, 2));\n	return internals.message;\n}\nfunction _setMessage(value) {\n	this._zod.message = value;\n}\nconst _messageDesc = {\n	get: _getMessage,\n	set: _setMessage,\n	enumerable: true,\n	configurable: true\n};\nconst _issuesDesc = {\n	value: void 0,\n	enumerable: false\n};\nconst _installedToString = new WeakSet([Object.prototype, Error.prototype]);\nconst initializer$1 = (inst, def) => {\n	inst.name = \"$ZodError\";\n	_issuesDesc.value = def;\n	Object.defineProperty(inst, \"issues\", _issuesDesc);\n	_issuesDesc.value = void 0;\n	Object.defineProperty(inst, \"message\", _messageDesc);\n	const proto = Object.getPrototypeOf(inst);\n	if (!_installedToString.has(proto)) {\n		_installedToString.add(proto);\n		Object.defineProperty(proto, \"toString\", {\n			configurable: true,\n			enumerable: false,\n			get() {\n				const value = () => this.message;\n				Object.defineProperty(this, \"toString\", {\n					value,\n					configurable: true,\n					writable: true\n				});\n				return value;\n			},\n			set(value) {\n				Object.defineProperty(this, \"toString\", {\n					value,\n					configurable: true,\n					writable: true\n				});\n			}\n		});\n	}\n};\nconst $ZodError = $constructor(\"$ZodError\", initializer$1);\nfunction node(obj, key, make) {\n	if (!Object.prototype.hasOwnProperty.call(obj, key)) {\n		if (key === \"__proto__\") Object.defineProperty(obj, key, {\n			value: make(),\n			writable: true,\n			enumerable: true,\n			configurable: true\n		});\n		else obj[key] = make();\n	}\n	return obj[key];\n}\nfunction flattenError(error, mapper = (issue) => issue.message) {\n	const fieldErrors = {};\n	const formErrors = [];\n	for (const sub of error.issues) if (sub.path.length > 0) node(fieldErrors, sub.path[0], () => []).push(mapper(sub));\n	else formErrors.push(mapper(sub));\n	return {\n		formErrors,\n		fieldErrors\n	};\n}\nfunction formatError(error, mapper = (issue) => issue.message) {\n	const fieldErrors = { _errors: [] };\n	const processError = (error, path = []) => {\n		for (const issue of error.issues) if (issue.code === \"invalid_union\" && issue.errors.length) issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));\n		else if (issue.code === \"invalid_key\") processError({ issues: issue.issues }, [...path, ...issue.path]);\n		else if (issue.code === \"invalid_element\") processError({ issues: issue.issues }, [...path, ...issue.path]);\n		else {\n			const fullpath = [...path, ...issue.path];\n			if (fullpath.length === 0) fieldErrors._errors.push(mapper(issue));\n			else {\n				let curr = fieldErrors;\n				let i = 0;\n				while (i < fullpath.length) {\n					const el = fullpath[i];\n					const terminal = i === fullpath.length - 1;\n					if (el === \"_errors\") {\n						if (terminal) curr._errors.push(mapper(issue));\n						i++;\n						continue;\n					}\n					if (!Object.prototype.hasOwnProperty.call(curr, el)) Object.defineProperty(curr, el, {\n						value: { _errors: [] },\n						enumerable: true,\n						writable: true,\n						configurable: true\n					});\n					const node = curr[el];\n					if (terminal) node._errors.push(mapper(issue));\n					curr = node;\n					i++;\n				}\n			}\n		}\n	};\n	processError(error);\n	return fieldErrors;\n}\nfunction finalizeParams(callee, params) {\n	return {\n		callee: params?.callee ?? callee,\n		Err: params?.Err\n	};\n}\nconst _parse = (_Err) => {\n	const fn = (schema, value, _ctx, _params) => {\n		const ctx = _ctx ? {\n			..._ctx,\n			async: false\n		} : { async: false };\n		const result = schema._zod.run({\n			value,\n			issues: []\n		}, ctx);\n		if (result instanceof Promise) throw new $ZodAsyncError();\n		if (result.issues.length) {\n			const e = new ((_params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));\n			captureStackTrace(e, _params?.callee ?? fn);\n			throw e;\n		}\n		return result.value;\n	};\n	return fn;\n};\nconst _parseAsync = (_Err) => {\n	const fn = async (schema, value, _ctx, params) => {\n		const ctx = _ctx ? {\n			..._ctx,\n			async: true\n		} : { async: true };\n		let result = schema._zod.run({\n			value,\n			issues: []\n		}, ctx);\n		if (result instanceof Promise) result = await result;\n		if (result.issues.length) {\n			const e = new ((params?.Err) ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));\n			captureStackTrace(e, params?.callee ?? fn);\n			throw e;\n		}\n		return result.value;\n	};\n	return fn;\n};\nconst _safeParse = (_Err) => (schema, value, _ctx) => {\n	const ctx = _ctx ? {\n		..._ctx,\n		async: false\n	} : { async: false };\n	const result = schema._zod.run({\n		value,\n		issues: []\n	}, ctx);\n	if (result instanceof Promise) throw new $ZodAsyncError();\n	return result.issues.length ? failure(_Err, result.issues, ctx) : {\n		success: true,\n		data: result.value\n	};\n};\nfunction failure(Err, issues, ctx) {\n	let error;\n	return {\n		success: false,\n		get error() {\n			if (!error) {\n				error = new Err(issues.map((iss) => finalizeIssue(iss, ctx, config())));\n				issues = void 0;\n				ctx = void 0;\n			}\n			return error;\n		},\n		set error(e) {\n			error = e;\n			issues = void 0;\n			ctx = void 0;\n		}\n	};\n}\nconst _safeParseAsync = (_Err) => async (schema, value, _ctx) => {\n	const ctx = _ctx ? {\n		..._ctx,\n		async: true\n	} : { async: true };\n	let result = schema._zod.run({\n		value,\n		issues: []\n	}, ctx);\n	if (result instanceof Promise) result = await result;\n	return result.issues.length ? failure(_Err, result.issues, ctx) : {\n		success: true,\n		data: result.value\n	};\n};\nconst COMPILE_INVALID = Symbol.for(\"zod.compile.invalid\");\nconst COMPILE_FALLBACK = Symbol.for(\"zod.compile.fallback\");\nconst validate = ((schema, value, _ctx) => {\n	const validator = schema._zod.bag.validator;\n	if (validator !== void 0) {\n		if (validator(value) !== COMPILE_INVALID) return true;\n		if (validator.definite === true && _ctx === void 0) return false;\n	}\n	return validateFallback(schema, value, _ctx);\n});\nfunction validateFallback(schema, value, _ctx) {\n	const ctx = _ctx ? {\n		..._ctx,\n		async: false,\n		abortEarly: true\n	} : {\n		async: false,\n		abortEarly: true\n	};\n	const fallbackRun = schema._zod.bag.fallbackRun;\n	let result;\n	if (fallbackRun) {\n		ctx[COMPILE_FALLBACK] = true;\n		result = fallbackRun({\n			value,\n			issues: []\n		}, ctx);\n	} else result = schema._zod.run({\n		value,\n		issues: []\n	}, ctx);\n	if (result instanceof Promise) throw new $ZodAsyncError();\n	return result.issues.length === 0;\n}\nconst validateAsync$1 = async (schema, value, _ctx) => {\n	const ctx = _ctx ? {\n		..._ctx,\n		async: true,\n		abortEarly: true\n	} : {\n		async: true,\n		abortEarly: true\n	};\n	let result = schema._zod.run({\n		value,\n		issues: []\n	}, ctx);\n	if (result instanceof Promise) result = await result;\n	return result.issues.length === 0;\n};\nconst _encode = (_Err) => {\n	const parse = _parse(_Err);\n	const fn = (schema, value, _ctx, _params) => {\n		const ctx = _ctx ? {\n			..._ctx,\n			direction: \"backward\"\n		} : { direction: \"backward\" };\n		return parse(schema, value, ctx, finalizeParams(fn, _params));\n	};\n	return fn;\n};\nconst _decode = (_Err) => {\n	const parse = _parse(_Err);\n	const fn = (schema, value, _ctx, _params) => {\n		return parse(schema, value, _ctx, finalizeParams(fn, _params));\n	};\n	return fn;\n};\nconst _encodeAsync = (_Err) => {\n	const parseAsync = _parseAsync(_Err);\n	const fn = async (schema, value, _ctx, _params) => {\n		const ctx = _ctx ? {\n			..._ctx,\n			direction: \"backward\"\n		} : { direction: \"backward\" };\n		return await parseAsync(schema, value, ctx, finalizeParams(fn, _params));\n	};\n	return fn;\n};\nconst _decodeAsync = (_Err) => {\n	const parseAsync = _parseAsync(_Err);\n	const fn = async (schema, value, _ctx, _params) => {\n		return await parseAsync(schema, value, _ctx, finalizeParams(fn, _params));\n	};\n	return fn;\n};\nconst _safeEncode = (_Err) => (schema, value, _ctx) => {\n	const ctx = _ctx ? {\n		..._ctx,\n		direction: \"backward\"\n	} : { direction: \"backward\" };\n	return _safeParse(_Err)(schema, value, ctx);\n};\nconst _safeDecode = (_Err) => (schema, value, _ctx) => {\n	return _safeParse(_Err)(schema, value, _ctx);\n};\nconst _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {\n	const ctx = _ctx ? {\n		..._ctx,\n		direction: \"backward\"\n	} : { direction: \"backward\" };\n	return _safeParseAsync(_Err)(schema, value, ctx);\n};\nconst _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {\n	return _safeParseAsync(_Err)(schema, value, _ctx);\n};\nconst cuid = /^[cC][0-9a-z]{6,}$/;\nconst cuid2 = /^[0-9a-z]+$/;\nconst ulid = /^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$/;\nconst xid = /^[0-9a-vA-V]{20}$/;\nconst ksuid = /^[A-Za-z0-9]{27}$/;\nconst nanoid = /^[a-zA-Z0-9_-]{21}$/;\nfunction nanoidOfLength(length) {\n	return new RegExp(`^[a-zA-Z0-9_-]{${length}}$`);\n}\nconst duration = /^P(?:(\\d+W)|(?!.*W)(?=\\d|T\\d)(\\d+Y)?(\\d+M)?(\\d+D)?(T(?=\\d)(\\d+H)?(\\d+M)?(\\d+([.,]\\d+)?S)?)?)$/;\nconst guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;\nconst uuid = (version) => {\n	if (!version) return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;\n	return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);\n};\nconst email = /^(?:[A-Za-z0-9_'+\\-]+\\.)*[A-Za-z0-9_'+\\-]*[A-Za-z0-9_+-]@(?:[A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$/;\nconst _emoji$1 = `^(?=[\\\\s\\\\S]*[\\\\p{Extended_Pictographic}\\\\p{Regional_Indicator}\\\\u20E3])[\\\\p{Extended_Pictographic}\\\\p{Emoji_Component}]+$`;\nfunction emoji() {\n	return new RegExp(_emoji$1, \"u\");\n}\nconst ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;\nconst ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;\nconst cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\/([0-9]|[1-2][0-9]|3[0-2])$/;\nconst cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))\\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;\nconst base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;\nconst base64url = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2,3})?$/;\nconst httpProtocol = /^https?$/;\nconst e164 = /^\\+[1-9]\\d{6,14}$/;\nconst dateSource = `(?:(?:\\\\d\\\\d[2468][048]|\\\\d\\\\d[13579][26]|\\\\d\\\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\\\d|30)|(?:02)-(?:0[1-9]|1\\\\d|2[0-8])))`;\nfunction anchor(source) {\n	return new RegExp(`^${source}$`);\n}\nconst date = anchor(dateSource);\nfunction timeSource(args) {\n	const hhmm = `(?:[01]\\\\d|2[0-3]):[0-5]\\\\d`;\n	return typeof args.precision === \"number\" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\\\d` : `${hhmm}:[0-5]\\\\d\\\\.\\\\d{${args.precision}}` : args.seconds ? `${hhmm}:[0-5]\\\\d(?:\\\\.\\\\d+)?` : `${hhmm}(?::[0-5]\\\\d(?:\\\\.\\\\d+)?)?`;\n}\nfunction time(args) {\n	return new RegExp(`^${timeSource(args)}$`);\n}\nfunction datetime(args) {\n	const opts = [\"Z\"];\n	if (args.offset) opts.push(`([+-](?:[01]\\\\d|2[0-3]):[0-5]\\\\d)`);\n	const qualified = `${timeSource({\n		precision: args.precision,\n		seconds: true\n	})}(?:${opts.join(\"|\")})`;\n	const timeRegex = args.local ? `${qualified}|${timeSource({ precision: args.precision })}` : qualified;\n	return new RegExp(`^${dateSource}T(?:${timeRegex})$`);\n}\nconst anyString = /^[\\s\\S]{0,}$/;\nconst number$1 = /^-?\\d+(?:\\.\\d+)?$/;\nconst lowercase = /^[^A-Z]*$/;\nconst uppercase = /^[^a-z]*$/;\nconst $ZodCheck = $constructor(\"$ZodCheck\", (inst, def) => {\n	var _a;\n	inst._zod ?? (inst._zod = {});\n	inst._zod.def = def;\n	(_a = inst._zod).onattach ?? (_a.onattach = []);\n});\nconst _whenHasLength = (payload) => {\n	const val = payload.value;\n	return !nullish(val) && val.length !== void 0;\n};\nconst numericOriginMap = {\n	number: \"number\",\n	bigint: \"bigint\",\n	object: \"date\"\n};\nconst $ZodCheckLessThan = $constructor(\"$ZodCheckLessThan\", (inst, def) => {\n	$ZodCheck.init(inst, def);\n	const origin = numericOriginMap[typeof def.value];\n	inst._zod.check = (payload) => {\n		if (def.inclusive ? payload.value <= def.value : payload.value < def.value) return;\n		payload.issues.push({\n			origin: numericOriginMap[typeof payload.value] ?? origin,\n			code: \"too_big\",\n			maximum: typeof def.value === \"object\" ? def.value.getTime() : def.value,\n			input: payload.value,\n			inclusive: def.inclusive,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCheckGreaterThan = $constructor(\"$ZodCheckGreaterThan\", (inst, def) => {\n	$ZodCheck.init(inst, def);\n	const origin = numericOriginMap[typeof def.value];\n	inst._zod.check = (payload) => {\n		if (def.inclusive ? payload.value >= def.value : payload.value > def.value) return;\n		payload.issues.push({\n			origin: numericOriginMap[typeof payload.value] ?? origin,\n			code: \"too_small\",\n			minimum: typeof def.value === \"object\" ? def.value.getTime() : def.value,\n			input: payload.value,\n			inclusive: def.inclusive,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCheckMultipleOf = $constructor(\"$ZodCheckMultipleOf\", (inst, def) => {\n	$ZodCheck.init(inst, def);\n	inst._zod.check = (payload) => {\n		if (typeof payload.value !== typeof def.value) throw new Error(\"Cannot mix number and bigint in multiple_of check.\");\n		if (typeof payload.value === \"bigint\" ? def.value !== BigInt(0) && payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0) return;\n		payload.issues.push({\n			origin: typeof payload.value,\n			code: \"not_multiple_of\",\n			divisor: def.value,\n			input: payload.value,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCheckNumberFormat = $constructor(\"$ZodCheckNumberFormat\", (inst, def) => {\n	$ZodCheck.init(inst, def);\n	def.format = def.format || \"float64\";\n	const isInt = def.format?.includes(\"int\");\n	const origin = isInt ? \"int\" : \"number\";\n	const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];\n	inst._zod.check = (payload) => {\n		const input = payload.value;\n		if (isInt) {\n			if (!Number.isInteger(input)) {\n				payload.issues.push({\n					expected: origin,\n					format: def.format,\n					code: \"invalid_type\",\n					continue: false,\n					input,\n					inst\n				});\n				return;\n			}\n			if (!Number.isSafeInteger(input)) {\n				if (input > 0) payload.issues.push({\n					input,\n					code: \"too_big\",\n					maximum: Number.MAX_SAFE_INTEGER,\n					note: \"Integers must be within the safe integer range.\",\n					inst,\n					origin,\n					inclusive: true,\n					continue: !def.abort\n				});\n				else payload.issues.push({\n					input,\n					code: \"too_small\",\n					minimum: Number.MIN_SAFE_INTEGER,\n					note: \"Integers must be within the safe integer range.\",\n					inst,\n					origin,\n					inclusive: true,\n					continue: !def.abort\n				});\n				return;\n			}\n		}\n		if (input < minimum) payload.issues.push({\n			origin: \"number\",\n			input,\n			code: \"too_small\",\n			minimum,\n			inclusive: true,\n			inst,\n			continue: !def.abort\n		});\n		if (input > maximum) payload.issues.push({\n			origin: \"number\",\n			input,\n			code: \"too_big\",\n			maximum,\n			inclusive: true,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCheckMaxLength = $constructor(\"$ZodCheckMaxLength\", (inst, def) => {\n	var _a;\n	$ZodCheck.init(inst, def);\n	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);\n	inst._zod.check = (payload) => {\n		const input = payload.value;\n		const units = input.length;\n		if ((typeof input === \"string\" && units > def.maximum ? codePointLength(input) : units) <= def.maximum) return;\n		const origin = getLengthableOrigin(input);\n		payload.issues.push({\n			origin,\n			code: \"too_big\",\n			maximum: def.maximum,\n			inclusive: true,\n			input,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCheckMinLength = $constructor(\"$ZodCheckMinLength\", (inst, def) => {\n	var _a;\n	$ZodCheck.init(inst, def);\n	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);\n	inst._zod.check = (payload) => {\n		const input = payload.value;\n		const units = input.length;\n		if ((typeof input === \"string\" && units >= def.minimum && units < def.minimum * 2 ? codePointLength(input) : units) >= def.minimum) return;\n		const origin = getLengthableOrigin(input);\n		payload.issues.push({\n			origin,\n			code: \"too_small\",\n			minimum: def.minimum,\n			inclusive: true,\n			input,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCheckLengthEquals = $constructor(\"$ZodCheckLengthEquals\", (inst, def) => {\n	var _a;\n	$ZodCheck.init(inst, def);\n	(_a = inst._zod.def).when ?? (_a.when = _whenHasLength);\n	inst._zod.check = (payload) => {\n		const input = payload.value;\n		const units = input.length;\n		const length = typeof input === \"string\" && units >= def.length && units <= def.length * 2 ? codePointLength(input) : units;\n		if (length === def.length) return;\n		const origin = getLengthableOrigin(input);\n		const tooBig = length > def.length;\n		payload.issues.push({\n			origin,\n			...tooBig ? {\n				code: \"too_big\",\n				maximum: def.length\n			} : {\n				code: \"too_small\",\n				minimum: def.length\n			},\n			inclusive: true,\n			exact: true,\n			input: payload.value,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCheckStringFormat = $constructor(\"$ZodCheckStringFormat\", (inst, def) => {\n	var _a, _b;\n	$ZodCheck.init(inst, def);\n	if (def.pattern) (_a = inst._zod).check ?? (_a.check = (payload) => {\n		def.pattern.lastIndex = 0;\n		if (def.pattern.test(payload.value)) return;\n		payload.issues.push({\n			origin: \"string\",\n			code: \"invalid_format\",\n			format: def.format,\n			input: payload.value,\n			...def.pattern ? { pattern: def.pattern.toString() } : {},\n			inst,\n			continue: !def.abort\n		});\n	});\n	else (_b = inst._zod).check ?? (_b.check = () => {});\n});\nconst $ZodCheckRegex = $constructor(\"$ZodCheckRegex\", (inst, def) => {\n	$ZodCheckStringFormat.init(inst, def);\n	inst._zod.check = (payload) => {\n		def.pattern.lastIndex = 0;\n		if (def.pattern.test(payload.value)) return;\n		payload.issues.push({\n			origin: \"string\",\n			code: \"invalid_format\",\n			format: \"regex\",\n			input: payload.value,\n			pattern: def.pattern.toString(),\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCheckLowerCase = $constructor(\"$ZodCheckLowerCase\", (inst, def) => {\n	def.pattern ?? (def.pattern = lowercase);\n	$ZodCheckStringFormat.init(inst, def);\n});\nconst $ZodCheckUpperCase = $constructor(\"$ZodCheckUpperCase\", (inst, def) => {\n	def.pattern ?? (def.pattern = uppercase);\n	$ZodCheckStringFormat.init(inst, def);\n});\nconst $ZodCheckIncludes = $constructor(\"$ZodCheckIncludes\", (inst, def) => {\n	$ZodCheck.init(inst, def);\n	const escapedRegex = escapeRegex(def.includes);\n	def.pattern = new RegExp(typeof def.position === \"number\" ? `^.{${def.position},}${escapedRegex}` : escapedRegex);\n	inst._zod.check = (payload) => {\n		if (payload.value.includes(def.includes, def.position)) return;\n		payload.issues.push({\n			origin: \"string\",\n			code: \"invalid_format\",\n			format: \"includes\",\n			includes: def.includes,\n			input: payload.value,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCheckStartsWith = $constructor(\"$ZodCheckStartsWith\", (inst, def) => {\n	$ZodCheck.init(inst, def);\n	const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);\n	def.pattern ?? (def.pattern = pattern);\n	inst._zod.check = (payload) => {\n		if (payload.value.startsWith(def.prefix)) return;\n		payload.issues.push({\n			origin: \"string\",\n			code: \"invalid_format\",\n			format: \"starts_with\",\n			prefix: def.prefix,\n			input: payload.value,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCheckEndsWith = $constructor(\"$ZodCheckEndsWith\", (inst, def) => {\n	$ZodCheck.init(inst, def);\n	const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);\n	def.pattern ?? (def.pattern = pattern);\n	inst._zod.check = (payload) => {\n		if (payload.value.endsWith(def.suffix)) return;\n		payload.issues.push({\n			origin: \"string\",\n			code: \"invalid_format\",\n			format: \"ends_with\",\n			suffix: def.suffix,\n			input: payload.value,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCheckOverwrite = $constructor(\"$ZodCheckOverwrite\", (inst, def) => {\n	$ZodCheck.init(inst, def);\n	inst._zod.check = (payload) => {\n		payload.value = def.tx(payload.value);\n	};\n});\nvar Doc = class {\n	constructor(args = [], closed = {}) {\n		this.content = [];\n		this.indent = 0;\n		this.args = args;\n		this.closed = closed;\n	}\n	indented(fn) {\n		this.indent += 1;\n		try {\n			fn(this);\n		} finally {\n			this.indent -= 1;\n		}\n	}\n	write(arg) {\n		if (typeof arg === \"function\") {\n			arg(this, { execution: \"sync\" });\n			arg(this, { execution: \"async\" });\n			return;\n		}\n		const lines = arg.split(\"\\n\").filter((x) => x);\n		const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));\n		const dedented = lines.map((x) => x.slice(minIndent)).map((x) => \" \".repeat(this.indent * 2) + x);\n		for (const line of dedented) this.content.push(line);\n	}\n	compile() {\n		const F = Function;\n		const content = this?.content ?? [``];\n		return new F(...Object.keys(this.closed), `return function (${this.args.join(\", \")}) {\\n${content.join(\"\\n\")}\\n};`)(...Object.values(this.closed));\n	}\n};\nconst version = {\n	major: 4,\n	minor: 6,\n	patch: 7\n};\nconst $ZodType = $constructor(\"$ZodType\", (inst, def) => {\n	var _a;\n	inst ?? (inst = {});\n	inst._zod.def = def;\n	inst._zod.bag = inst._zod.bag || {};\n	inst._zod.version = version;\n	const defChecks = inst._zod.def.checks;\n	const checks = inst._zod.traits.has(\"$ZodCheck\") ? [inst, ...defChecks ?? []] : defChecks?.length ? [...defChecks] : [];\n	for (const ch of checks) for (const fn of ch._zod.onattach) fn(inst);\n	if (checks.length === 0) {\n		(_a = inst._zod).deferred ?? (_a.deferred = []);\n		inst._zod.deferred?.push(() => {\n			inst._zod.run = inst._zod.parse;\n		});\n	} else {\n		const runChecks = (payload, checks, ctx) => {\n			if (payload.memo) return payload;\n			let isAborted = aborted(payload);\n			let asyncResult;\n			for (const ch of checks) {\n				if (ch._zod.def.when) {\n					if (explicitlyAborted(payload)) continue;\n					if (!ch._zod.def.when(payload)) continue;\n				} else if (isAborted) continue;\n				const currLen = payload.issues.length;\n				const _ = ch._zod.check(payload);\n				if (_ instanceof Promise && ctx?.async === false) throw new $ZodAsyncError();\n				if (asyncResult || _ instanceof Promise) asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {\n					await _;\n					if (payload.issues.length === currLen) return;\n					attachSchema(payload.issues, currLen, inst);\n					if (!isAborted) isAborted = aborted(payload, currLen);\n				});\n				else {\n					if (payload.issues.length === currLen) continue;\n					attachSchema(payload.issues, currLen, inst);\n					if (!isAborted) isAborted = aborted(payload, currLen);\n				}\n			}\n			if (asyncResult) return asyncResult.then(() => {\n				return payload;\n			});\n			return payload;\n		};\n		const handleCanaryResult = (canary, payload, ctx) => {\n			if (aborted(canary)) {\n				canary.aborted = true;\n				return canary;\n			}\n			const checkResult = runChecks(payload, checks, ctx);\n			if (checkResult instanceof Promise) {\n				if (ctx.async === false) throw new $ZodAsyncError();\n				return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));\n			}\n			return inst._zod.parse(checkResult, ctx);\n		};\n		inst._zod.run = (payload, ctx) => {\n			if (ctx.skipChecks) return inst._zod.parse(payload, ctx);\n			if (ctx.direction === \"backward\") {\n				const canary = inst._zod.parse({\n					value: payload.value,\n					issues: []\n				}, {\n					...ctx,\n					skipChecks: true\n				});\n				if (canary instanceof Promise) return canary.then((canary) => {\n					return handleCanaryResult(canary, payload, ctx);\n				});\n				return handleCanaryResult(canary, payload, ctx);\n			}\n			const result = inst._zod.parse(payload, ctx);\n			if (result instanceof Promise) {\n				if (ctx.async === false) throw new $ZodAsyncError();\n				return result.then((result) => runChecks(result, checks, ctx));\n			}\n			return runChecks(result, checks, ctx);\n		};\n	}\n}, {\n	get \"~standard\"() {\n		return hide(this, \"~standard\", standardProps(this));\n	},\n	set \"~standard\"(value) {\n		own(this, \"~standard\", value);\n	}\n});\nconst toStandardResult = (r, ctx) => r.issues.length ? { issues: r.issues.map((iss) => finalizeIssue(iss, ctx, config())) } : { value: r.value };\nasync function validateAsync(inst, value) {\n	const ctx = { async: true };\n	return toStandardResult(await inst._zod.run({\n		value,\n		issues: []\n	}, ctx), ctx);\n}\nfunction standardProps(inst) {\n	return {\n		validate: (value) => {\n			const ctx = { async: false };\n			try {\n				const r = inst._zod.run({\n					value,\n					issues: []\n				}, ctx);\n				if (!(r instanceof Promise)) return toStandardResult(r, ctx);\n			} catch (_) {}\n			return validateAsync(inst, value);\n		},\n		vendor: \"zod\",\n		version: 1\n	};\n}\nconst $ZodString = $constructor(\"$ZodString\", (inst, def) => {\n	$ZodType.init(inst, def);\n	inst._zod.pattern = def.pattern ?? anyString;\n	inst._zod.parse = (payload, _) => {\n		if (def.coerce) try {\n			payload.value = String(payload.value);\n		} catch (_) {}\n		if (typeof payload.value === \"string\") return payload;\n		payload.issues.push({\n			expected: \"string\",\n			code: \"invalid_type\",\n			input: payload.value,\n			inst\n		});\n		return payload;\n	};\n});\nconst $ZodStringFormat = $constructor(\"$ZodStringFormat\", (inst, def) => {\n	$ZodCheckStringFormat.init(inst, def);\n	$ZodString.init(inst, def);\n});\nconst $ZodGUID = $constructor(\"$ZodGUID\", (inst, def) => {\n	def.pattern ?? (def.pattern = guid);\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodUUID = $constructor(\"$ZodUUID\", (inst, def) => {\n	if (def.version) {\n		const v = {\n			v1: 1,\n			v2: 2,\n			v3: 3,\n			v4: 4,\n			v5: 5,\n			v6: 6,\n			v7: 7,\n			v8: 8\n		}[def.version];\n		if (v === void 0) throw new Error(`Invalid UUID version: \"${def.version}\"`);\n		def.pattern ?? (def.pattern = uuid(v));\n	} else def.pattern ?? (def.pattern = uuid());\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodEmail = $constructor(\"$ZodEmail\", (inst, def) => {\n	def.pattern ?? (def.pattern = email);\n	$ZodStringFormat.init(inst, def);\n});\nfunction canParseURL(input) {\n	try {\n		if (typeof URL !== \"undefined\" && typeof URL.canParse === \"function\") return URL.canParse(input);\n		new URL(input);\n		return true;\n	} catch {\n		return false;\n	}\n}\nfunction validateURL(trimmed, def) {\n	if (!(\"normalize\" in def) && !(\"hostname\" in def) && !(\"protocol\" in def)) return canParseURL(trimmed) || 2;\n	return parseURLObject(trimmed, def);\n}\nfunction parseURLObject(trimmed, def) {\n	if (!def.normalize && def.protocol?.source === httpProtocol.source && !/^https?:\\/\\//i.test(trimmed)) return 1;\n	try {\n		if (typeof URL !== \"undefined\") {\n			const URLStatic = URL;\n			if (typeof URLStatic.parse === \"function\") return URLStatic.parse(trimmed) ?? 2;\n		}\n		return new URL(trimmed);\n	} catch {\n		return 2;\n	}\n}\nconst asciiTabOrNewline = /[\\t\\n\\r]/g;\nfunction stripTabAndNewline(value) {\n	return value.replace(asciiTabOrNewline, \"\");\n}\nfunction urlHostnameOk(url, hostname) {\n	hostname.lastIndex = 0;\n	return hostname.test(url.hostname);\n}\nfunction urlProtocolOk(url, protocol) {\n	protocol.lastIndex = 0;\n	return protocol.test(url.protocol.endsWith(\":\") ? url.protocol.slice(0, -1) : url.protocol);\n}\nconst $ZodURL = $constructor(\"$ZodURL\", (inst, def) => {\n	$ZodStringFormat.init(inst, def);\n	inst._zod.check = (payload) => {\n		try {\n			const trimmed = payload.value.trim();\n			const url = validateURL(trimmed, def);\n			if (url === 1) {\n				payload.issues.push({\n					code: \"invalid_format\",\n					format: \"url\",\n					note: \"Invalid URL format\",\n					input: payload.value,\n					inst,\n					continue: !def.abort\n				});\n				return;\n			}\n			if (url === 2) {\n				payload.issues.push({\n					code: \"invalid_format\",\n					format: \"url\",\n					input: payload.value,\n					inst,\n					continue: !def.abort\n				});\n				return;\n			}\n			if (url === true) {\n				payload.value = stripTabAndNewline(trimmed);\n				return;\n			}\n			if (def.hostname && !urlHostnameOk(url, def.hostname)) payload.issues.push({\n				code: \"invalid_format\",\n				format: \"url\",\n				note: \"Invalid hostname\",\n				pattern: def.hostname.source,\n				input: payload.value,\n				inst,\n				continue: !def.abort\n			});\n			if (def.protocol && !urlProtocolOk(url, def.protocol)) payload.issues.push({\n				code: \"invalid_format\",\n				format: \"url\",\n				note: \"Invalid protocol\",\n				pattern: def.protocol.source,\n				input: payload.value,\n				inst,\n				continue: !def.abort\n			});\n			payload.value = def.normalize ? url.href : stripTabAndNewline(trimmed);\n			return;\n		} catch (_) {\n			payload.issues.push({\n				code: \"invalid_format\",\n				format: \"url\",\n				input: payload.value,\n				inst,\n				continue: !def.abort\n			});\n		}\n	};\n});\nconst $ZodEmoji = $constructor(\"$ZodEmoji\", (inst, def) => {\n	def.pattern ?? (def.pattern = emoji());\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodNanoID = $constructor(\"$ZodNanoID\", (inst, def) => {\n	if (def.length !== void 0 && (!Number.isInteger(def.length) || def.length < 1)) throw new Error(`Invalid nanoid length: ${def.length}`);\n	def.pattern ?? (def.pattern = def.length === void 0 ? nanoid : nanoidOfLength(def.length));\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodCUID = $constructor(\"$ZodCUID\", (inst, def) => {\n	def.pattern ?? (def.pattern = cuid);\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodCUID2 = $constructor(\"$ZodCUID2\", (inst, def) => {\n	def.pattern ?? (def.pattern = cuid2);\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodULID = $constructor(\"$ZodULID\", (inst, def) => {\n	def.pattern ?? (def.pattern = ulid);\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodXID = $constructor(\"$ZodXID\", (inst, def) => {\n	def.pattern ?? (def.pattern = xid);\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodKSUID = $constructor(\"$ZodKSUID\", (inst, def) => {\n	def.pattern ?? (def.pattern = ksuid);\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodISODateTime = $constructor(\"$ZodISODateTime\", (inst, def) => {\n	def.pattern ?? (def.pattern = datetime(def));\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodISODate = $constructor(\"$ZodISODate\", (inst, def) => {\n	def.pattern ?? (def.pattern = date);\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodISOTime = $constructor(\"$ZodISOTime\", (inst, def) => {\n	def.pattern ?? (def.pattern = time(def));\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodISODuration = $constructor(\"$ZodISODuration\", (inst, def) => {\n	def.pattern ?? (def.pattern = duration);\n	$ZodStringFormat.init(inst, def);\n});\nconst $ZodIPv4 = $constructor(\"$ZodIPv4\", (inst, def) => {\n	def.pattern ?? (def.pattern = ipv4);\n	$ZodStringFormat.init(inst, def);\n});\nconst ipv6Alphabet = /^[0-9a-fA-F:.]+$/;\nfunction isValidIPv6(value) {\n	if (!ipv6Alphabet.test(value)) return false;\n	return canParseURL(`http://[${value}]`);\n}\nconst $ZodIPv6 = $constructor(\"$ZodIPv6\", (inst, def) => {\n	def.pattern ?? (def.pattern = ipv6);\n	$ZodStringFormat.init(inst, def);\n	inst._zod.check = (payload) => {\n		if (!isValidIPv6(payload.value)) payload.issues.push({\n			code: \"invalid_format\",\n			format: \"ipv6\",\n			input: payload.value,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodCIDRv4 = $constructor(\"$ZodCIDRv4\", (inst, def) => {\n	def.pattern ?? (def.pattern = cidrv4);\n	$ZodStringFormat.init(inst, def);\n});\nfunction isValidCIDRv6(value) {\n	const parts = value.split(\"/\");\n	if (parts.length !== 2) return false;\n	const [address, prefix] = parts;\n	if (!prefix) return false;\n	const prefixNum = Number(prefix);\n	if (`${prefixNum}` !== prefix) return false;\n	if (prefixNum < 0 || prefixNum > 128) return false;\n	return isValidIPv6(address);\n}\nconst $ZodCIDRv6 = $constructor(\"$ZodCIDRv6\", (inst, def) => {\n	def.pattern ?? (def.pattern = cidrv6);\n	$ZodStringFormat.init(inst, def);\n	inst._zod.check = (payload) => {\n		if (!isValidCIDRv6(payload.value)) payload.issues.push({\n			code: \"invalid_format\",\n			format: \"cidrv6\",\n			input: payload.value,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nfunction isValidBase64(data) {\n	if (data === \"\") return true;\n	if (/\\s/.test(data)) return false;\n	if (data.length % 4 !== 0) return false;\n	try {\n		atob(data);\n		return true;\n	} catch {\n		return false;\n	}\n}\nconst base64Charset = /^[0-9a-zA-Z+/]*={0,2}$/;\nconst $ZodBase64 = $constructor(\"$ZodBase64\", (inst, def) => {\n	def.pattern ?? (def.pattern = base64Charset);\n	$ZodStringFormat.init(inst, def);\n	inst._zod.check = (payload) => {\n		if (isValidBase64(payload.value)) return;\n		payload.issues.push({\n			code: \"invalid_format\",\n			format: \"base64\",\n			input: payload.value,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst base64urlCharset = /^[A-Za-z0-9_-]*$/;\nfunction isValidBase64URL(data) {\n	if (!base64urlCharset.test(data)) return false;\n	const base64 = data.replace(/[-_]/g, (c) => c === \"-\" ? \"+\" : \"/\");\n	return isValidBase64(base64.padEnd(Math.ceil(base64.length / 4) * 4, \"=\"));\n}\nconst $ZodBase64URL = $constructor(\"$ZodBase64URL\", (inst, def) => {\n	def.pattern ?? (def.pattern = base64urlCharset);\n	$ZodStringFormat.init(inst, def);\n	inst._zod.check = (payload) => {\n		if (isValidBase64URL(payload.value)) return;\n		payload.issues.push({\n			code: \"invalid_format\",\n			format: \"base64url\",\n			input: payload.value,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodE164 = $constructor(\"$ZodE164\", (inst, def) => {\n	def.pattern ?? (def.pattern = e164);\n	$ZodStringFormat.init(inst, def);\n});\nfunction isValidJWT(token, algorithm = null) {\n	try {\n		const tokensParts = token.split(\".\");\n		if (tokensParts.length !== 3) return false;\n		const [header] = tokensParts;\n		if (!header) return false;\n		const parsedHeader = JSON.parse(atob(header));\n		if (\"typ\" in parsedHeader && parsedHeader?.typ !== \"JWT\") return false;\n		if (!parsedHeader.alg) return false;\n		if (algorithm && (!(\"alg\" in parsedHeader) || parsedHeader.alg !== algorithm)) return false;\n		return true;\n	} catch {\n		return false;\n	}\n}\nconst $ZodJWT = $constructor(\"$ZodJWT\", (inst, def) => {\n	$ZodStringFormat.init(inst, def);\n	inst._zod.check = (payload) => {\n		if (isValidJWT(payload.value, def.alg)) return;\n		payload.issues.push({\n			code: \"invalid_format\",\n			format: \"jwt\",\n			input: payload.value,\n			inst,\n			continue: !def.abort\n		});\n	};\n});\nconst $ZodNumber = $constructor(\"$ZodNumber\", (inst, def) => {\n	$ZodType.init(inst, def);\n	inst._zod.pattern = number$1;\n	inst._zod.parse = (payload, _ctx) => {\n		if (def.coerce) try {\n			payload.value = Number(payload.value);\n		} catch (_) {}\n		const input = payload.value;\n		if (typeof input === \"number\" && !Number.isNaN(input) && Number.isFinite(input)) return payload;\n		const received = typeof input === \"number\" ? Number.isNaN(input) ? \"NaN\" : !Number.isFinite(input) ? String(input) : void 0 : void 0;\n		payload.issues.push({\n			expected: \"number\",\n			code: \"invalid_type\",\n			input,\n			inst,\n			...received ? { received } : {}\n		});\n		return payload;\n	};\n});\nconst $ZodNumberFormat = $constructor(\"$ZodNumberFormat\", (inst, def) => {\n	$ZodCheckNumberFormat.init(inst, def);\n	$ZodNumber.init(inst, def);\n});\nconst $ZodUnknown = $constructor(\"$ZodUnknown\", (inst, def) => {\n	$ZodType.init(inst, def);\n	inst._zod.parse = (payload) => payload;\n});\nconst $ZodNever = $constructor(\"$ZodNever\", (inst, def) => {\n	$ZodType.init(inst, def);\n	inst._zod.parse = (payload, _ctx) => {\n		payload.issues.push({\n			expected: \"never\",\n			code: \"invalid_type\",\n			input: payload.value,\n			inst\n		});\n		return payload;\n	};\n});\nfunction capSize(inst, size) {\n	const caps = sizeCaps(inst._zod.def.checks);\n	if (!caps.length) return;\n	const cap = Math.min(...caps.map((c) => c[0]));\n	const parse = inst._zod.parse;\n	inst._zod.parse = (payload, ctx) => {\n		const n = size(payload.value);\n		if (n > cap && !ctx?.skipChecks && ctx?.direction !== \"backward\") {\n			for (const [max, ch] of sizeCaps(inst._zod.def.checks)) if (n > max && ch._zod.def.when(payload)) {\n				const start = payload.issues.length;\n				ch._zod.check(payload);\n				payload.issues[start].continue = false;\n				attachSchema(payload.issues, start, inst);\n				return payload;\n			}\n		}\n		return parse(payload, ctx);\n	};\n}\nconst arraySize = (input) => Array.isArray(input) ? input.length : -1;\nfunction handleArrayResult(result, final, index) {\n	if (result.issues.length) final.issues.push(...prefixIssues(index, result.issues));\n	final.value[index] = result.value;\n}\nconst $ZodArray = $constructor(\"$ZodArray\", (inst, def) => {\n	$ZodType.init(inst, def);\n	const memo = globalConfig.memoizer;\n	memo?.attach(inst);\n	inst._zod.parse = (payload, ctx) => {\n		const input = payload.value;\n		if (!Array.isArray(input)) {\n			payload.issues.push({\n				expected: \"array\",\n				code: \"invalid_type\",\n				input,\n				inst\n			});\n			return payload;\n		}\n		payload.value = memo ? memo.alloc(inst, payload, Array(input.length), ctx) : Array(input.length);\n		const proms = [];\n		const abortEarly = ctx?.abortEarly;\n		for (let i = 0; i < input.length; i++) {\n			const item = input[i];\n			const result = def.element._zod.run({\n				value: item,\n				issues: []\n			}, ctx);\n			if (result instanceof Promise) proms.push(result.then((result) => handleArrayResult(result, payload, i)));\n			else {\n				handleArrayResult(result, payload, i);\n				if (abortEarly && result.issues.length !== 0 && aborted(result)) break;\n			}\n		}\n		if (proms.length) return Promise.all(proms).then(() => payload);\n		return payload;\n	};\n	capSize(inst, arraySize);\n});\nfunction handlePropertyResult(result, final, key, input, optin, optout) {\n	const isPresent = key in input;\n	const isOptionalOut = optout === \"optional\";\n	if (!isPresent && isOptionalOut && optin === \"optional\") return;\n	if (result.issues.length) {\n		if (optin !== void 0 && isOptionalOut && !isPresent) return;\n		final.issues.push(...prefixIssues(key, result.issues));\n	}\n	if (!isPresent && optin === void 0) {\n		if (!result.issues.length) final.issues.push({\n			code: \"invalid_type\",\n			expected: \"nonoptional\",\n			input: void 0,\n			path: [key]\n		});\n		return;\n	}\n	if (result.value === void 0) {\n		if (isPresent || optin === \"defaulted\" && !isOptionalOut) final.value[key] = void 0;\n	} else final.value[key] = result.value;\n}\nconst NO_SYMBOL_KEYS = [];\nfunction normalizeDef(def) {\n	const keys = Object.keys(def.shape);\n	const ownSymbols = Object.getOwnPropertySymbols(def.shape);\n	const symbolKeys = ownSymbols.length ? ownSymbols : NO_SYMBOL_KEYS;\n	const allKeys = symbolKeys.length ? [...keys, ...symbolKeys] : keys;\n	for (const k of allKeys) if (!def.shape?.[k]?._zod?.traits?.has(\"$ZodType\")) throw new Error(`Invalid element at key \"${String(k)}\": expected a Zod schema`);\n	const okeys = optionalKeys(def.shape);\n	return {\n		...def,\n		allKeys,\n		symbolKeys,\n		keySet: new Set(keys),\n		numKeys: keys.length,\n		optionalKeys: new Set(okeys)\n	};\n}\nfunction handleCatchall(proms, input, payload, ctx, def, inst, abortEarly) {\n	const unrecognized = [];\n	const keySet = def.keySet;\n	const _catchall = def.catchall._zod;\n	const t = _catchall.def.type;\n	const optin = _catchall.optin;\n	const optout = _catchall.optout;\n	let seen = 0;\n	for (const key in input) {\n		if (abortEarly && payload.issues.length !== seen) {\n			if (aborted(payload, seen)) break;\n			seen = payload.issues.length;\n		}\n		if (keySet.has(key)) continue;\n		if (key === \"__proto__\") {\n			if (t === \"never\") unrecognized.push(key);\n			continue;\n		}\n		if (t === \"never\") {\n			unrecognized.push(key);\n			continue;\n		}\n		const r = _catchall.run({\n			value: input[key],\n			issues: []\n		}, ctx);\n		if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));\n		else handlePropertyResult(r, payload, key, input, optin, optout);\n	}\n	if (unrecognized.length) payload.issues.push({\n		code: \"unrecognized_keys\",\n		keys: unrecognized,\n		input,\n		inst,\n		continue: true\n	});\n	if (!proms.length) return payload;\n	return Promise.all(proms).then(() => {\n		return payload;\n	});\n}\nconst $ZodObject = $constructor(\"$ZodObject\", (inst, def) => {\n	$ZodType.init(inst, def);\n	const desc = Object.getOwnPropertyDescriptor(def, \"shape\");\n	const sh = desc?.get ? desc.get.raw : def.shape ?? {};\n	if (sh) {\n		const get = () => {\n			const newSh = { ...sh };\n			Object.defineProperty(def, \"shape\", { value: newSh });\n			get.raw = newSh;\n			return newSh;\n		};\n		get.raw = sh;\n		Object.defineProperty(def, \"shape\", { get });\n	}\n	const _normalized = cached(() => normalizeDef(def));\n	defineLazyInternal(inst, \"propValues\", (zod) => {\n		const shape = zod.def.shape;\n		const propValues = {};\n		for (const key in shape) {\n			const field = shape[key]._zod;\n			if (field.values) {\n				if (!Object.prototype.hasOwnProperty.call(propValues, key)) assignProp(propValues, key, new Set());\n				for (const v of field.values) propValues[key].add(v);\n				if (field.optin !== void 0) propValues[key].add(void 0);\n			}\n		}\n		return propValues;\n	});\n	const isObject$1 = isObject;\n	const catchall = def.catchall;\n	let value;\n	const memo = globalConfig.memoizer;\n	memo?.attach(inst);\n	inst._zod.parse = (payload, ctx) => {\n		value ?? (value = _normalized.value);\n		const input = payload.value;\n		if (!isObject$1(input)) {\n			payload.issues.push({\n				expected: \"object\",\n				code: \"invalid_type\",\n				input,\n				inst\n			});\n			return payload;\n		}\n		payload.value = memo ? memo.alloc(inst, payload, {}, ctx) : {};\n		const proms = [];\n		const shape = value.shape;\n		const abortEarly = ctx?.abortEarly;\n		let seen = payload.issues.length;\n		for (const key of value.allKeys) {\n			if (abortEarly && payload.issues.length !== seen) {\n				if (aborted(payload, seen)) break;\n				seen = payload.issues.length;\n			}\n			if (key === \"__proto__\") continue;\n			const el = shape[key];\n			const optin = el._zod.optin;\n			const optout = el._zod.optout;\n			const r = el._zod.run({\n				value: input[key],\n				issues: []\n			}, ctx);\n			if (r instanceof Promise) proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, optin, optout)));\n			else handlePropertyResult(r, payload, key, input, optin, optout);\n		}\n		if (!catchall) return proms.length ? Promise.all(proms).then(() => payload) : payload;\n		return handleCatchall(proms, input, payload, ctx, _normalized.value, inst, abortEarly === true);\n	};\n});\nconst $ZodObjectJIT = $constructor(\"$ZodObjectJIT\", (inst, def) => {\n	$ZodObject.init(inst, def);\n	const superParse = inst._zod.parse;\n	const _normalized = cached(() => normalizeDef(def));\n	const memo = globalConfig.memoizer;\n	const generateFastpass = (shape) => {\n		const normalized = _normalized.value;\n		const syms = normalized.symbolKeys;\n		const doc = new Doc([\"payload\", \"ctx\"], {\n			shape,\n			inst,\n			memo,\n			syms\n		});\n		const parseStr = (k) => `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;\n		const prefixStr = (id, k) => `\n          let ${id}_ab = false;\n          for (let i = 0; i < ${id}.issues.length; i++) {\n            const iss = ${id}.issues[i];\n            iss.path = iss.path ? [${k}, ...iss.path] : [${k}];\n            payload.issues.push(iss);\n            if (iss.continue !== true) ${id}_ab = true;\n          }\n          if (${id}_ab && ctx && ctx.abortEarly) {\n            payload.value = newResult;\n            return payload;\n          }`;\n		doc.write(`const input = payload.value;`);\n		const ids = Object.create(null);\n		let counter = 0;\n		for (const key of normalized.allKeys) ids[key] = `key_${counter++}`;\n		doc.write(memo ? `const newResult = memo.alloc(inst, payload, {}, ctx);` : `const newResult = {};`);\n		for (const key of normalized.allKeys) {\n			if (key === \"__proto__\") continue;\n			const id = ids[key];\n			const k = typeof key === \"symbol\" ? `syms[${syms.indexOf(key)}]` : esc(key);\n			const isPresent = `${k} in input`;\n			const schema = shape[key];\n			const optin = schema?._zod?.optin;\n			const isOptionalIn = optin !== void 0;\n			const isOptionalOut = schema?._zod?.optout === \"optional\";\n			doc.write(`const ${id} = ${parseStr(k)};`);\n			if (isOptionalIn && isOptionalOut) {\n				const assign = optin === \"optional\" ? `${id}_present` : `${id}.value !== undefined || ${id}_present`;\n				doc.write(`\n        const ${id}_present = ${isPresent};\n        if (!${id}.issues.length || ${id}_present) {\n          if (${id}.issues.length) {${prefixStr(id, k)}\n          }\n\n          if (${assign}) {\n            newResult[${k}] = ${id}.value;\n          }\n        }\n\n      `);\n			} else if (!isOptionalIn) doc.write(`\n        const ${id}_present = ${isPresent};\n        if (${id}.issues.length) {${prefixStr(id, k)}\n        }\n        if (!${id}_present && !${id}.issues.length) {\n          payload.issues.push({\n            code: \"invalid_type\",\n            expected: \"nonoptional\",\n            input: undefined,\n            path: [${k}]\n          });\n          if (ctx && ctx.abortEarly) {\n            payload.value = newResult;\n            return payload;\n          }\n        }\n\n        if (${id}_present) {\n          newResult[${k}] = ${id}.value;\n        }\n\n      `);\n			else {\n				doc.write(`\n        if (${id}.issues.length) {${prefixStr(id, k)}\n        }\n      `);\n				if (optin === \"defaulted\") doc.write(`newResult[${k}] = ${id}.value;`);\n				else doc.write(`\n        if (${id}.value !== undefined || ${isPresent}) {\n          newResult[${k}] = ${id}.value;\n        }\n      `);\n			}\n		}\n		doc.write(`payload.value = newResult;`);\n		doc.write(`return payload;`);\n		return doc.compile();\n	};\n	let fastpass;\n	const isObject$2 = isObject;\n	const jit = !globalConfig.jitless;\n	const fastEnabled = jit && allowsEval.value;\n	const catchall = def.catchall;\n	let value;\n	inst._zod.parse = (payload, ctx) => {\n		value ?? (value = _normalized.value);\n		const input = payload.value;\n		if (!isObject$2(input)) {\n			payload.issues.push({\n				expected: \"object\",\n				code: \"invalid_type\",\n				input,\n				inst\n			});\n			return payload;\n		}\n		if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {\n			if (!fastpass) fastpass = generateFastpass(def.shape);\n			payload = fastpass(payload, ctx);\n			if (!catchall) return payload;\n			return handleCatchall([], input, payload, ctx, value, inst, ctx?.abortEarly === true);\n		}\n		return superParse(payload, ctx);\n	};\n});\nfunction handleUnionResults(results, final, inst, ctx) {\n	for (const result of results) if (result.issues.length === 0) {\n		final.value = result.value;\n		return final;\n	}\n	const nonaborted = results.filter((r) => !aborted(r));\n	if (nonaborted.length === 1) {\n		final.value = nonaborted[0].value;\n		return nonaborted[0];\n	}\n	final.issues.push({\n		code: \"invalid_union\",\n		input: final.value,\n		inst,\n		errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))\n	});\n	return final;\n}\nconst $ZodUnion = $constructor(\"$ZodUnion\", (inst, def) => {\n	$ZodType.init(inst, def);\n	defineLazyInternal(inst, \"optin\", (zod) => zod.def.options.some((o) => o._zod.optin === \"defaulted\") ? \"defaulted\" : zod.def.options.some((o) => o._zod.optin !== void 0) ? \"optional\" : void 0);\n	defineLazyInternal(inst, \"optout\", (zod) => zod.def.options.some((o) => o._zod.optout === \"optional\") ? \"optional\" : void 0);\n	defineLazyInternal(inst, \"values\", (zod) => {\n		if (zod.def.options.every((o) => o._zod.values)) return new Set(zod.def.options.flatMap((option) => Array.from(option._zod.values)));\n	});\n	defineLazyInternal(inst, \"pattern\", (zod) => {\n		if (zod.def.options.every((o) => o._zod.pattern)) {\n			const patterns = zod.def.options.map((o) => o._zod.pattern);\n			return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join(\"|\")})$`);\n		}\n	});\n	const first = def.options.length === 1 ? def.options[0]._zod.run : null;\n	inst._zod.parse = (payload, ctx) => {\n		if (first) return first(payload, ctx);\n		let async = false;\n		const results = [];\n		for (const option of def.options) {\n			const result = option._zod.run({\n				value: payload.value,\n				issues: []\n			}, ctx);\n			if (result instanceof Promise) {\n				results.push(result);\n				async = true;\n			} else {\n				if (result.issues.length === 0) return result;\n				results.push(result);\n			}\n		}\n		if (!async) return handleUnionResults(results, payload, inst, ctx);\n		return Promise.all(results).then((results) => {\n			return handleUnionResults(results, payload, inst, ctx);\n		});\n	};\n});\nconst $ZodIntersection = $constructor(\"$ZodIntersection\", (inst, def) => {\n	$ZodType.init(inst, def);\n	inst._zod.parse = (payload, ctx) => {\n		const input = payload.value;\n		const left = def.left._zod.run({\n			value: input,\n			issues: []\n		}, ctx);\n		const right = def.right._zod.run({\n			value: input,\n			issues: []\n		}, ctx);\n		if (left instanceof Promise || right instanceof Promise) return Promise.all([left, right]).then(([left, right]) => {\n			return handleIntersectionResults(payload, left, right);\n		});\n		return handleIntersectionResults(payload, left, right);\n	};\n});\nfunction mergeValues(a, b) {\n	if (a === b) return {\n		valid: true,\n		data: a\n	};\n	if (a instanceof Date && b instanceof Date && +a === +b) return {\n		valid: true,\n		data: a\n	};\n	if (isPlainObject(a) && isPlainObject(b)) {\n		const bKeys = Object.keys(b);\n		const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);\n		const newObj = {\n			...a,\n			...b\n		};\n		if (Object.prototype.hasOwnProperty.call(newObj, \"__proto__\")) delete newObj.__proto__;\n		for (const key of sharedKeys) {\n			if (key === \"__proto__\") continue;\n			const sharedValue = mergeValues(a[key], b[key]);\n			if (!sharedValue.valid) return {\n				valid: false,\n				mergeErrorPath: [key, ...sharedValue.mergeErrorPath]\n			};\n			newObj[key] = sharedValue.data;\n		}\n		return {\n			valid: true,\n			data: newObj\n		};\n	}\n	if (Array.isArray(a) && Array.isArray(b)) {\n		if (a.length !== b.length) return {\n			valid: false,\n			mergeErrorPath: []\n		};\n		const newArray = [];\n		for (let index = 0; index < a.length; index++) {\n			const itemA = a[index];\n			const itemB = b[index];\n			const sharedValue = mergeValues(itemA, itemB);\n			if (!sharedValue.valid) return {\n				valid: false,\n				mergeErrorPath: [index, ...sharedValue.mergeErrorPath]\n			};\n			newArray.push(sharedValue.data);\n		}\n		return {\n			valid: true,\n			data: newArray\n		};\n	}\n	return {\n		valid: false,\n		mergeErrorPath: []\n	};\n}\nfunction handleIntersectionResults(result, left, right) {\n	const unrecKeys = new Map();\n	let unrecIssue;\n	const keyIssues = new Map();\n	const collect = (iss, side) => {\n		let keys;\n		if (iss.code === \"unrecognized_keys\" && !iss.path?.length) {\n			unrecIssue ?? (unrecIssue = iss);\n			keys = iss.keys;\n		} else if (iss.code === \"invalid_key\" && iss.origin === \"record\" && iss.path?.length === 1) {\n			const k = String(iss.path[0]);\n			if (!keyIssues.has(k)) keyIssues.set(k, iss);\n			keys = [k];\n		} else return false;\n		for (const k of keys) {\n			if (!unrecKeys.has(k)) unrecKeys.set(k, {});\n			unrecKeys.get(k)[side] = true;\n		}\n		return true;\n	};\n	for (const iss of left.issues) if (!collect(iss, \"l\")) result.issues.push(iss);\n	for (const iss of right.issues) if (!collect(iss, \"r\")) result.issues.push(iss);\n	const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);\n	if (bothKeys.length) {\n		const aggregated = unrecIssue ? bothKeys.filter((k) => unrecIssue.keys.includes(k)) : [];\n		if (aggregated.length) result.issues.push({\n			...unrecIssue,\n			keys: aggregated\n		});\n		for (const k of bothKeys) if (!aggregated.includes(k) && keyIssues.has(k)) result.issues.push(keyIssues.get(k));\n	}\n	const merged = mergeValues(left.value, right.value);\n	if (!merged.valid) {\n		if (aborted(result)) return result;\n		throw new Error(`Unmergable intersection. Error path: ${JSON.stringify(merged.mergeErrorPath)}`);\n	}\n	result.value = merged.data;\n	return result;\n}\nconst $ZodEnum = $constructor(\"$ZodEnum\", (inst, def) => {\n	$ZodType.init(inst, def);\n	const values = getEnumValues(def.entries);\n	const valuesSet = new Set(values);\n	inst._zod.values = valuesSet;\n	defineLazyInternal(inst, \"pattern\", (zod) => {\n		const patternValues = getEnumValues(zod.def.entries).filter((k) => propertyKeyTypes.has(typeof k));\n		return new RegExp(patternValues.length ? `^(${patternValues.map((o) => escapeRegex(o.toString())).join(\"|\")})$` : \"^[^\\\\s\\\\S]$\");\n	});\n	inst._zod.parse = (payload, _ctx) => {\n		const input = payload.value;\n		if (valuesSet.has(input)) return payload;\n		payload.issues.push({\n			code: \"invalid_value\",\n			values,\n			input,\n			inst\n		});\n		return payload;\n	};\n});\nconst $ZodTransform = $constructor(\"$ZodTransform\", (inst, def) => {\n	$ZodType.init(inst, def);\n	inst._zod.optin = \"optional\";\n	globalConfig.memoizer?.guard(inst);\n	inst._zod.parse = (payload, ctx) => {\n		if (ctx.direction === \"backward\") throw new $ZodEncodeError(inst.constructor.name);\n		const _out = def.transform(payload.value, payload);\n		if (ctx.async) return (_out instanceof Promise ? _out : Promise.resolve(_out)).then((output) => {\n			payload.value = output;\n			return payload;\n		});\n		if (_out instanceof Promise) throw new $ZodAsyncError();\n		payload.value = _out;\n		return payload;\n	};\n});\nfunction handleOptionalResult(payload, result) {\n	payload.value = result.issues.length ? void 0 : result.value;\n	return payload;\n}\nconst $ZodOptional = $constructor(\"$ZodOptional\", (inst, def) => {\n	$ZodType.init(inst, def);\n	defineLazyInternal(inst, \"optin\", (zod) => zod.def.innerType._zod.optin === \"defaulted\" ? \"defaulted\" : \"optional\");\n	inst._zod.optout = \"optional\";\n	defineLazyInternal(inst, \"values\", (zod) => {\n		const values = zod.def.innerType._zod.values;\n		return values ? new Set([...values, void 0]) : void 0;\n	});\n	defineLazyInternal(inst, \"pattern\", (zod) => {\n		const pattern = zod.def.innerType._zod.pattern;\n		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : void 0;\n	});\n	inst._zod.parse = (payload, ctx) => {\n		if (payload.value === void 0) {\n			if (def.innerType._zod.optin !== \"defaulted\") return payload;\n			const result = def.innerType._zod.run({\n				value: payload.value,\n				issues: []\n			}, ctx);\n			if (result instanceof Promise) return result.then((result) => handleOptionalResult(payload, result));\n			return handleOptionalResult(payload, result);\n		}\n		return def.innerType._zod.run(payload, ctx);\n	};\n});\nconst $ZodExactOptional = $constructor(\"$ZodExactOptional\", (inst, def) => {\n	$ZodOptional.init(inst, def);\n	defineLazyInternal(inst, \"values\", (zod) => zod.def.innerType._zod.values);\n	defineLazyInternal(inst, \"pattern\", (zod) => zod.def.innerType._zod.pattern);\n	inst._zod.parse = (payload, ctx) => {\n		return def.innerType._zod.run(payload, ctx);\n	};\n});\nconst $ZodNullable = $constructor(\"$ZodNullable\", (inst, def) => {\n	$ZodType.init(inst, def);\n	defineLazyInternal(inst, \"optin\", (zod) => zod.def.innerType._zod.optin);\n	defineLazyInternal(inst, \"optout\", (zod) => zod.def.innerType._zod.optout);\n	defineLazyInternal(inst, \"pattern\", (zod) => {\n		const pattern = zod.def.innerType._zod.pattern;\n		return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : void 0;\n	});\n	defineLazyInternal(inst, \"values\", (zod) => {\n		return zod.def.innerType._zod.values ? new Set([...zod.def.innerType._zod.values, null]) : void 0;\n	});\n	inst._zod.parse = (payload, ctx) => {\n		if (payload.value === null) return payload;\n		return def.innerType._zod.run(payload, ctx);\n	};\n});\nconst $ZodDefault = $constructor(\"$ZodDefault\", (inst, def) => {\n	$ZodType.init(inst, def);\n	inst._zod.optin = \"defaulted\";\n	defineLazyInternal(inst, \"values\", (zod) => zod.def.innerType._zod.values);\n	inst._zod.parse = (payload, ctx) => {\n		if (ctx.direction === \"backward\") return def.innerType._zod.run(payload, ctx);\n		if (payload.value === void 0) {\n			payload.value = def.defaultValue;\n			return payload;\n		}\n		const result = def.innerType._zod.run(payload, ctx);\n		if (result instanceof Promise) return result.then((result) => handleDefaultResult(result, def));\n		return handleDefaultResult(result, def);\n	};\n});\nfunction handleDefaultResult(payload, def) {\n	if (payload.value === void 0) payload.value = def.defaultValue;\n	return payload;\n}\nconst $ZodPrefault = $constructor(\"$ZodPrefault\", (inst, def) => {\n	$ZodType.init(inst, def);\n	inst._zod.optin = \"defaulted\";\n	defineLazyInternal(inst, \"values\", (zod) => zod.def.innerType._zod.values);\n	inst._zod.parse = (payload, ctx) => {\n		if (ctx.direction === \"backward\") return def.innerType._zod.run(payload, ctx);\n		if (payload.value === void 0) payload.value = def.defaultValue;\n		return def.innerType._zod.run(payload, ctx);\n	};\n});\nconst $ZodNonOptional = $constructor(\"$ZodNonOptional\", (inst, def) => {\n	$ZodType.init(inst, def);\n	defineLazyInternal(inst, \"values\", (zod) => {\n		const v = zod.def.innerType._zod.values;\n		return v ? new Set([...v].filter((x) => x !== void 0)) : void 0;\n	});\n	inst._zod.parse = (payload, ctx) => {\n		const result = def.innerType._zod.run(payload, ctx);\n		if (result instanceof Promise) return result.then((result) => handleNonOptionalResult(result, inst));\n		return handleNonOptionalResult(result, inst);\n	};\n});\nfunction handleNonOptionalResult(payload, inst) {\n	if (!payload.issues.length && payload.value === void 0) payload.issues.push({\n		code: \"invalid_type\",\n		expected: \"nonoptional\",\n		input: payload.value,\n		inst\n	});\n	return payload;\n}\nfunction handleCatchResult(payload, result, def, ctx) {\n	if (!result.issues.length) {\n		payload.value = result.value;\n		if (result.memo) payload.memo = true;\n		return payload;\n	}\n	payload.value = def.catchValue({\n		...result,\n		value: payload.value,\n		error: { issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config())) },\n		input: payload.value\n	});\n	return payload;\n}\nconst $ZodCatch = $constructor(\"$ZodCatch\", (inst, def) => {\n	$ZodType.init(inst, def);\n	defineLazyInternal(inst, \"optin\", (zod) => zod.def.innerType._zod.optin === \"defaulted\" ? \"defaulted\" : \"optional\");\n	defineLazyInternal(inst, \"optout\", (zod) => zod.def.innerType._zod.optout);\n	defineLazyInternal(inst, \"values\", (zod) => zod.def.innerType._zod.values);\n	inst._zod.parse = (payload, ctx) => {\n		if (ctx.direction === \"backward\") return def.innerType._zod.run(payload, ctx);\n		const result = def.innerType._zod.run({\n			value: payload.value,\n			issues: []\n		}, ctx);\n		if (result instanceof Promise) return result.then((result) => handleCatchResult(payload, result, def, ctx));\n		return handleCatchResult(payload, result, def, ctx);\n	};\n});\nconst $ZodPipe = $constructor(\"$ZodPipe\", (inst, def) => {\n	$ZodType.init(inst, def);\n	defineLazyInternal(inst, \"values\", (zod) => zod.def.in._zod.values);\n	defineLazyInternal(inst, \"optin\", (zod) => zod.def.in._zod.optin);\n	defineLazyInternal(inst, \"optout\", (zod) => zod.def.out._zod.optout);\n	defineLazyInternal(inst, \"propValues\", (zod) => zod.def.in._zod.propValues);\n	inst._zod.parse = (payload, ctx) => {\n		if (ctx.direction === \"backward\") {\n			const right = def.out._zod.run(payload, ctx);\n			if (right instanceof Promise) return right.then((right) => handlePipeResult(right, def.in, ctx));\n			return handlePipeResult(right, def.in, ctx);\n		}\n		const left = def.in._zod.run(payload, ctx);\n		if (left instanceof Promise) return left.then((left) => handlePipeResult(left, def.out, ctx));\n		return handlePipeResult(left, def.out, ctx);\n	};\n});\nfunction handlePipeResult(left, next, ctx) {\n	if (left.issues.some((iss) => iss.code !== \"unrecognized_keys\")) {\n		left.aborted = true;\n		return left;\n	}\n	return next._zod.run({\n		value: left.value,\n		issues: left.issues\n	}, ctx);\n}\nconst $ZodReadonly = $constructor(\"$ZodReadonly\", (inst, def) => {\n	$ZodType.init(inst, def);\n	defineLazyInternal(inst, \"propValues\", (zod) => zod.def.innerType._zod.propValues);\n	defineLazyInternal(inst, \"values\", (zod) => zod.def.innerType._zod.values);\n	defineLazyInternal(inst, \"optin\", (zod) => zod.def.innerType?._zod?.optin);\n	defineLazyInternal(inst, \"optout\", (zod) => zod.def.innerType?._zod?.optout);\n	inst._zod.parse = (payload, ctx) => {\n		if (ctx.direction === \"backward\") return def.innerType._zod.run(payload, ctx);\n		const result = def.innerType._zod.run(payload, ctx);\n		if (result instanceof Promise) return result.then(handleReadonlyResult);\n		return handleReadonlyResult(result);\n	};\n});\nfunction handleReadonlyResult(payload) {\n	if (!payload.memo) payload.value = Object.freeze(payload.value);\n	return payload;\n}\nconst $ZodCustom = $constructor(\"$ZodCustom\", (inst, def) => {\n	$ZodCheck.init(inst, def);\n	$ZodType.init(inst, def);\n	inst._zod.parse = (payload, _) => {\n		return payload;\n	};\n	inst._zod.check = (payload) => {\n		const input = payload.value;\n		const r = def.fn(input);\n		if (r instanceof Promise) return r.then((r) => handleRefineResult(r, payload, input, inst));\n		handleRefineResult(r, payload, input, inst);\n	};\n});\nfunction handleRefineResult(result, payload, input, inst) {\n	if (!result) {\n		const _iss = {\n			code: \"custom\",\n			input,\n			inst,\n			path: [...inst._zod.def.path ?? []],\n			continue: !inst._zod.def.abort\n		};\n		if (inst._zod.def.params) _iss.params = inst._zod.def.params;\n		payload.issues.push(issue(_iss));\n	}\n}\nvar $ZodCyclicError = class extends Error {\n	constructor() {\n		super(`Cannot parse a reference cycle that closes through a transform`);\n		this.name = \"ZodCyclicError\";\n	}\n};\nconst STATE = \"~memo\";\nconst NO_ISSUES = [];\nfunction isRef(value) {\n	return value !== null && typeof value === \"object\";\n}\nfunction cloneIssues(issues) {\n	return issues.map((iss) => iss.path ? {\n		...iss,\n		path: iss.path.slice()\n	} : { ...iss });\n}\nconst recursive = new WeakMap();\nconst NONE = 0;\nconst ASSUMED = 1;\nconst PROVEN = 2;\nfunction isRecursive(inst, stack, resolve) {\n	const cached = recursive.get(inst);\n	if (cached !== void 0) return cached ? PROVEN : NONE;\n	if (stack.has(inst)) return PROVEN;\n	stack.add(inst);\n	let result = NONE;\n	const check = (child) => {\n		if (result !== PROVEN && child?._zod) {\n			const answer = isRecursive(child, stack, resolve);\n			if (answer > result) result = answer;\n		}\n	};\n	const shape = (sh, spread) => {\n		let answer = NONE;\n		for (const key of Reflect.ownKeys(sh)) {\n			const desc = Object.getOwnPropertyDescriptor(sh, key);\n			if (spread && !desc.enumerable) continue;\n			const child = desc.get ? ASSUMED : desc.value?._zod ? isRecursive(desc.value, stack, resolve) : NONE;\n			if (child > answer) answer = child;\n		}\n		return answer;\n	};\n	const merge = (answer) => {\n		if (answer > result) result = answer;\n	};\n	const def = inst._zod.def;\n	switch (def.type) {\n		case \"object\": {\n			const raw = rawShape(def);\n			merge(raw ? shape(raw, true) : ASSUMED);\n			check(def.catchall);\n			break;\n		}\n		case \"array\":\n			check(def.element);\n			break;\n		case \"tuple\":\n			for (const el of def.items) check(el);\n			check(def.rest);\n			break;\n		case \"record\":\n		case \"map\":\n			check(def.keyType);\n			check(def.valueType);\n			break;\n		case \"set\":\n			check(def.valueType);\n			break;\n		case \"union\":\n			for (const el of def.options) check(el);\n			break;\n		case \"intersection\":\n			check(def.left);\n			check(def.right);\n			break;\n		case \"optional\":\n		case \"nullable\":\n		case \"default\":\n		case \"prefault\":\n		case \"catch\":\n		case \"readonly\":\n		case \"nonoptional\":\n		case \"promise\":\n		case \"success\":\n			check(def.innerType);\n			break;\n		case \"pipe\":\n			check(def.in);\n			check(def.out);\n			break;\n		case \"function\":\n			check(def.input);\n			check(def.output);\n			break;\n		case \"lazy\": {\n			const inner = def._cachedInner ?? (resolve ? inst._zod.innerType : void 0);\n			merge(inner ? isRecursive(inner, stack, false) : ASSUMED);\n			break;\n		}\n		case \"template_literal\":\n		case \"string\":\n		case \"number\":\n		case \"int\":\n		case \"boolean\":\n		case \"bigint\":\n		case \"symbol\":\n		case \"undefined\":\n		case \"null\":\n		case \"void\":\n		case \"never\":\n		case \"any\":\n		case \"unknown\":\n		case \"date\":\n		case \"nan\":\n		case \"enum\":\n		case \"literal\":\n		case \"file\":\n		case \"transform\":\n		case \"custom\": break;\n		default: for (const key in def) {\n			const desc = Object.getOwnPropertyDescriptor(def, key);\n			if (!desc || desc.get) continue;\n			const value = desc.value;\n			if (!value || typeof value !== \"object\") continue;\n			if (value._zod) check(value);\n			else if (Array.isArray(value)) for (const el of value) check(el);\n		}\n	}\n	stack.delete(inst);\n	return settle(inst, result);\n}\nfunction settle(inst, answer) {\n	if (answer !== ASSUMED) recursive.set(inst, answer === PROVEN);\n	return answer;\n}\nfunction bucketFor(state, inst) {\n	let bucket = state.buckets.get(inst);\n	if (!bucket) {\n		bucket = new WeakMap();\n		state.buckets.set(inst, bucket);\n	}\n	return bucket;\n}\nlet handoff;\nconst open = [];\nconst memo = {\n	alloc(_inst, payload, empty) {\n		const bucket = handoff;\n		if (!bucket) return empty;\n		handoff = void 0;\n		const entry = {\n			value: empty,\n			issues: null\n		};\n		bucket.set(payload.value, entry);\n		open.push(entry);\n		return empty;\n	},\n	guard(inst) {\n		var _a;\n		(_a = inst._zod).deferred ?? (_a.deferred = []);\n		inst._zod.deferred.push(() => {\n			const base = inst._zod.parse;\n			const wrapped = (payload, ctx) => {\n				if (ctx.direction !== \"backward\" && isBackEdge(ctx, payload.value)) throw new $ZodCyclicError();\n				return base(payload, ctx);\n			};\n			inst._zod.parse = wrapped;\n			if (inst._zod.run === base) inst._zod.run = wrapped;\n		});\n	},\n	attach(inst) {\n		var _a;\n		let isRecursiveInst;\n		let rechecked = false;\n		let lastCtx;\n		let lastBucket;\n		(_a = inst._zod).deferred ?? (_a.deferred = []);\n		inst._zod.deferred.push(() => {\n			const base = inst._zod.parse;\n			const wrapped = (payload, ctx) => {\n				if (isRecursiveInst === void 0) {\n					const walked = isRecursive(inst, new Set(), false);\n					if (walked === NONE) {\n						inst._zod.parse = base;\n						if (inst._zod.run === wrapped) inst._zod.run = base;\n						return base(payload, ctx);\n					}\n					if (walked === PROVEN || rechecked) isRecursiveInst = true;\n					else rechecked = true;\n				}\n				const input = payload.value;\n				if (!isRef(input)) return base(payload, ctx);\n				let state = ctx[STATE];\n				if (!state) {\n					state = {\n						buckets: new WeakMap(),\n						backEdges: void 0\n					};\n					ctx[STATE] = state;\n				}\n				let bucket;\n				if (lastCtx === ctx) bucket = lastBucket;\n				else {\n					bucket = bucketFor(state, inst);\n					lastCtx = ctx;\n					lastBucket = bucket;\n				}\n				const hit = bucket.get(input);\n				if (hit) {\n					payload.value = hit.value;\n					if (hit.issues) {\n						if (hit.issues.length) payload.issues.push(...cloneIssues(hit.issues));\n					} else {\n						payload.memo = true;\n						state.backEdges ?? (state.backEdges = new WeakSet());\n						state.backEdges.add(hit.value);\n					}\n					return payload;\n				}\n				handoff = bucket;\n				const depth = open.length;\n				const result = base(payload, ctx);\n				handoff = void 0;\n				const entry = open.length > depth ? open.pop() : void 0;\n				if (result instanceof Promise) return result.then((r) => {\n					if (entry) entry.issues = r.issues.length ? cloneIssues(r.issues) : NO_ISSUES;\n					return r;\n				});\n				if (entry) entry.issues = result.issues.length ? cloneIssues(result.issues) : NO_ISSUES;\n				return result;\n			};\n			inst._zod.parse = wrapped;\n			if (inst._zod.run === base) inst._zod.run = wrapped;\n		});\n	}\n};\nfunction memoizer() {\n	return memo;\n}\nfunction isBackEdge(ctx, value) {\n	const backEdges = ctx[STATE]?.backEdges;\n	return backEdges !== void 0 && isRef(value) && backEdges.has(value);\n}\nconst error = () => {\n	const Sizable = {\n		string: {\n			unit: \"characters\",\n			verb: \"to have\"\n		},\n		file: {\n			unit: \"bytes\",\n			verb: \"to have\"\n		},\n		array: {\n			unit: \"items\",\n			verb: \"to have\"\n		},\n		set: {\n			unit: \"items\",\n			verb: \"to have\"\n		},\n		map: {\n			unit: \"entries\",\n			verb: \"to have\"\n		}\n	};\n	function getSizing(origin) {\n		return Sizable[origin] ?? null;\n	}\n	const FormatDictionary = {\n		regex: \"input\",\n		email: \"email address\",\n		url: \"URL\",\n		emoji: \"emoji\",\n		uuid: \"UUID\",\n		uuidv4: \"UUIDv4\",\n		uuidv6: \"UUIDv6\",\n		nanoid: \"nanoid\",\n		guid: \"GUID\",\n		cuid: \"cuid\",\n		cuid2: \"cuid2\",\n		ulid: \"ULID\",\n		xid: \"XID\",\n		ksuid: \"KSUID\",\n		datetime: \"ISO datetime\",\n		date: \"ISO date\",\n		time: \"ISO time\",\n		duration: \"ISO duration\",\n		ipv4: \"IPv4 address\",\n		ipv6: \"IPv6 address\",\n		mac: \"MAC address\",\n		cidrv4: \"IPv4 range\",\n		cidrv6: \"IPv6 range\",\n		base64: \"base64-encoded string\",\n		base64url: \"base64url-encoded string\",\n		json_string: \"JSON string\",\n		e164: \"E.164 number\",\n		currency_code: \"currency code\",\n		credit_card: \"credit card number\",\n		iban: \"IBAN\",\n		jwt: \"JWT\",\n		template_literal: \"input\"\n	};\n	const TypeDictionary = { nan: \"NaN\" };\n	function getTypeName(type, input) {\n		if (type === \"number\" && typeof input === \"number\" && !Number.isFinite(input)) return String(input);\n		return TypeDictionary[type] ?? type;\n	}\n	return (issue) => {\n		switch (issue.code) {\n			case \"invalid_type\": return `Invalid input: expected ${getTypeName(issue.expected)}, received ${getTypeName(parsedType(issue.input), issue.input)}`;\n			case \"invalid_value\":\n				if (issue.values.length === 1) return `Invalid input: expected ${stringifyPrimitive(issue.values[0])}`;\n				return `Invalid option: expected one of ${joinValues(issue.values, \"|\")}`;\n			case \"too_big\": {\n				const adj = issue.exact ? \"exactly \" : issue.inclusive ? \"<=\" : \"<\";\n				const sizing = getSizing(issue.origin);\n				if (sizing) return `Too big: expected ${issue.origin ?? \"value\"} to have ${adj}${issue.maximum.toString()} ${sizing.unit ?? \"elements\"}`;\n				return `Too big: expected ${issue.origin ?? \"value\"} to be ${adj}${issue.maximum.toString()}`;\n			}\n			case \"too_small\": {\n				const adj = issue.exact ? \"exactly \" : issue.inclusive ? \">=\" : \">\";\n				const sizing = getSizing(issue.origin);\n				if (sizing) return `Too small: expected ${issue.origin} to have ${adj}${issue.minimum.toString()} ${sizing.unit}`;\n				return `Too small: expected ${issue.origin} to be ${adj}${issue.minimum.toString()}`;\n			}\n			case \"invalid_format\": {\n				const _issue = issue;\n				if (_issue.format === \"starts_with\") return `Invalid string: must start with \"${_issue.prefix}\"`;\n				if (_issue.format === \"ends_with\") return `Invalid string: must end with \"${_issue.suffix}\"`;\n				if (_issue.format === \"includes\") return `Invalid string: must include \"${_issue.includes}\"`;\n				if (_issue.format === \"regex\") return `Invalid string: must match pattern ${_issue.pattern}`;\n				return `Invalid ${FormatDictionary[_issue.format] ?? issue.format}`;\n			}\n			case \"not_multiple_of\": return `Invalid number: must be a multiple of ${issue.divisor}`;\n			case \"unrecognized_keys\": return `Unrecognized key${issue.keys.length > 1 ? \"s\" : \"\"}: ${joinValues(issue.keys, \", \")}`;\n			case \"invalid_key\": return `Invalid key in ${issue.origin}`;\n			case \"invalid_union\":\n				if (issue.options && Array.isArray(issue.options) && issue.options.length > 0) return `Invalid discriminator value. Expected ${issue.options.map((o) => `'${o}'`).join(\" | \")}`;\n				if (issue.inclusive === false) return \"Invalid input: more than one option matched\";\n				return \"Invalid input\";\n			case \"invalid_element\": return `Invalid value in ${issue.origin}`;\n			default: return `Invalid input`;\n		}\n	};\n};\nfunction en_default() {\n	return { localeError: error() };\n}\nvar _a;\nvar $ZodRegistry = class {\n	constructor() {\n		this._map = new WeakMap();\n		this._idmap = new Map();\n	}\n	add(schema, ..._meta) {\n		const meta = _meta[0];\n		this._map.set(schema, meta);\n		if (meta && typeof meta === \"object\" && \"id\" in meta) this._idmap.set(meta.id, schema);\n		return this;\n	}\n	clear() {\n		this._map = new WeakMap();\n		this._idmap = new Map();\n		return this;\n	}\n	remove(schema) {\n		const meta = this._map.get(schema);\n		if (meta && typeof meta === \"object\" && \"id\" in meta) this._idmap.delete(meta.id);\n		this._map.delete(schema);\n		return this;\n	}\n	get(schema) {\n		const p = schema._zod.parent;\n		if (p) {\n			const pm = { ...this.get(p) ?? {} };\n			delete pm.id;\n			const f = {\n				...pm,\n				...this._map.get(schema)\n			};\n			return Object.keys(f).length ? f : void 0;\n		}\n		return this._map.get(schema);\n	}\n	has(schema) {\n		return this._map.has(schema);\n	}\n};\nfunction registry() {\n	return new $ZodRegistry();\n}\n(_a = globalThis).__zod_globalRegistry ?? (_a.__zod_globalRegistry = registry());\nconst globalRegistry = globalThis.__zod_globalRegistry;\nfunction snapshotChecks(def) {\n	if (def.checks) def.checks = [...def.checks];\n	return def;\n}\nfunction _string(Class, params) {\n	return new Class(snapshotChecks({\n		type: \"string\",\n		...normalizeParams(params)\n	}));\n}\nfunction _email(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"email\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _guid(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"guid\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _uuid(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"uuid\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _uuidv4(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"uuid\",\n		check: \"string_format\",\n		abort: false,\n		version: \"v4\",\n		...normalizeParams(params)\n	});\n}\nfunction _uuidv6(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"uuid\",\n		check: \"string_format\",\n		abort: false,\n		version: \"v6\",\n		...normalizeParams(params)\n	});\n}\nfunction _uuidv7(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"uuid\",\n		check: \"string_format\",\n		abort: false,\n		version: \"v7\",\n		...normalizeParams(params)\n	});\n}\nfunction _url(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"url\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _emoji(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"emoji\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _nanoid(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"nanoid\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _cuid(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"cuid\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _cuid2(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"cuid2\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _ulid(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"ulid\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _xid(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"xid\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _ksuid(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"ksuid\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _ipv4(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"ipv4\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _ipv6(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"ipv6\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _cidrv4(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"cidrv4\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _cidrv6(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"cidrv6\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _base64(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"base64\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _base64url(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"base64url\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _e164(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"e164\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _jwt(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"jwt\",\n		check: \"string_format\",\n		abort: false,\n		...normalizeParams(params)\n	});\n}\nfunction _isoDateTime(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"datetime\",\n		check: \"string_format\",\n		offset: false,\n		local: false,\n		precision: null,\n		...normalizeParams(params)\n	});\n}\nfunction _isoDate(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"date\",\n		check: \"string_format\",\n		...normalizeParams(params)\n	});\n}\nfunction _isoTime(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"time\",\n		check: \"string_format\",\n		precision: null,\n		...normalizeParams(params)\n	});\n}\nfunction _isoDuration(Class, params) {\n	return new Class({\n		type: \"string\",\n		format: \"duration\",\n		check: \"string_format\",\n		...normalizeParams(params)\n	});\n}\nfunction _number(Class, params) {\n	return new Class(snapshotChecks({\n		type: \"number\",\n		checks: [],\n		...normalizeParams(params)\n	}));\n}\nfunction _int(Class, params) {\n	return new Class({\n		type: \"number\",\n		check: \"number_format\",\n		abort: false,\n		format: \"safeint\",\n		...normalizeParams(params)\n	});\n}\nfunction _unknown(Class) {\n	return new Class({ type: \"unknown\" });\n}\nfunction _never(Class, params) {\n	return new Class({\n		type: \"never\",\n		...normalizeParams(params)\n	});\n}\nfunction _lt(value, params) {\n	return new $ZodCheckLessThan({\n		check: \"less_than\",\n		...normalizeParams(params),\n		value,\n		inclusive: false\n	});\n}\nfunction _lte(value, params) {\n	return new $ZodCheckLessThan({\n		check: \"less_than\",\n		...normalizeParams(params),\n		value,\n		inclusive: true\n	});\n}\nfunction _gt(value, params) {\n	return new $ZodCheckGreaterThan({\n		check: \"greater_than\",\n		...normalizeParams(params),\n		value,\n		inclusive: false\n	});\n}\nfunction _gte(value, params) {\n	return new $ZodCheckGreaterThan({\n		check: \"greater_than\",\n		...normalizeParams(params),\n		value,\n		inclusive: true\n	});\n}\nfunction _multipleOf(value, params) {\n	return new $ZodCheckMultipleOf({\n		check: \"multiple_of\",\n		...normalizeParams(params),\n		value\n	});\n}\nfunction _maxLength(maximum, params) {\n	return new $ZodCheckMaxLength({\n		check: \"max_length\",\n		...normalizeParams(params),\n		maximum\n	});\n}\nfunction _minLength(minimum, params) {\n	return new $ZodCheckMinLength({\n		check: \"min_length\",\n		...normalizeParams(params),\n		minimum\n	});\n}\nfunction _length(length, params) {\n	return new $ZodCheckLengthEquals({\n		check: \"length_equals\",\n		...normalizeParams(params),\n		length\n	});\n}\nfunction _regex(pattern, params) {\n	return new $ZodCheckRegex({\n		check: \"string_format\",\n		format: \"regex\",\n		...normalizeParams(params),\n		pattern\n	});\n}\nfunction _lowercase(params) {\n	return new $ZodCheckLowerCase({\n		check: \"string_format\",\n		format: \"lowercase\",\n		...normalizeParams(params)\n	});\n}\nfunction _uppercase(params) {\n	return new $ZodCheckUpperCase({\n		check: \"string_format\",\n		format: \"uppercase\",\n		...normalizeParams(params)\n	});\n}\nfunction _includes(includes, params) {\n	return new $ZodCheckIncludes({\n		check: \"string_format\",\n		format: \"includes\",\n		...normalizeParams(params),\n		includes\n	});\n}\nfunction _startsWith(prefix, params) {\n	return new $ZodCheckStartsWith({\n		check: \"string_format\",\n		format: \"starts_with\",\n		...normalizeParams(params),\n		prefix\n	});\n}\nfunction _endsWith(suffix, params) {\n	return new $ZodCheckEndsWith({\n		check: \"string_format\",\n		format: \"ends_with\",\n		...normalizeParams(params),\n		suffix\n	});\n}\nfunction _overwrite(tx) {\n	return new $ZodCheckOverwrite({\n		check: \"overwrite\",\n		tx\n	});\n}\nfunction _normalize(form) {\n	return _overwrite((input) => input.normalize(form));\n}\nfunction _trim() {\n	return _overwrite((input) => input.trim());\n}\nfunction _toLowerCase() {\n	return _overwrite((input) => input.toLowerCase());\n}\nfunction _toUpperCase() {\n	return _overwrite((input) => input.toUpperCase());\n}\nfunction _slugify() {\n	return _overwrite((input) => slugify(input));\n}\nfunction _array(Class, element, params) {\n	return new Class({\n		type: \"array\",\n		element,\n		...normalizeParams(params)\n	});\n}\nfunction _refine(Class, fn, _params) {\n	return new Class({\n		type: \"custom\",\n		check: \"custom\",\n		fn,\n		...normalizeParams(_params)\n	});\n}\nfunction _superRefine(fn, params) {\n	const ch = _check((payload) => {\n		payload.addIssue = (issue$2) => {\n			if (typeof issue$2 === \"string\") payload.issues.push(issue(issue$2, payload.value, ch._zod.def));\n			else {\n				const _issue = issue$2;\n				if (_issue.fatal) _issue.continue = false;\n				_issue.code ?? (_issue.code = \"custom\");\n				if (!(\"input\" in _issue)) _issue.input = payload.value;\n				_issue.inst ?? (_issue.inst = ch);\n				_issue.continue ?? (_issue.continue = !ch._zod.def.abort);\n				payload.issues.push(issue(_issue));\n			}\n		};\n		return fn(payload.value, payload);\n	}, params);\n	return ch;\n}\nfunction _check(fn, params) {\n	const ch = new $ZodCheck({\n		check: \"custom\",\n		...normalizeParams(params)\n	});\n	ch._zod.check = fn;\n	return ch;\n}\nfunction assignProps(target, ...sources) {\n	for (const source of sources) for (const key of Reflect.ownKeys(source)) if (Object.prototype.propertyIsEnumerable.call(source, key)) assignProp(target, key, source[key]);\n	return target;\n}\nfunction initializeContext(params) {\n	let target = params?.target ?? \"draft-2020-12\";\n	if (target === \"draft-4\") target = \"draft-04\";\n	if (target === \"draft-7\") target = \"draft-07\";\n	return {\n		processors: params.processors ?? {},\n		metadataRegistry: params?.metadata ?? globalRegistry,\n		target,\n		unrepresentable: params?.unrepresentable ?? \"throw\",\n		override: params?.override ?? (() => {}),\n		io: params?.io ?? \"output\",\n		counter: 0,\n		seen: new Map(),\n		sharedDefsExtractedFor: void 0,\n		sharedEmitDoneFor: void 0,\n		cycles: params?.cycles ?? \"ref\",\n		reused: params?.reused ?? \"inline\",\n		intersections: [],\n		deferred: [],\n		external: params?.external ?? void 0\n	};\n}\nfunction handleUnrepresentable(schema, ctx, json, params, message) {\n	const result = typeof ctx.unrepresentable === \"function\" ? ctx.unrepresentable({\n		zodSchema: schema,\n		path: params.path,\n		message\n	}) : ctx.unrepresentable;\n	if (result === \"any\") return false;\n	if (result === void 0 || result === \"throw\") throw new Error(message);\n	Object.assign(json, result);\n	return true;\n}\nfunction processSchema(schema, ctx, _params = {\n	path: [],\n	schemaPath: []\n}) {\n	var _a;\n	const def = schema._zod.def;\n	const seen = ctx.seen.get(schema);\n	if (seen) {\n		seen.count++;\n		if (_params.schemaPath.includes(schema)) seen.cycle = _params.path;\n		return seen.schema;\n	}\n	const result = {\n		schema: {},\n		count: 1,\n		cycle: void 0,\n		path: _params.path\n	};\n	ctx.seen.set(schema, result);\n	ctx.sharedDefsExtractedFor = void 0;\n	ctx.sharedEmitDoneFor = void 0;\n	const overrideSchema = schema._zod.toJSONSchema?.();\n	if (overrideSchema) result.schema = overrideSchema;\n	else {\n		const params = {\n			..._params,\n			schemaPath: [..._params.schemaPath, schema],\n			path: _params.path\n		};\n		if (schema._zod.processJSONSchema) schema._zod.processJSONSchema(ctx, result.schema, params);\n		else {\n			const _json = result.schema;\n			const processor = ctx.processors[def.type];\n			if (!processor) throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);\n			processor(schema, ctx, _json, params);\n		}\n		const parent = schema._zod.parent;\n		if (parent) {\n			if (!result.ref) result.ref = parent;\n			processSchema(parent, ctx, params);\n			ctx.seen.get(parent).isParent = true;\n		}\n	}\n	const meta = ctx.metadataRegistry.get(schema);\n	if (meta) assignProps(result.schema, meta);\n	if (ctx.io === \"input\" && isTransforming(schema)) {\n		delete result.schema.examples;\n		delete result.schema.default;\n	}\n	if (ctx.io === \"input\" && \"_prefault\" in result.schema) (_a = result.schema).default ?? (_a.default = result.schema._prefault);\n	delete result.schema._prefault;\n	return ctx.seen.get(schema).schema;\n}\nfunction encodeJSONPointerSegment(segment) {\n	return segment.replace(/~/g, \"~0\").replace(/\\//g, \"~1\");\n}\nfunction extractDefs(ctx, schema) {\n	const root = ctx.seen.get(schema);\n	if (!root) throw new Error(\"Unprocessed schema. This is a bug in Zod.\");\n	if (ctx.external && ctx.sharedDefsExtractedFor === ctx.external) return;\n	const idToSchema = new Map();\n	for (const entry of ctx.seen.entries()) {\n		const id = ctx.metadataRegistry.get(entry[0])?.id;\n		if (id) {\n			const existing = idToSchema.get(id);\n			if (existing && existing !== entry[0]) throw new Error(`Duplicate schema id \"${id}\" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);\n			idToSchema.set(id, entry[0]);\n		}\n	}\n	const makeURI = (entry) => {\n		const defsSegment = ctx.target === \"draft-2020-12\" ? \"$defs\" : \"definitions\";\n		if (ctx.external) {\n			const externalId = ctx.external.registry.get(entry[0])?.id;\n			const uriGenerator = ctx.external.uri ?? ((id) => id);\n			if (externalId) return { ref: uriGenerator(externalId) };\n			const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;\n			entry[1].defId = id;\n			return {\n				defId: id,\n				ref: `${uriGenerator(\"__shared\")}#/${defsSegment}/${encodeJSONPointerSegment(id)}`\n			};\n		}\n		const uriPrefix = `#`;\n		const defUriPrefix = `${uriPrefix}/${defsSegment}/`;\n		if (entry[1] === root && !entry[1].schema.id) return { ref: uriPrefix };\n		const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;\n		return {\n			defId,\n			ref: defUriPrefix + encodeJSONPointerSegment(defId)\n		};\n	};\n	const extractToDef = (entry) => {\n		if (entry[1].schema.$ref) return;\n		const seen = entry[1];\n		const { ref, defId } = makeURI(entry);\n		seen.def = { ...seen.schema };\n		if (defId) seen.defId = defId;\n		const schema = seen.schema;\n		for (const key in schema) delete schema[key];\n		schema.$ref = ref;\n	};\n	if (ctx.cycles === \"throw\") for (const entry of ctx.seen.entries()) {\n		const seen = entry[1];\n		if (seen.cycle) throw new Error(`Cycle detected: #/${seen.cycle?.join(\"/\")}/<root>\n\nSet the \\`cycles\\` parameter to \\`\"ref\"\\` to resolve cyclical schemas with defs.`);\n	}\n	for (const entry of ctx.seen.entries()) {\n		const seen = entry[1];\n		if (schema === entry[0]) {\n			extractToDef(entry);\n			continue;\n		}\n		if (ctx.external) {\n			const ext = ctx.external.registry.get(entry[0])?.id;\n			if (schema !== entry[0] && ext) {\n				extractToDef(entry);\n				continue;\n			}\n		}\n		if (ctx.metadataRegistry.get(entry[0])?.id) {\n			extractToDef(entry);\n			continue;\n		}\n		if (seen.cycle) {\n			extractToDef(entry);\n			continue;\n		}\n		if (seen.count > 1) {\n			if (ctx.reused === \"ref\") extractToDef(entry);\n		}\n	}\n	if (ctx.external) ctx.sharedDefsExtractedFor = ctx.external;\n}\nfunction compactTypeUnion(schema) {\n	const options = schema.anyOf;\n	if (!Array.isArray(options) || options.length === 0 || schema.type !== void 0) return;\n	const types = [];\n	for (const option of options) {\n		if (!option || typeof option !== \"object\") return;\n		compactTypeUnion(option);\n		const keys = Object.keys(option);\n		if (keys.length !== 1 || keys[0] !== \"type\") return;\n		const type = option.type;\n		for (const member of Array.isArray(type) ? type : [type]) {\n			if (typeof member !== \"string\") return;\n			if (!types.includes(member)) types.push(member);\n		}\n	}\n	delete schema.anyOf;\n	schema.type = types.length === 1 ? types[0] : types;\n}\nconst FOLDABLE_KEYS = new Set([\n	\"type\",\n	\"properties\",\n	\"required\",\n	\"additionalProperties\"\n]);\nconst UNION_KEYS = [\"oneOf\", \"anyOf\"];\nfunction undeclaredConstraint(member) {\n	const extra = member.additionalProperties;\n	if (extra === void 0 || extra === false || typeof extra !== \"object\" || extra === null) return null;\n	return Object.keys(extra).length ? extra : null;\n}\nfunction foldObjects(members) {\n	const objects = [];\n	for (const member of members) {\n		if (typeof member !== \"object\" || member.type !== \"object\") return null;\n		for (const key in member) if (!FOLDABLE_KEYS.has(key)) return null;\n		objects.push(member);\n	}\n	const properties = {};\n	const required = new Set();\n	for (const object of objects) {\n		for (const key in object.properties) {\n			if (Object.prototype.hasOwnProperty.call(properties, key)) continue;\n			const parts = [];\n			for (const other of objects) {\n				const part = other.properties?.[key] ?? undeclaredConstraint(other);\n				if (part === null || part === void 0) continue;\n				if (!parts.some((seen) => JSON.stringify(seen) === JSON.stringify(part))) parts.push(part);\n			}\n			assignProp(properties, key, parts.length === 1 ? parts[0] : foldObjects(parts) ?? { allOf: parts });\n		}\n		for (const key of object.required ?? []) required.add(key);\n	}\n	const folded = {\n		type: \"object\",\n		properties\n	};\n	if (required.size) folded.required = [...required];\n	if (objects.every((object) => object.additionalProperties === false)) folded.additionalProperties = false;\n	else {\n		const constraints = [];\n		for (const object of objects) {\n			const constraint = undeclaredConstraint(object);\n			if (constraint && !constraints.some((seen) => JSON.stringify(seen) === JSON.stringify(constraint))) constraints.push(constraint);\n		}\n		if (constraints.length === 1) folded.additionalProperties = constraints[0];\n		else if (constraints.length > 1) folded.additionalProperties = { allOf: constraints };\n	}\n	return folded;\n}\nfunction foldIntersection(json) {\n	const allOf = json.allOf;\n	if (!Array.isArray(allOf) || allOf.length < 2) return;\n	for (const key of FOLDABLE_KEYS) if (key in json) return;\n	const unions = allOf.filter((m) => UNION_KEYS.some((k) => Array.isArray(m[k])));\n	let folded = null;\n	if (!unions.length) folded = foldObjects(allOf);\n	else {\n		const union = unions[0];\n		const keyword = UNION_KEYS.find((k) => Array.isArray(union[k]));\n		if (Object.keys(union).length !== 1) return;\n		const rest = allOf.filter((m) => m !== union);\n		const branches = union[keyword].map((branch) => foldObjects([...rest, branch]));\n		if (branches.some((b) => !b)) return;\n		folded = { [keyword]: branches };\n	}\n	if (!folded) return;\n	delete json.allOf;\n	assignProps(json, folded);\n}\nfunction finalize(ctx, schema) {\n	const root = ctx.seen.get(schema);\n	if (!root) throw new Error(\"Unprocessed schema. This is a bug in Zod.\");\n	const flattenRef = (zodSchema) => {\n		const seen = ctx.seen.get(zodSchema);\n		if (seen.ref === null) return;\n		const schema = seen.def ?? seen.schema;\n		const _cached = { ...schema };\n		const ref = seen.ref;\n		seen.ref = null;\n		if (ref) {\n			flattenRef(ref);\n			const refSeen = ctx.seen.get(ref);\n			const refSchema = refSeen.schema;\n			if (refSchema.$ref && (ctx.target === \"draft-07\" || ctx.target === \"draft-04\" || ctx.target === \"openapi-3.0\")) {\n				schema.allOf = schema.allOf ?? [];\n				schema.allOf.push(refSchema);\n			} else assignProps(schema, refSchema);\n			assignProps(schema, _cached);\n			if (zodSchema._zod.parent === ref) for (const key in schema) {\n				if (key === \"$ref\" || key === \"allOf\") continue;\n				if (!(key in _cached)) delete schema[key];\n			}\n			if (refSchema.$ref && refSeen.def) for (const key in schema) {\n				if (key === \"$ref\" || key === \"allOf\") continue;\n				if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) delete schema[key];\n			}\n		}\n		const parent = zodSchema._zod.parent;\n		if (parent && parent !== ref) {\n			flattenRef(parent);\n			const parentSeen = ctx.seen.get(parent);\n			if (parentSeen?.schema.$ref) {\n				schema.$ref = parentSeen.schema.$ref;\n				if (parentSeen.def) for (const key in schema) {\n					if (key === \"$ref\" || key === \"allOf\") continue;\n					if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) delete schema[key];\n				}\n			}\n		}\n		ctx.override({\n			zodSchema,\n			jsonSchema: schema,\n			path: seen.path ?? []\n		});\n	};\n	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) {\n		for (const entry of [...ctx.seen.entries()].reverse()) flattenRef(entry[0]);\n		if (ctx.target !== \"openapi-3.0\") for (const entry of ctx.seen.entries()) compactTypeUnion(entry[1].def ?? entry[1].schema);\n		for (const rewrite of ctx.deferred) rewrite();\n		if (ctx.intersections.length) {\n			const carriers = new Map();\n			for (const seen of ctx.seen.values()) for (const json of [seen.schema, seen.def]) {\n				const allOf = json?.allOf;\n				if (!Array.isArray(allOf)) continue;\n				const existing = carriers.get(allOf);\n				if (existing) existing.push(json);\n				else carriers.set(allOf, [json]);\n			}\n			for (const allOf of ctx.intersections) for (const json of carriers.get(allOf) ?? []) foldIntersection(json);\n		}\n	}\n	const result = {};\n	if (ctx.target === \"draft-2020-12\") result.$schema = \"https://json-schema.org/draft/2020-12/schema\";\n	else if (ctx.target === \"draft-07\") result.$schema = \"http://json-schema.org/draft-07/schema#\";\n	else if (ctx.target === \"draft-04\") result.$schema = \"http://json-schema.org/draft-04/schema#\";\n	else if (ctx.target === \"openapi-3.0\") {}\n	if (ctx.external?.uri) {\n		const id = ctx.external.registry.get(schema)?.id;\n		if (!id) throw new Error(\"Schema is missing an `id` property\");\n		result.$id = ctx.external.uri(id);\n	}\n	assignProps(result, root.defId ? root.schema : root.def ?? root.schema);\n	const rootMetaId = ctx.metadataRegistry.get(schema)?.id;\n	if (rootMetaId !== void 0 && result.id === rootMetaId) delete result.id;\n	const defs = ctx.external?.defs ?? {};\n	if (!ctx.external || ctx.sharedEmitDoneFor !== ctx.external) for (const entry of ctx.seen.entries()) {\n		const seen = entry[1];\n		if (seen.def && seen.defId) {\n			if (seen.def.id === seen.defId) delete seen.def.id;\n			assignProp(defs, seen.defId, seen.def);\n		}\n	}\n	if (ctx.external) ctx.sharedEmitDoneFor = ctx.external;\n	if (ctx.external) {} else if (Object.keys(defs).length > 0) {\n		if (ctx.target === \"draft-2020-12\") result.$defs = defs;\n		else result.definitions = defs;\n	}\n	try {\n		const finalized = JSON.parse(JSON.stringify(result));\n		Object.defineProperty(finalized, \"~standard\", {\n			value: {\n				...schema[\"~standard\"],\n				jsonSchema: {\n					input: createStandardJSONSchemaMethod(schema, \"input\", ctx.processors),\n					output: createStandardJSONSchemaMethod(schema, \"output\", ctx.processors)\n				}\n			},\n			enumerable: false,\n			writable: false\n		});\n		return finalized;\n	} catch (_err) {\n		throw new Error(\"Error converting schema to JSON.\");\n	}\n}\nfunction isTransforming(_schema, _ctx) {\n	const ctx = _ctx ?? { seen: new Set() };\n	if (ctx.seen.has(_schema)) return false;\n	ctx.seen.add(_schema);\n	const def = _schema._zod.def;\n	if (def.type === \"transform\") return true;\n	if (def.type === \"array\") return isTransforming(def.element, ctx);\n	if (def.type === \"set\") return isTransforming(def.valueType, ctx);\n	if (def.type === \"lazy\") return isTransforming(def.getter(), ctx);\n	if (def.type === \"promise\" || def.type === \"optional\" || def.type === \"nonoptional\" || def.type === \"nullable\" || def.type === \"readonly\" || def.type === \"default\" || def.type === \"prefault\" || def.type === \"catch\") return isTransforming(def.innerType, ctx);\n	if (def.type === \"intersection\") return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);\n	if (def.type === \"record\" || def.type === \"map\") return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);\n	if (def.type === \"pipe\") {\n		if (_schema._zod.traits.has(\"$ZodCodec\")) return true;\n		return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);\n	}\n	if (def.type === \"object\") {\n		for (const key in def.shape) if (isTransforming(def.shape[key], ctx)) return true;\n		return false;\n	}\n	if (def.type === \"union\") {\n		for (const option of def.options) if (isTransforming(option, ctx)) return true;\n		return false;\n	}\n	if (def.type === \"tuple\") {\n		for (const item of def.items) if (isTransforming(item, ctx)) return true;\n		if (def.rest && isTransforming(def.rest, ctx)) return true;\n		return false;\n	}\n	return false;\n}\nconst createToJSONSchemaMethod = (schema, processors = {}) => (params) => {\n	const ctx = initializeContext({\n		...params,\n		processors\n	});\n	processSchema(schema, ctx);\n	extractDefs(ctx, schema);\n	return finalize(ctx, schema);\n};\nconst createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {\n	const { libraryOptions, target } = params ?? {};\n	const ctx = initializeContext({\n		...libraryOptions ?? {},\n		target,\n		io,\n		processors\n	});\n	processSchema(schema, ctx);\n	extractDefs(ctx, schema);\n	return finalize(ctx, schema);\n};\nconst narrowMin = (agg, key, value) => {\n	if (agg[key] === void 0 || value > agg[key]) agg[key] = value;\n};\nconst narrowMax = (agg, key, value) => {\n	if (agg[key] === void 0 || value < agg[key]) agg[key] = value;\n};\nconst narrowBoth = (agg, value) => {\n	narrowMin(agg, \"minimum\", value);\n	narrowMax(agg, \"maximum\", value);\n};\nconst addDivisor = (agg, value) => {\n	agg.multipleOf ?? (agg.multipleOf = []);\n	if (!agg.multipleOf.includes(value)) agg.multipleOf.push(value);\n};\nconst addPattern = (agg, pattern) => {\n	agg.patterns ?? (agg.patterns = new Set());\n	agg.patterns.add(pattern);\n};\nconst intersectMime = (agg, mime) => {\n	agg.mime = agg.mime ? agg.mime.filter((m) => mime.includes(m)) : [...mime];\n};\nconst setFormat = (agg, format) => {\n	agg.format = format;\n	if (format.includes(\"int\")) agg.isInt = true;\n};\nconst minContributor = (agg, def) => narrowMin(agg, \"minimum\", def.minimum);\nconst maxContributor = (agg, def) => narrowMax(agg, \"maximum\", def.maximum);\nconst formatContributor = (ranges) => (agg, def) => {\n	setFormat(agg, def.format);\n	const [minimum, maximum] = ranges[def.format];\n	narrowMin(agg, \"minimum\", minimum);\n	narrowMax(agg, \"maximum\", maximum);\n};\nconst contributors = {\n	greater_than: (agg, def) => narrowMin(agg, def.inclusive ? \"minimum\" : \"exclusiveMinimum\", def.value),\n	less_than: (agg, def) => narrowMax(agg, def.inclusive ? \"maximum\" : \"exclusiveMaximum\", def.value),\n	multiple_of: (agg, def) => addDivisor(agg, def.value),\n	number_format: formatContributor(NUMBER_FORMAT_RANGES),\n	bigint_format: formatContributor(BIGINT_FORMAT_RANGES),\n	min_length: minContributor,\n	max_length: maxContributor,\n	length_equals: (agg, def) => narrowBoth(agg, def.length),\n	min_size: minContributor,\n	max_size: maxContributor,\n	size_equals: (agg, def) => narrowBoth(agg, def.size),\n	string_format: (agg, def) => {\n		setFormat(agg, def.format);\n		if (def.pattern) addPattern(agg, def.pattern);\n		if (def.format === \"base64\" || def.format === \"base64url\") agg.contentEncoding = def.format;\n		if (def.local || def.precision === -1) agg.laxFormat = true;\n	},\n	mime_type: (agg, def) => intersectMime(agg, def.mime)\n};\nfunction aggregateChecks(schema) {\n	const agg = {};\n	const def = schema._zod.def;\n	const list = schema._zod.traits.has(\"$ZodCheck\") ? [schema, ...def.checks ?? []] : def.checks ?? [];\n	for (const ch of list) contributors[ch._zod.def.check]?.(agg, ch._zod.def);\n	const bag = schema._zod.bag;\n	if (bag.minimum !== void 0) narrowMin(agg, \"minimum\", bag.minimum);\n	if (bag.exclusiveMinimum !== void 0) narrowMin(agg, \"exclusiveMinimum\", bag.exclusiveMinimum);\n	if (bag.maximum !== void 0) narrowMax(agg, \"maximum\", bag.maximum);\n	if (bag.exclusiveMaximum !== void 0) narrowMax(agg, \"exclusiveMaximum\", bag.exclusiveMaximum);\n	if (bag.multipleOf !== void 0) addDivisor(agg, bag.multipleOf);\n	if (bag.format !== void 0) {\n		agg.format ?? (agg.format = bag.format);\n		if (bag.format.includes(\"int\")) agg.isInt = true;\n	}\n	if (bag.mime) intersectMime(agg, bag.mime);\n	for (const pattern of bag.patterns ?? []) addPattern(agg, pattern);\n	return agg;\n}\nconst formatMap = {\n	guid: \"uuid\",\n	url: \"uri\",\n	datetime: \"date-time\",\n	json_string: \"json-string\",\n	regex: \"\"\n};\nconst exactPatterns = new Map([[base64Charset, base64], [base64urlCharset, base64url]]);\nconst exactPattern = (p) => exactPatterns.get(p) ?? p;\nconst stringProcessor = (schema, ctx, _json, _params) => {\n	const json = _json;\n	json.type = \"string\";\n	const { minimum, maximum, format, patterns, contentEncoding, laxFormat } = aggregateChecks(schema);\n	if (typeof minimum === \"number\") json.minLength = minimum;\n	if (typeof maximum === \"number\") json.maxLength = maximum;\n	if (format) {\n		json.format = formatMap[format] ?? format;\n		if (json.format === \"\") delete json.format;\n		if (format === \"time\" || laxFormat) delete json.format;\n	}\n	if (contentEncoding) json.contentEncoding = contentEncoding;\n	if (patterns && patterns.size > 0) {\n		const patternList = [...patterns].map(exactPattern);\n		if (patternList.length === 1) json.pattern = patternList[0].source;\n		else if (patternList.length > 1) json.allOf = [...patternList.map((regex) => ({\n			...ctx.target === \"draft-07\" || ctx.target === \"draft-04\" || ctx.target === \"openapi-3.0\" ? { type: \"string\" } : {},\n			pattern: regex.source\n		}))];\n	}\n};\nconst numberProcessor = (schema, ctx, _json, params) => {\n	const json = _json;\n	const { minimum, maximum, multipleOf, exclusiveMaximum, exclusiveMinimum, isInt } = aggregateChecks(schema);\n	json.type = isInt ? \"integer\" : \"number\";\n	const exMin = typeof exclusiveMinimum === \"number\" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);\n	const exMax = typeof exclusiveMaximum === \"number\" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);\n	const legacy = ctx.target === \"draft-04\" || ctx.target === \"openapi-3.0\";\n	if (exMin) {\n		if (legacy) {\n			json.minimum = exclusiveMinimum;\n			json.exclusiveMinimum = true;\n		} else json.exclusiveMinimum = exclusiveMinimum;\n	} else if (typeof minimum === \"number\") json.minimum = minimum;\n	if (exMax) {\n		if (legacy) {\n			json.maximum = exclusiveMaximum;\n			json.exclusiveMaximum = true;\n		} else json.exclusiveMaximum = exclusiveMaximum;\n	} else if (typeof maximum === \"number\") json.maximum = maximum;\n	if (multipleOf) {\n		const divisors = new Set();\n		for (const divisor of multipleOf) if (Number.isFinite(divisor) && divisor !== 0) divisors.add(Math.abs(divisor));\n		else handleUnrepresentable(schema, ctx, json, params, `A multipleOf divisor of ${divisor} cannot be represented in JSON Schema`);\n		const [first, ...rest] = divisors;\n		if (first !== void 0) json.multipleOf = first;\n		if (rest.length) json.allOf = [...json.allOf ?? [], ...rest.map((m) => ({ multipleOf: m }))];\n	}\n};\nconst neverProcessor = (_schema, _ctx, json, _params) => {\n	json.not = {};\n};\nconst enumProcessor = (schema, _ctx, json, _params) => {\n	const def = schema._zod.def;\n	const values = getEnumValues(def.entries);\n	if (values.length === 0) {\n		json.not = {};\n		return;\n	}\n	if (values.every((v) => typeof v === \"number\")) json.type = \"number\";\n	if (values.every((v) => typeof v === \"string\")) json.type = \"string\";\n	json.enum = values;\n};\nconst customProcessor = (schema, ctx, json, params) => {\n	handleUnrepresentable(schema, ctx, json, params, \"Custom types cannot be represented in JSON Schema\");\n};\nconst transformProcessor = (schema, ctx, json, params) => {\n	handleUnrepresentable(schema, ctx, json, params, \"Transforms cannot be represented in JSON Schema\");\n};\nconst arrayProcessor = (schema, ctx, _json, params) => {\n	const json = _json;\n	const def = schema._zod.def;\n	const { minimum, maximum } = aggregateChecks(schema);\n	if (typeof minimum === \"number\") json.minItems = minimum;\n	if (typeof maximum === \"number\") json.maxItems = maximum;\n	json.type = \"array\";\n	json.items = processSchema(def.element, ctx, {\n		...params,\n		path: [...params.path, \"items\"]\n	});\n};\nfunction inputOptin(schema) {\n	const def = schema._zod.def;\n	if (def.type === \"pipe\" && def.in._zod.traits.has(\"$ZodTransform\")) return inputOptin(def.out);\n	if (def.type === \"catch\") return inputOptin(def.innerType);\n	return schema._zod.optin;\n}\nconst objectProcessor = (schema, ctx, _json, params) => {\n	const json = _json;\n	const def = schema._zod.def;\n	const shape = def.shape;\n	if (Object.getOwnPropertySymbols(shape).length && handleUnrepresentable(schema, ctx, json, params, \"Symbol keys cannot be represented in JSON Schema\")) return;\n	json.type = \"object\";\n	json.properties = {};\n	for (const key in shape) assignProp(json.properties, key, processSchema(shape[key], ctx, {\n		...params,\n		path: [\n			...params.path,\n			\"properties\",\n			key\n		]\n	}));\n	const requiredKeys = [];\n	for (const key of Object.keys(shape)) {\n		const field = def.shape[key];\n		if (ctx.io === \"input\" ? inputOptin(field) === void 0 : field._zod.optout === void 0) requiredKeys.push(key);\n	}\n	if (requiredKeys.length > 0) json.required = requiredKeys;\n	if (def.catchall?._zod.def.type === \"never\") json.additionalProperties = false;\n	else if (!def.catchall) {\n		if (ctx.io === \"output\") json.additionalProperties = false;\n	} else if (def.catchall) json.additionalProperties = processSchema(def.catchall, ctx, {\n		...params,\n		path: [...params.path, \"additionalProperties\"]\n	});\n};\nconst unionProcessor = (schema, ctx, json, params) => {\n	const def = schema._zod.def;\n	const isExclusive = def.inclusive === false;\n	const options = def.options.map((x, i) => processSchema(x, ctx, {\n		...params,\n		path: [\n			...params.path,\n			isExclusive ? \"oneOf\" : \"anyOf\",\n			i\n		]\n	}));\n	if (isExclusive) json.oneOf = options;\n	else json.anyOf = options;\n};\nconst intersectionProcessor = (schema, ctx, json, params) => {\n	const def = schema._zod.def;\n	const a = processSchema(def.left, ctx, {\n		...params,\n		path: [\n			...params.path,\n			\"allOf\",\n			0\n		]\n	});\n	const b = processSchema(def.right, ctx, {\n		...params,\n		path: [\n			...params.path,\n			\"allOf\",\n			1\n		]\n	});\n	const isSimpleIntersection = (val) => \"allOf\" in val && Object.keys(val).length === 1;\n	const allOf = [...isSimpleIntersection(a) ? a.allOf : [a], ...isSimpleIntersection(b) ? b.allOf : [b]];\n	json.allOf = allOf;\n	ctx.intersections.push(allOf);\n};\nconst nullableProcessor = (schema, ctx, json, params) => {\n	const def = schema._zod.def;\n	const inner = processSchema(def.innerType, ctx, params);\n	const seen = ctx.seen.get(schema);\n	if (ctx.target === \"openapi-3.0\") {\n		seen.ref = def.innerType;\n		json.nullable = true;\n	} else json.anyOf = [inner, { type: \"null\" }];\n};\nconst nonoptionalProcessor = (schema, ctx, _json, params) => {\n	const def = schema._zod.def;\n	processSchema(def.innerType, ctx, params);\n	const seen = ctx.seen.get(schema);\n	seen.ref = def.innerType;\n};\nconst UNREPRESENTABLE_DEFAULT = Symbol();\nfunction serializeDefaultValue(value, schema, ctx, json, params) {\n	let unrepresentable = false;\n	const serialized = JSON.stringify(value, (_, val) => {\n		if (typeof val !== \"bigint\") return val;\n		unrepresentable = true;\n		return null;\n	});\n	if (!unrepresentable) return JSON.parse(serialized);\n	handleUnrepresentable(schema, ctx, json, params, \"BigInt defaults cannot be represented in JSON Schema\");\n	return UNREPRESENTABLE_DEFAULT;\n}\nconst defaultProcessor = (schema, ctx, json, params) => {\n	const def = schema._zod.def;\n	processSchema(def.innerType, ctx, params);\n	const seen = ctx.seen.get(schema);\n	seen.ref = def.innerType;\n	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);\n	if (value !== UNREPRESENTABLE_DEFAULT) json.default = value;\n};\nconst prefaultProcessor = (schema, ctx, json, params) => {\n	const def = schema._zod.def;\n	processSchema(def.innerType, ctx, params);\n	const seen = ctx.seen.get(schema);\n	seen.ref = def.innerType;\n	if (ctx.io !== \"input\") return;\n	const value = serializeDefaultValue(def.defaultValue, schema, ctx, json, params);\n	if (value !== UNREPRESENTABLE_DEFAULT) json._prefault = value;\n};\nconst catchProcessor = (schema, ctx, json, params) => {\n	const def = schema._zod.def;\n	processSchema(def.innerType, ctx, params);\n	const seen = ctx.seen.get(schema);\n	seen.ref = def.innerType;\n	let catchValue;\n	try {\n		catchValue = def.catchValue(void 0);\n	} catch {\n		handleUnrepresentable(schema, ctx, json, params, \"Dynamic catch values are not supported in JSON Schema\");\n		return;\n	}\n	json.default = catchValue;\n};\nconst pipeProcessor = (schema, ctx, _json, params) => {\n	const def = schema._zod.def;\n	const inIsTransform = def.in._zod.traits.has(\"$ZodTransform\");\n	const innerType = ctx.io === \"input\" ? inIsTransform ? def.out : def.in : def.out;\n	processSchema(innerType, ctx, params);\n	const seen = ctx.seen.get(schema);\n	seen.ref = innerType;\n};\nconst readonlyProcessor = (schema, ctx, json, params) => {\n	const def = schema._zod.def;\n	processSchema(def.innerType, ctx, params);\n	const seen = ctx.seen.get(schema);\n	seen.ref = def.innerType;\n	json.readOnly = true;\n};\nconst optionalProcessor = (schema, ctx, _json, params) => {\n	const def = schema._zod.def;\n	processSchema(def.innerType, ctx, params);\n	const seen = ctx.seen.get(schema);\n	seen.ref = def.innerType;\n};\nconst _installedErrorProtos = new WeakSet([Object.prototype, Error.prototype]);\nfunction _lazyMethod(proto, key, make) {\n	Object.defineProperty(proto, key, {\n		configurable: true,\n		enumerable: false,\n		get() {\n			const value = make(this);\n			Object.defineProperty(this, key, {\n				value,\n				configurable: true,\n				writable: true\n			});\n			return value;\n		},\n		set(value) {\n			Object.defineProperty(this, key, {\n				value,\n				configurable: true,\n				writable: true\n			});\n		}\n	});\n}\nconst initializer = (inst, issues) => {\n	$ZodError.init(inst, issues);\n	inst.name = \"ZodError\";\n	const proto = Object.getPrototypeOf(inst);\n	if (_installedErrorProtos.has(proto)) return;\n	_installedErrorProtos.add(proto);\n	_lazyMethod(proto, \"format\", (self) => (mapper) => formatError(self, mapper));\n	_lazyMethod(proto, \"flatten\", (self) => (mapper) => flattenError(self, mapper));\n	_lazyMethod(proto, \"addIssue\", (self) => (issue) => {\n		self.issues.push(issue);\n		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);\n	});\n	_lazyMethod(proto, \"addIssues\", (self) => (issues) => {\n		self.issues.push(...issues);\n		self.message = JSON.stringify(self.issues, jsonStringifyReplacer, 2);\n	});\n	Object.defineProperty(proto, \"isEmpty\", {\n		configurable: true,\n		enumerable: false,\n		get() {\n			return this.issues.length === 0;\n		}\n	});\n};\nconst ZodRealError = $constructor(\"ZodError\", initializer, void 0, { Parent: Error });\nconst parse = _parse(ZodRealError);\nconst parseAsync = _parseAsync(ZodRealError);\nconst safeParse = _safeParse(ZodRealError);\nconst safeParseAsync = _safeParseAsync(ZodRealError);\nconst encode = _encode(ZodRealError);\nconst decode = _decode(ZodRealError);\nconst encodeAsync = _encodeAsync(ZodRealError);\nconst decodeAsync = _decodeAsync(ZodRealError);\nconst safeEncode = _safeEncode(ZodRealError);\nconst safeDecode = _safeDecode(ZodRealError);\nconst safeEncodeAsync = _safeEncodeAsync(ZodRealError);\nconst safeDecodeAsync = _safeDecodeAsync(ZodRealError);\nfunction _ensureDefaultLocale() {\n	if (!globalConfig.localeError) config(en_default());\n}\nfunction _ensureDefaultMemoizer() {\n	if (!globalConfig.memoizer) config({ memoizer: memoizer() });\n}\nconst ZodType = $constructor(\"ZodType\", (inst, def) => {\n	_ensureDefaultLocale();\n	$ZodType.init(inst, def);\n	inst.def = def;\n	inst.type = def.type;\n	return inst;\n}, {\n	check(...chks) {\n		const def = this.def;\n		return this.clone(mergeDefs(def, { checks: [...def.checks ?? [], ...chks.map((ch) => typeof ch === \"function\" ? { _zod: {\n			check: ch,\n			def: { check: \"custom\" },\n			onattach: []\n		} } : ch)] }), { parent: true });\n	},\n	with(...chks) {\n		return this.check(...chks);\n	},\n	clone(def, params) {\n		return clone(this, def, params);\n	},\n	brand() {\n		return this;\n	},\n	register(reg, meta) {\n		reg.add(this, meta);\n		return this;\n	},\n	refine(check, params) {\n		return this.check(refine(check, params));\n	},\n	superRefine(refinement, params) {\n		return this.check(superRefine(refinement, params));\n	},\n	overwrite(fn) {\n		return this.check(_overwrite(fn));\n	},\n	optional() {\n		return optional(this);\n	},\n	exactOptional() {\n		return exactOptional(this);\n	},\n	nullable() {\n		return nullable(this);\n	},\n	nullish() {\n		return optional(nullable(this));\n	},\n	nonoptional(params) {\n		return nonoptional(this, params);\n	},\n	array() {\n		return array(this);\n	},\n	or(arg) {\n		return union([this, arg]);\n	},\n	and(arg) {\n		return intersection(this, arg);\n	},\n	transform(tx) {\n		return pipe(this, transform(tx));\n	},\n	default(d) {\n		return _default(this, d);\n	},\n	prefault(d) {\n		return prefault(this, d);\n	},\n	catch(params) {\n		return _catch(this, params);\n	},\n	pipe(target) {\n		return pipe(this, target);\n	},\n	readonly() {\n		return readonly(this);\n	},\n	describe(description) {\n		const cl = this.clone();\n		globalRegistry.add(cl, { description });\n		return cl;\n	},\n	meta(...args) {\n		if (args.length === 0) return globalRegistry.get(this);\n		const cl = this.clone();\n		globalRegistry.add(cl, args[0]);\n		return cl;\n	},\n	isOptional() {\n		return this.safeParse(void 0).success;\n	},\n	isNullable() {\n		return this.safeParse(null).success;\n	},\n	apply(fn, ...args) {\n		return args.length === 0 ? fn(this) : fn(this, ...args);\n	},\n	get \"~standard\"() {\n		return hide(this, \"~standard\", {\n			...standardProps(this),\n			jsonSchema: {\n				input: createStandardJSONSchemaMethod(this, \"input\"),\n				output: createStandardJSONSchemaMethod(this, \"output\")\n			}\n		});\n	},\n	set \"~standard\"(value) {\n		own(this, \"~standard\", value);\n	},\n	parse: function _parse(data, params) {\n		return parse(this, data, params, { callee: _parse });\n	},\n	parseAsync: async function _parseAsync(data, params) {\n		return await parseAsync(this, data, params, { callee: _parseAsync });\n	},\n	safeParse(data, params) {\n		return safeParse(this, data, params);\n	},\n	async safeParseAsync(data, params) {\n		return safeParseAsync(this, data, params);\n	},\n	get spa() {\n		return this?.safeParseAsync;\n	},\n	set spa(value) {\n		own(this, \"spa\", value);\n	},\n	validate(data, params) {\n		return validate(this, data, params);\n	},\n	validateAsync(data, params) {\n		return validateAsync$1(this, data, params);\n	},\n	encode: function _encode(data, params) {\n		return encode(this, data, params, { callee: _encode });\n	},\n	decode: function _decode(data, params) {\n		return decode(this, data, params, { callee: _decode });\n	},\n	encodeAsync: async function _encodeAsync(data, params) {\n		return await encodeAsync(this, data, params, { callee: _encodeAsync });\n	},\n	decodeAsync: async function _decodeAsync(data, params) {\n		return await decodeAsync(this, data, params, { callee: _decodeAsync });\n	},\n	safeEncode(data, params) {\n		return safeEncode(this, data, params);\n	},\n	safeDecode(data, params) {\n		return safeDecode(this, data, params);\n	},\n	async safeEncodeAsync(data, params) {\n		return safeEncodeAsync(this, data, params);\n	},\n	async safeDecodeAsync(data, params) {\n		return safeDecodeAsync(this, data, params);\n	},\n	toJSONSchema(params) {\n		return createToJSONSchemaMethod(this, {})(params);\n	},\n	get description() {\n		return globalRegistry.get(this)?.description;\n	},\n	get _def() {\n		return this._zod.def;\n	}\n});\nconst _ZodString = $constructor(\"_ZodString\", (inst, def) => {\n	$ZodString.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);\n}, derived({\n	format: (inst) => aggregateChecks(inst).format ?? null,\n	minLength: (inst) => aggregateChecks(inst).minimum ?? null,\n	maxLength: (inst) => aggregateChecks(inst).maximum ?? null\n}, {\n	regex(...args) {\n		return this.check(_regex(...args));\n	},\n	includes(...args) {\n		return this.check(_includes(...args));\n	},\n	startsWith(...args) {\n		return this.check(_startsWith(...args));\n	},\n	endsWith(...args) {\n		return this.check(_endsWith(...args));\n	},\n	min(...args) {\n		return this.check(_minLength(...args));\n	},\n	max(...args) {\n		return this.check(_maxLength(...args));\n	},\n	length(...args) {\n		return this.check(_length(...args));\n	},\n	nonempty(...args) {\n		return this.check(_minLength(1, ...args));\n	},\n	lowercase(params) {\n		return this.check(_lowercase(params));\n	},\n	uppercase(params) {\n		return this.check(_uppercase(params));\n	},\n	trim() {\n		return this.check(_trim());\n	},\n	normalize(...args) {\n		return this.check(_normalize(...args));\n	},\n	toLowerCase() {\n		return this.check(_toLowerCase());\n	},\n	toUpperCase() {\n		return this.check(_toUpperCase());\n	},\n	slugify() {\n		return this.check(_slugify());\n	}\n}));\nconst ZodString = $constructor(\"ZodString\", (inst, def) => {\n	$ZodString.init(inst, def);\n	_ZodString.init(inst, def);\n}, {\n	email(params) {\n		return this.check(_email(ZodEmail, params));\n	},\n	url(params) {\n		return this.check(_url(ZodURL, params));\n	},\n	jwt(params) {\n		return this.check(_jwt(ZodJWT, params));\n	},\n	emoji(params) {\n		return this.check(_emoji(ZodEmoji, params));\n	},\n	guid(params) {\n		return this.check(_guid(ZodGUID, params));\n	},\n	uuid(params) {\n		return this.check(_uuid(ZodUUID, params));\n	},\n	uuidv4(params) {\n		return this.check(_uuidv4(ZodUUID, params));\n	},\n	uuidv6(params) {\n		return this.check(_uuidv6(ZodUUID, params));\n	},\n	uuidv7(params) {\n		return this.check(_uuidv7(ZodUUID, params));\n	},\n	nanoid(params) {\n		return this.check(_nanoid(ZodNanoID, params));\n	},\n	cuid(params) {\n		return this.check(_cuid(ZodCUID, params));\n	},\n	cuid2(params) {\n		return this.check(_cuid2(ZodCUID2, params));\n	},\n	ulid(params) {\n		return this.check(_ulid(ZodULID, params));\n	},\n	base64(params) {\n		return this.check(_base64(ZodBase64, params));\n	},\n	base64url(params) {\n		return this.check(_base64url(ZodBase64URL, params));\n	},\n	xid(params) {\n		return this.check(_xid(ZodXID, params));\n	},\n	ksuid(params) {\n		return this.check(_ksuid(ZodKSUID, params));\n	},\n	ipv4(params) {\n		return this.check(_ipv4(ZodIPv4, params));\n	},\n	ipv6(params) {\n		return this.check(_ipv6(ZodIPv6, params));\n	},\n	cidrv4(params) {\n		return this.check(_cidrv4(ZodCIDRv4, params));\n	},\n	cidrv6(params) {\n		return this.check(_cidrv6(ZodCIDRv6, params));\n	},\n	e164(params) {\n		return this.check(_e164(ZodE164, params));\n	},\n	datetime(params) {\n		return this.check(_isoDateTime(ZodISODateTime, params));\n	},\n	date(params) {\n		return this.check(_isoDate(ZodISODate, params));\n	},\n	time(params) {\n		return this.check(_isoTime(ZodISOTime, params));\n	},\n	duration(params) {\n		return this.check(_isoDuration(ZodISODuration, params));\n	}\n});\nfunction string(params) {\n	return _string(ZodString, params);\n}\nconst ZodStringFormat = $constructor(\"ZodStringFormat\", (inst, def) => {\n	$ZodStringFormat.init(inst, def);\n	_ZodString.init(inst, def);\n});\nconst ZodISODateTime = $constructor(\"ZodISODateTime\", (inst, def) => {\n	$ZodISODateTime.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodISODate = $constructor(\"ZodISODate\", (inst, def) => {\n	$ZodISODate.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodISOTime = $constructor(\"ZodISOTime\", (inst, def) => {\n	$ZodISOTime.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodISODuration = $constructor(\"ZodISODuration\", (inst, def) => {\n	$ZodISODuration.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodEmail = $constructor(\"ZodEmail\", (inst, def) => {\n	$ZodEmail.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodGUID = $constructor(\"ZodGUID\", (inst, def) => {\n	$ZodGUID.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodUUID = $constructor(\"ZodUUID\", (inst, def) => {\n	$ZodUUID.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodURL = $constructor(\"ZodURL\", (inst, def) => {\n	$ZodURL.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodEmoji = $constructor(\"ZodEmoji\", (inst, def) => {\n	$ZodEmoji.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodNanoID = $constructor(\"ZodNanoID\", (inst, def) => {\n	$ZodNanoID.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodCUID = $constructor(\"ZodCUID\", (inst, def) => {\n	$ZodCUID.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodCUID2 = $constructor(\"ZodCUID2\", (inst, def) => {\n	$ZodCUID2.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodULID = $constructor(\"ZodULID\", (inst, def) => {\n	$ZodULID.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodXID = $constructor(\"ZodXID\", (inst, def) => {\n	$ZodXID.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodKSUID = $constructor(\"ZodKSUID\", (inst, def) => {\n	$ZodKSUID.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodIPv4 = $constructor(\"ZodIPv4\", (inst, def) => {\n	$ZodIPv4.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodIPv6 = $constructor(\"ZodIPv6\", (inst, def) => {\n	$ZodIPv6.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodCIDRv4 = $constructor(\"ZodCIDRv4\", (inst, def) => {\n	$ZodCIDRv4.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodCIDRv6 = $constructor(\"ZodCIDRv6\", (inst, def) => {\n	$ZodCIDRv6.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodBase64 = $constructor(\"ZodBase64\", (inst, def) => {\n	$ZodBase64.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodBase64URL = $constructor(\"ZodBase64URL\", (inst, def) => {\n	$ZodBase64URL.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodE164 = $constructor(\"ZodE164\", (inst, def) => {\n	$ZodE164.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodJWT = $constructor(\"ZodJWT\", (inst, def) => {\n	$ZodJWT.init(inst, def);\n	ZodStringFormat.init(inst, def);\n});\nconst ZodNumber = $constructor(\"ZodNumber\", (inst, def) => {\n	$ZodNumber.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);\n	inst.isFinite = true;\n}, derived({\n	minValue: (inst) => {\n		const { minimum, exclusiveMinimum } = aggregateChecks(inst);\n		return Math.max(minimum ?? Number.NEGATIVE_INFINITY, exclusiveMinimum ?? Number.NEGATIVE_INFINITY);\n	},\n	maxValue: (inst) => {\n		const { maximum, exclusiveMaximum } = aggregateChecks(inst);\n		return Math.min(maximum ?? Number.POSITIVE_INFINITY, exclusiveMaximum ?? Number.POSITIVE_INFINITY);\n	},\n	isInt: (inst) => {\n		const { isInt, multipleOf } = aggregateChecks(inst);\n		return !!isInt || !!multipleOf?.some(Number.isSafeInteger);\n	},\n	format: (inst) => aggregateChecks(inst).format ?? null\n}, {\n	gt(value, params) {\n		return this.check(_gt(value, params));\n	},\n	gte(value, params) {\n		return this.check(_gte(value, params));\n	},\n	min(value, params) {\n		return this.check(_gte(value, params));\n	},\n	lt(value, params) {\n		return this.check(_lt(value, params));\n	},\n	lte(value, params) {\n		return this.check(_lte(value, params));\n	},\n	max(value, params) {\n		return this.check(_lte(value, params));\n	},\n	int(params) {\n		return this.check(int(params));\n	},\n	safe(params) {\n		return this.check(int(params));\n	},\n	positive(params) {\n		return this.check(_gt(0, params));\n	},\n	nonnegative(params) {\n		return this.check(_gte(0, params));\n	},\n	negative(params) {\n		return this.check(_lt(0, params));\n	},\n	nonpositive(params) {\n		return this.check(_lte(0, params));\n	},\n	multipleOf(value, params) {\n		return this.check(_multipleOf(value, params));\n	},\n	step(value, params) {\n		return this.check(_multipleOf(value, params));\n	},\n	finite() {\n		return this;\n	}\n}));\nfunction number(params) {\n	return _number(ZodNumber, params);\n}\nconst ZodNumberFormat = $constructor(\"ZodNumberFormat\", (inst, def) => {\n	$ZodNumberFormat.init(inst, def);\n	ZodNumber.init(inst, def);\n});\nfunction int(params) {\n	return _int(ZodNumberFormat, params);\n}\nconst ZodUnknown = $constructor(\"ZodUnknown\", (inst, def) => {\n	$ZodUnknown.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => void 0;\n});\nfunction unknown() {\n	return _unknown(ZodUnknown);\n}\nconst ZodNever = $constructor(\"ZodNever\", (inst, def) => {\n	$ZodNever.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);\n});\nfunction never(params) {\n	return _never(ZodNever, params);\n}\nconst ZodArray = $constructor(\"ZodArray\", (inst, def) => {\n	_ensureDefaultMemoizer();\n	$ZodArray.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);\n	inst.element = def.element;\n}, {\n	min(n, params) {\n		return this.check(_minLength(n, params));\n	},\n	nonempty(params) {\n		return this.check(_minLength(1, params));\n	},\n	max(n, params) {\n		return this.check(_maxLength(n, params));\n	},\n	length(n, params) {\n		return this.check(_length(n, params));\n	},\n	unwrap() {\n		return this.element;\n	}\n});\nfunction array(element, params) {\n	return _array(ZodArray, element, params);\n}\nconst ZodObject = $constructor(\"ZodObject\", (inst, def) => {\n	_ensureDefaultMemoizer();\n	$ZodObjectJIT.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);\n	installLazyProp(inst, \"shape\", (self) => self._zod.def.shape, false);\n}, {\n	keyof() {\n		return _enum(Object.keys(this._zod.def.shape));\n	},\n	catchall(catchall) {\n		return this.clone(mergeDefs(this._zod.def, { catchall }));\n	},\n	passthrough() {\n		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));\n	},\n	loose() {\n		return this.clone(mergeDefs(this._zod.def, { catchall: unknown() }));\n	},\n	strict() {\n		return this.clone(mergeDefs(this._zod.def, { catchall: never() }));\n	},\n	strip() {\n		return this.clone(mergeDefs(this._zod.def, { catchall: void 0 }));\n	},\n	extend(incoming) {\n		return extend(this, incoming);\n	},\n	safeExtend(incoming) {\n		return safeExtend(this, incoming);\n	},\n	merge(other) {\n		return merge(this, other);\n	},\n	pick(mask) {\n		return pick(this, mask);\n	},\n	omit(mask) {\n		return omit(this, mask);\n	},\n	partial(...args) {\n		return partial(ZodOptional, this, args[0]);\n	},\n	exactPartial(...args) {\n		return partial(ZodExactOptional, this, args[0], \"exactPartial\");\n	},\n	required(...args) {\n		return required(ZodNonOptional, this, args[0]);\n	}\n});\nfunction object(shape, params) {\n	const def = {\n		type: \"object\",\n		shape: shape ?? {},\n		...normalizeParams(params)\n	};\n	return new ZodObject(def);\n}\nconst ZodUnion = $constructor(\"ZodUnion\", (inst, def) => {\n	$ZodUnion.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);\n	inst.options = def.options;\n});\nfunction union(options, params) {\n	return new ZodUnion({\n		type: \"union\",\n		options,\n		...normalizeParams(params)\n	});\n}\nconst ZodIntersection = $constructor(\"ZodIntersection\", (inst, def) => {\n	$ZodIntersection.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);\n});\nfunction intersection(left, right) {\n	return new ZodIntersection({\n		type: \"intersection\",\n		left,\n		right\n	});\n}\nconst ZodEnum = $constructor(\"ZodEnum\", (inst, def) => {\n	$ZodEnum.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);\n	inst.enum = def.entries;\n	inst.options = [...inst._zod.values];\n	const keys = new Set(Object.keys(def.entries));\n	inst.extract = (values, params) => {\n		const newEntries = {};\n		for (const value of values) if (keys.has(value)) newEntries[value] = def.entries[value];\n		else throw new Error(`Key ${value} not found in enum`);\n		return new ZodEnum({\n			...def,\n			checks: [],\n			...normalizeParams(params),\n			entries: newEntries\n		});\n	};\n	inst.exclude = (values, params) => {\n		const newEntries = { ...def.entries };\n		for (const value of values) if (keys.has(value)) delete newEntries[value];\n		else throw new Error(`Key ${value} not found in enum`);\n		return new ZodEnum({\n			...def,\n			checks: [],\n			...normalizeParams(params),\n			entries: newEntries\n		});\n	};\n});\nfunction _enum(values, params) {\n	const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;\n	return new ZodEnum({\n		type: \"enum\",\n		entries,\n		...normalizeParams(params)\n	});\n}\nconst ZodTransform = $constructor(\"ZodTransform\", (inst, def) => {\n	_ensureDefaultMemoizer();\n	$ZodTransform.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);\n	inst._zod.parse = (payload, _ctx) => {\n		if (_ctx.direction === \"backward\") throw new $ZodEncodeError(inst.constructor.name);\n		payload.addIssue = (issue$1) => {\n			if (typeof issue$1 === \"string\") payload.issues.push(issue(issue$1, payload.value, def));\n			else {\n				const _issue = issue$1;\n				if (_issue.fatal) _issue.continue = false;\n				_issue.code ?? (_issue.code = \"custom\");\n				if (!(\"input\" in _issue)) _issue.input = payload.value;\n				_issue.inst ?? (_issue.inst = inst);\n				payload.issues.push(issue(_issue));\n			}\n		};\n		const output = def.transform(payload.value, payload);\n		if (output instanceof Promise) return output.then((output) => {\n			payload.value = output;\n			return payload;\n		});\n		payload.value = output;\n		return payload;\n	};\n});\nfunction transform(fn) {\n	return new ZodTransform({\n		type: \"transform\",\n		transform: fn\n	});\n}\nconst ZodOptional = $constructor(\"ZodOptional\", (inst, def) => {\n	$ZodOptional.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);\n	inst.unwrap = () => inst._zod.def.innerType;\n});\nfunction optional(innerType) {\n	return new ZodOptional({\n		type: \"optional\",\n		innerType\n	});\n}\nconst ZodExactOptional = $constructor(\"ZodExactOptional\", (inst, def) => {\n	$ZodExactOptional.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);\n	inst.unwrap = () => inst._zod.def.innerType;\n});\nfunction exactOptional(innerType) {\n	return new ZodExactOptional({\n		type: \"optional\",\n		innerType\n	});\n}\nconst ZodNullable = $constructor(\"ZodNullable\", (inst, def) => {\n	$ZodNullable.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);\n	inst.unwrap = () => inst._zod.def.innerType;\n});\nfunction nullable(innerType) {\n	return new ZodNullable({\n		type: \"nullable\",\n		innerType\n	});\n}\nconst ZodDefault = $constructor(\"ZodDefault\", (inst, def) => {\n	$ZodDefault.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);\n	inst.unwrap = () => inst._zod.def.innerType;\n	inst.removeDefault = inst.unwrap;\n});\nfunction _default(innerType, defaultValue) {\n	return new ZodDefault({\n		type: \"default\",\n		innerType,\n		get defaultValue() {\n			return typeof defaultValue === \"function\" ? defaultValue() : shallowClone(defaultValue);\n		}\n	});\n}\nconst ZodPrefault = $constructor(\"ZodPrefault\", (inst, def) => {\n	$ZodPrefault.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);\n	inst.unwrap = () => inst._zod.def.innerType;\n});\nfunction prefault(innerType, defaultValue) {\n	return new ZodPrefault({\n		type: \"prefault\",\n		innerType,\n		get defaultValue() {\n			return typeof defaultValue === \"function\" ? defaultValue() : shallowClone(defaultValue);\n		}\n	});\n}\nconst ZodNonOptional = $constructor(\"ZodNonOptional\", (inst, def) => {\n	$ZodNonOptional.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);\n	inst.unwrap = () => inst._zod.def.innerType;\n});\nfunction nonoptional(innerType, params) {\n	return new ZodNonOptional({\n		type: \"nonoptional\",\n		innerType,\n		...normalizeParams(params)\n	});\n}\nconst ZodCatch = $constructor(\"ZodCatch\", (inst, def) => {\n	$ZodCatch.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);\n	inst.unwrap = () => inst._zod.def.innerType;\n	inst.removeCatch = inst.unwrap;\n});\nfunction _catch(innerType, catchValue) {\n	return new ZodCatch({\n		type: \"catch\",\n		innerType,\n		catchValue: typeof catchValue === \"function\" ? catchValue : constantCatch(catchValue)\n	});\n}\nconst ZodPipe = $constructor(\"ZodPipe\", (inst, def) => {\n	$ZodPipe.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);\n	inst.in = def.in;\n	inst.out = def.out;\n});\nfunction pipe(in_, out) {\n	return new ZodPipe({\n		type: \"pipe\",\n		in: in_,\n		out\n	});\n}\nconst ZodReadonly = $constructor(\"ZodReadonly\", (inst, def) => {\n	$ZodReadonly.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);\n	inst.unwrap = () => inst._zod.def.innerType;\n});\nfunction readonly(innerType) {\n	return new ZodReadonly({\n		type: \"readonly\",\n		innerType\n	});\n}\nconst ZodCustom = $constructor(\"ZodCustom\", (inst, def) => {\n	$ZodCustom.init(inst, def);\n	ZodType.init(inst, def);\n	inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);\n});\nfunction refine(fn, _params = {}) {\n	return _refine(ZodCustom, fn, _params);\n}\nfunction superRefine(fn, params) {\n	return _superRefine(fn, params);\n}\nconst AnalysisOutputSchema = object({ assessments: array(object({\n	unitId: string(),\n	changeTitle: string(),\n	summary: string(),\n	customerImpact: _enum([\n		\"customer_facing\",\n		\"internal_only\",\n		\"uncertain\"\n	]),\n	implementationStatus: _enum([\n		\"merged\",\n		\"completed\",\n		\"in_progress\",\n		\"reverted\",\n		\"unknown\"\n	]),\n	releaseStatus: _enum([\n		\"confirmed_released\",\n		\"reported_released\",\n		\"limited_rollout\",\n		\"not_released\",\n		\"rolled_back\",\n		\"unknown\"\n	]),\n	availability: _enum([\n		\"all_users\",\n		\"plan_limited\",\n		\"beta_limited\",\n		\"internal_only\",\n		\"unknown\"\n	]),\n	customerAction: _enum([\n		\"required\",\n		\"not_required\",\n		\"unknown\"\n	]),\n	recommendation: _enum([\n		\"customer_notes\",\n		\"internal_briefing\",\n		\"exclude\",\n		\"hold_for_review\"\n	]),\n	confidence: _enum([\n		\"high\",\n		\"medium\",\n		\"low\"\n	]),\n	rationale: string(),\n	evidence: array(object({\n		recordId: string(),\n		quote: string(),\n		supports: _enum([\n			\"implementation\",\n			\"release_status\",\n			\"availability\",\n			\"rollback\",\n			\"customer_impact\",\n			\"customer_action\"\n		])\n	})),\n	contradictions: array(string()),\n	missingInformation: array(string())\n})) });\nasync function execute$2({ records, deterministicGroups, semanticDecisions, maxUnits }, ctx) {\n	const unitsResult = buildAnalysisUnits({\n		records,\n		deterministicGroups,\n		semanticDecisions,\n		maxUnits\n	});\n	const units = unitsResult.units;\n	if (units.length === 0) return {\n		assessments: [],\n		statistics: {\n			totalUnits: 0,\n			analyzed: 0,\n			omitted: 0,\n			customerNotes: 0,\n			internalBriefings: 0,\n			reviewRequired: 0\n		},\n		warnings: [\"No analysis units were available.\"]\n	};\n	const analysisMessage = [\n		\"Analyze the following product-change evidence units.\",\n		\"\",\n		\"Return one assessment for every supplied unit.\",\n		\"Use only the supplied evidence.\",\n		\"Do not generate release notes.\",\n		\"\",\n		JSON.stringify({ units })\n	].join(\"\\n\");\n	const childResult = await (await ctx.agent(\"analysis_agent\").send(analysisMessage, {\n		outputSchema: AnalysisOutputSchema,\n		signal: ctx.abortSignal\n	})).result();\n	if (childResult.status === \"failed\") throw new Error(`Analysis Agent failed: ${childResult.error?.message ?? \"Unknown error\"}`);\n	if (!childResult.data) throw new Error(\"Analysis Agent returned no structured data.\");\n	const parsed = AnalysisOutputSchema.parse(childResult.data);\n	const unitMap = new Map(units.map((unit) => [unit.id, unit]));\n	const warnings = [];\n	const evidenceText = new Map();\n	function collectStrings(value, output) {\n		if (typeof value === \"string\") {\n			output.push(value);\n			return;\n		}\n		if (Array.isArray(value)) {\n			for (const item of value) collectStrings(item, output);\n			return;\n		}\n		if (typeof value === \"object\" && value !== null) for (const child of Object.values(value)) collectStrings(child, output);\n	}\n	for (const unit of units) for (const record of unit.evidence) {\n		const strings = [];\n		collectStrings(record, strings);\n		evidenceText.set(record.id, strings.join(\"\\n\"));\n	}\n	const assessments = [];\n	for (const assessment of parsed.assessments) {\n		const unit = unitMap.get(assessment.unitId);\n		if (!unit) {\n			warnings.push(`Unknown analysis unit: ${assessment.unitId}`);\n			continue;\n		}\n		const validEvidence = assessment.evidence.filter((item) => {\n			const text = evidenceText.get(item.recordId);\n			return Boolean(text && text.includes(item.quote));\n		});\n		let result = {\n			...assessment,\n			evidence: validEvidence\n		};\n		if (validEvidence.length === 0 && assessment.recommendation !== \"exclude\") {\n			result.recommendation = \"hold_for_review\";\n			result.confidence = \"low\";\n			result.rationale += \" No supporting quotation could be verified.\";\n		}\n		const hasSupport = (type) => validEvidence.some((item) => item.supports === type);\n		if (result.releaseStatus === \"confirmed_released\" && !hasSupport(\"release_status\")) {\n			result.releaseStatus = \"unknown\";\n			result.recommendation = \"hold_for_review\";\n			warnings.push(`${unit.id}: confirmed release lacked verifiable release evidence.`);\n		}\n		if (result.releaseStatus === \"rolled_back\" && !hasSupport(\"rollback\")) {\n			result.releaseStatus = \"unknown\";\n			result.recommendation = \"hold_for_review\";\n		}\n		if (result.availability !== \"unknown\" && !hasSupport(\"availability\")) {\n			result.availability = \"unknown\";\n			result.recommendation = \"hold_for_review\";\n		}\n		if (result.customerAction === \"required\" && !hasSupport(\"customer_action\")) result.customerAction = \"unknown\";\n		if (result.recommendation === \"customer_notes\" && (result.customerImpact !== \"customer_facing\" || ![\"confirmed_released\", \"limited_rollout\"].includes(result.releaseStatus) || result.availability === \"unknown\")) result.recommendation = \"hold_for_review\";\n		if (unit.omittedRecordCount > 0) {\n			result.recommendation = \"hold_for_review\";\n			warnings.push(`${unit.id}: ${unit.omittedRecordCount} related records were omitted from the analysis input.`);\n		}\n		assessments.push({\n			...result,\n			recordIds: unit.recordIds\n		});\n	}\n	const returnedUnitIds = new Set(assessments.map((item) => item.unitId));\n	const unassessedUnitIds = units.filter((unit) => !returnedUnitIds.has(unit.id)).map((unit) => unit.id);\n	if (unassessedUnitIds.length > 0) warnings.push(`${unassessedUnitIds.length} analysis units received no assessment.`);\n	if (unitsResult.omittedUnits > 0) warnings.push(`${unitsResult.omittedUnits} analysis units were not included because of the maxUnits limit.`);\n	return {\n		assessments,\n		unassessedUnitIds,\n		omittedUnitIds: unitsResult.omittedUnitIds,\n		statistics: {\n			totalUnits: unitsResult.totalUnits,\n			analyzed: assessments.length,\n			omitted: unitsResult.omittedUnits,\n			customerNotes: assessments.filter((item) => item.recommendation === \"customer_notes\").length,\n			internalBriefings: assessments.filter((item) => item.recommendation === \"internal_briefing\").length,\n			reviewRequired: assessments.filter((item) => item.recommendation === \"hold_for_review\").length\n		},\n		warnings: [...new Set(warnings)],\n		analysisComplete: unitsResult.omittedUnits === 0 && unassessedUnitIds.length === 0 && warnings.length === 0\n	};\n}\nexecute$2.workflowId = \"workflow//./agent/tools/analyze_release_evidence//execute\";\nglobalThis.__private_workflows.set(\"workflow//./agent/tools/analyze_release_evidence//execute\", execute$2);\nconst CandidateRecordSchema = object({\n	id: string(),\n	source: string(),\n	kind: string(),\n	title: string(),\n	description: string(),\n	context: string(),\n	url: string().nullable(),\n	createdAt: string().nullable(),\n	updatedAt: string().nullable()\n});\nobject({\n	candidateId: string(),\n	lexicalScore: number(),\n	sharedTerms: array(string()),\n	left: CandidateRecordSchema,\n	right: CandidateRecordSchema\n});\nconst EvidenceQuoteSchema = object({\n	recordId: string(),\n	quote: string().max(300)\n});\nconst CorrelationOutputSchema = object({ decisions: array(object({\n	candidateId: string(),\n	decision: _enum([\n		\"related\",\n		\"not_related\",\n		\"uncertain\"\n	]),\n	confidence: _enum([\"medium\", \"low\"]),\n	rationale: string().max(500),\n	evidence: array(EvidenceQuoteSchema).max(4)\n})).max(20) });\nasync function execute$1({ candidates }, ctx) {\n	if (candidates.length === 0) return {\n		decisions: [],\n		statistics: {\n			candidates: 0,\n			related: 0,\n			unrelated: 0,\n			uncertain: 0\n		},\n		warnings: []\n	};\n	const { data, status, error, reply } = await (await ctx.agent(\"evidence_correlator\").send([\n		\"Evaluate the following candidate evidence pairs.\",\n		\"Return one structured decision per candidate.\",\n		\"Do not invent information or quotations.\",\n		\"\",\n		JSON.stringify({ candidates })\n	].join(\"\\n\"), {\n		outputSchema: CorrelationOutputSchema,\n		signal: ctx.abortSignal\n	})).result();\n	if (status === \"failed\") throw new Error(`Evidence correlation failed: ${error?.message ?? reply ?? \"Unknown error\"}`);\n	if (status !== \"completed\" || !data) throw new Error(`Evidence correlator returned status: ${status}`);\n	const candidateMap = new Map(candidates.map((candidate) => [candidate.candidateId, candidate]));\n	const warnings = [];\n	const decisions = data.decisions.flatMap((decision) => {\n		const candidate = candidateMap.get(decision.candidateId);\n		if (!candidate) {\n			warnings.push(`Unknown candidate returned: ${decision.candidateId}`);\n			return [];\n		}\n		const records = [candidate.left, candidate.right];\n		const textById = new Map(records.map((record) => [record.id, [\n			record.title,\n			record.description,\n			record.context\n		].join(\"\\n\")]));\n		const validEvidence = decision.evidence.filter((item) => {\n			const text = textById.get(item.recordId);\n			return Boolean(text && item.quote.trim() && text.includes(item.quote));\n		});\n		const quotedRecordIds = new Set(validEvidence.map((item) => item.recordId));\n		let finalDecision = decision.decision;\n		let finalConfidence = decision.confidence;\n		let rationale = decision.rationale;\n		if (finalDecision === \"related\" && (!quotedRecordIds.has(candidate.left.id) || !quotedRecordIds.has(candidate.right.id))) {\n			finalDecision = \"uncertain\";\n			finalConfidence = \"low\";\n			rationale = \"Insufficient verifiable supporting quotations. \" + decision.rationale;\n			warnings.push(`Candidate ${candidate.candidateId} was downgraded because its supporting quotations could not be verified.`);\n		}\n		return [{\n			candidateId: candidate.candidateId,\n			recordIds: [candidate.left.id, candidate.right.id],\n			sources: [candidate.left.source, candidate.right.source],\n			decision: finalDecision,\n			confidence: finalConfidence,\n			rationale,\n			evidence: validEvidence\n		}];\n	});\n	const decided = new Set(decisions.map((decision) => decision.candidateId));\n	const missing = candidates.filter((candidate) => !decided.has(candidate.candidateId));\n	if (missing.length > 0) warnings.push(`${missing.length} candidate decisions were not returned.`);\n	return {\n		decisions,\n		statistics: {\n			candidates: candidates.length,\n			decisionsReturned: decisions.length,\n			related: decisions.filter((d) => d.decision === \"related\").length,\n			unrelated: decisions.filter((d) => d.decision === \"not_related\").length,\n			uncertain: decisions.filter((d) => d.decision === \"uncertain\").length\n		},\n		warnings\n	};\n}\nexecute$1.workflowId = \"workflow//./agent/tools/review_correlation_candidates//execute\";\nglobalThis.__private_workflows.set(\"workflow//./agent/tools/review_correlation_candidates//execute\", execute$1);\nasync function disposeHook(e) {\n	await e.dispose();\n}\nfunction defined(e) {\n	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));\n}\nfunction relayEvent(e, t) {\n	return {\n		data: defined(t),\n		type: e\n	};\n}\nfunction ownerFieldsOf(e) {\n	return e.bundle === void 0 ? { agent: e.agent } : { bundle: e.bundle };\n}\nconst SESSION_INBOX_CONTEXT_KEY = `eve.sessionInbox`;\nconst SIGN_IN_PREFIX = `eve:sign-in:v1:`;\nfunction signInHookToken(e) {\n	return `${SIGN_IN_PREFIX}${e}`;\n}\nfunction signInInteractionId(e) {\n	return e.attemptId ?? e.name;\n}\nfunction signInRequest(e, t) {\n	let n = e.challenge;\n	let r = defined({\n		callbackUrl: e.hookUrl,\n		displayName: n.displayName,\n		expiresAt: n.expiresAt,\n		grant: e.grant,\n		instructions: n.instructions,\n		name: e.name,\n		principal: signInPrincipal(e.principal),\n		url: n.url,\n		userCode: n.userCode\n	});\n	let i = defined({\n		kind: `sign-in`,\n		link: n.url === void 0 ? void 0 : { url: n.url },\n		prompt: t.prompt ?? n.instructions ?? `Authorization required for ${e.name}`,\n		signIn: r\n	});\n	return defined({\n		audience: e.principalId === void 0 ? void 0 : { principalIds: [e.principalId] },\n		interactionId: signInInteractionId(e),\n		origin: t.origin,\n		request: i,\n		subject: t.subject\n	});\n}\nfunction signInPrincipal(e) {\n	if (e !== void 0) return e.type === `app` ? { type: `app` } : e.issuer === void 0 ? {\n		id: e.id,\n		type: `user`\n	} : {\n		id: e.id,\n		issuer: e.issuer,\n		type: `user`\n	};\n}\nconst WORKFLOW_SHIM_SYMBOL = Symbol.for(`eve.in-process-workflow-shim`);\nfunction getInProcessWorkflowShim() {\n	return globalThis[WORKFLOW_SHIM_SYMBOL];\n}\nfunction activeInProcessWorkflowShim() {\n	let e = getInProcessWorkflowShim();\n	return e?.hasHost() ? e : void 0;\n}\nvar e = Object.create;\nvar t = Object.defineProperty;\nvar n = Object.getOwnPropertyDescriptor;\nvar r = Object.getOwnPropertyNames;\nvar i = Object.getPrototypeOf;\nvar a = Object.prototype.hasOwnProperty;\nvar o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports);\nvar s = (e, i, o, s) => {\n	if (i && typeof i == `object` || typeof i == `function`) for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {\n		get: ((e) => i[e]).bind(null, d),\n		enumerable: !(s = n(i, d)) || s.enumerable\n	});\n	return e;\n};\nvar c = (n, r, o) => (o = n == null ? {} : e(i(n)), s(r || !n || !n.__esModule || !a.call(n, `default`) ? t(o, `default`, {\n	value: n,\n	enumerable: !0\n}) : o, n));\nvar u = c(o(((e, t) => {\n	var n = 1e3, r = n * 60, i = r * 60, a = i * 24, o = a * 7, s = a * 365.25;\n	t.exports = function(e, t) {\n		t ||= {};\n		var n = typeof e;\n		if (n === `string` && e.length > 0) return c(e);\n		if (n === `number` && isFinite(e)) return t.long ? u(e) : l(e);\n		throw Error(`val is not a non-empty string or a valid number. val=` + JSON.stringify(e));\n	};\n	function c(e) {\n		if (e = String(e), !(e.length > 100)) {\n			var t = /^(-?(?:\\d+)?\\.?\\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(e);\n			if (t) {\n				var c = parseFloat(t[1]);\n				switch ((t[2] || `ms`).toLowerCase()) {\n					case `years`:\n					case `year`:\n					case `yrs`:\n					case `yr`:\n					case `y`: return c * s;\n					case `weeks`:\n					case `week`:\n					case `w`: return c * o;\n					case `days`:\n					case `day`:\n					case `d`: return c * a;\n					case `hours`:\n					case `hour`:\n					case `hrs`:\n					case `hr`:\n					case `h`: return c * i;\n					case `minutes`:\n					case `minute`:\n					case `mins`:\n					case `min`:\n					case `m`: return c * r;\n					case `seconds`:\n					case `second`:\n					case `secs`:\n					case `sec`:\n					case `s`: return c * n;\n					case `milliseconds`:\n					case `millisecond`:\n					case `msecs`:\n					case `msec`:\n					case `ms`: return c;\n					default: return;\n				}\n			}\n		}\n	}\n	function l(e) {\n		var t = Math.abs(e);\n		return t >= a ? Math.round(e / a) + `d` : t >= i ? Math.round(e / i) + `h` : t >= r ? Math.round(e / r) + `m` : t >= n ? Math.round(e / n) + `s` : e + `ms`;\n	}\n	function u(e) {\n		var t = Math.abs(e);\n		return t >= a ? d(e, t, a, `day`) : t >= i ? d(e, t, i, `hour`) : t >= r ? d(e, t, r, `minute`) : t >= n ? d(e, t, n, `second`) : e + ` ms`;\n	}\n	function d(e, t, n, r) {\n		var i = t >= n * 1.5;\n		return Math.round(e / n) + ` ` + r + (i ? `s` : ``);\n	}\n}))(), 1);\nfunction d(e) {\n	let t = f(e);\n	if (Number.isNaN(t.getTime())) throw Error(typeof e == `object` ? `Invalid date: the Date object does not hold a valid time.` : `Invalid duration: ${JSON.stringify(e)} ends past the latest time a Date can represent.`);\n	return t;\n}\nfunction f(e) {\n	if (typeof e == `string`) {\n		let t = (0, u.default)(e);\n		if (typeof t != `number` || t < 0) throw Error(`Invalid duration: \"${e}\". Expected a valid duration string like \"1s\", \"1m\", \"1h\", etc.`);\n		return new Date(Date.now() + t);\n	}\n	if (typeof e == `number`) {\n		if (e < 0 || !Number.isFinite(e)) throw Error(`Invalid duration: ${e}. Expected a non-negative finite number of milliseconds.`);\n		return new Date(Date.now() + e);\n	}\n	if (e instanceof Date || e && typeof e == `object` && typeof e.getTime == `function`) return e instanceof Date ? e : new Date(e.getTime());\n	throw Error(`Invalid duration parameter. Expected a duration string, number (milliseconds), or Date object.`);\n}\nconst p = {\n	USER_ERROR: `USER_ERROR`,\n	RUNTIME_ERROR: `RUNTIME_ERROR`,\n	CORRUPTED_EVENT_LOG: `CORRUPTED_EVENT_LOG`,\n	REPLAY_DIVERGENCE: `REPLAY_DIVERGENCE`,\n	MAX_DELIVERIES_EXCEEDED: `MAX_DELIVERIES_EXCEEDED`,\n	MAX_EVENTS_EXCEEDED: `MAX_EVENTS_EXCEEDED`,\n	REPLAY_TIMEOUT: `REPLAY_TIMEOUT`,\n	STREAM_ERROR: `STREAM_ERROR`,\n	WORLD_CONTRACT_ERROR: `WORLD_CONTRACT_ERROR`,\n	DEPLOYMENT_MISMATCH: `DEPLOYMENT_MISMATCH`,\n	WORKFLOW_NOT_REGISTERED: `WORKFLOW_NOT_REGISTERED`\n};\nfunction m(e) {\n	return typeof e == `object` && !!e && `name` in e && `message` in e;\n}\nfunction h(e, t) {\n	if (t.length === 0) return e;\n	let n = [e];\n	return t.forEach((e, r) => {\n		let i = r === t.length - 1, a = i ? `╰▶ ` : `├▶ `, o = i ? `   ` : `│  `;\n		`${e.label}: ${e.value}`.split(`\n`).forEach((e, t) => {\n			n.push(`${t === 0 ? a : o}${e}`);\n		});\n	}), n.join(`\n`);\n}\nfunction g(e, t) {\n	let n = [];\n	return e && n.push({\n		label: `hint`,\n		value: e\n	}), t && n.push({\n		label: `docs`,\n		value: `https://workflow-sdk.dev/err/${t}`\n	}), n;\n}\nconst y = {\n	NODE_JS_MODULE_IN_WORKFLOW: `node-js-module-in-workflow`,\n	START_INVALID_WORKFLOW_FUNCTION: `start-invalid-workflow-function`,\n	SERIALIZATION_FAILED: `serialization-failed`,\n	WEBHOOK_INVALID_RESPOND_WITH_VALUE: `webhook-invalid-respond-with-value`,\n	WEBHOOK_RESPONSE_NOT_SENT: `webhook-response-not-sent`,\n	FETCH_IN_WORKFLOW_FUNCTION: `fetch-in-workflow`,\n	TIMEOUT_FUNCTIONS_IN_WORKFLOW: `timeout-in-workflow`,\n	HOOK_CONFLICT: `hook-conflict`,\n	HOOK_FORCE_CLAIMED: `hook-force-claimed`,\n	RATE_LIMIT_MAX_WAIT: `rate-limit-max-wait`,\n	CORRUPTED_EVENT_LOG: `corrupted-event-log`,\n	REPLAY_DIVERGENCE: `replay-divergence`,\n	STEP_NOT_REGISTERED: `step-not-registered`,\n	WORKFLOW_NOT_REGISTERED: `workflow-not-registered`,\n	RUNTIME_DECRYPTION_FAILED: `runtime-decryption-failed`,\n	DEPLOYMENT_MISMATCH: `deployment-mismatch`,\n	MAX_EVENTS_EXCEEDED: `max-events-exceeded`,\n	REPLAY_TIMEOUT: `replay-timeout`\n};\nvar b = class extends Error {\n	cause;\n	constructor(e, t) {\n		let n = h(e, g(void 0, t?.slug));\n		super(n, { cause: t?.cause }), t?.cause !== void 0 && (this.cause = t.cause), t?.cause instanceof Error && (this.stack = `${this.stack}\\nCaused by: ${t.cause.stack}`);\n	}\n	static is(e) {\n		return m(e) && e.name === `WorkflowError`;\n	}\n};\nvar x = class extends b {\n	status;\n	code;\n	url;\n	retryAfter;\n	field;\n	reason;\n	constructor(e, t) {\n		super(e, { cause: t?.cause }), this.name = `WorkflowWorldError`, this.status = t?.status, this.code = t?.code, this.url = t?.url, this.retryAfter = t?.retryAfter, this.field = t?.field, this.reason = t?.reason;\n	}\n	static is(e) {\n		return m(e) && e.name === `WorkflowWorldError`;\n	}\n};\nvar C = class extends b {\n	runId;\n	stage;\n	constructor(e, t, n) {\n		let r = m(n) ? n.message : n === void 0 ? `unknown error` : String(n);\n		super(`Could not confirm whether workflow run \"${e}\" was ${t === `queue` ? `queued` : `admitted`}: ${r}. Retrying with the same hook token is safe while the token is held: it never admits a second run while the first one holds it.`, { cause: n }), this.name = `WorkflowStartError`, this.runId = e, this.stage = t;\n	}\n	static is(e) {\n		return m(e) && e.name === `WorkflowStartError`;\n	}\n};\nvar O = class extends b {\n	constructor(e, t) {\n		super(e, { ...t }), this.name = `WorkflowRuntimeError`;\n	}\n	static is(e) {\n		return m(e) && e.name === `WorkflowRuntimeError`;\n	}\n};\nvar k = class extends O {\n	constructor(e, t) {\n		super(e, {\n			cause: t?.cause,\n			slug: y.RUNTIME_DECRYPTION_FAILED\n		}), this.name = `RuntimeDecryptionError`, t?.context !== void 0 && (this.context = t.context);\n	}\n	static is(e) {\n		return m(e) && e.name === `RuntimeDecryptionError`;\n	}\n};\nvar j = class extends b {\n	token;\n	conflictingRunId;\n	kind;\n	constructor(e, t, n) {\n		super(n?.kind === `start` ? `No run was created: workflow run \"${t}\" already owns this hook token` : `Hook token \"${e}\" is already in use by another workflow${t ? ` (run \"${t}\")` : ``}`, { slug: y.HOOK_CONFLICT }), this.name = `HookConflictError`, this.token = e, t !== void 0 && (this.conflictingRunId = t), n?.kind !== void 0 && (this.kind = n.kind);\n	}\n	static is(e) {\n		return m(e) && e.name === `HookConflictError`;\n	}\n};\nvar M = class extends b {\n	token;\n	claimedByRunId;\n	claimedByHookId;\n	constructor(e, t, n) {\n		super(`Hook token \"${e}\" was force-claimed by another workflow (run \"${t}\")`, { slug: y.HOOK_FORCE_CLAIMED }), this.name = `HookForceClaimedError`, this.token = e, this.claimedByRunId = t, n !== void 0 && (this.claimedByHookId = n);\n	}\n	static is(e) {\n		return m(e) && e.name === `HookForceClaimedError`;\n	}\n};\nvar N = class extends b {\n	key;\n	wouldAcquireAt;\n	constructor(e, t) {\n		super(`Rate limit \"${e}\" has no slot within the call's maxWait` + (t ? ` (next slot at ${t.toISOString()})` : ``), { slug: y.RATE_LIMIT_MAX_WAIT }), this.name = `RateLimitMaxWaitError`, this.key = e, t !== void 0 && (this.wouldAcquireAt = t);\n	}\n	static is(e) {\n		return m(e) && e.name === `RateLimitMaxWaitError`;\n	}\n};\nvar z = class extends x {\n	constructor(e, t) {\n		super(e, {\n			code: p.STREAM_ERROR,\n			cause: t?.cause,\n			url: t?.url,\n			status: t?.status\n		}), this.name = `StreamError`;\n	}\n	static is(e) {\n		return m(e) && e.name === `StreamError`;\n	}\n};\nvar W = class extends Error {\n	fatal = !0;\n	constructor(e) {\n		super(e), this.name = `FatalError`;\n	}\n	static is(e) {\n		return m(e) ? e.name === `FatalError` || e.fatal === !0 : !1;\n	}\n};\nvar G = class extends Error {\n	retryAfter;\n	constructor(e, t = {}) {\n		super(e), this.name = `RetryableError`, this.retryAfter = t.retryAfter === void 0 ? new Date(Date.now() + 1e3) : d(t.retryAfter);\n	}\n	static is(e) {\n		return m(e) && e.name === `RetryableError`;\n	}\n};\nconst K = Symbol.for(`@workflow/errors//FatalError`);\nconst q = Symbol.for(`@workflow/errors//RetryableError`);\nconst J = Symbol.for(`@workflow/errors//HookConflictError`);\nconst Y = Symbol.for(`@workflow/errors//HookForceClaimedError`);\nconst X = Symbol.for(`@workflow/errors//RateLimitMaxWaitError`);\nconst Z = Symbol.for(`@workflow/errors//RuntimeDecryptionError`);\nconst Q = Symbol.for(`@workflow/errors//StreamError`);\nconst $ = Symbol.for(`@workflow/errors//WorkflowStartError`);\ntypeof globalThis < `u` && (Object.hasOwn(globalThis, K) || Object.defineProperty(globalThis, K, {\n	value: W,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, q) || Object.defineProperty(globalThis, q, {\n	value: G,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, J) || Object.defineProperty(globalThis, J, {\n	value: j,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, Y) || Object.defineProperty(globalThis, Y, {\n	value: M,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, X) || Object.defineProperty(globalThis, X, {\n	value: N,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, Z) || Object.defineProperty(globalThis, Z, {\n	value: k,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, Q) || Object.defineProperty(globalThis, Q, {\n	value: z,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}), Object.hasOwn(globalThis, $) || Object.defineProperty(globalThis, $, {\n	value: C,\n	writable: !1,\n	enumerable: !1,\n	configurable: !1\n}));\nconst WORKFLOW_CONTEXT_SYMBOL = Symbol.for(`WORKFLOW_CONTEXT`);\nconst WORKFLOW_CREATE_HOOK = Symbol.for(`WORKFLOW_CREATE_HOOK`);\nconst workflowGlobal = globalThis;\nworkflowGlobal[Symbol.for(`@workflow/errors//FatalError`)];\nworkflowGlobal[Symbol.for(`@workflow/errors//RetryableError`)];\nworkflowGlobal[Symbol.for(`@workflow/errors//RateLimitMaxWaitError`)];\nfunction createHook(e) {\n	let t = workflowGlobal[WORKFLOW_CREATE_HOOK];\n	if (t === void 0) throw Error(\"`createHook()` can only be called inside a workflow function\");\n	let n = t(e);\n	let r = n.getConflict.bind(n);\n	return n.getConflict = async () => {\n		try {\n			return await r();\n		} catch (e) {\n			if (j.is(e) && typeof e.conflictingRunId == `string`) return { runId: e.conflictingRunId };\n			throw e;\n		}\n	}, n;\n}\nfunction getWorkflowMetadata() {\n	let e = workflowGlobal[WORKFLOW_CONTEXT_SYMBOL];\n	if (e === void 0) throw Error(\"`getWorkflowMetadata()` can only be called inside a workflow or step function\");\n	return e;\n}\nconst SESSION_CALLBACK_CONTEXT_KEY_NAME = `eve.sessionCallback`;\nconst EARLIER_REMOTE_CALLER_CONTEXT_KEY_NAME = `eve.earlierRemoteCaller`;\nconst STUB_CONTEXT_KEY = `eve.toolStubs`;\nfunction eveGlobal(e, t) {\n	return globalThis[Symbol.for(e)] ??= t();\n}\nconst keyRegistry = eveGlobal(`eve.context-key-registry`, () => new Map());\nvar ContextKey = class {\n	name;\n	codec;\n	constructor(e, t = {}) {\n		this.name = e, this.codec = t.codec;\n		let n = keyRegistry.get(e);\n		if (n !== void 0 && n.codec === void 0 != (this.codec === void 0)) throw Error(`ContextKey name collision: \"${e}\" is already registered ${n.codec ? `with` : `without`} a codec, but a key ${this.codec ? `with` : `without`} a codec is being registered under the same name. This silently breaks context serialization — use a distinct name.`);\n		keyRegistry.set(e, this);\n	}\n};\nnew ContextKey(`eve.auth`);\nnew ContextKey(STUB_CONTEXT_KEY);\nnew ContextKey(`eve.initiatorAuth`);\nnew ContextKey(`eve.steeredBy`);\nnew ContextKey(`eve.sessionId`);\nnew ContextKey(`eve.conversationId`);\nnew ContextKey(SESSION_INBOX_CONTEXT_KEY);\nnew ContextKey(`eve.continuationToken`);\nnew ContextKey(`eve.continuationHookTokens`);\nnew ContextKey(`eve.channelRequestId`);\nnew ContextKey(`eve.internal.localDevRequest`);\nnew ContextKey(`eve.scheduleOccurrenceId`);\nnew ContextKey(`eve.scheduleId`);\nnew ContextKey(`eve.scheduleInstance`);\nnew ContextKey(`eve.sessionTitle`);\nnew ContextKey(`eve.channelDelivery`);\nnew ContextKey(`eve.turnDeliveryIds`);\nnew ContextKey(`eve.historyState`);\nnew ContextKey(`eve.disabledProviderTools`);\nnew ContextKey(`eve.modelMaxOutputTokens`);\nnew ContextKey(`eve.channelInstrumentation`);\nnew ContextKey(`eve.parentSession`);\nnew ContextKey(`eve.sessionPredecessor`);\nnew ContextKey(`eve.traceRoot`);\nnew ContextKey(`eve.parentTraceContext`);\nnew ContextKey(`eve.sessionTraceSeed`);\nnew ContextKey(`eve.otelTraceEnabled`);\nnew ContextKey(`eve.capabilities`);\nnew ContextKey(SESSION_CALLBACK_CONTEXT_KEY_NAME);\nnew ContextKey(EARLIER_REMOTE_CALLER_CONTEXT_KEY_NAME);\nnew ContextKey(`eve.session`);\nnew ContextKey(`eve.sandbox`);\nnew ContextKey(`eve.internal.sandboxTerminalCleanup`);\nnew ContextKey(`eve.internal.handleEvent`);\nnew ContextKey(`eve.internal.toolChannel`);\nnew ContextKey(`eve.dynamicSubagentAgentConfig`);\nnew ContextKey(`eve.agentSessionRuntimeOverrides`);\nnew ContextKey(`eve.dynamicSkillSandbox`);\nnew ContextKey(`eve.pendingDataPublications`);\nnew ContextKey(`eve.connectionRegistry`);\nconst WORKFLOW_TOOL_RUN_CONTEXT = Symbol.for(`eve.workflow-tool-run.context`);\nfunction findWorkflowToolRunContext(e) {\n	return typeof e == `object` && e ? e[WORKFLOW_TOOL_RUN_CONTEXT] : void 0;\n}\nconst FRAMEWORK_CHANNEL_KINDS = new Set([\n	`http`,\n	`schedule`,\n	`subagent`\n]);\nfunction isInstrumentationChannelKind(e) {\n	return e.startsWith(`channel:`) || FRAMEWORK_CHANNEL_KINDS.has(e);\n}\nfunction normalizeInstrumentationChannelKind(e) {\n	return e !== void 0 && isInstrumentationChannelKind(e) ? e : `unknown`;\n}\nfunction workflowToolChannel(e) {\n	let t = e.channelMetadata;\n	return {\n		continuationToken: e.continuationToken,\n		kind: normalizeInstrumentationChannelKind(t?.kind),\n		metadata: t?.metadata ?? {}\n	};\n}\nfunction createStepHook(e) {\n	let t = activeInProcessWorkflowShim();\n	return t === void 0 ? createHook(e) : t.createHook(e);\n}\nfunction stepWorkflowMetadata() {\n	let e = activeInProcessWorkflowShim();\n	return e === void 0 ? getWorkflowMetadata() : e.getWorkflowMetadata();\n}\nfunction workflowToolStep(e, t) {\n	return new Proxy(e, { apply(e, n, r) {\n		let i = findWorkflowContextArgument(r);\n		return i === void 0 ? Reflect.apply(e, n, r) : executeAuthorizedStep(t, n, r, i);\n	} });\n}\nfunction findWorkflowContextArgument(e) {\n	for (let t of e) {\n		let e = findWorkflowToolRunContext(t);\n		if (e !== void 0) return {\n			ctx: t,\n			run: e\n		};\n	}\n}\nasync function executeAuthorizedStep(e, t, n, r) {\n	let { ctx: i, run: a } = r;\n	let o = [];\n	let s = new Map();\n	for (;;) {\n		let r = createStepHook({ token: signInHookToken(crypto.randomUUID()) });\n		try {\n			let c;\n			try {\n				c = await invokeAuthorizedStep({\n					args: n,\n					authorizationResults: o,\n					callbackToken: r.token,\n					ctx: i,\n					execute: e,\n					receiver: t,\n					run: a\n				});\n			} catch (e) {\n				throw i.abortSignal.aborted || await reportPendingAsFailed(a, i.abortSignal, s), e;\n			}\n			if (await reconcileCompletedAuthorizations(a, i.abortSignal, s, o, c.authorized), c.kind === `result`) return await reportPendingAsFailed(a, i.abortSignal, s), c.output;\n			await collectAuthorizationCallbacks({\n				authorizationResults: o,\n				callback: r,\n				challenges: c.challenges,\n				ctx: i,\n				pending: s,\n				run: a\n			});\n		} finally {\n			await disposeHook(r);\n		}\n	}\n}\nasync function invokeAuthorizedStep(e) {\n	let { args: t, authorizationResults: n, callbackToken: r, ctx: i, execute: a, receiver: o, run: s } = e;\n	let c = {\n		callId: i.callId,\n		toolName: i.toolName,\n		session: i.session,\n		abortSignal: i.abortSignal,\n		baseUrl: stepWorkflowMetadata().url,\n		token: r,\n		authorizationResults: n,\n		delegated: s.agentContext.delegated === !0,\n		channel: workflowToolChannel(s.agentContext),\n		sandbox: {\n			...ownerFieldsOf(s.agentContext),\n			sessionId: s.agentContext.sandbox.sessionId,\n			state: s.agentContext.sandbox.state\n		}\n	};\n	let l = {\n		args: t.map((e) => e === i ? null : e),\n		context: c,\n		contextIndexes: t.flatMap((e, t) => e === i ? [t] : [])\n	};\n	return await a.call(o, l);\n}\nasync function reconcileCompletedAuthorizations(e, t, n, r, i) {\n	let a = new Set(i);\n	for (let r of a) {\n		let i = n.get(r);\n		i !== void 0 && await reportAuthorization(e, t, i, `accepted`), n.delete(r);\n	}\n	for (let e = r.length - 1; e >= 0; e--) {\n		let t = r[e];\n		t !== void 0 && a.has(t.attemptId) && r.splice(e, 1);\n	}\n}\nasync function collectAuthorizationCallbacks(e) {\n	let { authorizationResults: t, callback: n, challenges: r, ctx: i, pending: a, run: o } = e;\n	for (let e of r) {\n		let r = requireAttemptId(e);\n		a.set(r.attemptId, r), await reportAuthorization(o, i.abortSignal, r);\n		try {\n			let e = await waitForCallback(n, r, i.abortSignal);\n			t.push({\n				name: r.name,\n				instanceId: r.instanceId,\n				attemptId: r.attemptId,\n				hookUrl: r.hookUrl,\n				principal: r.principal,\n				resume: r.resume,\n				callback: e\n			});\n		} catch (e) {\n			throw i.abortSignal.aborted || await reportAuthorization(o, i.abortSignal, r, `failed`), e;\n		}\n	}\n}\nfunction requireAttemptId(e) {\n	if (e.attemptId === void 0) throw Error(`Workflow authorization challenge \"${e.name}\" has no attempt id.`);\n	return e;\n}\nasync function reportPendingAsFailed(e, t, n) {\n	for (let r of n.values()) await reportAuthorization(e, t, r, `failed`);\n}\nasync function reportAuthorization(e, t, n, r) {\n	let i = runSignIn(e.from, n, r);\n	let a = createStepHook();\n	try {\n		await a.getConflict(), await withAbort(e.owner.send({\n			kind: `request`,\n			from: e.from,\n			replyTo: a.token,\n			request: {\n				kind: `relay`,\n				event: {\n					kind: `subagent-interaction`,\n					callId: e.from.callId,\n					childSessionId: e.from.runId,\n					subagentName: e.from.toolName,\n					events: [i]\n				}\n			}\n		}), t), await withAbort(a, t);\n	} finally {\n		await disposeHook(a);\n	}\n}\nasync function waitForCallback(e, t, n) {\n	let r = e[Symbol.asyncIterator]();\n	for (;;) {\n		let e = await withAbort(r.next(), n);\n		if (e.done) throw Error(`Authorization callback closed before sign-in completed.`);\n		let i = readCallback(e.value, t);\n		if (i !== void 0) return i;\n	}\n}\nasync function withAbort(e, t) {\n	let abort;\n	let n = new Promise((e, n) => {\n		abort = () => n(t.reason ?? Error(`Workflow authorization cancelled.`)), t.addEventListener(`abort`, abort, { once: !0 }), t.aborted && abort();\n	});\n	try {\n		return await Promise.race([e, n]);\n	} finally {\n		t.removeEventListener(`abort`, abort);\n	}\n}\nfunction readCallback(e, t) {\n	if (typeof e == `object` && e && `payloads` in e && Array.isArray(e.payloads)) for (let n of e.payloads) {\n		let e = n?.authorizationCallback;\n		if (e?.attemptId !== t.attemptId || e?.connectionName !== t.name) continue;\n		let r = e.callback;\n		if (!(typeof r?.method != `string` || typeof r.params != `object` || r.params === null || Array.isArray(r.params)) && Object.values(r.params).every((e) => typeof e == `string`) && (r.body === void 0 || typeof r.body == `string`)) return r;\n	}\n}\nfunction runSignIn(e, t, n) {\n	return n === void 0 ? relayEvent(`interaction.opened`, signInRequest(t, {\n		prompt: `Sign in to ${t.name} to continue.`,\n		subject: e.taskId === void 0 ? { turnId: e.turnId } : { taskId: e.taskId }\n	})) : relayEvent(`interaction.settled`, {\n		interactionId: signInInteractionId(t),\n		outcome: n\n	});\n}\nconst STOP_WORDS = new Set([\n	\"this\",\n	\"that\",\n	\"with\",\n	\"from\",\n	\"have\",\n	\"been\",\n	\"were\",\n	\"will\",\n	\"would\",\n	\"could\",\n	\"should\",\n	\"they\",\n	\"them\",\n	\"their\",\n	\"then\",\n	\"than\",\n	\"when\",\n	\"where\",\n	\"what\",\n	\"which\",\n	\"into\",\n	\"some\",\n	\"more\",\n	\"about\",\n	\"also\",\n	\"only\",\n	\"using\",\n	\"used\",\n	\"being\",\n	\"added\",\n	\"make\",\n	\"made\",\n	\"update\",\n	\"updated\",\n	\"changes\",\n	\"change\",\n	\"fixed\",\n	\"fix\",\n	\"support\",\n	\"feature\",\n	\"features\",\n	\"issue\",\n	\"test\",\n	\"tests\",\n	\"code\",\n	\"work\",\n	\"working\",\n	\"implementation\",\n	\"implement\",\n	\"add\",\n	\"for\"\n]);\nfunction getTokens(text) {\n	return new Set((text.toLowerCase().match(/[a-z0-9]+/g) ?? []).map((token) => {\n		if (token.length > 5 && token.endsWith(\"ies\")) return token.slice(0, -3) + \"y\";\n		if (token.length > 4 && token.endsWith(\"s\")) return token.slice(0, -1);\n		return token;\n	}).filter((token) => token.length >= 3 && !STOP_WORDS.has(token)));\n}\nfunction extractContext(value, maxChars = 1200) {\n	const output = [];\n	function visit(node, depth) {\n		if (output.join(\"\").length >= maxChars || depth > 8) return;\n		if (typeof node === \"string\") {\n			output.push(node);\n			return;\n		}\n		if (Array.isArray(node)) {\n			for (const item of node) visit(item, depth + 1);\n			return;\n		}\n		if (typeof node !== \"object\" || node === null) return;\n		for (const [key, child] of Object.entries(node)) {\n			if ([\n				\"patch\",\n				\"raw\",\n				\"avatarUrl\",\n				\"email\",\n				\"url\"\n			].includes(key)) continue;\n			visit(child, depth + 1);\n		}\n	}\n	visit(value, 0);\n	return output.join(\"\\n\").slice(0, maxChars);\n}\nfunction toCandidateRecord(record) {\n	return {\n		id: record.id,\n		source: record.source,\n		kind: record.kind,\n		title: record.title,\n		description: (record.description ?? \"\").slice(0, 1e3),\n		context: extractContext(record.content),\n		url: record.url,\n		createdAt: record.timestamps.createdAt,\n		updatedAt: record.timestamps.updatedAt\n	};\n}\nfunction hash(value) {\n	let result = 2166136261;\n	for (let i = 0; i < value.length; i++) {\n		result ^= value.charCodeAt(i);\n		result = Math.imul(result, 16777619);\n	}\n	return (result >>> 0).toString(16);\n}\nfunction buildCorrelationCandidates(records, deterministic, maxCandidates = 20, maxPerRecord = 3) {\n	const groupedByRecord = new Map();\n	for (const group of deterministic.groups) for (const id of group.recordIds) groupedByRecord.set(id, group.id);\n	const existingPairs = new Set(deterministic.groups.flatMap((group) => group.edges).map((edge) => [edge.fromRecordId, edge.toRecordId].sort().join(\"|\")));\n	const prepared = records.map((record) => ({\n		record,\n		candidate: toCandidateRecord(record),\n		tokens: getTokens([\n			record.title,\n			record.description ?? \"\",\n			extractContext(record.content)\n		].join(\" \")),\n		titleTokens: getTokens(record.title)\n	}));\n	const possible = [];\n	for (let i = 0; i < prepared.length; i++) for (let j = i + 1; j < prepared.length; j++) {\n		const a = prepared[i];\n		const b = prepared[j];\n		if (a.record.source === b.record.source) continue;\n		const groupA = groupedByRecord.get(a.record.id);\n		const groupB = groupedByRecord.get(b.record.id);\n		if (groupA && groupA === groupB) continue;\n		const pairKey = [a.record.id, b.record.id].sort().join(\"|\");\n		if (existingPairs.has(pairKey)) continue;\n		const shared = [...a.tokens].filter((token) => b.tokens.has(token));\n		const distinctive = shared.some((term) => term.length >= 6);\n		if (shared.length < 2 && !distinctive) continue;\n		const union = new Set([...a.tokens, ...b.tokens]);\n		const score = shared.length / Math.max(1, union.size) + (shared.filter((term) => a.titleTokens.has(term) && b.titleTokens.has(term)).length > 0 ? .15 : 0) + (distinctive ? .05 : 0);\n		const sortedIds = [a.record.id, b.record.id].sort();\n		possible.push({\n			candidateId: `candidate-${hash(sortedIds.join(\"|\"))}`,\n			lexicalScore: Number(score.toFixed(3)),\n			sharedTerms: shared.sort((x, y) => y.length - x.length).slice(0, 10),\n			left: a.candidate,\n			right: b.candidate\n		});\n	}\n	possible.sort((a, b) => b.lexicalScore - a.lexicalScore);\n	const counts = new Map();\n	const selected = [];\n	for (const candidate of possible) {\n		const leftCount = counts.get(candidate.left.id) ?? 0;\n		const rightCount = counts.get(candidate.right.id) ?? 0;\n		if (leftCount >= maxPerRecord || rightCount >= maxPerRecord) continue;\n		selected.push(candidate);\n		counts.set(candidate.left.id, leftCount + 1);\n		counts.set(candidate.right.id, rightCount + 1);\n		if (selected.length >= maxCandidates) break;\n	}\n	return selected;\n}\nconst JIRA_KEY_REGEX = /\\b[A-Z][A-Z0-9_]{0,19}-\\d+\\b/g;\nconst GITHUB_URL_REGEX = /https?:\\/\\/(?:www\\.)?github\\.com\\/([A-Za-z0-9_.-]+)\\/([A-Za-z0-9_.-]+)\\/(pull|issues)\\/(\\d+)/gi;\nconst GITHUB_REPO_REFERENCE_REGEX = /\\b([A-Za-z0-9_.-]+\\/[A-Za-z0-9_.-]+)#(\\d+)\\b/g;\nconst GITHUB_PR_REFERENCE_REGEX = /\\b(?:PR|pull request)\\s*#(\\d+)\\b/gi;\nconst GITHUB_COMMIT_URL_REGEX = /https?:\\/\\/(?:www\\.)?github\\.com\\/([A-Za-z0-9_.-]+)\\/([A-Za-z0-9_.-]+)\\/commit\\/([a-f0-9]{7,40})/gi;\nconst SHA_REGEX = /\\b[a-f0-9]{7,40}\\b/gi;\nconst IGNORED_KEYS = new Set([\n	\"raw\",\n	\"email\",\n	\"avatarUrl\",\n	\"collectedAt\",\n	\"createdAt\",\n	\"updatedAt\",\n	\"closedAt\",\n	\"mergedAt\",\n	\"authoredAt\",\n	\"committedAt\"\n]);\nfunction collectStrings(value, output, depth = 0) {\n	if (output.join(\"\").length > 8e4 || depth > 12) return;\n	if (typeof value === \"string\") {\n		output.push(value);\n		return;\n	}\n	if (Array.isArray(value)) {\n		for (const item of value) collectStrings(item, output, depth + 1);\n		return;\n	}\n	if (typeof value !== \"object\" || value === null) return;\n	for (const [key, child] of Object.entries(value)) {\n		if (IGNORED_KEYS.has(key)) continue;\n		collectStrings(child, output, depth + 1);\n	}\n}\nfunction addReference(references, reference) {\n	const existing = references.get(reference.key);\n	if (!existing || existing.confidence === \"medium\" && reference.confidence === \"high\") references.set(reference.key, reference);\n}\nfunction extractReferences(record, githubRepositories, knownCommitShas) {\n	const references = new Map();\n	const textParts = [\n		record.title,\n		record.description ?? \"\",\n		record.url ?? \"\"\n	];\n	collectStrings(record.content, textParts);\n	const text = textParts.join(\"\\n\");\n	for (const match of text.matchAll(JIRA_KEY_REGEX)) {\n		const key = match[0].toUpperCase();\n		addReference(references, {\n			key: `jira:${key}`,\n			value: key,\n			method: \"jira_key\",\n			confidence: \"high\"\n		});\n	}\n	if (record.source === \"ticket_tracker\") {\n		const jiraKey = record.externalId.match(/^[A-Z][A-Z0-9_]{0,19}-\\d+$/)?.[0];\n		if (jiraKey) addReference(references, {\n			key: `jira:${jiraKey}`,\n			value: jiraKey,\n			method: \"jira_key\",\n			confidence: \"high\"\n		});\n	}\n	for (const match of text.matchAll(GITHUB_URL_REGEX)) {\n		const repository = `${match[1]}/${match[2]}`.toLowerCase();\n		const number = match[4];\n		addReference(references, {\n			key: `github-item:${repository}#${number}`,\n			value: `${repository}#${number}`,\n			method: \"github_url\",\n			confidence: \"high\"\n		});\n	}\n	for (const match of text.matchAll(GITHUB_REPO_REFERENCE_REGEX)) {\n		const repository = match[1].toLowerCase();\n		const number = match[2];\n		addReference(references, {\n			key: `github-item:${repository}#${number}`,\n			value: `${repository}#${number}`,\n			method: \"github_repo_reference\",\n			confidence: \"high\"\n		});\n	}\n	if (githubRepositories.size === 1) {\n		const repository = [...githubRepositories][0];\n		for (const match of text.matchAll(GITHUB_PR_REFERENCE_REGEX)) {\n			const number = match[1];\n			addReference(references, {\n				key: `github-item:${repository}#${number}`,\n				value: `PR #${number}`,\n				method: \"github_pr_reference\",\n				confidence: \"medium\"\n			});\n		}\n	}\n	for (const match of text.matchAll(GITHUB_COMMIT_URL_REGEX)) {\n		const sha = match[3].toLowerCase();\n		addReference(references, {\n			key: `github-commit:${sha}`,\n			value: sha,\n			method: \"commit_sha\",\n			confidence: \"high\"\n		});\n	}\n	for (const match of text.matchAll(SHA_REGEX)) {\n		const token = match[0].toLowerCase();\n		const candidates = knownCommitShas.filter((sha) => sha.startsWith(token));\n		if (candidates.length !== 1) continue;\n		const sha = candidates[0];\n		addReference(references, {\n			key: `github-commit:${sha}`,\n			value: sha,\n			method: \"commit_sha\",\n			confidence: \"high\"\n		});\n	}\n	if (record.source === \"github\" && (record.kind === \"pull_request\" || record.kind === \"issue\")) {\n		const match = record.externalId.match(/^(.+)#(\\d+)$/);\n		if (match) {\n			const repository = (record.scope.id || match[1]).toLowerCase();\n			const number = match[2];\n			addReference(references, {\n				key: `github-item:${repository}#${number}`,\n				value: `${repository}#${number}`,\n				method: \"github_repo_reference\",\n				confidence: \"high\"\n			});\n		}\n	}\n	if (record.source === \"github\" && record.kind === \"commit\") {\n		const sha = record.externalId.toLowerCase();\n		if (/^[a-f0-9]{7,40}$/.test(sha)) addReference(references, {\n			key: `github-commit:${sha}`,\n			value: sha,\n			method: \"commit_sha\",\n			confidence: \"high\"\n		});\n	}\n	return [...references.values()];\n}\nfunction createGroupId(recordIds) {\n	const value = [...recordIds].sort().join(\"|\");\n	let hash = 2166136261;\n	for (let i = 0; i < value.length; i++) {\n		hash ^= value.charCodeAt(i);\n		hash = Math.imul(hash, 16777619);\n	}\n	return `correlation-${(hash >>> 0).toString(16)}`;\n}\nfunction correlateEvidence(records) {\n	const githubRepositories = new Set(records.filter((record) => record.source === \"github\").map((record) => (record.scope?.id ?? record.repository ?? \"\").toLowerCase()).filter(Boolean));\n	const knownCommitShas = records.filter((record) => record.source === \"github\" && record.kind === \"commit\").map((record) => record.externalId.toLowerCase());\n	const recordIdSet = new Set();\n	for (const record of records) {\n		if (recordIdSet.has(record.id)) throw new Error(`Duplicate evidence record ID: ${record.id}`);\n		recordIdSet.add(record.id);\n	}\n	const referenceIndex = new Map();\n	for (let index = 0; index < records.length; index++) {\n		const record = records[index];\n		const references = extractReferences(record, githubRepositories, knownCommitShas);\n		for (const reference of references) {\n			const existing = referenceIndex.get(reference.key) ?? [];\n			existing.push({\n				index,\n				method: reference.method,\n				value: reference.value,\n				confidence: reference.confidence\n			});\n			referenceIndex.set(reference.key, existing);\n		}\n	}\n	const edges = [];\n	const edgeSet = new Set();\n	let referencesMatched = 0;\n	for (const [referenceKey, matches] of referenceIndex) {\n		if (matches.length < 2) continue;\n		referencesMatched++;\n		for (let i = 0; i < matches.length; i++) for (let j = i + 1; j < matches.length; j++) {\n			const first = matches[i];\n			const second = matches[j];\n			const firstRecord = records[first.index];\n			const secondRecord = records[second.index];\n			if (firstRecord.source === secondRecord.source) continue;\n			if (firstRecord.id === secondRecord.id) continue;\n			const [from, to] = [firstRecord, secondRecord].sort((a, b) => a.id.localeCompare(b.id));\n			const edgeKey = [\n				from.id,\n				to.id,\n				referenceKey\n			].join(\"|\");\n			if (edgeSet.has(edgeKey)) continue;\n			edgeSet.add(edgeKey);\n			const supportingReference = first.confidence === \"medium\" ? first : second.confidence === \"medium\" ? second : first;\n			const confidence = first.confidence === \"medium\" || second.confidence === \"medium\" ? \"medium\" : \"high\";\n			edges.push({\n				fromRecordId: from.id,\n				toRecordId: to.id,\n				fromSource: from.source,\n				toSource: to.source,\n				method: supportingReference.method,\n				matchedReference: supportingReference.value,\n				confidence\n			});\n		}\n	}\n	const parent = records.map((_, index) => index);\n	function find(index) {\n		if (parent[index] !== index) parent[index] = find(parent[index]);\n		return parent[index];\n	}\n	function union(a, b) {\n		const rootA = find(a);\n		const rootB = find(b);\n		if (rootA !== rootB) parent[rootB] = rootA;\n	}\n	const indexById = new Map(records.map((record, index) => [record.id, index]));\n	for (const edge of edges) {\n		const from = indexById.get(edge.fromRecordId);\n		const to = indexById.get(edge.toRecordId);\n		if (from === void 0 || to === void 0) continue;\n		union(from, to);\n	}\n	const components = new Map();\n	for (const edge of edges) {\n		const root = find(indexById.get(edge.fromRecordId));\n		if (!components.has(root)) components.set(root, new Set());\n		const group = components.get(root);\n		group.add(edge.fromRecordId);\n		group.add(edge.toRecordId);\n	}\n	const groups = [];\n	for (const recordIds of components.values()) {\n		const ids = [...recordIds].sort();\n		const groupEdges = edges.filter((edge) => recordIds.has(edge.fromRecordId) && recordIds.has(edge.toRecordId));\n		const sources = [...new Set(ids.map((id) => records[indexById.get(id)].source))].sort();\n		if (sources.length < 2) continue;\n		groups.push({\n			id: createGroupId(ids),\n			recordIds: ids,\n			sources,\n			edges: groupEdges,\n			confidence: groupEdges.every((edge) => edge.confidence === \"high\") ? \"high\" : \"medium\"\n		});\n	}\n	const matchedIds = new Set(groups.flatMap((group) => group.recordIds));\n	const unmatchedRecordIds = records.filter((record) => !matchedIds.has(record.id)).map((record) => record.id);\n	groups.sort((a, b) => a.id.localeCompare(b.id));\n	return {\n		groups,\n		unmatchedRecordIds,\n		statistics: {\n			recordsConsidered: records.length,\n			recordsMatched: matchedIds.size,\n			unmatched: unmatchedRecordIds.length,\n			edges: edges.length,\n			groups: groups.length,\n			referencesFound: referenceIndex.size,\n			referencesMatched\n		}\n	};\n}\nfunction getRecordText(record) {\n	return JSON.stringify({\n		title: record.title,\n		description: record.description,\n		content: record.content,\n		labels: record.labels\n	});\n}\nfunction validateSemanticDecisions(records, decisions) {\n	const recordMap = new Map(records.map((record) => [record.id, getRecordText(record)]));\n	return decisions.map((decision) => {\n		if (decision.decision !== \"related\") return decision;\n		const recordA = recordMap.get(decision.recordAId);\n		const recordB = recordMap.get(decision.recordBId);\n		const quoteA = decision.evidence?.recordAQuote.trim();\n		const quoteB = decision.evidence?.recordBQuote.trim();\n		if (Boolean(recordA) && Boolean(recordB) && Boolean(quoteA) && Boolean(quoteB) && recordA.includes(quoteA) && recordB.includes(quoteB)) return decision;\n		return {\n			...decision,\n			decision: \"uncertain\",\n			confidence: \"low\",\n			rationale: \"Supporting quotes could not be verified against the original records.\"\n		};\n	});\n}\nconst MAX_ASSESSMENTS = 30;\nconst MAX_RATIONALE_LENGTH = 800;\nconst MAX_EVIDENCE_PER_ASSESSMENT = 12;\nconst MAX_EVIDENCE_QUOTE_LENGTH = 500;\nconst MAX_LIST_ITEMS = 10;\nfunction extractStrings(value) {\n	if (typeof value === \"string\") return [value];\n	if (Array.isArray(value)) return value.flatMap(extractStrings);\n	if (value && typeof value === \"object\") return Object.values(value).flatMap(extractStrings);\n	return [];\n}\nfunction validateAnalysisAssessments(units, assessments) {\n	const unitMap = new Map(units.map((unit) => [unit.id, unit]));\n	const seenUnitIds = new Set();\n	return {\n		assessments: assessments.slice(0, MAX_ASSESSMENTS).map((assessment) => {\n			const unit = unitMap.get(assessment.unitId);\n			if (!unit) throw new Error(`Analysis Agent referenced unknown unit: ${assessment.unitId}`);\n			if (seenUnitIds.has(assessment.unitId)) throw new Error(`Analysis Agent returned duplicate assessment for: ${assessment.unitId}`);\n			seenUnitIds.add(assessment.unitId);\n			const verifiedEvidence = assessment.evidence.slice(0, MAX_EVIDENCE_PER_ASSESSMENT).filter((citation) => {\n				if (!citation.quote.trim()) return false;\n				const record = unit.evidence.find((item) => item.id === citation.recordId);\n				if (!record) return false;\n				return extractStrings(record).join(\"\\n\").includes(citation.quote.slice(0, MAX_EVIDENCE_QUOTE_LENGTH));\n			}).map((citation) => ({\n				...citation,\n				quote: citation.quote.slice(0, MAX_EVIDENCE_QUOTE_LENGTH)\n			}));\n			const needsReview = verifiedEvidence.length !== assessment.evidence.length || verifiedEvidence.length === 0;\n			return {\n				...assessment,\n				rationale: assessment.rationale.slice(0, MAX_RATIONALE_LENGTH),\n				contradictions: assessment.contradictions.slice(0, MAX_LIST_ITEMS),\n				missingInformation: assessment.missingInformation.slice(0, MAX_LIST_ITEMS),\n				evidence: verifiedEvidence,\n				...needsReview ? {\n					confidence: \"low\",\n					recommendation: \"hold_for_review\",\n					missingInformation: [...new Set([...assessment.missingInformation, \"Supporting evidence quotes were missing or could not be verified against the source records.\"])].slice(0, MAX_LIST_ITEMS)\n				} : {}\n			};\n		}),\n		unassessedUnitIds: units.filter((unit) => !seenUnitIds.has(unit.id)).map((unit) => unit.id)\n	};\n}\nfunction getEligibilityProblems(assessment, audience) {\n	const reasons = [];\n	if (assessment.evidence.length === 0) reasons.push(\"No verified supporting evidence.\");\n	if (assessment.confidence === \"low\") reasons.push(\"Assessment confidence is too low; human review is required.\");\n	if (audience === \"customer\") {\n		if (assessment.recommendation !== \"customer_notes\") reasons.push(\"Assessment is not approved for customer-facing notes.\");\n		if (assessment.customerImpact !== \"customer_facing\") reasons.push(\"Change is not established as customer-facing.\");\n		if (![\"confirmed_released\", \"limited_rollout\"].includes(assessment.releaseStatus)) reasons.push(\"Release status is not confirmed or limited rollout.\");\n		if (![\n			\"all_users\",\n			\"plan_limited\",\n			\"beta_limited\"\n		].includes(assessment.availability)) reasons.push(\"Customer availability is unknown or internal-only.\");\n	}\n	if (audience === \"internal\") {\n		if (![\"customer_notes\", \"internal_briefing\"].includes(assessment.recommendation)) reasons.push(\"Assessment is excluded or requires further review.\");\n	}\n	return reasons;\n}\nfunction selectApprovedAssessments({ assessments, approvedUnitIds, audience }) {\n	const assessmentMap = new Map(assessments.map((assessment) => [assessment.unitId, assessment]));\n	if (assessmentMap.size !== assessments.length) throw new Error(\"Duplicate assessment unit IDs were supplied.\");\n	if (new Set(approvedUnitIds).size !== approvedUnitIds.length) throw new Error(\"Duplicate approval IDs were supplied.\");\n	const unknownIds = approvedUnitIds.filter((id) => !assessmentMap.has(id));\n	if (unknownIds.length > 0) throw new Error(`Unknown approval IDs: ${unknownIds.join(\", \")}`);\n	const approvedSet = new Set(approvedUnitIds);\n	const selected = [];\n	const excluded = [];\n	for (const assessment of assessments) {\n		if (!approvedSet.has(assessment.unitId)) continue;\n		const reasons = getEligibilityProblems(assessment, audience);\n		if (reasons.length > 0) {\n			excluded.push({\n				unitId: assessment.unitId,\n				reasons\n			});\n			continue;\n		}\n		selected.push(assessment);\n	}\n	return {\n		audience,\n		selected,\n		excluded,\n		notApprovedUnitIds: assessments.filter((assessment) => !approvedSet.has(assessment.unitId)).map((assessment) => assessment.unitId)\n	};\n}\nconst ReleaseNoteDraftSchema = object({\n	drafts: array(object({\n		unitId: string(),\n		title: string(),\n		body: string(),\n		evidenceRecordIds: array(string())\n	})),\n	warnings: array(string())\n});\nconst MAX_DRAFTS = 30;\nconst MAX_TITLE_LENGTH = 120;\nconst MAX_BODY_LENGTH = 700;\nconst MAX_EVIDENCE_IDS_PER_DRAFT = 12;\nconst MAX_WARNINGS = 20;\nconst MAX_WARNING_LENGTH = 300;\nfunction validateReleaseNoteDrafts(approvedAssessments, drafts) {\n	if (drafts.length > MAX_DRAFTS) throw new Error(`Writer returned more than ${MAX_DRAFTS} drafts.`);\n	const assessmentMap = new Map(approvedAssessments.map((assessment) => [assessment.unitId, assessment]));\n	if (assessmentMap.size !== approvedAssessments.length) throw new Error(\"Duplicate approved assessment IDs.\");\n	const seenUnitIds = new Set();\n	const boundedDrafts = drafts.map((draft) => ({\n		...draft,\n		title: draft.title.slice(0, MAX_TITLE_LENGTH),\n		body: draft.body.slice(0, MAX_BODY_LENGTH),\n		evidenceRecordIds: draft.evidenceRecordIds.slice(0, MAX_EVIDENCE_IDS_PER_DRAFT)\n	}));\n	for (const draft of boundedDrafts) {\n		const assessment = assessmentMap.get(draft.unitId);\n		if (!assessment) throw new Error(`Draft references an unapproved unit: ${draft.unitId}`);\n		if (seenUnitIds.has(draft.unitId)) throw new Error(`Duplicate release note draft: ${draft.unitId}`);\n		seenUnitIds.add(draft.unitId);\n		if (!draft.title.trim() || !draft.body.trim()) throw new Error(`Empty release note draft: ${draft.unitId}`);\n		if (draft.evidenceRecordIds.length === 0) throw new Error(`Draft has no evidence references: ${draft.unitId}`);\n		const approvedEvidenceIds = new Set(assessment.evidence.map((item) => item.recordId));\n		for (const recordId of draft.evidenceRecordIds) if (!approvedEvidenceIds.has(recordId)) throw new Error(`Draft ${draft.unitId} references unapproved evidence: ${recordId}`);\n	}\n	const missingDrafts = approvedAssessments.filter((assessment) => !seenUnitIds.has(assessment.unitId)).map((assessment) => assessment.unitId);\n	if (missingDrafts.length > 0) throw new Error(`Writer omitted approved units: ${missingDrafts.join(\", \")}`);\n	return boundedDrafts;\n}\nfunction validateReleaseNoteWarnings(warnings) {\n	return warnings.slice(0, MAX_WARNINGS).map((warning) => warning.slice(0, MAX_WARNING_LENGTH));\n}\nfunction formatAvailability(value) {\n	return {\n		all_users: \"Available to all users\",\n		plan_limited: \"Limited to eligible plans\",\n		beta_limited: \"Limited beta availability\",\n		internal_only: \"Internal only\",\n		unknown: \"Not confirmed\"\n	}[value] ?? \"Not confirmed\";\n}\nfunction formatCustomerAction(value) {\n	return {\n		required: \"Action required\",\n		not_required: \"No action required\",\n		unknown: \"Action requirements not confirmed\"\n	}[value] ?? \"Action requirements not confirmed\";\n}\nfunction formatReleaseStatus(value) {\n	return {\n		confirmed_released: \"Confirmed released\",\n		reported_released: \"Reported as released\",\n		limited_rollout: \"Limited rollout\",\n		not_released: \"Not released\",\n		rolled_back: \"Rolled back\",\n		unknown: \"Unknown\"\n	}[value] ?? \"Unknown\";\n}\nfunction buildReleasePackage(input) {\n	if (!input.approvedForHandoff) throw new Error(\"Cannot package drafts that are not approved for handoff.\");\n	if (input.finalReviewDecision !== \"approved\" && input.finalReviewDecision !== \"approved_after_revision\") throw new Error(\"Invalid final review decision.\");\n	if (input.drafts.length === 0) throw new Error(\"Cannot create an empty release package.\");\n	if (new Set(input.drafts.map((draft) => draft.unitId)).size !== input.drafts.length) throw new Error(\"Duplicate draft unit IDs.\");\n	for (const draft of input.drafts) {\n		if (!draft.title.trim() || !draft.body.trim() || draft.evidenceRecordIds.length === 0) throw new Error(`Invalid release note draft: ${draft.unitId}`);\n		if (new Set(draft.evidenceRecordIds).size !== draft.evidenceRecordIds.length) throw new Error(`Duplicate evidence references: ${draft.unitId}`);\n	}\n	const audienceLabel = input.audience === \"customer\" ? \"Customer release notes\" : \"Internal product briefing\";\n	const markdownSections = input.drafts.map((draft) => {\n		const lines = [\n			`## ${draft.title}`,\n			\"\",\n			draft.body,\n			\"\",\n			`**Availability:** ${formatAvailability(draft.metadata.availability)}`,\n			`**Customer action:** ${formatCustomerAction(draft.metadata.customerAction)}`\n		];\n		if (input.audience === \"internal\") lines.push(`**Implementation:** ${draft.metadata.implementationStatus}`, `**Release status:** ${formatReleaseStatus(draft.metadata.releaseStatus)}`, `**Customer impact:** ${draft.metadata.customerImpact}`, `**Confidence:** ${draft.metadata.confidence}`, `**Evidence references:** ${draft.evidenceRecordIds.join(\", \")}`);\n		return lines.join(\"\\n\");\n	});\n	const markdown = [\n		`# ${audienceLabel}`,\n		\"\",\n		`**Evidence collection window:** ${input.since} to ${input.until}`,\n		`**Generated at:** ${input.generatedAt}`,\n		`**Review:** ${input.finalReviewDecision}`,\n		\"\",\n		\"---\",\n		\"\",\n		markdownSections.join(\"\\n\\n---\\n\\n\"),\n		\"\"\n	].join(\"\\n\");\n	const manifest = {\n		schemaVersion: \"1.0.0\",\n		packageStatus: \"ready_for_handoff\",\n		audience: input.audience,\n		evidenceCollectionWindow: {\n			since: input.since,\n			until: input.until\n		},\n		generatedAt: input.generatedAt,\n		review: {\n			decision: input.finalReviewDecision,\n			revisionCount: input.revisionCount,\n			approvedForHandoff: true\n		},\n		drafts: input.drafts\n	};\n	return {\n		manifest,\n		markdown,\n		json: JSON.stringify(manifest, null, 2)\n	};\n}\nconst MAX_LOG_LENGTH = 12e3;\nconst SECRET_KEY = /token|secret|password|authorization|api[-_]?key|credential/i;\nfunction redact(value, seen = new WeakSet()) {\n	if (typeof value === \"bigint\") return value.toString();\n	if (value instanceof Error) return {\n		name: value.name,\n		message: value.message,\n		stack: value.stack\n	};\n	if (Array.isArray(value)) return value.map((item) => redact(item, seen));\n	if (typeof value !== \"object\" || value === null) return value;\n	if (seen.has(value)) return \"[Circular]\";\n	seen.add(value);\n	return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, SECRET_KEY.test(key) ? \"[REDACTED]\" : redact(item, seen)]));\n}\nfunction debugLog(label, value, always = false) {\n	if (!always && process.env.NODE_ENV === \"production\" && process.env.EVE_DEBUG !== \"true\") return;\n	let detail = \"\";\n	if (value !== void 0) {\n		try {\n			detail = JSON.stringify(redact(value));\n		} catch {\n			detail = String(value);\n		}\n		if (detail.length > MAX_LOG_LENGTH) detail = `${detail.slice(0, MAX_LOG_LENGTH)}… [truncated]`;\n	}\n	console.log(`[eve-debug] ${new Date().toISOString()} ${label}${detail ? ` ${detail}` : \"\"}`);\n}\nfunction withTimeout(parentSignal, ms) {\n	const timeoutSignal = AbortSignal.timeout(ms);\n	return parentSignal ? AbortSignal.any([parentSignal, timeoutSignal]) : timeoutSignal;\n}\nfunction skippedSource() {\n	return {\n		status: \"skipped\",\n		records: [],\n		warnings: []\n	};\n}\nobject({\n	since: string().min(10),\n	until: string().min(10),\n	github: object({ repository: string().min(1).optional() }).nullish(),\n	slack: object({ channelName: string().min(1).optional() }).nullish(),\n	jira: object({ projectKey: string().min(1).optional() }).nullish()\n}).strict().refine((input) => Boolean(input.github?.repository || input.slack?.channelName || input.jira?.projectKey), { message: \"At least one data source must be provided.\" });\nconst ANALYSIS_BATCH_SIZE = 2;\nvar collectGithubStep = workflowToolStep(globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//./agent/tools/run_release_analysis//collectGithubStep\"), globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//./agent/tools/run_release_analysis//collectGithubStep:eve-authorization\"));\nvar collectSlackStep = workflowToolStep(globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//./agent/tools/run_release_analysis//collectSlackStep\"), globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//./agent/tools/run_release_analysis//collectSlackStep:eve-authorization\"));\nvar collectJiraStep = workflowToolStep(globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//./agent/tools/run_release_analysis//collectJiraStep\"), globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//./agent/tools/run_release_analysis//collectJiraStep:eve-authorization\"));\nconst SemanticOutputSchema = object({ decisions: array(object({\n	candidateId: string(),\n	recordAId: string(),\n	recordBId: string(),\n	decision: _enum([\n		\"related\",\n		\"not_related\",\n		\"uncertain\"\n	]),\n	confidence: _enum([\"low\", \"medium\"]),\n	rationale: string(),\n	evidence: object({\n		recordAQuote: string(),\n		recordBQuote: string()\n	}).nullable()\n})) });\nvar getGeneratedAtStep = workflowToolStep(globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//./agent/tools/run_release_analysis//getGeneratedAtStep\"), globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//./agent/tools/run_release_analysis//getGeneratedAtStep:eve-authorization\"));\nvar saveReleasePackageFiles = workflowToolStep(globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//./agent/tools/run_release_analysis//saveReleasePackageFiles\"), globalThis[Symbol.for(\"WORKFLOW_USE_STEP\")](\"step//./agent/tools/run_release_analysis//saveReleasePackageFiles:eve-authorization\"));\nasync function execute(input, ctx) {\n	debugLog(\"run_release_analysis.execute:start\", input);\n	const [github, slack, jira] = await Promise.all([\n		input.github?.repository ? collectGithubStep(input.github.repository, input.since, input.until) : Promise.resolve(skippedSource()),\n		input.slack?.channelName ? collectSlackStep(input.slack.channelName, input.since, input.until) : Promise.resolve(skippedSource()),\n		input.jira?.projectKey ? collectJiraStep(input.jira.projectKey, input.since, input.until) : Promise.resolve(skippedSource())\n	]);\n	const records = [\n		...github.records,\n		...slack.records,\n		...jira.records\n	];\n	debugLog(\"run_release_analysis.collected_records\", {\n		count: records.length,\n		bySource: {\n			github: github.records.length,\n			slack: slack.records.length,\n			jira: jira.records.length\n		},\n		statuses: {\n			github: github.status,\n			slack: slack.status,\n			jira: jira.status\n		},\n		warnings: {\n			github: github.warnings,\n			slack: slack.warnings,\n			jira: jira.warnings\n		},\n		records\n	});\n	if (records.length === 0) return {\n		status: \"no_assessments\",\n		message: \"No records found in the specified date range.\",\n		unassessedUnitIds: []\n	};\n	const deterministic = correlateEvidence(records);\n	debugLog(\"correlateEvidence.output\", deterministic);\n	const candidates = buildCorrelationCandidates(records, deterministic, 20, 3);\n	debugLog(\"buildCorrelationCandidates.output\", candidates);\n	let semanticDecisions = [];\n	let semanticWarnings = [];\n	if (candidates.length > 0) try {\n		const result = await (await ctx.agent(\"evidence_correlator\").send(JSON.stringify({\n			task: \"Evaluate the candidate evidence pairs.\",\n			instructions: [\n				\"Evaluate every candidate independently.\",\n				\"Return related, not_related, or uncertain.\",\n				\"Never assign high confidence.\",\n				\"For related decisions, provide exact quotes from both records.\",\n				\"Return the exact candidateId and recordAId and recordBId.\",\n				\"Do not invent evidence.\"\n			],\n			candidates\n		}), {\n			outputSchema: SemanticOutputSchema,\n			signal: withTimeout(ctx.abortSignal, 15e4)\n		})).result();\n		if (!result.data) throw new Error(\"Evidence correlator returned no structured data.\");\n		semanticDecisions = result.data.decisions;\n		debugLog(\"evidence_correlator.output\", result);\n	} catch (error) {\n		debugLog(\"evidence_correlator.error\", error);\n		semanticWarnings.push(error instanceof Error ? error.message : String(error));\n	}\n	semanticDecisions = validateSemanticDecisions(records, semanticDecisions);\n	debugLog(\"validateSemanticDecisions.output\", semanticDecisions);\n	const semanticDecisionsForBuilder = semanticDecisions.map((decision) => ({\n		...decision,\n		recordIds: [decision.recordAId, decision.recordBId]\n	}));\n	const analysisResult = buildAnalysisUnits({\n		records,\n		deterministicGroups: deterministic.groups,\n		semanticDecisions: semanticDecisionsForBuilder,\n		maxUnits: 20\n	});\n	if (analysisResult.units.length === 0) return {\n		status: \"no_assessments\",\n		message: \"No product changes are available for review.\",\n		unassessedUnitIds: []\n	};\n	debugLog(\"buildAnalysisUnits.output\", analysisResult);\n	const batchCount = Math.ceil(analysisResult.units.length / ANALYSIS_BATCH_SIZE);\n	const assessments = [];\n	for (let batchIndex = 0; batchIndex < batchCount; batchIndex += 1) {\n		const batchUnits = analysisResult.units.slice(batchIndex * ANALYSIS_BATCH_SIZE, (batchIndex + 1) * ANALYSIS_BATCH_SIZE);\n		const analysisMessage = [\n			\"Analyze the following product-change evidence units.\",\n			\"\",\n			\"Return one assessment for every supplied unit.\",\n			\"Use only the supplied evidence.\",\n			\"Do not generate release notes.\",\n			\"\",\n			JSON.stringify({ units: batchUnits })\n		].join(\"\\n\");\n		const childResult = await (await ctx.agent(\"analysis_agent\").send(analysisMessage, {\n			outputSchema: AnalysisOutputSchema,\n			signal: withTimeout(ctx.abortSignal, 18e4)\n		})).result();\n		if (!childResult.data) {\n			debugLog(\"analysis_agent.missing_data\", {\n				status: childResult.status,\n				error: childResult.error,\n				reply: childResult.reply?.slice(0, 1e3),\n				unitCount: batchUnits.length,\n				promptChars: analysisMessage.length,\n				batchIndex: batchIndex + 1,\n				batchCount\n			});\n			if (childResult.status === \"failed\") throw new Error(`Analysis Agent failed: ${childResult.error?.message ?? \"Unknown error\"}`);\n			throw new Error(`Analysis Agent returned no structured data (status=${childResult.status}, promptChars=${analysisMessage.length}, batch=${batchIndex + 1}/${batchCount}).`);\n		}\n		if (childResult.status === \"failed\") throw new Error(`Analysis Agent failed: ${childResult.error?.message ?? \"Unknown error\"}`);\n		const parsedBatch = AnalysisOutputSchema.parse(childResult.data);\n		assessments.push(...parsedBatch.assessments);\n		debugLog(\"analysis_agent.output\", {\n			batchIndex: batchIndex + 1,\n			batchCount,\n			result: parsedBatch\n		});\n	}\n	const validation = validateAnalysisAssessments(analysisResult.units, assessments);\n	debugLog(\"validateAnalysisAssessments.output\", validation);\n	const validatedAssessments = validation.assessments;\n	const unassessedUnitIds = validation.unassessedUnitIds;\n	if (validatedAssessments.length === 0) return {\n		status: \"no_assessments\",\n		message: \"No product changes are available for review.\",\n		unassessedUnitIds\n	};\n	const audienceAnswer = await ctx.ask({\n		title: \"Choose release-note audience\",\n		prompt: \"Who are these release notes intended for?\",\n		display: \"select\",\n		options: [{\n			id: \"customer\",\n			label: \"Customer release notes\",\n			description: \"For externally published product updates.\",\n			style: \"primary\"\n		}, {\n			id: \"internal\",\n			label: \"Internal briefing\",\n			description: \"For internal product and engineering updates.\"\n		}]\n	}, { signal: ctx.abortSignal });\n	if (audienceAnswer.status !== \"answered\" || !audienceAnswer.optionId) return {\n		status: \"approval_not_received\",\n		reason: audienceAnswer.status,\n		message: \"No release-note audience was approved.\"\n	};\n	if (audienceAnswer.optionId !== \"customer\" && audienceAnswer.optionId !== \"internal\") throw new Error(\"Invalid audience selection.\");\n	const audience = audienceAnswer.optionId;\n	const assessmentSummary = validatedAssessments.map((assessment) => [\n		`Unit ID: ${assessment.unitId}`,\n		`Title: ${assessment.changeTitle}`,\n		`Recommendation: ${assessment.recommendation}`,\n		`Release status: ${assessment.releaseStatus}`,\n		`Availability: ${assessment.availability}`,\n		`Confidence: ${assessment.confidence}`,\n		`Summary: ${assessment.summary}`\n	].join(\"\\n\")).join(\"\\n\\n--------------------\\n\\n\");\n	const approvalAnswer = await ctx.ask({\n		title: \"Approve product changes\",\n		display: \"text\",\n		allowFreeform: true,\n		prompt: [\n			`Audience: ${audience}`,\n			\"\",\n			\"Review the following assessments:\",\n			\"\",\n			assessmentSummary,\n			\"\",\n			\"Enter the comma-separated Unit IDs you approve.\",\n			\"Enter 'none' to approve no changes.\",\n			\"\",\n			\"Only approve changes you have reviewed.\"\n		].join(\"\\n\")\n	}, { signal: ctx.abortSignal });\n	if (approvalAnswer.status !== \"answered\" || !approvalAnswer.text) return {\n		status: \"approval_not_received\",\n		reason: approvalAnswer.status,\n		audience,\n		message: \"No product changes were approved.\"\n	};\n	const approvedUnitIds = [...new Set(approvalAnswer.text.split(/[\\s,]+/).map((id) => id.trim()).filter((id) => id.length > 0 && id.toLowerCase() !== \"none\"))];\n	const knownUnitIds = new Set(validatedAssessments.map((assessment) => assessment.unitId));\n	const unknownApprovedIds = approvedUnitIds.filter((id) => !knownUnitIds.has(id));\n	if (unknownApprovedIds.length > 0) return {\n		status: \"invalid_approval_response\",\n		unknownIds: unknownApprovedIds,\n		message: \"Some approved IDs did not match the displayed assessments. No drafts were generated.\"\n	};\n	const selection = selectApprovedAssessments({\n		assessments: validatedAssessments,\n		approvedUnitIds,\n		audience\n	});\n	if (selection.selected.length === 0) return {\n		status: \"no_eligible_approved_changes\",\n		audience,\n		approvedUnitIds,\n		excluded: selection.excluded,\n		notApprovedUnitIds: selection.notApprovedUnitIds,\n		message: \"No approved assessments passed publication eligibility checks.\"\n	};\n	const writerMessage = [\n		`Audience: ${audience}.`,\n		\"\",\n		\"Write one release note draft for every supplied assessment.\",\n		\"Use only the supplied approved assessments.\",\n		\"Do not invent facts or change availability.\",\n		\"Keep each draft concise and understandable.\",\n		\"Return the exact unit ID and supporting evidence record IDs.\",\n		\"\",\n		JSON.stringify({\n			audience,\n			assessments: selection.selected\n		})\n	].join(\"\\n\");\n	const writerResult = await (await ctx.agent(\"release_note_writer\").send(writerMessage, {\n		outputSchema: ReleaseNoteDraftSchema,\n		signal: withTimeout(ctx.abortSignal, 24e4)\n	})).result();\n	if (writerResult.status === \"failed\") throw new Error(`Release Note Writer failed: ${writerResult.error?.message ?? \"Unknown error\"}`);\n	if (!writerResult.data) throw new Error(\"Release Note Writer returned no structured data.\");\n	const parsedDrafts = ReleaseNoteDraftSchema.parse(writerResult.data);\n	const validatedDrafts = validateReleaseNoteDrafts(selection.selected, parsedDrafts.drafts);\n	const selectedAssessmentMap = new Map(selection.selected.map((assessment) => [assessment.unitId, assessment]));\n	const makeFinalDrafts = (drafts) => {\n		return drafts.map((draft) => {\n			const assessment = selectedAssessmentMap.get(draft.unitId);\n			if (!assessment) throw new Error(`Missing approved assessment: ${draft.unitId}`);\n			return {\n				...draft,\n				metadata: {\n					customerImpact: assessment.customerImpact,\n					implementationStatus: assessment.implementationStatus,\n					releaseStatus: assessment.releaseStatus,\n					availability: assessment.availability,\n					customerAction: assessment.customerAction,\n					confidence: assessment.confidence\n				}\n			};\n		});\n	};\n	let finalDrafts = makeFinalDrafts(validatedDrafts);\n	let writerWarnings = validateReleaseNoteWarnings(parsedDrafts.warnings);\n	let finalStatus = \"review_not_completed\";\n	let finalReviewDecision = \"pending\";\n	let revisionCount = 0;\n	const buildReviewPrompt = (drafts) => {\n		const summary = drafts.map((draft, index) => {\n			return [\n				`${index + 1}. ${draft.title}`,\n				\"\",\n				draft.body,\n				\"\",\n				`Availability: ${draft.metadata.availability}`,\n				`Release status: ${draft.metadata.releaseStatus}`,\n				`Customer action: ${draft.metadata.customerAction}`,\n				`Evidence: ${draft.evidenceRecordIds.join(\", \")}`\n			].join(\"\\n\");\n		}).join(\"\\n\\n------------------------------\\n\\n\");\n		return [\n			`Audience: ${audience}`,\n			\"\",\n			\"Review the following generated release notes:\",\n			\"\",\n			summary,\n			\"\",\n			\"Choose whether to approve, request a revision, or reject.\",\n			\"Approval means ready for handoff, not automatic publication.\"\n		].join(\"\\n\");\n	};\n	const reviewAnswer = await ctx.ask({\n		title: \"Final release-note review\",\n		prompt: buildReviewPrompt(finalDrafts),\n		display: \"select\",\n		options: [\n			{\n				id: \"approve\",\n				label: \"Approve drafts for handoff\",\n				description: \"The drafts are ready for the next publication process.\",\n				style: \"primary\"\n			},\n			{\n				id: \"revise\",\n				label: \"Request changes\",\n				description: \"Send editorial feedback to the writer.\"\n			},\n			{\n				id: \"reject\",\n				label: \"Reject drafts\",\n				description: \"Do not proceed with these drafts.\",\n				style: \"danger\"\n			}\n		]\n	}, { signal: ctx.abortSignal });\n	if (reviewAnswer.status === \"answered\") {\n		if (reviewAnswer.optionId === \"approve\") {\n			finalStatus = \"approved_for_handoff\";\n			finalReviewDecision = \"approved\";\n		} else if (reviewAnswer.optionId === \"reject\") {\n			finalStatus = \"drafts_rejected\";\n			finalReviewDecision = \"rejected\";\n		} else if (reviewAnswer.optionId === \"revise\") {\n			finalReviewDecision = \"revision_requested\";\n			const feedbackAnswer = await ctx.ask({\n				title: \"Describe requested changes\",\n				prompt: [\n					\"Describe exactly what should be changed.\",\n					\"\",\n					\"Examples:\",\n					\"- Make the language simpler.\",\n					\"- Shorten the descriptions.\",\n					\"- Remove unnecessary technical terminology.\",\n					\"- Make the customer impact clearer.\",\n					\"\",\n					\"The writer cannot change verified facts or availability.\"\n				].join(\"\\n\"),\n				display: \"text\",\n				allowFreeform: true\n			}, { signal: ctx.abortSignal });\n			if (feedbackAnswer.status === \"answered\" && feedbackAnswer.text?.trim()) {\n				const revisionMessage = [\n					`Audience: ${audience}`,\n					\"\",\n					\"Revise the existing release-note drafts using the human feedback.\",\n					\"Preserve all factual information.\",\n					\"Do not change unit IDs or evidence record IDs.\",\n					\"Only improve the title and body.\",\n					\"\",\n					\"Approved assessments:\",\n					JSON.stringify(selection.selected),\n					\"\",\n					\"Current drafts:\",\n					JSON.stringify(finalDrafts),\n					\"\",\n					\"Human feedback:\",\n					feedbackAnswer.text\n				].join(\"\\n\");\n				const revisionResult = await (await ctx.agent(\"release_note_writer\").send(revisionMessage, {\n					outputSchema: ReleaseNoteDraftSchema,\n					signal: withTimeout(ctx.abortSignal, 24e4)\n				})).result();\n				if (revisionResult.status === \"failed\") throw new Error(`Release note revision failed: ${revisionResult.error?.message ?? \"Unknown error\"}`);\n				if (!revisionResult.data) throw new Error(\"Writer returned no revised drafts.\");\n				const revisedParsed = ReleaseNoteDraftSchema.parse(revisionResult.data);\n				finalDrafts = makeFinalDrafts(validateReleaseNoteDrafts(selection.selected, revisedParsed.drafts));\n				writerWarnings = [...writerWarnings, ...validateReleaseNoteWarnings(revisedParsed.warnings)];\n				revisionCount = 1;\n				const revisedReview = await ctx.ask({\n					title: \"Approve revised release notes\",\n					prompt: [\n						\"The writer has revised the drafts.\",\n						\"\",\n						buildReviewPrompt(finalDrafts),\n						\"\",\n						\"This is the final review. Approve or reject.\"\n					].join(\"\\n\"),\n					display: \"select\",\n					options: [{\n						id: \"approve\",\n						label: \"Approve revised drafts\",\n						style: \"primary\"\n					}, {\n						id: \"reject\",\n						label: \"Reject revised drafts\",\n						style: \"danger\"\n					}]\n				}, { signal: ctx.abortSignal });\n				if (revisedReview.status === \"answered\") {\n					if (revisedReview.optionId === \"approve\") {\n						finalStatus = \"approved_for_handoff\";\n						finalReviewDecision = \"approved_after_revision\";\n					} else if (revisedReview.optionId === \"reject\") {\n						finalStatus = \"drafts_rejected\";\n						finalReviewDecision = \"rejected_after_revision\";\n					}\n				}\n			}\n		}\n	}\n	const generatedAt = await getGeneratedAtStep();\n	const releasePackage = finalStatus === \"approved_for_handoff\" && (finalReviewDecision === \"approved\" || finalReviewDecision === \"approved_after_revision\") ? buildReleasePackage({\n		audience,\n		since: input.since,\n		until: input.until,\n		drafts: finalDrafts,\n		approvedForHandoff: true,\n		finalReviewDecision,\n		revisionCount,\n		generatedAt\n	}) : null;\n	const exportFiles = releasePackage ? await saveReleasePackageFiles(ctx, {\n		callId: ctx.callId,\n		audience,\n		markdown: releasePackage.markdown,\n		json: releasePackage.json\n	}) : null;\n	return {\n		status: finalStatus,\n		dateRange: {\n			since: input.since,\n			until: input.until\n		},\n		approval: {\n			audience,\n			approvedUnitIds\n		},\n		selection: {\n			selectedCount: selection.selected.length,\n			selected: selection.selected.map((assessment) => ({\n				unitId: assessment.unitId,\n				title: assessment.changeTitle\n			})),\n			excluded: selection.excluded,\n			notApprovedUnitIds: selection.notApprovedUnitIds\n		},\n		totalRecords: records.length,\n		sources: {\n			github: {\n				status: github.status,\n				recordCount: github.records.length,\n				warnings: github.warnings\n			},\n			slack: {\n				status: slack.status,\n				recordCount: slack.records.length,\n				warnings: slack.warnings\n			},\n			jira: {\n				status: jira.status,\n				recordCount: jira.records.length,\n				warnings: jira.warnings\n			}\n		},\n		correlation: {\n			deterministicGroups: deterministic.groups.length,\n			unmatchedRecords: deterministic.unmatchedRecordIds.length,\n			candidatePairs: candidates.length,\n			groups: deterministic.groups.map((group) => ({\n				id: group.id,\n				recordCount: group.recordIds.length,\n				sources: group.sources,\n				confidence: group.confidence\n			})),\n			semanticRelated: semanticDecisions.filter((item) => item.decision === \"related\").length,\n			semanticUncertain: semanticDecisions.filter((item) => item.decision === \"uncertain\").length,\n			semanticNotRelated: semanticDecisions.filter((item) => item.decision === \"not_related\").length,\n			semanticWarnings\n		},\n		analysis: {\n			unitsCreated: analysisResult.units.length,\n			totalUnits: analysisResult.totalUnits,\n			omittedUnits: analysisResult.omittedUnits,\n			unitIds: analysisResult.units.map((unit) => unit.id),\n			assessments: validatedAssessments,\n			unassessedUnitIds\n		},\n		finalReview: {\n			decision: finalReviewDecision,\n			revisionCount,\n			approvedForHandoff: finalStatus === \"approved_for_handoff\"\n		},\n		releaseNotes: finalDrafts,\n		releasePackage,\n		exportFiles,\n		writerWarnings\n	};\n}\nexecute.workflowId = \"workflow//./agent/tools/run_release_analysis//execute\";\nglobalThis.__private_workflows.set(\"workflow//./agent/tools/run_release_analysis//execute\", execute);\n})();\n", { namespace: "eve6d792d6167656e74" });
var workflows_handler_default = async ({ req }) => {
	return await POST(req);
};
String.fromCharCode;
const e = /%2f/gi;
function t(e = ``) {
	try {
		return decodeURIComponent(`` + e);
	} catch {
		return `` + e;
	}
}
function n(n) {
	return t(n.replace(e, `%252F`));
}
const r = /\/$|\/\?|\/#/;
const i = /^\.?\//;
function a(e = ``, t) {
	return t ? r.test(e) : e.endsWith(`/`);
}
function o(e = ``, t) {
	if (!t) return (a(e) ? e.slice(0, -1) : e) || `/`;
	if (!a(e, !0)) return e || `/`;
	let n = e, r = ``, i = e.indexOf(`#`);
	i !== -1 && (n = e.slice(0, i), r = e.slice(i));
	let [o, ...s] = n.split(`?`);
	return ((o.endsWith(`/`) ? o.slice(0, -1) : o) || `/`) + (s.length > 0 ? `?${s.join(`?`)}` : ``) + r;
}
function s(e = ``, t) {
	if (!t) return e.endsWith(`/`) ? e : e + `/`;
	if (a(e, !0)) return e || `/`;
	let n = e, r = ``, i = e.indexOf(`#`);
	if (i !== -1 && (n = e.slice(0, i), r = e.slice(i), !n)) return r;
	let [o, ...s] = n.split(`?`);
	return o + `/` + (s.length > 0 ? `?${s.join(`?`)}` : ``) + r;
}
function c(e = ``) {
	return e.startsWith(`/`);
}
function l(e = ``) {
	return c(e) ? e : `/` + e;
}
function u(e) {
	return e && e !== `/`;
}
function d(e, ...t) {
	let n = e || ``;
	for (let e of t.filter((e) => u(e))) if (n) {
		let t = e.replace(i, ``);
		n = s(n) + t;
	} else n = e;
	return n;
}
var public_assets_data_default = {};
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path)).catch((error) => {
		if (error?.code !== "ENOENT") throw error;
	});
}
const publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
function hasAsset(id = "") {
	return !!(public_assets_data_default[id] || public_assets_data_default[id + ".gz"] || public_assets_data_default[id + ".br"] || public_assets_data_default[id + ".zst"]);
}
const METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
const EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
const noCacheHeaders = { "cache-control": "no-store" };
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	const path = l(o(event.url.pathname));
	let id = path.includes("%") ? n(path) : path;
	if (!hasAsset(id) && !hasAsset(d(id, "index.html")) && !isPublicAssetURL(id)) return;
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((entry) => {
		const [name, ...parameters] = entry.split(";");
		const quality = parameters.map((parameter) => parameter.trim().split("=")).find(([key]) => key.toLowerCase() === "q")?.[1];
		const weight = quality === void 0 ? 1 : Number.parseFloat(quality);
		return {
			ext: EncodingMap[name.trim().toLowerCase()],
			weight: Number.isNaN(weight) ? 1 : weight
		};
	}).filter((entry) => entry.ext && entry.weight > 0).sort((a, b) => b.weight - a.weight || (a.ext < b.ext ? -1 : a.ext > b.ext ? 1 : 0)).map((entry) => entry.ext), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, d(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) throw new HTTPError({
			status: 404,
			headers: noCacheHeaders
		});
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	const data = readAsset(id);
	return typeof data?.then === "function" ? data.then((resolved) => assertAssetData(resolved)) : assertAssetData(data);
});
function assertAssetData(data) {
	if (data === null || data === void 0) throw new HTTPError({
		status: 404,
		headers: noCacheHeaders
	});
	return data;
}
const findRoute = /* @__PURE__ */ (() => {
	const $0 = {
		route: "/",
		method: "GET",
		handler: toEventHandler(_mjs_default$1)
	}, $1 = {
		route: "/",
		method: "HEAD",
		handler: toEventHandler(_mjs_default)
	}, $2 = {
		route: "/eve/v1/health",
		method: "GET",
		handler: toEventHandler(health_default$1)
	}, $3 = {
		route: "/eve/v1/health",
		method: "HEAD",
		handler: toEventHandler(health_default)
	}, $4 = {
		route: "/eve/v1/info",
		method: "GET",
		handler: toEventHandler(info_default)
	}, $5 = {
		route: "/eve/v1/session",
		method: "POST",
		handler: toEventHandler(session_default)
	}, $6 = {
		route: "/eve/v1/slack",
		method: "POST",
		handler: toEventHandler(slack_default$1)
	}, $7 = {
		route: "/.well-known/workflow/v1/flow",
		handler: toEventHandler(workflows_handler_default)
	}, $8 = {
		route: "/eve/v1/connections/:name/callback/:token",
		method: "GET",
		handler: toEventHandler(_token_default$9)
	}, $9 = {
		route: "/eve/v1/connections/:name/callback/:token",
		method: "POST",
		handler: toEventHandler(_token_default$8)
	}, $10 = {
		route: "/eve/v1/connections/:name/callback/:attemptId/:token",
		method: "GET",
		handler: toEventHandler(_token_default$7)
	}, $11 = {
		route: "/eve/v1/connections/:name/callback/:attemptId/:token",
		method: "POST",
		handler: toEventHandler(_token_default$6)
	}, $12 = {
		route: "/eve/v1/callback/:token",
		method: "POST",
		handler: toEventHandler(_token_default$5)
	}, $13 = {
		route: "/eve/v1/session/:sessionId",
		method: "POST",
		handler: toEventHandler(_sessionId_default)
	}, $14 = {
		route: "/eve/v1/session/:sessionId/cancel",
		method: "POST",
		handler: toEventHandler(cancel_default)
	}, $15 = {
		route: "/eve/v1/session/:sessionId/compact",
		method: "POST",
		handler: toEventHandler(compact_default)
	}, $16 = {
		route: "/eve/v1/session/:sessionId/clear",
		method: "POST",
		handler: toEventHandler(clear_default)
	}, $17 = {
		route: "/eve/v1/session/:sessionId/end",
		method: "POST",
		handler: toEventHandler(end_default)
	}, $18 = {
		route: "/eve/v1/session/:sessionId/reset",
		method: "POST",
		handler: toEventHandler(reset_default)
	}, $19 = {
		route: "/eve/v1/session/:sessionId/stubs",
		method: "GET",
		handler: toEventHandler(stubs_default)
	}, $20 = {
		route: "/eve/v1/session/:sessionId/stream",
		method: "GET",
		handler: toEventHandler(stream_default$2)
	}, $21 = {
		route: "/eve/v1/session/:sessionId/descendants/stream",
		method: "GET",
		handler: toEventHandler(stream_default$1)
	}, $22 = {
		route: "/eve/v1/session/:parentSessionId/subagents/:callId/:childSessionId/stream",
		method: "GET",
		handler: toEventHandler(stream_default)
	}, $23 = {
		route: "/.well-known/workflow/v1/webhook/:token",
		method: "GET",
		handler: toEventHandler(_token_default$4)
	}, $24 = {
		route: "/.well-known/workflow/v1/webhook/:token",
		method: "POST",
		handler: toEventHandler(_token_default$3)
	}, $25 = {
		route: "/.well-known/workflow/v1/webhook/:token",
		method: "PUT",
		handler: toEventHandler(_token_default$2)
	}, $26 = {
		route: "/.well-known/workflow/v1/webhook/:token",
		method: "PATCH",
		handler: toEventHandler(_token_default$1)
	}, $27 = {
		route: "/.well-known/workflow/v1/webhook/:token",
		method: "DELETE",
		handler: toEventHandler(_token_default)
	};
	return (m, p) => {
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
		if (p === "") {
			if (m === "GET") return { data: $0 };
			else if (m === "HEAD") return { data: $1 };
		} else if (p === "/eve/v1/health") {
			if (m === "GET") return { data: $2 };
			else if (m === "HEAD") return { data: $3 };
		} else if (p === "/eve/v1/info") {
			if (m === "GET") return { data: $4 };
		} else if (p === "/eve/v1/session") {
			if (m === "POST") return { data: $5 };
		} else if (p === "/eve/v1/slack") {
			if (m === "POST") return { data: $6 };
		} else if (p === "/.well-known/workflow/v1/flow") return { data: $7 };
		let s = p.split("/");
		let l = s.length;
		if (l > 1) {
			if (s[1] === "eve") {
				if (l > 2) {
					if (s[2] === "v1") {
						if (l > 3) {
							if (s[3] === "connections") {
								if (l > 5) {
									if (s[5] === "callback") {
										if (l === 7) {
											if (m === "GET") {
												if (s[4] && s[6]) return {
													data: $8,
													params: {
														"name": s[4],
														"token": s[6]
													}
												};
											} else if (m === "POST") {
												if (s[4] && s[6]) return {
													data: $9,
													params: {
														"name": s[4],
														"token": s[6]
													}
												};
											}
										}
										if (l === 8) {
											if (m === "GET") {
												if (s[4] && s[6] && s[7]) return {
													data: $10,
													params: {
														"name": s[4],
														"attemptId": s[6],
														"token": s[7]
													}
												};
											} else if (m === "POST") {
												if (s[4] && s[6] && s[7]) return {
													data: $11,
													params: {
														"name": s[4],
														"attemptId": s[6],
														"token": s[7]
													}
												};
											}
										}
									}
								}
							} else if (s[3] === "callback") {
								if (l === 5) {
									if (m === "POST") {
										if (s[4]) return {
											data: $12,
											params: { "token": s[4] }
										};
									}
								}
							} else if (s[3] === "session") {
								if (l === 5) {
									if (m === "POST") {
										if (s[4]) return {
											data: $13,
											params: { "sessionId": s[4] }
										};
									}
								} else if (s[5] === "cancel") {
									if (l === 6) {
										if (m === "POST") {
											if (s[4]) return {
												data: $14,
												params: { "sessionId": s[4] }
											};
										}
									}
								} else if (s[5] === "compact") {
									if (l === 6) {
										if (m === "POST") {
											if (s[4]) return {
												data: $15,
												params: { "sessionId": s[4] }
											};
										}
									}
								} else if (s[5] === "clear") {
									if (l === 6) {
										if (m === "POST") {
											if (s[4]) return {
												data: $16,
												params: { "sessionId": s[4] }
											};
										}
									}
								} else if (s[5] === "end") {
									if (l === 6) {
										if (m === "POST") {
											if (s[4]) return {
												data: $17,
												params: { "sessionId": s[4] }
											};
										}
									}
								} else if (s[5] === "reset") {
									if (l === 6) {
										if (m === "POST") {
											if (s[4]) return {
												data: $18,
												params: { "sessionId": s[4] }
											};
										}
									}
								} else if (s[5] === "stubs") {
									if (l === 6) {
										if (m === "GET") {
											if (s[4]) return {
												data: $19,
												params: { "sessionId": s[4] }
											};
										}
									}
								} else if (s[5] === "stream") {
									if (l === 6) {
										if (m === "GET") {
											if (s[4]) return {
												data: $20,
												params: { "sessionId": s[4] }
											};
										}
									}
								} else if (s[5] === "descendants") {
									if (l > 6) {
										if (s[6] === "stream") {
											if (l === 7) {
												if (m === "GET") {
													if (s[4]) return {
														data: $21,
														params: { "sessionId": s[4] }
													};
												}
											}
										}
									}
								} else if (s[5] === "subagents") {
									if (l > 8) {
										if (s[8] === "stream") {
											if (l === 9) {
												if (m === "GET") {
													if (s[4] && s[6] && s[7]) return {
														data: $22,
														params: {
															"parentSessionId": s[4],
															"callId": s[6],
															"childSessionId": s[7]
														}
													};
												}
											}
										}
									}
								}
							}
						}
					}
				}
			} else if (s[1] === ".well-known") {
				if (l > 2) {
					if (s[2] === "workflow") {
						if (l > 3) {
							if (s[3] === "v1") {
								if (l > 4) {
									if (s[4] === "webhook") {
										if (l === 6) {
											if (m === "GET") {
												if (s[5]) return {
													data: $23,
													params: { "token": s[5] }
												};
											} else if (m === "POST") {
												if (s[5]) return {
													data: $24,
													params: { "token": s[5] }
												};
											} else if (m === "PUT") {
												if (s[5]) return {
													data: $25,
													params: { "token": s[5] }
												};
											} else if (m === "PATCH") {
												if (s[5]) return {
													data: $26,
													params: { "token": s[5] }
												};
											} else if (m === "DELETE") {
												if (s[5]) return {
													data: $27,
													params: { "token": s[5] }
												};
											}
										}
									}
								}
							}
						}
					}
				}
			}
		}
	};
})();
const globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
const errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = createErrorHeaders(error, event, unhandled);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
const errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
installWorkflowDeploymentId("eve_e040922bdf174928b3b8e89290121555");
assertLocalWorkflowQueueAuthEnforced();
applyLocalWorkflowWorldDeliveryTimeoutDefaults();
const workflowWorld = await Wi({
	dataDir: resolveLocalWorkflowWorldDataDirectory(process.cwd()),
	recoverActiveRuns: true
});
await installWorkflowWorld({
	packageName: void 0,
	world: workflowWorld
});
function eveRuntimePlugin(nitroApp) {
	nitroApp.hooks.hook("close", closeWorkflowWorld);
}
const files = { "61972f7d8e243a1a53c9a4e0fcd74aa7fdfd838896447185514d1fd3672f1f60": () => import("../_virtual/61972f7d8e243a1a53c9a4e0fcd74aa7fdfd838896447185514d1fd3672f1f60.mjs") };
function installSkillFilesPlugin() {
	installBundledSkillFiles({
		index: "{\"skills\":[[\"release-analysis\",[[\"SKILL.md\",4272,\"61972f7d8e243a1a53c9a4e0fcd74aa7fdfd838896447185514d1fd3672f1f60\"]],[]]]}",
		read: async (sha256) => (await files[sha256]()).default
	});
}
const plugins = [
	eveRuntimePlugin,
	installSkillFilesPlugin,
	installInstrumentationPlugin,
	sandboxShutdownPlugin,
	connectionDrainPlugin
];
function initAsyncPlugins(app, pending, plugins) {
	const h3 = app.h3;
	const onRequest = h3.config.onRequest;
	const gate = (event) => app.ready ? app.ready.then(() => onRequest?.(event)) : onRequest?.(event);
	h3.config.onRequest = gate;
	const ready = (async () => {
		await pending;
		for (const plugin of plugins) await plugin(app);
	})().then(() => {
		if (h3.config.onRequest === gate) h3.config.onRequest = onRequest;
		h3["~dispatch"] = h3["~composed"] = void 0;
		app.ready = void 0;
	}, (error) => {
		app.captureError?.(error, { tags: ["plugin"] });
		throw error;
	});
	app.ready = ready;
	ready.then();
	return app;
}
function createNitroApp() {
	const hooks = new t$1();
	const captureError = (error, errorCtx) => {
		const promise = hooks.callHook("error", error, errorCtx)?.catch?.((hookError) => {
			console.error("Error while capturing another error", hookError);
		});
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
			if (promise && typeof errorCtx.event.req.waitUntil === "function") errorCtx.event.req.waitUntil(promise);
		}
	};
	const h3App = createH3App({ onError(error, event) {
		captureError(error, { event });
		return error_handler_default(error, event);
	} });
	h3App.config.onRequest = (event) => {
		return hooks.callHook("request", event)?.catch?.((error) => {
			captureError(error, {
				event,
				tags: ["request"]
			});
		});
	};
	h3App.config.onResponse = (res, event) => {
		return hooks.callHook("response", res, event)?.catch?.((error) => {
			captureError(error, {
				event,
				tags: ["response"]
			});
		});
	};
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks,
		captureError
	};
}
function initNitroPlugins(app) {
	for (let i = 0; i < plugins.length; i++) {
		let result;
		try {
			result = plugins[i](app);
		} catch (error) {
			app.captureError?.(error, { tags: ["plugin"] });
			throw error;
		}
		if (typeof result?.then === "function") return initAsyncPlugins(app, result, plugins.slice(i + 1));
	}
	app.h3["~dispatch"] = app.h3["~composed"] = void 0;
	return app;
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => {
		if (event.req.method === "HEAD") {
			const route = findRoute("HEAD", event.url.pathname);
			return route?.data.method ? route : findRoute("GET", event.url.pathname);
		}
		return findRoute(event.req.method, event.url.pathname) ?? findMethodNotAllowed(event.req.method, event.url.pathname);
	};
	const findMethodNotAllowed = createMethodNotAllowedMatcher(findRoute, [
		"DELETE",
		"GET",
		"HEAD",
		"PATCH",
		"POST",
		"PUT"
	]);
	h3App["~middleware"].push(...globalMiddleware);
	return h3App;
}
const APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	initNitroPlugins(instance);
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new t$1();
}
function createMethodNotAllowedMatcher(findRoute, methods) {
	return (method, pathname) => {
		let allow;
		for (const m of methods) if (m !== method && findRoute(m, pathname)) allow = allow ? `${allow}, ${m}` : m;
		if (!allow) return;
		return { data: { handler: () => new HTTPError({
			status: 405,
			statusText: "Method Not Allowed",
			message: `Method ${method} is not allowed for ${pathname} (allowed: ${allow})`,
			headers: { allow }
		}) } };
	};
}
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
const serverEntryOptions = {};
const tracingSrvxPlugins = [];
function resolveServeOptions(opts) {
	const { port, hostname, tls, ...entryOptions } = serverEntryOptions;
	const env = globalThis.process?.env || {};
	const _parsedPort = Number.parseInt(env.NITRO_PORT ?? env.PORT ?? "");
	const cert = env.NITRO_SSL_CERT;
	const key = env.NITRO_SSL_KEY;
	const socketPath = env.NITRO_UNIX_SOCKET;
	const resolved = {
		...entryOptions,
		port: Number.isNaN(_parsedPort) ? port ?? 3e3 : _parsedPort,
		hostname: env.NITRO_HOST || env.HOST || hostname,
		tls: cert && key ? {
			cert,
			key
		} : tls,
		...opts,
		plugins: [...tracingSrvxPlugins, ...opts.plugins || []]
	};
	for (const runtime of [
		"node",
		"bun",
		"deno"
	]) if (entryOptions[runtime] && opts[runtime]) resolved[runtime] = {
		...entryOptions[runtime],
		...opts[runtime]
	};
	if (socketPath) {
		resolved.node = {
			...resolved.node,
			path: socketPath
		};
		resolved.bun = {
			...resolved.bun,
			unix: socketPath
		};
		resolved.deno = {
			...resolved.deno,
			path: socketPath
		};
	}
	return resolved;
}
function setupCloseHooks(server) {
	const closeServer = server.close.bind(server);
	let closeHooks;
	server.close = (closeActiveConnections) => closeServer(closeActiveConnections).finally(() => closeHooks ??= callCloseHooks());
}
async function callCloseHooks() {
	try {
		await useNitroHooks().callHook("close");
	} catch (error) {
		console.error("[nitro] Error while calling `close` hooks:", error);
	}
}
const nitroApp = useNitroApp();
const server = serve(resolveServeOptions({ fetch: nitroApp.fetch }));
server.ready().catch((error) => {
	console.error("[nitro] Failed to start server:", error);
	process.exit(1);
});
setupCloseHooks(server);
trapUnhandledErrors();
var node_server_default = {};
export { node_server_default as default };
