import { Fc } from "./eve31.mjs";
import "./eve10.mjs";
import { readTaskResults } from "./eve9.mjs";
import { MockLanguageModelV3 } from "./ai2.mjs";
import "./eve66.mjs";
import "./eve43.mjs";
import { createBootstrapGenerateResult, createBootstrapStreamResult, estimateTokenCount, getLastUserPromptText, getPromptContentText, getPromptText, isFrameworkAnnouncementText } from "./eve140.mjs";
import { createHash } from "node:crypto";
function getAvailableSkills(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.role !== `system` && n.role !== `user`) continue;
		let e = getPromptContentText(n.content).split(`
`);
		let r = e.findIndex((e) => e.trim() === `Available skills`);
		if (!(r < 0)) for (let n of e.slice(r + 1)) {
			if (n.trim().length === 0) break;
			let e = parseAvailableSkill(n);
			e !== null && t.set(e.name, e);
		}
	}
	return [...t.values()];
}
function findRelevantSkill(e, t) {
	let n = normalizeText$2(t);
	for (let t of e) if (n.includes(normalizeText$2(t.name))) return t;
	return /\b(forecast|temperature|weather|wind|rain|snow)\b/u.test(n) ? e.find((e) => /\b(forecast|temperature|weather|wind|rain|snow)\b/u.test(normalizeText$2(`${e.name} ${e.description}`))) ?? null : null;
}
function getActivatedSkillIds(e) {
	return [...e.filter((e) => e.role === `system`).flatMap((e) => getPromptContentText(e.content).split(`
`).map((e) => e.trim()).flatMap((e) => {
		let t = /^Skill \((.+)\)$/.exec(e);
		return t?.[1] === void 0 ? [] : [t[1]];
	})), ...getSkillLoads(e).values()];
}
function getSkillLoads(e) {
	let t = /* @__PURE__ */ new Map();
	for (let n of e) if (n.role === `assistant` && typeof n.content != `string`) for (let e of n.content) {
		if (typeof e == `string` || e.type !== `tool-call` || e.toolName !== "eve__skill") continue;
		let n = readSkillFromToolInput(e.input);
		n !== void 0 && t.set(e.toolCallId, n);
	}
	return t;
}
function readSkillFromToolInput(e) {
	let t = typeof e == `string` ? safeJsonParse(e) : e;
	if (typeof t == `object` && t && `name` in t && typeof t.name == `string`) return t.name;
}
function safeJsonParse(e) {
	try {
		return JSON.parse(e);
	} catch {
		return;
	}
}
function parseAvailableSkill(e) {
	let t = /^- (.+?): (.+?)(?: \(path: (.+)\))?$/.exec(e.trim());
	return t?.[1] && t[2] ? {
		description: t[2],
		name: t[1]
	} : null;
}
function normalizeText$2(e) {
	return e.toLowerCase().replace(/[^a-z0-9]+/gu, ` `).trim();
}
function createJsonSchemaSample(e) {
	if (!isRecord$2(e)) return {};
	if (`const` in e) return e.const;
	if (Array.isArray(e.enum) && e.enum.length > 0) return e.enum[0];
	let t = getFirstSchema(e.oneOf) ?? getFirstSchema(e.anyOf);
	if (t !== void 0) return createJsonSchemaSample(t);
	switch (getJsonSchemaType(e)) {
		case `array`: return [createJsonSchemaSample(getFirstSchema(e.items) ?? e.items)];
		case `boolean`: return !0;
		case `integer`:
		case `number`: return 1;
		case `null`: return null;
		case `object`: return createJsonSchemaObjectSample(e);
		case `string`: return createJsonSchemaStringSample(e);
		default: return isRecord$2(e.properties) ? createJsonSchemaObjectSample(e) : e.items === void 0 ? {} : [createJsonSchemaSample(getFirstSchema(e.items) ?? e.items)];
	}
}
function createJsonSchemaObjectSample(e) {
	let t = isRecord$2(e.properties) ? e.properties : {};
	let n = Array.isArray(e.required) ? e.required.filter((e) => typeof e == `string`) : [];
	let r = /* @__PURE__ */ new Set([...n, ...Object.keys(t)]);
	let i = {};
	for (let e of r) i[e] = createJsonSchemaSample(t[e]);
	return i;
}
function createJsonSchemaStringSample(e) {
	switch (e.format) {
		case `date`: return `2026-01-01`;
		case `date-time`: return `2026-01-01T00:00:00.000Z`;
		case `email`: return `eve@example.com`;
		case `uri`: return `https://example.com`;
		default: return `structured-output`;
	}
}
function getJsonSchemaType(e) {
	if (typeof e.type == `string`) return e.type;
	if (Array.isArray(e.type)) return e.type.find((e) => typeof e == `string` && e !== `null`);
}
function getFirstSchema(e) {
	return Array.isArray(e) ? e[0] : e;
}
function isRecord$2(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function createMockAuthoredToolInput(e, t, n) {
	let r = {
		...e,
		inputSchema: withoutTaskIdInput(e.inputSchema)
	};
	let i = getToolInputPropertyNames(r.inputSchema);
	if (i.includes(`question`)) return createQuestionInput(t);
	if (i.includes(`command`)) return { command: resolveShellCommand(t) };
	if (i.includes(`topic`) || !hasDeclaredInputProperties(r.inputSchema) && /\btopic\b/u.test(normalizeText$1(t))) return { topic: resolveLookupTopic(t) };
	let a = extractAnchoredInputs(i, t);
	if (Object.keys(a).length > 0) return a;
	if (i.length === 1 && i[0] === `message`) return { message: t };
	if (i.includes(`city`) || !hasDeclaredInputProperties(r.inputSchema)) return { city: n };
	let o = createJsonSchemaSample(r.inputSchema);
	return isRecord$1(o) ? o : {};
}
function withoutTaskIdInput(e) {
	if (!isRecord$1(e) || !isRecord$1(e.properties)) return e;
	let { ["taskId"]: t, ...n } = e.properties;
	return {
		...e,
		properties: n
	};
}
function extractAnchoredInputs(e, t) {
	let n = {};
	for (let r of e) {
		let e = RegExp(`\\b${escapeRegExp(r)}\\b\\s*(?:to|=|:)?\\s*(?:\`([^\`]+)\`|"([^"]+)"|'([^']+)')`, `iu`).exec(t);
		let i = e?.[1] ?? e?.[2] ?? e?.[3];
		i !== void 0 && (n[r] = i.trim());
	}
	return n;
}
function escapeRegExp(e) {
	return e.replace(/[$()*+.?[\\\]^{|}]/gu, String.raw`\$&`);
}
function resolveMockFixtureToken(e) {
	let t = e.filter((e) => e.role === `system`).map((e) => getPromptContentText(e.content)).join(`
`);
	let n = [
		...getLoadedSkillResultTexts(e),
		t,
		getTrailingUserText(e)
	];
	for (let e of n) {
		let t = resolveExactFixtureReply(e);
		if (t !== null) return t;
	}
	return null;
}
function resolveWeatherCity(e) {
	let t = /"city"\s*:\s*"([^"]+)"/u.exec(e);
	return t?.[1] ? t[1].trim() : (/\b(?:in|for)\s+([A-Za-z][A-Za-z\s.-]*?)(?:[?.!,]|$)/u.exec(e) ?? /\b([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\b/u.exec(e))?.[1]?.trim() || `Brooklyn`;
}
function formatToolOutput(e) {
	if (typeof e == `string`) return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
function getTrailingUserText(e) {
	let t = [];
	for (let n of [...e].reverse()) {
		if (n.role === `system`) continue;
		if (n.role !== `user`) break;
		let e = getPromptContentText(n.content);
		isFrameworkAnnouncementText(e.trim()) || t.unshift(e);
	}
	return t.join(`
`);
}
function getLoadedSkillResultTexts(e) {
	let t = getSkillLoads(e);
	return e.flatMap((e) => e.role !== `tool` && e.role !== `assistant` ? [] : (typeof e.content == `string` ? [e.content] : e.content).flatMap((e) => typeof e == `string` || e.type !== `tool-result` || !t.has(e.toolCallId) || e.output.type === `execution-denied` ? [] : [formatToolOutput(e.output.value)]));
}
function resolveExactFixtureReply(e) {
	let t = matchExactValue(/\breply\s+with\s+the\s+exact\s+string\s+(`([^`]+)`|"([^"]+)"|'([^']+)'|([^\s.]+))\s+and\s+nothing\s+else\b/iu, e);
	if (t !== null) return t;
	let n = e.split(/\r?\n/u);
	for (let e = 0; e < n.length; e += 1) {
		let t = n[e]?.trim() ?? ``;
		let r = /\breply\s+with\s+exactly(?:\s+the\s+following\s+text\s+and\s+nothing\s+else)?:\s*(.+)$/iu.exec(t);
		if (r?.[1]) return cleanExactValue(r[1]);
		if (/\breply\s+with\s+exactly\s+the\s+following\s+text\s+and\s+nothing\s+else:\s*$/iu.test(t) || /\breply\s+with\s+exactly:\s*$/iu.test(t)) {
			let t = n.slice(e + 1).map((e) => e.trim()).find((e) => e.length > 0);
			if (t !== void 0) return cleanExactValue(t);
		}
	}
	return matchExactValue(/\binclude\s+the\s+exact\s+token\s+(`([^`]+)`|"([^"]+)"|'([^']+)'|([^\s.]+))\s+verbatim\b/iu, e);
}
function matchExactValue(e, t) {
	let n = e.exec(t);
	return n === null ? null : cleanExactValue(n[2] ?? n[3] ?? n[4] ?? n[5] ?? n[1] ?? ``);
}
function cleanExactValue(e) {
	return e.trim();
}
function getToolInputPropertyNames(e) {
	return !isRecord$1(e) || !isRecord$1(e.properties) ? [] : Object.keys(e.properties);
}
function hasDeclaredInputProperties(e) {
	return isRecord$1(e) && isRecord$1(e.properties);
}
function createQuestionInput(e) {
	let t = parseOptionLabels(e);
	return {
		question: resolveQuestionPrompt(e),
		...t.length >= 2 && { options: t.map((e) => ({
			description: `Choose ${e}.`,
			label: e
		})) }
	};
}
function parseOptionLabels(e) {
	return [...e.matchAll(/\blabel\b\s*:?\s*"([^"]+)"/giu)].map((e) => e[1] ?? ``);
}
function resolveQuestionPrompt(e) {
	let t = /\b(?:set\s+)?question\s+to:\s*'([^']+)'/iu.exec(e) ?? /\b(?:set\s+)?question\s+to:\s*"([^"]+)"/iu.exec(e);
	return t?.[1] ? t[1].trim() : /\bask(?:\s+me)?\s+(?:to\s+)?(.+?)(?:\.|$)/iu.exec(e)?.[1]?.trim() || `Please choose an option.`;
}
function resolveShellCommand(e) {
	let t = /`([^`]+)`/u.exec(e);
	return t?.[1] ? t[1].trim() : (/\b(?:run|command)\s+["']([^"']+)["']/iu.exec(e) ?? /\bcommand\s+(.+?)(?:\.|$)/iu.exec(e))?.[1]?.trim() || `pwd`;
}
function resolveLookupTopic(e) {
	return /\btopic\s+['"]?([A-Za-z0-9_.-]+)['"]?/u.exec(e)?.[1] ?? `demo`;
}
function normalizeText$1(e) {
	return e.toLowerCase().replace(/[^a-z0-9]+/gu, ` `).trim();
}
function isRecord$1(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
const authoredRuntimeModelMocks = /* @__PURE__ */ new Map();
const bootstrapWeatherPayloadSchema = Fc.object({
	city: Fc.string(),
	condition: Fc.string(),
	summary: Fc.string(),
	temperatureF: Fc.number().finite()
}).strict();
function shouldMockAuthoredRuntimeModels() {
	return process.env.NODE_ENV === `test` || process.env.EVE_MOCK_AUTHORED_MODELS === `1`;
}
function createMockAuthoredRuntimeModel(e) {
	let t = authoredRuntimeModelMocks.get(e.id);
	if (t !== void 0) return t;
	let n = new MockLanguageModelV3({
		modelId: e.id,
		provider: `eve-runtime-mock`,
		doGenerate: async (t) => createMockModelResult(t, e.id),
		doStream: async (t) => createBootstrapStreamResult(createMockModelResult(t, e.id))
	});
	return authoredRuntimeModelMocks.set(e.id, n), n;
}
function createMockModelResult(e, t) {
	let n = getLastAuthoredToolResult(e.prompt);
	if (n !== null) {
		let r = createFollowUpToolCallResult({
			modelId: t,
			options: e,
			result: n
		});
		if (r !== null) return r;
	} else {
		let n = createParallelAuthoredToolCallsResult(e, t) ?? createSubagentDelegationResult(e, t) ?? createSkillLoadResult(e.prompt, t) ?? createAuthoredToolCallResult(e, t);
		if (n !== null) return n;
	}
	let r = createFinalOutputResult(e, t);
	if (r !== null) return r;
	let i = n === null ? createAssistantMessage(e.prompt) : formatToolResultReply(n, e.prompt);
	return createBootstrapGenerateResult({
		inputTokens: estimateTokenCount(getPromptText(e.prompt)),
		modelId: t,
		outputTokens: estimateTokenCount(i),
		text: i
	});
}
function createFinalOutputResult(e, t) {
	let n = getAvailableTools(e).find((e) => e.name === "eve__reply");
	if (n === void 0) return null;
	let r = createJsonSchemaSample(n.inputSchema);
	return createToolCallGenerateResult({
		input: r,
		inputTokens: estimateTokenCount(getPromptText(e.prompt)),
		modelId: t,
		outputTokens: estimateTokenCount(JSON.stringify(r)),
		toolCallId: createToolCallId("eve__reply"),
		toolName: "eve__reply"
	});
}
function resolveMockAuthoredRuntimeModel(e) {
	return !shouldMockAuthoredRuntimeModels() || e.id === "eve-bootstrap-model" ? null : createMockAuthoredRuntimeModel(e);
}
function createSkillLoadResult(e, t) {
	let n = getLastUserPromptText(e);
	if (n === null || getActivatedSkillIds(e).length > 0) return null;
	let r = findRelevantSkill(getAvailableSkills(e), n);
	return r === null ? null : createToolCallGenerateResult({
		input: { name: r.name },
		inputTokens: estimateTokenCount(getPromptText(e)),
		modelId: t,
		outputTokens: estimateTokenCount(r.name),
		toolCallId: `call_execute_skill`,
		toolName: "eve__skill"
	});
}
const SUBAGENT_DELEGATION_DIRECTIVE = /\bdelegate\s+to\s+a\s+subagent\s*:\s*(.+)$/iu;
const PARALLEL_AUTHORED_TOOLS_DIRECTIVE = /^call tools in parallel:\s*(.+)$/imu;
function createParallelAuthoredToolCallsResult(e, t) {
	let n = getLastUserPromptText(e.prompt);
	if (n === null) return null;
	let r = PARALLEL_AUTHORED_TOOLS_DIRECTIVE.exec(n)?.[1]?.split(`,`).map((e) => e.trim()).filter(Boolean);
	if (r === void 0 || r.length < 2 || new Set(r).size !== r.length) return null;
	let i = new Map(getAvailableTools(e).map((e) => [e.name, e]));
	let a = [];
	for (let e of r) {
		let t = i.get(e);
		if (t === void 0) return null;
		a.push(t);
	}
	let o = resolveWeatherCity(n);
	return createToolCallsGenerateResult({
		calls: a.map((e) => ({
			input: createMockAuthoredToolInput(e, n, o),
			toolCallId: createToolCallId(e.name),
			toolName: e.name
		})),
		inputTokens: estimateTokenCount(getPromptText(e.prompt)),
		modelId: t,
		outputTokens: estimateTokenCount(n)
	});
}
function createSubagentDelegationResult(e, t) {
	let n = getLastUserPromptText(e.prompt);
	if (n === null) return null;
	let r = SUBAGENT_DELEGATION_DIRECTIVE.exec(n);
	if (r?.[1] === void 0) return null;
	let i = `agent`;
	if (getAvailableTools(e).find((e) => e.name === i) === void 0) return null;
	let a = r[1].trim();
	return createToolCallGenerateResult({
		input: { message: a },
		inputTokens: estimateTokenCount(getPromptText(e.prompt)),
		modelId: t,
		outputTokens: estimateTokenCount(a),
		toolCallId: createToolCallId(i),
		toolName: i
	});
}
function createAuthoredToolCallResult(e, t) {
	let n = getLastUserPromptText(e.prompt);
	if (n === null) return null;
	let r = findRelevantTool(getAvailableTools(e), n);
	if (r === null) return null;
	let a = createMockAuthoredToolInput(r, n, resolveWeatherCity(n));
	return createToolCallGenerateResult({
		input: a,
		inputTokens: estimateTokenCount(getPromptText(e.prompt)),
		modelId: t,
		outputTokens: estimateTokenCount(Object.values(a).join(` `)),
		toolCallId: createToolCallId(r.name),
		toolName: r.name
	});
}
function createFollowUpToolCallResult(e) {
	let t = findNextExplicitToolAfterResult({
		previousToolName: e.result.toolName,
		prompt: e.options.prompt,
		tools: getAvailableTools(e.options)
	});
	if (t === null) return null;
	let n = createFollowUpToolInput(e.result.output);
	return n === null ? null : createToolCallGenerateResult({
		input: n,
		inputTokens: estimateTokenCount(getPromptText(e.options.prompt)),
		modelId: e.modelId,
		outputTokens: estimateTokenCount(Object.values(n).join(` `)),
		toolCallId: createToolCallId(t.name),
		toolName: t.name
	});
}
const LIST_ATTACHMENTS_DIRECTIVE = /\blist the attachments\b/iu;
function createAssistantMessage(e) {
	let t = getLastUserPromptText(e) ?? `Hello from eve`;
	if (LIST_ATTACHMENTS_DIRECTIVE.test(t)) return `Attachments: ${JSON.stringify(listPromptAttachments(e))}`;
	let n = getSystemPromptLabels(e);
	let r = resolveSystemProbe(e);
	let i = resolveMockFixtureToken(e);
	return i === null ? n.length > 0 ? r === null ? `Bootstrap reply [${n.join(`, `)}]: ${t}` : `Bootstrap reply [${n.join(`, `)}; probe=${r}]: ${t}` : r === null ? `Bootstrap reply: ${t}` : `Bootstrap reply [probe=${r}]: ${t}` : i;
}
function formatToolResultReply(e, t) {
	if (e.isError) return `Local weather tool failed: ${formatToolOutput(e.output)}`;
	if (isWeatherPayload(e.output)) return `Used local weather tool for ${e.output.city}: ${e.output.condition}, ${e.output.temperatureF}F. ${e.output.summary}`;
	let n = getLastUserPromptText(t) ?? `Hello from eve`;
	return `Used ${e.toolName} for "${n}": ${formatToolOutput(e.output)}`;
}
function createToolCallGenerateResult(e) {
	return createToolCallsGenerateResult({
		calls: [{
			input: e.input,
			toolCallId: e.toolCallId,
			toolName: e.toolName
		}],
		inputTokens: e.inputTokens,
		modelId: e.modelId,
		outputTokens: e.outputTokens
	});
}
function createToolCallsGenerateResult(e) {
	return {
		content: e.calls.map((e) => ({
			input: JSON.stringify(e.input),
			toolCallId: e.toolCallId,
			toolName: e.toolName,
			type: `tool-call`
		})),
		finishReason: {
			raw: void 0,
			unified: `tool-calls`
		},
		response: {
			id: `bootstrap-response`,
			modelId: e.modelId,
			timestamp: /* @__PURE__ */ new Date(`2026-03-16T00:00:00.000Z`)
		},
		usage: {
			inputTokens: {
				cacheRead: 0,
				cacheWrite: 0,
				noCache: e.inputTokens,
				total: e.inputTokens
			},
			outputTokens: {
				reasoning: 0,
				text: e.outputTokens,
				total: e.outputTokens
			}
		},
		warnings: []
	};
}
function getAvailableTools(e) {
	return (e.tools ?? []).flatMap((e) => e.type === `function` ? [{
		description: e.description,
		inputSchema: `inputSchema` in e ? e.inputSchema : void 0,
		name: e.name,
		outputSchema: `outputSchema` in e ? e.outputSchema : void 0
	}] : []);
}
function getLastAuthoredToolResult(e) {
	let t = getSkillLoads(e);
	for (let n of [...e].reverse()) {
		if (n.role === `user`) {
			let e = getPromptContentText(n.content).trim();
			let t = readTaskResults(e).at(-1);
			if (t !== void 0) {
				let { body: e, taskId: n, tool: r } = t;
				return {
					isError: t.status === `failed`,
					output: e,
					toolCallId: n,
					toolName: r
				};
			}
			if (isFrameworkAnnouncementText(e)) continue;
			return null;
		}
		if (n.role !== `tool` && n.role !== `assistant`) continue;
		let e;
		for (let r of [...n.content].reverse()) {
			if (typeof r == `string` || r.type !== `tool-result` || t.has(r.toolCallId)) continue;
			let n = {
				isError: r.output.type === `error-json` || r.output.type === `error-text` || r.output.type === `execution-denied`,
				output: r.output.type === `execution-denied` ? {
					reason: r.output.reason ?? null,
					type: r.output.type
				} : r.output.value,
				toolCallId: r.toolCallId,
				toolName: r.toolName
			};
			if (r.output.type === `execution-denied`) e ??= n;
			else return n;
		}
		if (e !== void 0) return e;
	}
	return null;
}
function findNextExplicitToolAfterResult(e) {
	let t = getLastUserPromptText(e.prompt);
	if (t === null) return null;
	let n = normalizeText(t);
	let r = n.indexOf(normalizeText(e.previousToolName));
	return r < 0 ? null : e.tools.filter((t) => t.name !== e.previousToolName).flatMap((e) => {
		let t = n.indexOf(normalizeText(e.name), r + 1);
		return t < 0 ? [] : [{
			index: t,
			tool: e
		}];
	}).sort((e, t) => e.index - t.index)[0]?.tool ?? null;
}
function createFollowUpToolInput(e) {
	return isRecord(e) && typeof e.stepKey == `string` ? { stepKey: e.stepKey } : null;
}
function getSystemPromptLabels(e) {
	let t = e.filter((e) => e.role === `system`);
	if (t.length === 0) return [];
	let n = t.flatMap((e) => {
		let t = getPromptContentText(e.content);
		if (t.startsWith(`Available skills
`)) return [];
		let n = t.split(`
`).map((e) => e.trim()).filter((e) => e.length > 0);
		let r = [];
		for (let e of n) {
			if (e === "You are the eve bootstrap agent. Be concise, stay grounded in the current conversation, and do not assume tools are available unless the runtime provides them." || e === `Available skills`) continue;
			let t = /^System \((.+)\)$/.exec(e);
			if (t?.[1]) {
				r.push(t[1]);
				continue;
			}
			let n = /^Skill \((.+)\)$/.exec(e);
			n?.[1] && r.push(n[1]);
		}
		if (r.length > 0) return r;
		let i = n.find((e) => e !== "You are the eve bootstrap agent. Be concise, stay grounded in the current conversation, and do not assume tools are available unless the runtime provides them." && e !== `Available skills`);
		return i === void 0 ? [] : [i];
	});
	return [...new Set(n)];
}
function findRelevantTool(e, t) {
	let n = normalizeText(t);
	let r = e.find((e) => e.name !== `agent` && n.includes(normalizeText(e.name)));
	return r === void 0 ? /\b(forecast|temperature|weather|wind|rain|snow)\b/u.test(n) ? e.find((e) => /\b(forecast|temperature|weather|wind|rain|snow)\b/u.test(normalizeText(`${e.name} ${e.description ?? ``}`))) ?? null : null : r;
}
function normalizeText(e) {
	return e.toLowerCase().replace(/[^a-z0-9]+/gu, ` `).trim();
}
function createToolCallId(e) {
	return `call_${e.toLowerCase().replace(/[^a-z0-9]+/gu, `_`).replace(/^_+|_+$/gu, ``) || `tool`}`;
}
function resolveSystemProbe(e) {
	let t = e.filter((e) => e.role === `system`).map((e) => getPromptContentText(e.content)).join(`
`);
	return /hmr-probe:\s*([^\n]+)/iu.exec(t)?.[1]?.trim() || null;
}
function isWeatherPayload(e) {
	return Fc.validate(bootstrapWeatherPayloadSchema, e);
}
function isRecord(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
const ATTACHMENT_NOTE = /^Attachment\b/u;
function listPromptAttachments(e) {
	return e.flatMap((e) => e.role !== `user` || typeof e.content == `string` ? [] : e.content.flatMap((e) => {
		if (typeof e == `string`) return [];
		if (e.type === `text`) return ATTACHMENT_NOTE.test(e.text) ? [{ note: e.text.replaceAll(`"`, `'`) }] : [];
		if (e.type !== `file`) return [];
		let t = e.filename?.split(`/`).at(-1) ?? null;
		let n = fileData(e.data);
		if (n instanceof URL) return [{
			mediaType: e.mediaType,
			name: t,
			url: n.href
		}];
		if (n === void 0) return [{
			mediaType: e.mediaType,
			name: t
		}];
		let r = typeof n == `string` ? Buffer.from(n, `base64`) : Buffer.from(n);
		return [{
			bytes: r.length,
			mediaType: e.mediaType,
			name: t,
			sha256: createHash(`sha256`).update(r).digest(`hex`).slice(0, 16)
		}];
	}));
}
function fileData(e) {
	if (typeof e == `string` || e instanceof Uint8Array || e instanceof URL) return e;
	if (typeof e != `object` || !e) return;
	let t = e;
	if (t.type === `url` && t.url instanceof URL) return t.url;
	if (t.type === `data`) return fileData(t.data);
}
export { createMockAuthoredRuntimeModel, resolveMockAuthoredRuntimeModel, shouldMockAuthoredRuntimeModels };
