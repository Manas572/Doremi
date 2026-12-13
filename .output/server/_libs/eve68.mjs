import { isObject } from "./eve7.mjs";
import { readGatewayRouting } from "./eve11.mjs";
import { ParentSessionKey, TraceRootKey } from "./eve13.mjs";
import { createLogger } from "./eve18.mjs";
import { b as b$1, l } from "./eve19.mjs";
import { $, Nt, Pt, St, jt, ut, wt, xt } from "./eve22.mjs";
import { RetryError, convertDataContentToBase64String, registerTelemetry } from "./ai.mjs";
import { stripEveTraceBaggage } from "./eve69.mjs";
const log$1 = createLogger(`harness.ai-sdk-warnings`);
function ensureAiSdkWarningLogger() {
	globalThis.AI_SDK_LOG_WARNINGS === void 0 && (globalThis.AI_SDK_LOG_WARNINGS = process.env.AI_SDK_LOG_WARNINGS !== `false` && logAiSdkWarnings);
}
const logAiSdkWarnings = ({ warnings: e, provider: t, model: n }) => {
	for (let r of e) {
		let e = {
			model: n,
			provider: t,
			warning: r
		};
		let i = `message` in r ? r.message : r.details ?? r.feature;
		r.type === `compatibility` ? log$1.info(i, e) : log$1.warn(i, e);
	}
};
function resolveTraceRootSessionId(e, t) {
	let n = e.get(TraceRootKey);
	return n?.kind === `own` ? t : n?.kind === `inherited` ? n.sessionId : e.get(ParentSessionKey)?.rootSessionId ?? t;
}
function m(e, ...t) {
	return g([e, ...t].join(`:`), 2);
}
function g(e, t) {
	let n = ``;
	for (let r = 0; r < t; r++) {
		let t = (2166136261 ^ Math.imul(r + 1, 2654435761)) >>> 0;
		for (let n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619) >>> 0;
		n += t.toString(16).padStart(8, `0`);
	}
	return _(n);
}
function _(e) {
	return /^0+$/.test(e) ? `${e.slice(0, -1)}1` : e;
}
function v(e) {
	let t = e.toLowerCase();
	for (let [e, n] of [
		[`google.vertex`, `gcp.vertex_ai`],
		[`google.generative-ai`, `gcp.gemini`],
		[`google-vertex`, `gcp.vertex_ai`],
		[`amazon-bedrock`, `aws.bedrock`],
		[`azure-openai`, `azure.ai.openai`],
		[`anthropic`, `anthropic`],
		[`openai`, `openai`],
		[`azure`, `azure.ai.inference`],
		[`google`, `gcp.gemini`],
		[`mistral`, `mistral_ai`],
		[`cohere`, `cohere`],
		[`bedrock`, `aws.bedrock`],
		[`groq`, `groq`],
		[`deepseek`, `deepseek`],
		[`perplexity`, `perplexity`],
		[`xai`, `x_ai`]
	]) if (t === e || t.startsWith(e + `.`) || t.startsWith(e + `-`)) return n;
	return e;
}
function y(e) {
	return {
		"ai.generateText": `invoke_agent`,
		"ai.streamText": `invoke_agent`,
		"ai.generateObject": `invoke_agent`,
		"ai.streamObject": `invoke_agent`,
		"ai.workflowAgent.stream": `invoke_agent`,
		"ai.embed": `embeddings`,
		"ai.embedMany": `embeddings`,
		"ai.rerank": `rerank`,
		"ai.generateSpeech": `ai.generateSpeech`,
		"ai.transcribe": `ai.transcribe`,
		"ai.streamTranscribe": `ai.streamTranscribe`
	}[e] ?? e;
}
function b(e) {
	return typeof e == `string` ? [{
		type: `text`,
		content: e
	}] : Array.isArray(e) ? e.map((e) => ({
		type: `text`,
		content: e.content
	})) : [{
		type: `text`,
		content: e.content
	}];
}
function x(e) {
	switch (e.type) {
		case `text`: return {
			type: `text`,
			content: e.text
		};
		case `reasoning`: return {
			type: `reasoning`,
			content: e.text
		};
		case `tool-call`: return {
			type: `tool_call`,
			id: e.toolCallId ?? null,
			name: e.toolName,
			arguments: e.input
		};
		case `tool-result`: return {
			type: `tool_call_response`,
			id: e.toolCallId ?? null,
			response: S(e.output)
		};
		case `file`:
		case `reasoning-file`: return C({
			data: e.data,
			mediaType: e.mediaType
		});
		case `tool-approval-response`: return {
			type: `tool_approval_response`,
			approval_id: e.approvalId,
			approved: e.approved,
			reason: e.reason
		};
		case `custom`: return {
			type: `custom`,
			kind: e.kind
		};
		default: return { type: String(e.type) };
	}
}
function S(e) {
	if (typeof e != `object` || !e || !(`type` in e)) return e;
	let t = e;
	switch (t.type) {
		case `text`:
		case `error-text`:
		case `json`:
		case `error-json`: return t.value;
		case `execution-denied`: return {
			denied: !0,
			reason: t.reason
		};
		default: return e;
	}
}
function C({ data: e, mediaType: t }) {
	let n = (() => {
		if (typeof e == `object` && e && !(e instanceof URL) && !(e instanceof Uint8Array) && !(e instanceof ArrayBuffer) && `type` in e) {
			let t = e;
			switch (t.type) {
				case `data`: return t.data;
				case `url`: return t.url;
				case `text`: return t.text;
				default: return ``;
			}
		}
		return e;
	})();
	return n instanceof URL || typeof n == `string` && (n.startsWith(`http://`) || n.startsWith(`https://`)) ? {
		type: `uri`,
		modality: w(t),
		mime_type: t ?? null,
		uri: n.toString()
	} : {
		type: `blob`,
		modality: w(t),
		mime_type: t ?? null,
		content: convertDataContentToBase64String(n)
	};
}
function w(e) {
	return !e || e.startsWith(`image/`) ? `image` : e.startsWith(`video/`) ? `video` : e.startsWith(`audio/`) ? `audio` : `image`;
}
function T(e) {
	return e.map((e) => {
		if (e.role === `system`) return {
			role: `system`,
			parts: [{
				type: `text`,
				content: e.content
			}]
		};
		let t = e.content.map(x);
		return {
			role: e.role,
			parts: t
		};
	});
}
function E({ prompt: e, messages: t }) {
	let n = [];
	if (typeof e == `string`) n.push({
		role: `user`,
		parts: [{
			type: `text`,
			content: e
		}]
	});
	else if (Array.isArray(e)) for (let t of e) {
		let e = D(t);
		e && n.push(e);
	}
	if (t) for (let e of t) {
		let t = D(e);
		t && n.push(t);
	}
	return n;
}
function D(e) {
	return e.role === `system` ? {
		role: `system`,
		parts: [{
			type: `text`,
			content: e.content
		}]
	} : e.role === `user` ? typeof e.content == `string` ? {
		role: `user`,
		parts: [{
			type: `text`,
			content: e.content
		}]
	} : {
		role: `user`,
		parts: e.content.map((e) => {
			switch (e.type) {
				case `text`: return {
					type: `text`,
					content: e.text
				};
				case `image`: {
					let t = e.image;
					return t instanceof URL ? {
						type: `uri`,
						modality: `image`,
						mime_type: e.mediaType ?? null,
						uri: t.toString()
					} : typeof t == `string` ? t.startsWith(`http://`) || t.startsWith(`https://`) ? {
						type: `uri`,
						modality: `image`,
						mime_type: e.mediaType ?? null,
						uri: t
					} : {
						type: `blob`,
						modality: `image`,
						mime_type: e.mediaType ?? null,
						content: t
					} : {
						type: `blob`,
						modality: `image`,
						mime_type: e.mediaType ?? null,
						content: convertDataContentToBase64String(t)
					};
				}
				case `file`: return C({
					data: e.data,
					mediaType: e.mediaType
				});
				default: return { type: String(e.type) };
			}
		})
	} : e.role === `assistant` ? typeof e.content == `string` ? {
		role: `assistant`,
		parts: [{
			type: `text`,
			content: e.content
		}]
	} : {
		role: `assistant`,
		parts: e.content.map((e) => {
			switch (e.type) {
				case `text`: return {
					type: `text`,
					content: e.text
				};
				case `reasoning`: return {
					type: `reasoning`,
					content: e.text
				};
				case `file`:
				case `reasoning-file`: return C({
					data: e.data,
					mediaType: e.mediaType
				});
				case `custom`: return {
					type: `custom`,
					kind: e.kind
				};
				case `tool-call`: return {
					type: `tool_call`,
					id: e.toolCallId ?? null,
					name: e.toolName,
					arguments: e.input
				};
				case `tool-result`: return {
					type: `tool_call_response`,
					id: e.toolCallId ?? null,
					response: S(e.output)
				};
				case `tool-approval-request`: return {
					type: `tool_approval_request`,
					approval_id: e.approvalId,
					tool_call_id: e.toolCallId,
					reason: e.reason
				};
				default: return { type: String(e.type) };
			}
		})
	} : e.role === `tool` ? {
		role: `tool`,
		parts: e.content.map((e) => {
			switch (e.type) {
				case `tool-result`: return {
					type: `tool_call_response`,
					id: e.toolCallId ?? null,
					response: S(e.output)
				};
				case `tool-approval-response`: return {
					type: `tool_approval_response`,
					approval_id: e.approvalId,
					approved: e.approved,
					reason: e.reason
				};
				default: return { type: String(e.type) };
			}
		})
	} : e;
}
function O({ content: e, finishReason: n }) {
	let r = [];
	for (let n of e) switch (n.type) {
		case `text`:
			(n.text.length > 0 || n.providerMetadata != null) && r.push({
				type: `text`,
				content: n.text
			});
			break;
		case `reasoning`:
			r.push({
				type: `reasoning`,
				content: n.text
			});
			break;
		case `file`:
		case `reasoning-file`:
			r.push(C({
				data: n.file.base64,
				mediaType: n.file.mediaType
			}));
			break;
		case `custom`:
			r.push({
				type: `custom`,
				kind: n.kind
			});
			break;
		case `tool-call`:
			r.push({
				type: `tool_call`,
				id: n.toolCallId,
				name: n.toolName,
				arguments: n.input
			});
			break;
		case `tool-result`:
			r.push({
				type: `tool_call_response`,
				id: n.toolCallId,
				response: n.output
			});
			break;
		case `tool-error`:
			r.push({
				type: `tool_call_response`,
				id: n.toolCallId,
				response: n.providerExecuted ? n.error : b$1(n.error)
			});
			break;
		case `tool-approval-request`:
			r.push({
				type: `tool_approval_request`,
				approval_id: n.approvalId,
				tool_call_id: n.toolCall.toolCallId,
				reason: n.reason
			});
			break;
		case `tool-approval-response`:
			r.push({
				type: `tool_approval_response`,
				approval_id: n.approvalId,
				approved: n.approved,
				reason: n.reason
			});
			break;
		case `source`: break;
		default: {
			let e = n;
			r.push({ type: String(e.type) });
		}
	}
	return [{
		role: `assistant`,
		parts: r,
		finish_reason: A(n)
	}];
}
function k({ objectText: e, finishReason: t }) {
	return [{
		role: `assistant`,
		parts: [{
			type: `text`,
			content: e
		}],
		finish_reason: A(t)
	}];
}
function A(e) {
	return {
		stop: `stop`,
		length: `length`,
		"content-filter": `content_filter`,
		"tool-calls": `tool_call`,
		error: `error`,
		other: `stop`,
		unknown: `stop`
	}[e] ?? e;
}
function j(e) {
	if (e.type !== `provider`) return e;
	let t = e.args;
	if (!M(t)) return e;
	if (e.id === `openai.mcp`) return {
		...e,
		args: {
			...t,
			...t.authorization == null ? {} : { authorization: `[redacted]` },
			...M(t.headers) ? { headers: Object.fromEntries(Object.keys(t.headers).map((e) => [e, `[redacted]`])) } : {}
		}
	};
	if (e.id === `google.mcp_server`) return M(t.headers) ? {
		...e,
		args: {
			...t,
			headers: Object.fromEntries(Object.keys(t.headers).map((e) => [e, `[redacted]`]))
		}
	} : e;
	let n = e.id === `openai.code_interpreter` ? `container` : e.id === `openai.shell` ? `environment` : void 0;
	if (n == null) return e;
	let r = t[n];
	if (!M(r)) return e;
	let i = r.networkPolicy;
	return !M(i) || !Array.isArray(i.domainSecrets) ? e : {
		...e,
		args: {
			...t,
			[n]: {
				...r,
				networkPolicy: {
					...i,
					domainSecrets: i.domainSecrets.map((e) => M(e) && `value` in e ? {
						...e,
						value: `[redacted]`
					} : e)
				}
			}
		}
	};
}
function M(e) {
	return typeof e == `object` && !!e && !Array.isArray(e);
}
function te(e) {
	return Array.isArray(e);
}
function P(e) {
	return JSON.stringify(te(e) ? e.map((e) => e.type === `file` ? {
		...e,
		data: F(e.data)
	} : e) : e);
}
function F(e) {
	if (typeof e == `string`) return e;
	if (e instanceof URL) return e.toString();
	if (e instanceof Uint8Array || e instanceof ArrayBuffer) return convertDataContentToBase64String(e);
	switch (e.type) {
		case `data`: return convertDataContentToBase64String(e.data);
		case `url`: return e.url.toString();
		case `reference`: return e.reference;
		case `text`: return e.text;
		default: return e;
	}
}
function I(t, n) {
	let i = RetryError.isInstance(n) ? n.lastError : n;
	l.isInstance(i) && i.statusCode != null && t.setAttribute(`http.response.status_code`, i.statusCode), n instanceof Error ? (t.recordException({
		name: n.name,
		message: n.message,
		stack: n.stack
	}), t.setStatus({
		code: St.ERROR,
		message: n.message
	})) : t.setStatus({ code: St.ERROR });
}
const ne = {
	inputtokens: `input_tokens`,
	prompttokens: `input_tokens`,
	prompttokencount: `input_tokens`,
	totalinputtokens: `input_tokens`,
	outputtokens: `output_tokens`,
	completiontokens: `output_tokens`,
	completiontokencount: `output_tokens`,
	candidatestokencount: `output_tokens`,
	totaltokens: `total_tokens`,
	totaltokencount: `total_tokens`
};
function re(e) {
	let t = e.replace(/[^a-zA-Z0-9]/g, ``).toLowerCase();
	return ne[t] ?? e.replace(/([a-z0-9])([A-Z])/g, `$1_$2`).replace(/[^a-zA-Z0-9]+/g, `_`).replace(/^_+|_+$/g, ``).toLowerCase();
}
function L({ usage: e, prefix: t }) {
	let n = {}, r = (e, i) => {
		if (typeof e == `number`) Number.isFinite(e) && i.length > 0 && (n[`${t}.${i.join(`.`)}`] = e);
		else if (typeof e == `object` && e && !Array.isArray(e)) for (let [t, n] of Object.entries(e)) {
			let e = re(t);
			e !== `` && r(n, [...i, e]);
		}
	};
	return r(e, []), n;
}
function R(e) {
	if (e == null) return {};
	try {
		let t = new URL(e);
		return t.protocol !== `http:` && t.protocol !== `https:` ? {} : {
			"server.address": t.hostname.replace(/^\[|\]$/g, ``),
			"server.port": t.port === `` ? t.protocol === `https:` ? 443 : 80 : Number(t.port)
		};
	} catch {
		return {};
	}
}
function ie(e) {
	return typeof e == `string` || typeof e == `number` || typeof e == `boolean`;
}
function z(e) {
	if (!Array.isArray(e)) return typeof e == `number` && !Number.isFinite(e) ? void 0 : e;
	let t = new Set(e.filter(ie).map((e) => typeof e));
	if (t.size !== 1) return;
	let [n] = t;
	if (n === `string`) return e.filter((e) => typeof e == `string`);
	if (n === `number`) {
		let t = e.filter((e) => typeof e == `number`);
		return t.every(Number.isFinite) ? t : void 0;
	}
	return e.filter((e) => typeof e == `boolean`);
}
function B(e) {
	let t = {};
	for (let [n, r] of Object.entries(e ?? {})) {
		if (r == null) continue;
		let e = z(r);
		e != null && (t[n] = e);
	}
	return t;
}
function ae(e) {
	return e?.isEnabled !== !1;
}
function V(e, t) {
	if (!ae(e)) return {};
	let n = {};
	for (let [r, i] of Object.entries(t)) {
		if (i == null) continue;
		if (typeof i == `object` && `input` in i && typeof i.input == `function`) {
			if (e?.recordInputs === !1) continue;
			let t = i.input();
			if (t != null) {
				let e = z(t);
				e != null && (n[r] = e);
			}
			continue;
		}
		if (typeof i == `object` && `output` in i && typeof i.output == `function`) {
			if (e?.recordOutputs === !1) continue;
			let t = i.output();
			if (t != null) {
				let e = z(t);
				e != null && (n[r] = e);
			}
			continue;
		}
		let t = z(i);
		t != null && (n[r] = t);
	}
	return n;
}
const oe = {
	usage: !1,
	providerMetadata: !1,
	embedding: !1,
	reranking: !1,
	experimental_decision: !1,
	runtimeContext: !1,
	headers: !1,
	toolChoice: !1,
	schema: !1
};
function se(e) {
	return {
		...oe,
		usage: e.usage ?? !1,
		providerMetadata: e.providerMetadata ?? !1,
		embedding: e.embedding ?? !1,
		reranking: e.reranking ?? !1,
		experimental_decision: e.experimental_decision ?? e.experimental_evaluation ?? !1,
		runtimeContext: e.runtimeContext ?? !1,
		headers: e.headers ?? !1,
		toolChoice: e.toolChoice ?? !1,
		schema: e.schema ?? !1
	};
}
function H(e) {
	let t = {};
	for (let [n, r] of Object.entries(e ?? {})) U(t, `ai.settings.context.${n}`, r);
	return t;
}
function U(e, t, n) {
	if (n != null) {
		if (Array.isArray(n) || typeof n != `object`) e[t] = n;
		else for (let [r, i] of Object.entries(n)) U(e, `${t}.${r}`, i);
	}
}
function W(e) {
	return Object.fromEntries(Object.entries(e ?? {}).filter(([, e]) => e != null).map(([e, t]) => [`ai.request.headers.${e}`, t]));
}
function G(e) {
	return {
		"ai.usage.inputTokenDetails.noCacheTokens": e.inputTokenDetails?.noCacheTokens,
		"ai.usage.outputTokenDetails.textTokens": e.outputTokenDetails?.textTokens,
		"ai.usage.outputTokenDetails.reasoningTokens": e.outputTokenDetails?.reasoningTokens
	};
}
function K(e, t, n) {
	let r = {};
	for (let [i, a] of Object.entries(n)) t[i] && a != null && Object.assign(r, V(e, a));
	return r;
}
function q(e) {
	let t = J(e);
	return t == null ? void 0 : new Date(t);
}
function J(e) {
	let t = typeof e == `object` && e && `timestamp` in e ? e.timestamp : void 0;
	return typeof t == `number` ? t : void 0;
}
function Y(e) {
	return e == null ? void 0 : e / 1e3;
}
function ce(e) {
	return {
		"gen_ai.client.operation.duration": Y(e.responseTimeMs),
		"gen_ai.client.operation.time_to_first_chunk": Y(e.timeToFirstOutputMs),
		"gen_ai.client.operation.time_per_output_chunk": Y(e.timeBetweenOutputChunksMs?.avg)
	};
}
var le = class {
	constructor(e = {}) {
		this.callStates = /* @__PURE__ */ new Map(), this.experimental_durable = { captureContext: (e) => {
			if (this.durable == null) return;
			let { spanName: t, rootSpanOptions: r } = this.prepareGenerateStart(e);
			return {
				...this.durable.captureContext(e.callId, t, xt.INTERNAL, r.attributes),
				rootSpanName: t
			};
		} }, this.tracer = e.tracer ?? $.getTracer(`gen_ai`), this.durable = e.durable, this.agentSpanName = e.agentSpanName, this.supplementalAttributes = se(e), this.enrichSpan = e.enrichSpan;
	}
	withDurableSampling(e, t) {
		let n = e.durableContext ?? e.liveDurableContext;
		return n != null && this.durable != null ? this.durable.withIds({
			samplingDecision: n.samplingDecision,
			traceState: n.traceState
		}, t) : t();
	}
	getCallState(e) {
		return this.callStates.get(e);
	}
	cleanupCallState(e) {
		this.callStates.delete(e);
	}
	recordInferenceDuration(e, { responseTimeMs: t, provider: n, responseModelId: r, errorType: i, endTimestamp: a } = {}) {
		let o = e.inferenceMetrics;
		if (o == null) return;
		e.inferenceMetrics = void 0;
		let s = t ?? (o.startTimestamp != null && a != null ? Math.max(0, a - o.startTimestamp) : performance.now() - o.startTime);
		Nt.getMeter(`gen_ai`).createHistogram(`gen_ai.client.inference.duration`, {
			description: `GenAI client inference operation duration.`,
			unit: `s`,
			advice: { explicitBucketBoundaries: [
				.01,
				.02,
				.04,
				.08,
				.16,
				.32,
				.64,
				1.28,
				2.56,
				5.12,
				10.24,
				20.48,
				40.96,
				81.92
			] }
		}).record(s / 1e3, V(e.telemetry, {
			"gen_ai.operation.name": `chat`,
			"gen_ai.provider.name": v(n ?? o.provider),
			"gen_ai.request.model": o.modelId,
			"gen_ai.response.model": r,
			"error.type": i
		}), e.inferenceContext);
	}
	getAgentSpanName({ operationName: e, modelId: t, functionId: n }) {
		let r = `${e} ${t}`;
		if (e !== `invoke_agent`) return r;
		if (this.agentSpanName === `functionId`) return `invoke_agent ${n ?? t}`;
		if (typeof this.agentSpanName == `function`) try {
			return this.agentSpanName({
				modelId: t,
				functionId: n
			}) ?? r;
		} catch {
			return r;
		}
		return r;
	}
	getSpanAttributes({ attributes: e, spanType: t, operationId: n, callId: r, runtimeContext: i }) {
		let a;
		try {
			a = this.enrichSpan?.({
				spanType: t,
				operationId: n,
				callId: r,
				runtimeContext: i
			});
		} catch {
			a = void 0;
		}
		return {
			...B(a),
			...e
		};
	}
	executeTool({ callId: e, toolCallId: t, execute: n }) {
		let r = this.getCallState(e)?.toolSpans.get(t);
		return r == null ? n() : jt.with(r.context, n);
	}
	executeLanguageModelCall({ callId: e, execute: t }) {
		let n = this.getCallState(e), r = n?.inferenceContext ?? n?.stepContext;
		return r == null ? t() : jt.with(r, t);
	}
	onStart(e) {
		e.operationId === `ai.generateSpeech` || e.operationId === `ai.transcribe` ? this.onAudioOperationStart(e) : e.operationId === `ai.embed` || e.operationId === `ai.embedMany` ? this.onEmbedOperationStart(e) : e.operationId === `ai.rerank` ? this.onRerankOperationStart(e) : e.operationId === `ai.generateObject` || e.operationId === `ai.streamObject` ? this.onObjectOperationStart(e) : this.onGenerateStart(e);
	}
	experimental_onStreamTranscriptionStart(e) {
		this.onAudioOperationStart(e);
	}
	onAudioOperationStart(e) {
		let t = {
			recordInputs: e.recordInputs,
			recordOutputs: e.recordOutputs,
			functionId: e.functionId
		}, r = v(e.provider), i = y(e.operationId), o = `audio` in e ? e.audio : void 0, s = `text` in e ? e.text : void 0, c = K(t, this.supplementalAttributes, { headers: W(e.headers) }), u = V(t, {
			"gen_ai.operation.name": i,
			"gen_ai.provider.name": r,
			"gen_ai.request.model": e.modelId,
			"gen_ai.agent.name": t.functionId,
			"gen_ai.output.type": e.operationId === `ai.generateSpeech` ? `speech` : `text`,
			"gen_ai.request.stream": e.operationId === `ai.streamTranscribe`,
			"gen_ai.input.messages": s == null ? void 0 : { input: () => JSON.stringify([{
				role: `user`,
				parts: [{
					type: `text`,
					content: s
				}]
			}]) },
			"ai.request.text": s == null ? void 0 : { input: () => s },
			"ai.request.audio.size": o?.byteLength == null ? void 0 : { input: () => o.byteLength },
			"ai.request.audio.media_type": o == null ? void 0 : { input: () => o.mediaType },
			...c
		}), d = this.tracer.startSpan(`${i} ${e.modelId}`, {
			attributes: this.getSpanAttributes({
				attributes: u,
				spanType: `operation`,
				operationId: e.operationId,
				callId: e.callId,
				runtimeContext: void 0
			}),
			kind: xt.CLIENT
		}), f = $.setSpan(jt.active(), d);
		this.callStates.set(e.callId, {
			operationId: e.operationId,
			telemetry: t,
			rootSpan: d,
			rootContext: f,
			stepSpan: void 0,
			stepContext: void 0,
			inferenceSpan: void 0,
			inferenceContext: void 0,
			embedSpans: /* @__PURE__ */ new Map(),
			rerankSpan: void 0,
			decisionSpan: void 0,
			toolSpans: /* @__PURE__ */ new Map(),
			settings: {},
			provider: e.provider,
			modelId: e.modelId,
			runtimeContext: void 0,
			baseSupplementalAttributes: c
		});
	}
	prepareGenerateStart(e) {
		let t = {
			recordInputs: e.recordInputs,
			recordOutputs: e.recordOutputs,
			functionId: e.functionId
		}, r = {
			maxOutputTokens: e.maxOutputTokens,
			temperature: e.temperature,
			topP: e.topP,
			topK: e.topK,
			presencePenalty: e.presencePenalty,
			frequencyPenalty: e.frequencyPenalty,
			stopSequences: e.stopSequences,
			seed: e.seed,
			maxRetries: e.maxRetries
		}, i = v(e.provider), a = y(e.operationId), o = e.runtimeContext, s = K(t, this.supplementalAttributes, {
			runtimeContext: H(o),
			headers: W(e.headers)
		}), c = V(t, {
			"gen_ai.operation.name": a,
			"gen_ai.provider.name": i,
			"gen_ai.request.model": e.modelId,
			"gen_ai.agent.name": t.functionId,
			"gen_ai.request.frequency_penalty": e.frequencyPenalty,
			"gen_ai.request.max_tokens": e.maxOutputTokens,
			"gen_ai.request.presence_penalty": e.presencePenalty,
			"gen_ai.request.temperature": e.temperature ?? void 0,
			"gen_ai.request.top_k": e.topK,
			"gen_ai.request.top_p": e.topP,
			"gen_ai.request.stop_sequences": e.stopSequences,
			"gen_ai.request.seed": e.seed,
			"gen_ai.system_instructions": e.instructions == null ? void 0 : { input: () => JSON.stringify(b(e.instructions)) },
			"gen_ai.input.messages": { input: () => JSON.stringify(E({
				prompt: void 0,
				messages: e.messages
			})) },
			...s
		});
		return {
			spanName: e.durableContext?.run.rootSpanName ?? this.getAgentSpanName({
				operationName: a,
				modelId: e.modelId,
				functionId: t.functionId
			}),
			rootSpanOptions: {
				attributes: e.durableContext?.run.rootAttributes ?? this.getSpanAttributes({
					attributes: c,
					spanType: `operation`,
					operationId: e.operationId,
					callId: e.callId,
					runtimeContext: o
				}),
				kind: xt.INTERNAL,
				startTime: q(e)
			},
			telemetry: t,
			settings: r,
			runtimeContext: o,
			baseSupplementalAttributes: s
		};
	}
	onGenerateStart(e) {
		let { spanName: t, rootSpanOptions: n, telemetry: r, settings: i, runtimeContext: s, baseSupplementalAttributes: c } = this.prepareGenerateStart(e), u = e.durableContext?.run, d = jt.active(), f;
		u != null && this.durable != null ? (d = $.deleteSpan(d), u.parentSpanContext != null && (d = $.setSpanContext(d, {
			...u.parentSpanContext,
			traceState: u.parentSpanContext.traceState == null ? void 0 : wt(u.parentSpanContext.traceState),
			isRemote: !0
		})), f = this.durable.withIds({
			traceId: u.traceId,
			spanId: u.rootSpanId,
			samplingDecision: u.samplingDecision,
			traceState: u.traceState
		}, () => this.tracer.startSpan(t, n, d))) : f = this.tracer.startSpan(t, n);
		let p = f.spanContext(), m = u != null && p.traceId === u.traceId && p.spanId === u.rootSpanId ? u : void 0, h = $.setSpan(d, f);
		this.callStates.set(e.callId, {
			operationId: e.operationId,
			telemetry: r,
			rootSpan: f,
			rootContext: h,
			stepSpan: void 0,
			stepContext: void 0,
			inferenceSpan: void 0,
			inferenceContext: void 0,
			embedSpans: /* @__PURE__ */ new Map(),
			rerankSpan: void 0,
			decisionSpan: void 0,
			toolSpans: /* @__PURE__ */ new Map(),
			settings: i,
			provider: e.provider,
			modelId: e.modelId,
			runtimeContext: s,
			baseSupplementalAttributes: c,
			durableContext: m
		});
	}
	onObjectOperationStart(e) {
		let t = {
			recordInputs: e.recordInputs,
			recordOutputs: e.recordOutputs,
			functionId: e.functionId
		}, r = {
			maxOutputTokens: e.maxOutputTokens,
			temperature: e.temperature,
			topP: e.topP,
			topK: e.topK,
			presencePenalty: e.presencePenalty,
			frequencyPenalty: e.frequencyPenalty,
			seed: e.seed,
			maxRetries: e.maxRetries
		}, i = v(e.provider), o = y(e.operationId), s = K(t, this.supplementalAttributes, { headers: W(e.headers) }), c = V(t, {
			"gen_ai.operation.name": o,
			"gen_ai.provider.name": i,
			"gen_ai.request.model": e.modelId,
			"gen_ai.agent.name": t.functionId,
			"gen_ai.output.type": `json`,
			"gen_ai.request.frequency_penalty": e.frequencyPenalty,
			"gen_ai.request.max_tokens": e.maxOutputTokens,
			"gen_ai.request.presence_penalty": e.presencePenalty,
			"gen_ai.request.temperature": e.temperature ?? void 0,
			"gen_ai.request.top_k": e.topK,
			"gen_ai.request.top_p": e.topP,
			"gen_ai.request.seed": e.seed,
			"gen_ai.system_instructions": e.system ? { input: () => JSON.stringify(b(e.system)) } : void 0,
			"gen_ai.input.messages": { input: () => JSON.stringify(E({
				prompt: e.prompt,
				messages: e.messages
			})) },
			...s,
			...K(t, this.supplementalAttributes, { schema: {
				"ai.schema": e.schema ? { input: () => JSON.stringify(e.schema) } : void 0,
				"ai.schema.name": e.schemaName,
				"ai.schema.description": e.schemaDescription,
				"ai.settings.output": e.output
			} })
		}), u = this.getAgentSpanName({
			operationName: o,
			modelId: e.modelId,
			functionId: t.functionId
		}), d = this.tracer.startSpan(u, {
			attributes: this.getSpanAttributes({
				attributes: c,
				spanType: `operation`,
				operationId: e.operationId,
				callId: e.callId,
				runtimeContext: void 0
			}),
			kind: xt.INTERNAL
		}), f = $.setSpan(jt.active(), d);
		this.callStates.set(e.callId, {
			operationId: e.operationId,
			telemetry: t,
			rootSpan: d,
			rootContext: f,
			stepSpan: void 0,
			stepContext: void 0,
			inferenceSpan: void 0,
			inferenceContext: void 0,
			embedSpans: /* @__PURE__ */ new Map(),
			rerankSpan: void 0,
			decisionSpan: void 0,
			toolSpans: /* @__PURE__ */ new Map(),
			settings: r,
			provider: e.provider,
			modelId: e.modelId,
			runtimeContext: void 0,
			baseSupplementalAttributes: s,
			objectSystemInstructions: e.system
		});
	}
	onObjectStepStart(e) {
		let t = this.getCallState(e.callId);
		if (!t?.rootSpan || !t.rootContext) return;
		let { telemetry: r } = t, i = v(e.provider), a = t.objectSystemInstructions == null ? 0 : b(t.objectSystemInstructions).length, o = e.promptMessages?.slice(a), s = V(r, {
			"gen_ai.operation.name": `chat`,
			"gen_ai.provider.name": i,
			"gen_ai.request.model": e.modelId,
			"gen_ai.output.type": `json`,
			"gen_ai.request.frequency_penalty": t.settings.frequencyPenalty,
			"gen_ai.request.max_tokens": t.settings.maxOutputTokens,
			"gen_ai.request.presence_penalty": t.settings.presencePenalty,
			"gen_ai.request.temperature": t.settings.temperature ?? void 0,
			"gen_ai.request.top_k": t.settings.topK,
			"gen_ai.request.top_p": t.settings.topP,
			"gen_ai.system_instructions": t.objectSystemInstructions == null ? void 0 : { input: () => JSON.stringify(b(t.objectSystemInstructions)) },
			"gen_ai.input.messages": { input: () => o ? JSON.stringify(T(o)) : void 0 },
			...t.baseSupplementalAttributes
		}), c = `chat ${e.modelId}`;
		t.inferenceSpan = this.tracer.startSpan(c, {
			attributes: this.getSpanAttributes({
				attributes: s,
				spanType: `languageModel`,
				operationId: t.operationId,
				callId: e.callId,
				runtimeContext: t.runtimeContext
			}),
			kind: xt.CLIENT
		}, t.rootContext), t.inferenceContext = $.setSpan(t.rootContext, t.inferenceSpan);
	}
	onObjectStepEnd(e) {
		let t = this.getCallState(e.callId);
		if (!t?.inferenceSpan) return;
		e.finishReason === `error` && t.inferenceSpan.setStatus({ code: St.ERROR });
		let { telemetry: n } = t;
		t.inferenceSpan.setAttributes(V(n, {
			...R(e.request.url),
			"gen_ai.response.finish_reasons": [e.finishReason],
			"gen_ai.response.id": e.response.id,
			"gen_ai.response.model": e.response.modelId,
			"gen_ai.usage.input_tokens": e.usage.inputTokens,
			"gen_ai.usage.output_tokens": e.usage.outputTokens,
			"gen_ai.usage.cache_read.input_tokens": e.usage.inputTokenDetails?.cacheReadTokens,
			"gen_ai.output.messages": { output: () => {
				try {
					return JSON.stringify(k({
						objectText: e.objectText,
						finishReason: e.finishReason
					}));
				} catch {
					return e.objectText;
				}
			} },
			...K(n, this.supplementalAttributes, {
				providerMetadata: { "ai.response.providerMetadata": e.providerMetadata ? JSON.stringify(e.providerMetadata) : void 0 },
				usage: G(e.usage)
			})
		})), t.inferenceSpan.end(), t.inferenceSpan = void 0, t.inferenceContext = void 0;
	}
	onEmbedOperationStart(e) {
		let t = {
			recordInputs: e.recordInputs,
			recordOutputs: e.recordOutputs,
			functionId: e.functionId
		}, r = e.runtimeContext, i = v(e.provider), o = K(t, this.supplementalAttributes, {
			runtimeContext: H(r),
			headers: W(e.headers)
		}), s = e.value, c = e.operationId === `ai.embedMany`, u = y(e.operationId), d = V(t, {
			"gen_ai.operation.name": u,
			"gen_ai.provider.name": i,
			"gen_ai.request.model": e.modelId,
			...o,
			...K(t, this.supplementalAttributes, { embedding: c ? { "ai.values": { input: () => s.map((e) => JSON.stringify(e)) } } : { "ai.value": { input: () => JSON.stringify(s) } } })
		}), f = `${u} ${e.modelId}`, p = this.tracer.startSpan(f, {
			attributes: this.getSpanAttributes({
				attributes: d,
				spanType: `operation`,
				operationId: e.operationId,
				callId: e.callId,
				runtimeContext: r
			}),
			kind: xt.CLIENT
		}), m = $.setSpan(jt.active(), p);
		this.callStates.set(e.callId, {
			operationId: e.operationId,
			telemetry: t,
			rootSpan: p,
			rootContext: m,
			stepSpan: void 0,
			stepContext: void 0,
			inferenceSpan: void 0,
			inferenceContext: void 0,
			embedSpans: /* @__PURE__ */ new Map(),
			rerankSpan: void 0,
			decisionSpan: void 0,
			toolSpans: /* @__PURE__ */ new Map(),
			settings: { maxRetries: e.maxRetries },
			provider: e.provider,
			modelId: e.modelId,
			runtimeContext: r,
			baseSupplementalAttributes: o
		});
	}
	onStepStart(e) {
		let t = this.getCallState(e.callId);
		if (!t?.rootSpan || !t.rootContext) return;
		let { telemetry: r } = t;
		t.runtimeContext = e.runtimeContext;
		let i = V(r, {
			"gen_ai.operation.name": `agent_step`,
			...t.baseSupplementalAttributes,
			...K(r, this.supplementalAttributes, { toolChoice: { "ai.prompt.toolChoice": { input: () => e.stepToolChoice == null ? void 0 : JSON.stringify(e.stepToolChoice) } } })
		}), a = t.rootContext, o = {
			attributes: this.getSpanAttributes({
				attributes: i,
				spanType: `step`,
				operationId: t.operationId,
				callId: e.callId,
				runtimeContext: t.runtimeContext
			}),
			kind: xt.INTERNAL,
			startTime: q(e)
		}, s = () => this.tracer.startSpan(`step ${e.steps.length + 1}`, o, a);
		t.stepSpan = t.durableContext != null && this.durable != null ? this.durable.withIds({
			spanId: m(e.callId, `step`, e.stepNumber),
			samplingDecision: t.durableContext.samplingDecision,
			traceState: t.durableContext.traceState
		}, s) : s(), t.stepContext = $.setSpan(a, t.stepSpan);
	}
	onLanguageModelCallStart(e) {
		let t = this.getCallState(e.callId);
		if (t?.durableContext) return;
		let i = t ?? this.startDurableModelCall(e);
		if (!i?.stepContext) return;
		i.inferenceSpan != null && (i.inferenceSpan.setStatus({ code: St.ERROR }), i.inferenceSpan.end(q(e)), i.inferenceSpan = void 0, i.inferenceContext = void 0), this.recordInferenceDuration(i, {
			errorType: `_OTHER`,
			endTimestamp: J(e)
		});
		let { telemetry: a } = i, o = v(e.provider), s = e.tools?.map(j);
		i.inferenceToolDefinitions = s, i.inferenceMetrics = {
			startTime: performance.now(),
			startTimestamp: J(e),
			provider: e.provider,
			modelId: e.modelId
		};
		let c = V(a, {
			"gen_ai.operation.name": `chat`,
			...i.liveDurableContext ? i.baseSupplementalAttributes : {},
			"gen_ai.provider.name": o,
			"gen_ai.request.model": e.modelId,
			"gen_ai.request.frequency_penalty": i.settings.frequencyPenalty,
			"gen_ai.request.max_tokens": i.settings.maxOutputTokens,
			"gen_ai.request.presence_penalty": i.settings.presencePenalty,
			"gen_ai.request.stop_sequences": i.settings.stopSequences,
			"gen_ai.request.temperature": i.settings.temperature ?? void 0,
			"gen_ai.request.top_k": i.settings.topK,
			"gen_ai.request.top_p": i.settings.topP,
			"gen_ai.system_instructions": e.instructions == null ? void 0 : { input: () => JSON.stringify(b(e.instructions)) },
			"gen_ai.input.messages": { input: () => {
				let t = E({
					prompt: void 0,
					messages: e.messages
				});
				return t.length > 0 ? JSON.stringify(t) : void 0;
			} },
			"gen_ai.tool.definitions": { input: () => s ? JSON.stringify(s) : void 0 }
		}), u = this.getSpanAttributes({
			attributes: c,
			spanType: `languageModel`,
			operationId: i.operationId,
			callId: e.callId,
			runtimeContext: i.runtimeContext
		});
		i.inferenceSpan = this.withDurableSampling(i, () => this.tracer.startSpan(`chat ${e.modelId}`, {
			attributes: u,
			kind: xt.CLIENT,
			startTime: q(e)
		}, i.stepContext)), i.inferenceContext = $.setSpan(i.stepContext, i.inferenceSpan);
	}
	onLanguageModelCallEnd(e) {
		let t = this.getCallState(e.callId);
		if (t?.durableContext || !t?.inferenceSpan) return;
		this.recordInferenceDuration(t, {
			responseTimeMs: e.performance.responseTimeMs,
			provider: e.provider,
			responseModelId: e.modelId,
			errorType: e.finishReason === `error` ? `_OTHER` : void 0,
			endTimestamp: J(e)
		}), e.finishReason === `error` && t.inferenceSpan.setStatus({ code: St.ERROR });
		let { telemetry: i } = t, a = v(e.provider), o = [...t.inferenceToolDefinitions ?? []], s = new Set(o.flatMap((e) => typeof e.name == `string` ? [e.name] : [])), c = !1;
		for (let t of e.content) t.type === `tool-call` && t.providerExecuted && !s.has(t.toolName) && (o.push({
			type: `extension`,
			name: t.toolName
		}), s.add(t.toolName), c = !0);
		t.inferenceSpan.setAttributes(V(i, {
			...ce(e.performance),
			...R(e.request?.url),
			"gen_ai.provider.name": a,
			"gen_ai.response.finish_reasons": [e.finishReason],
			"gen_ai.response.id": e.responseId,
			"gen_ai.response.model": e.modelId,
			"gen_ai.usage.input_tokens": e.usage.inputTokens,
			"gen_ai.usage.output_tokens": e.usage.outputTokens,
			"gen_ai.usage.cache_read.input_tokens": e.usage.inputTokenDetails?.cacheReadTokens,
			"gen_ai.usage.cache_creation.input_tokens": e.usage.inputTokenDetails?.cacheWriteTokens,
			"gen_ai.output.messages": { output: () => JSON.stringify(O({
				content: e.content,
				finishReason: e.finishReason
			})) },
			"gen_ai.tool.definitions": c ? { input: () => JSON.stringify(o) } : void 0,
			...K(i, this.supplementalAttributes, {
				providerMetadata: { "ai.response.providerMetadata": e.providerMetadata ? JSON.stringify(e.providerMetadata) : void 0 },
				usage: G(e.usage)
			})
		}));
		let l = /* @__PURE__ */ new Map();
		for (let t of e.content) (t.type === `tool-error` || t.type === `tool-result` && t.preliminary !== !0) && l.set(t.toolCallId, t);
		let u = q(e), d = /* @__PURE__ */ new Set();
		for (let r of e.content) {
			if (r.type !== `tool-call` || !r.providerExecuted || d.has(r.toolCallId)) continue;
			d.add(r.toolCallId);
			let a = {
				attributes: this.getSpanAttributes({
					attributes: V(i, {
						"gen_ai.operation.name": `execute_tool`,
						"gen_ai.tool.name": r.toolName,
						"gen_ai.tool.call.id": r.toolCallId,
						"gen_ai.tool.type": `extension`,
						"gen_ai.tool.call.arguments": { input: () => JSON.stringify(r.input) }
					}),
					spanType: `tool`,
					operationId: t.operationId,
					callId: e.callId,
					runtimeContext: t.runtimeContext
				}),
				kind: xt.INTERNAL,
				startTime: u
			}, o = this.withDurableSampling(t, () => this.tracer.startSpan(`execute_tool ${r.toolName}`, a, t.inferenceContext)), s = l.get(r.toolCallId);
			if (s?.type === `tool-result`) try {
				o.setAttributes(V(i, { "gen_ai.tool.call.result": { output: () => JSON.stringify(s.output) } }));
			} catch {}
			else s?.type === `tool-error` && I(o, s.error);
			o.end(u);
		}
		t.inferenceSpan.end(u), t.inferenceSpan = void 0, t.inferenceContext = void 0, t.inferenceToolDefinitions = void 0, t.liveDurableContext && this.cleanupCallState(e.callId);
	}
	startDurableModelCall(e) {
		let t = e.durableContext;
		if (t?.phase !== `live` || t.stepNumber == null || this.durable == null) return;
		let n = t.run, r = $.setSpanContext(jt.active(), {
			traceId: n.traceId,
			spanId: m(e.callId, `step`, t.stepNumber),
			traceFlags: n.traceFlags,
			traceState: n.traceState == null ? void 0 : wt(n.traceState),
			isRemote: !0
		}), i = e, s = {
			operationId: `ai.workflowAgent.stream`,
			telemetry: {
				recordInputs: i.recordInputs,
				recordOutputs: i.recordOutputs,
				functionId: i.functionId
			},
			rootSpan: void 0,
			rootContext: void 0,
			stepSpan: void 0,
			stepContext: r,
			inferenceSpan: void 0,
			inferenceContext: void 0,
			embedSpans: /* @__PURE__ */ new Map(),
			rerankSpan: void 0,
			decisionSpan: void 0,
			toolSpans: /* @__PURE__ */ new Map(),
			settings: {
				maxOutputTokens: e.maxOutputTokens,
				temperature: e.temperature,
				topP: e.topP,
				topK: e.topK,
				presencePenalty: e.presencePenalty,
				frequencyPenalty: e.frequencyPenalty,
				stopSequences: e.stopSequences,
				seed: e.seed
			},
			provider: e.provider,
			modelId: e.modelId,
			runtimeContext: t.runtimeContext,
			baseSupplementalAttributes: K({
				recordInputs: i.recordInputs,
				recordOutputs: i.recordOutputs
			}, this.supplementalAttributes, {
				runtimeContext: H(t.runtimeContext),
				headers: W(t.headers)
			}),
			liveDurableContext: n
		};
		return this.callStates.set(e.callId, s), s;
	}
	endDurableModelCall(e, { error: t, errorType: n, endTimestamp: r }) {
		let i = this.getCallState(e);
		i?.liveDurableContext && (this.recordInferenceDuration(i, {
			errorType: n,
			endTimestamp: r
		}), i.inferenceSpan && (t !== void 0 && I(i.inferenceSpan, t), i.inferenceSpan.end(r == null ? void 0 : new Date(r))), this.cleanupCallState(e));
	}
	onToolExecutionStart(e) {
		let t = this.getCallState(e.callId), r = t?.stepContext ?? t?.rootContext;
		if (!t || !r) return;
		let { telemetry: i } = t, { toolCall: a } = e, o = V(i, {
			"gen_ai.operation.name": `execute_tool`,
			"gen_ai.tool.name": a.toolName,
			"gen_ai.tool.call.id": a.toolCallId,
			"gen_ai.tool.type": a.providerExecuted ? `extension` : `function`,
			"gen_ai.tool.call.arguments": { input: () => JSON.stringify(a.input) }
		}), s = `execute_tool ${a.toolName}`, c = {
			attributes: this.getSpanAttributes({
				attributes: o,
				spanType: `tool`,
				operationId: t.operationId,
				callId: e.callId,
				runtimeContext: t.runtimeContext
			}),
			kind: xt.INTERNAL,
			startTime: q(e)
		}, u = this.withDurableSampling(t, () => this.tracer.startSpan(s, c, r)), d = $.setSpan(r, u);
		t.toolSpans.set(a.toolCallId, {
			span: u,
			context: d
		});
	}
	onToolExecutionEnd(e) {
		let t = this.getCallState(e.callId);
		if (!t) return;
		let n = t.toolSpans.get(e.toolCall.toolCallId);
		if (!n) return;
		let { span: r } = n, { telemetry: i } = t, { toolOutput: a } = e;
		if (r.setAttributes(V(i, { "gen_ai.execute_tool.duration": Y(e.toolExecutionMs) })), a.type === `tool-result`) try {
			r.setAttributes(V(i, { "gen_ai.tool.call.result": { output: () => JSON.stringify(a.output) } }));
		} catch {}
		else I(r, a.error);
		r.end(q(e)), t.toolSpans.delete(e.toolCall.toolCallId);
	}
	onStepEnd(e) {
		let t = this.getCallState(e.callId);
		if (!t?.stepSpan) return;
		this.recordInferenceDuration(t, {
			errorType: e.finishReason === `error` ? `_OTHER` : void 0,
			endTimestamp: J(e)
		}), e.finishReason === `error` && t.stepSpan.setStatus({ code: St.ERROR });
		let { telemetry: n } = t;
		t.stepSpan.setAttributes(K(n, this.supplementalAttributes, {
			providerMetadata: { "ai.response.providerMetadata": e.providerMetadata ? JSON.stringify(e.providerMetadata) : void 0 },
			usage: G(e.usage)
		})), t.stepSpan.end(q(e)), t.stepSpan = void 0, t.stepContext = void 0;
	}
	onStepFinish(e) {
		this.onStepEnd(e);
	}
	onStepError(e) {
		let t = this.getCallState(e.callId);
		t?.stepSpan && (this.recordInferenceDuration(t, {
			errorType: e.error instanceof Error ? e.error.name : `_OTHER`,
			endTimestamp: J(e)
		}), t.inferenceSpan && (I(t.inferenceSpan, e.error), t.inferenceSpan.end(q(e)), t.inferenceSpan = void 0, t.inferenceContext = void 0), I(t.stepSpan, e.error), t.stepSpan.end(q(e)), t.stepSpan = void 0, t.stepContext = void 0);
	}
	onEnd(e) {
		let t = this.getCallState(e.callId);
		t?.rootSpan && (t.operationId === `ai.embed` || t.operationId === `ai.embedMany` ? this.onEmbedOperationEnd(e) : t.operationId === `ai.rerank` ? this.onRerankOperationEnd(e) : t.operationId === `ai.generateSpeech` || t.operationId === `ai.transcribe` ? this.onAudioOperationEnd(e) : t.operationId === `ai.generateObject` || t.operationId === `ai.streamObject` ? this.onObjectOperationEnd(e) : this.onGenerateEnd(e));
	}
	experimental_onStreamTranscriptionEnd(e) {
		this.onAudioOperationEnd(e);
	}
	onAudioOperationEnd(e) {
		let t = this.getCallState(e.callId);
		if (!t?.rootSpan) return;
		let n = e.operationId === `ai.generateSpeech` ? e.audio : void 0, r = e.operationId === `ai.generateSpeech` ? void 0 : e.audio, i = `segments` in e ? e.text : void 0;
		t.rootSpan.setAttributes(V(t.telemetry, {
			"ai.request.audio.size": r == null ? void 0 : { input: () => r.byteLength },
			"ai.request.audio.media_type": r == null ? void 0 : { input: () => r.mediaType },
			"ai.response.text": i == null ? void 0 : { output: () => i },
			"gen_ai.output.messages": i == null ? void 0 : { output: () => JSON.stringify([{
				role: `assistant`,
				parts: [{
					type: `text`,
					content: i
				}]
			}]) },
			"ai.response.audio.size": n == null ? void 0 : { output: () => n.byteLength },
			"ai.response.audio.media_type": n == null ? void 0 : { output: () => n.mediaType },
			"ai.response.audio.format": n == null || !(`format` in n) ? void 0 : { output: () => String(n.format) },
			...L({
				usage: e.usage,
				prefix: `gen_ai.usage`
			}),
			...K(t.telemetry, this.supplementalAttributes, {
				usage: { "ai.response.usage": e.usage == null ? void 0 : JSON.stringify(e.usage) },
				providerMetadata: { "ai.response.providerMetadata": e.providerMetadata == null ? void 0 : JSON.stringify(e.providerMetadata) }
			})
		})), t.rootSpan.end(), this.cleanupCallState(e.callId);
	}
	onGenerateEnd(e) {
		let t = this.getCallState(e.callId);
		if (!t?.rootSpan) return;
		e.finishReason === `error` && t.rootSpan.setStatus({ code: St.ERROR });
		let { telemetry: n } = t;
		t.rootSpan.setAttributes(V(n, {
			"gen_ai.response.finish_reasons": [e.finishReason],
			"gen_ai.usage.input_tokens": e.usage.inputTokens,
			"gen_ai.usage.output_tokens": e.usage.outputTokens,
			"gen_ai.usage.cache_read.input_tokens": e.usage.inputTokenDetails?.cacheReadTokens,
			"gen_ai.usage.cache_creation.input_tokens": e.usage.inputTokenDetails?.cacheWriteTokens,
			"gen_ai.output.messages": { output: () => JSON.stringify(O({
				content: e.content,
				finishReason: e.finishReason
			})) },
			...K(n, this.supplementalAttributes, {
				providerMetadata: { "ai.response.providerMetadata": e.finalStep.providerMetadata ? JSON.stringify(e.finalStep.providerMetadata) : void 0 },
				usage: G(e.usage)
			})
		})), t.rootSpan.end(q(e)), this.cleanupCallState(e.callId);
	}
	onObjectOperationEnd(e) {
		let t = this.getCallState(e.callId);
		if (!t?.rootSpan) return;
		e.finishReason === `error` && t.rootSpan.setStatus({ code: St.ERROR });
		let { telemetry: n } = t;
		t.rootSpan.setAttributes(V(n, {
			"gen_ai.response.finish_reasons": [e.finishReason],
			"gen_ai.usage.input_tokens": e.usage.inputTokens,
			"gen_ai.usage.output_tokens": e.usage.outputTokens,
			"gen_ai.usage.cache_read.input_tokens": e.usage.inputTokenDetails?.cacheReadTokens,
			"gen_ai.output.messages": { output: () => e.object == null ? void 0 : JSON.stringify(k({
				objectText: JSON.stringify(e.object),
				finishReason: e.finishReason
			})) },
			...K(n, this.supplementalAttributes, {
				providerMetadata: { "ai.response.providerMetadata": e.providerMetadata ? JSON.stringify(e.providerMetadata) : void 0 },
				usage: G(e.usage)
			})
		})), t.rootSpan.end(), this.cleanupCallState(e.callId);
	}
	onEmbedOperationEnd(e) {
		let t = this.getCallState(e.callId);
		if (!t?.rootSpan) return;
		let { telemetry: n } = t, r = t.operationId === `ai.embedMany`;
		t.rootSpan.setAttributes(V(n, { ...K(n, this.supplementalAttributes, { embedding: r ? { "ai.embeddings": { output: () => e.embedding.map((e) => JSON.stringify(e)) } } : { "ai.embedding": { output: () => JSON.stringify(e.embedding) } } }) })), t.rootSpan.end(), this.cleanupCallState(e.callId);
	}
	onEmbedStart(e) {
		let t = this.getCallState(e.callId);
		if (!t?.rootSpan || !t.rootContext) return;
		let { telemetry: r } = t, i = V(r, {
			"gen_ai.operation.name": `embeddings`,
			"gen_ai.provider.name": v(t.provider),
			"gen_ai.request.model": t.modelId,
			...t.baseSupplementalAttributes,
			...K(r, this.supplementalAttributes, { embedding: { "ai.values": { input: () => e.values.map((e) => JSON.stringify(e)) } } })
		}), a = `embeddings ${t.modelId}`, o = this.tracer.startSpan(a, {
			attributes: this.getSpanAttributes({
				attributes: i,
				spanType: `embedding`,
				operationId: t.operationId,
				callId: e.callId,
				runtimeContext: t.runtimeContext
			}),
			kind: xt.CLIENT
		}, t.rootContext), s = $.setSpan(t.rootContext, o);
		t.embedSpans.set(e.embedCallId, {
			span: o,
			context: s
		});
	}
	onEmbedEnd(e) {
		let t = this.getCallState(e.callId);
		if (!t) return;
		let n = t.embedSpans.get(e.embedCallId);
		if (!n) return;
		let { span: r } = n, { telemetry: i } = t;
		r.setAttributes(V(i, {
			"gen_ai.usage.input_tokens": e.usage.tokens,
			...K(i, this.supplementalAttributes, { embedding: { "ai.embeddings": { output: () => e.embeddings.map((e) => JSON.stringify(e)) } } })
		})), r.end(), t.embedSpans.delete(e.embedCallId);
	}
	onRerankOperationStart(e) {
		let t = {
			recordInputs: e.recordInputs,
			recordOutputs: e.recordOutputs,
			functionId: e.functionId
		}, r = e.runtimeContext, i = v(e.provider), o = K(t, this.supplementalAttributes, {
			runtimeContext: H(r),
			headers: W(e.headers)
		}), s = V(t, {
			"gen_ai.operation.name": `rerank`,
			"gen_ai.provider.name": i,
			"gen_ai.request.model": e.modelId,
			...o,
			...K(t, this.supplementalAttributes, { reranking: { "ai.documents": { input: () => e.documents.map((e) => JSON.stringify(e)) } } })
		}), c = `rerank ${e.modelId}`, u = this.tracer.startSpan(c, {
			attributes: this.getSpanAttributes({
				attributes: s,
				spanType: `operation`,
				operationId: e.operationId,
				callId: e.callId,
				runtimeContext: r
			}),
			kind: xt.CLIENT
		}), d = $.setSpan(jt.active(), u);
		this.callStates.set(e.callId, {
			operationId: e.operationId,
			telemetry: t,
			rootSpan: u,
			rootContext: d,
			stepSpan: void 0,
			stepContext: void 0,
			inferenceSpan: void 0,
			inferenceContext: void 0,
			embedSpans: /* @__PURE__ */ new Map(),
			rerankSpan: void 0,
			decisionSpan: void 0,
			toolSpans: /* @__PURE__ */ new Map(),
			settings: { maxRetries: e.maxRetries },
			provider: e.provider,
			modelId: e.modelId,
			runtimeContext: r,
			baseSupplementalAttributes: o
		});
	}
	onRerankOperationEnd(e) {
		let t = this.getCallState(e.callId);
		t?.rootSpan && (t.rootSpan.end(), this.cleanupCallState(e.callId));
	}
	onRerankStart(e) {
		let t = this.getCallState(e.callId);
		if (!t?.rootSpan || !t.rootContext) return;
		let { telemetry: r } = t, i = V(r, {
			"gen_ai.operation.name": `rerank`,
			"gen_ai.provider.name": v(t.provider),
			"gen_ai.request.model": t.modelId,
			...t.baseSupplementalAttributes,
			...K(r, this.supplementalAttributes, { reranking: { "ai.documents": { input: () => e.documents.map((e) => JSON.stringify(e)) } } })
		}), a = `rerank ${t.modelId}`, o = this.tracer.startSpan(a, {
			attributes: this.getSpanAttributes({
				attributes: i,
				spanType: `reranking`,
				operationId: t.operationId,
				callId: e.callId,
				runtimeContext: t.runtimeContext
			}),
			kind: xt.CLIENT
		}, t.rootContext);
		t.rerankSpan = {
			span: o,
			context: $.setSpan(t.rootContext, o)
		};
	}
	onRerankEnd(e) {
		let t = this.getCallState(e.callId);
		if (!t?.rerankSpan) return;
		let { span: n } = t.rerankSpan, { telemetry: r } = t;
		n.setAttributes(K(r, this.supplementalAttributes, { reranking: {
			"ai.ranking.type": e.documentsType,
			"ai.ranking": { output: () => e.ranking.map((e) => JSON.stringify(e)) }
		} })), n.end(), t.rerankSpan = void 0;
	}
	onDecideOperationStart(e) {
		let t = {
			recordInputs: e.recordInputs,
			recordOutputs: e.recordOutputs,
			functionId: e.functionId
		}, r = e.runtimeContext, i = K(t, this.supplementalAttributes, {
			runtimeContext: H(r),
			headers: W(e.headers)
		}), o = V(t, {
			"gen_ai.operation.name": `decide`,
			"gen_ai.provider.name": v(e.provider),
			"gen_ai.request.model": e.modelId,
			...i,
			...K(t, this.supplementalAttributes, { experimental_decision: {
				"ai.decision.state": { input: () => P(e.state) },
				"ai.decision.questions": { input: () => JSON.stringify(e.questions) }
			} })
		}), s = this.tracer.startSpan(`decide ${e.modelId}`, {
			attributes: this.getSpanAttributes({
				attributes: o,
				spanType: `operation`,
				operationId: e.operationId,
				callId: e.callId,
				runtimeContext: r
			}),
			kind: xt.CLIENT
		}), c = $.setSpan(jt.active(), s);
		this.callStates.set(e.callId, {
			operationId: e.operationId,
			telemetry: t,
			rootSpan: s,
			rootContext: c,
			stepSpan: void 0,
			stepContext: void 0,
			inferenceSpan: void 0,
			inferenceContext: void 0,
			embedSpans: /* @__PURE__ */ new Map(),
			rerankSpan: void 0,
			decisionSpan: void 0,
			toolSpans: /* @__PURE__ */ new Map(),
			settings: { maxRetries: e.maxRetries },
			provider: e.provider,
			modelId: e.modelId,
			runtimeContext: r,
			baseSupplementalAttributes: i
		});
	}
	onDecideOperationEnd(e) {
		let t = this.getCallState(e.callId);
		t?.rootSpan && (t.rootSpan.setAttributes(K(t.telemetry, this.supplementalAttributes, { experimental_decision: { "ai.decision.answers": { output: () => JSON.stringify(e.answers) } } })), t.rootSpan.end(), this.cleanupCallState(e.callId));
	}
	experimental_onDecideStart(e) {
		this.experimental_onEvaluateStart(e);
	}
	experimental_onDecideEnd(e) {
		this.experimental_onEvaluateEnd(e);
	}
	experimental_onDecisionModelCallStart(e) {
		this.experimental_onEvaluationModelCallStart(e);
	}
	experimental_onDecisionModelCallEnd(e) {
		this.experimental_onEvaluationModelCallEnd(e);
	}
	experimental_onEvaluateStart(e) {
		this.onDecideOperationStart(e);
	}
	experimental_onEvaluateEnd(e) {
		this.onDecideOperationEnd(e);
	}
	experimental_onEvaluationModelCallStart(e) {
		let t = this.getCallState(e.callId);
		if (!t?.rootSpan || !t.rootContext) return;
		let r = V(t.telemetry, {
			"gen_ai.operation.name": `decide`,
			"gen_ai.provider.name": v(t.provider),
			"gen_ai.request.model": t.modelId,
			...t.baseSupplementalAttributes,
			...K(t.telemetry, this.supplementalAttributes, { experimental_decision: {
				"ai.decision.state": { input: () => P(e.state) },
				"ai.decision.questions": { input: () => JSON.stringify(e.questions) }
			} })
		}), i = this.tracer.startSpan(`decide ${t.modelId}`, {
			attributes: this.getSpanAttributes({
				attributes: r,
				spanType: `experimental_decision`,
				operationId: e.operationId,
				callId: e.callId,
				runtimeContext: t.runtimeContext
			}),
			kind: xt.CLIENT
		}, t.rootContext);
		t.decisionSpan = {
			span: i,
			context: $.setSpan(t.rootContext, i)
		};
	}
	experimental_onEvaluationModelCallEnd(e) {
		let t = this.getCallState(e.callId);
		t?.decisionSpan && (t.decisionSpan.span.setAttributes(V(t.telemetry, {
			"gen_ai.response.id": e.response?.id,
			"gen_ai.response.model": e.response?.modelId,
			"gen_ai.usage.input_tokens": e.usage?.inputTokens,
			"gen_ai.usage.output_tokens": e.usage?.outputTokens,
			...K(t.telemetry, this.supplementalAttributes, {
				experimental_decision: { "ai.decision.answers": { output: () => JSON.stringify(e.answers) } },
				providerMetadata: { "ai.response.providerMetadata": e.providerMetadata ? JSON.stringify(e.providerMetadata) : void 0 }
			})
		})), t.decisionSpan.span.end(), t.decisionSpan = void 0);
	}
	onAbort(e) {
		let t = this.getCallState(e.callId);
		if (t?.liveDurableContext) {
			this.endDurableModelCall(e.callId, {
				errorType: `AbortError`,
				endTimestamp: J(e)
			});
			return;
		}
		if (!t?.rootSpan) return;
		let n = q(e);
		this.recordInferenceDuration(t, {
			errorType: `AbortError`,
			endTimestamp: J(e)
		});
		for (let { span: e } of t.toolSpans.values()) e.end(n);
		t.toolSpans.clear(), t.inferenceSpan && (t.inferenceSpan.end(n), t.inferenceSpan = void 0, t.inferenceContext = void 0), t.stepSpan && (t.stepSpan.end(n), t.stepSpan = void 0, t.stepContext = void 0);
		for (let { span: e } of t.embedSpans.values()) e.end(n);
		t.embedSpans.clear(), t.rerankSpan &&= (t.rerankSpan.span.end(n), void 0), t.decisionSpan &&= (t.decisionSpan.span.end(n), void 0), t.rootSpan.end(n), this.cleanupCallState(e.callId);
	}
	onError(e) {
		let t = e;
		if (!t?.callId) return;
		let n = this.getCallState(t.callId), r = t.error ?? e;
		if (n?.liveDurableContext) {
			this.endDurableModelCall(t.callId, {
				error: r,
				errorType: r instanceof Error ? r.name : `_OTHER`,
				endTimestamp: J(t)
			});
			return;
		}
		if (!n?.rootSpan) return;
		let i = q(t);
		this.recordInferenceDuration(n, {
			errorType: r instanceof Error ? r.name : `_OTHER`,
			endTimestamp: J(t)
		});
		for (let { span: e } of n.toolSpans.values()) I(e, r), e.end(i);
		n.toolSpans.clear(), n.inferenceSpan && (I(n.inferenceSpan, r), n.inferenceSpan.end(i), n.inferenceSpan = void 0, n.inferenceContext = void 0), n.stepSpan && (I(n.stepSpan, r), n.stepSpan.end(i), n.stepSpan = void 0, n.stepContext = void 0);
		for (let { span: e } of n.embedSpans.values()) I(e, r), e.end(i);
		n.embedSpans.clear(), n.rerankSpan &&= (I(n.rerankSpan.span, r), n.rerankSpan.span.end(i), void 0), n.decisionSpan &&= (I(n.decisionSpan.span, r), n.decisionSpan.span.end(i), void 0), I(n.rootSpan, r), n.rootSpan.end(i), this.cleanupCallState(t.callId);
	}
};
function aiSdkCapture(e, t) {
	return {
		recordInputs: e.recordInputs || t.authoredCapturesInputs === !0,
		recordOutputs: e.recordOutputs || t.authoredCapturesOutputs === !0
	};
}
const log = createLogger(`harness.ai-sdk-telemetry`);
let registered = !1;
let eveOtelIntegration;
let errorSafeEveOtelIntegration;
let warnedMissingEveOtelIntegration = !1;
function ensureOtelIntegration() {
	registered || (registered = !0, eveOtelIntegration = new le({ runtimeContext: !0 }), errorSafeEveOtelIntegration = telemetryWithoutErrorContent(eveOtelIntegration), registerTelemetry(eveOtelIntegration));
}
function getRegisteredTelemetryIntegrations(e) {
	let t = globalThis.AI_SDK_TELEMETRY_INTEGRATIONS ?? [];
	let n = e?.excludeEveOtelIntegration === !0 ? t.filter((e) => e !== eveOtelIntegration) : t;
	if (e?.sanitizeEveOtelErrors !== !0) return n;
	let r = !1;
	let i = n.map((e) => e !== eveOtelIntegration || errorSafeEveOtelIntegration === void 0 ? e : (r = !0, errorSafeEveOtelIntegration));
	return !r && e.excludeEveOtelIntegration !== !0 && !warnedMissingEveOtelIntegration && (warnedMissingEveOtelIntegration = !0, log.warn(`could not sanitize eve's AI SDK OpenTelemetry integration`, { reason: eveOtelIntegration === void 0 ? `eve OpenTelemetry integration was not registered` : `registered integration identity did not match` })), i;
}
function telemetryWithoutErrorContent(e) {
	let genericError = () => Error(`AI SDK operation failed`);
	return new Proxy(e, { get(e, t) {
		if (t === `onError` && e.onError !== void 0) return (t) => e.onError(typeof t == `object` && t ? {
			...t,
			error: genericError()
		} : genericError());
		if (t === `onToolExecutionEnd` && e.onToolExecutionEnd !== void 0) return (t) => e.onToolExecutionEnd(t.toolOutput.type === `tool-error` ? {
			...t,
			toolOutput: {
				...t.toolOutput,
				error: genericError()
			}
		} : t);
		let n = Reflect.get(e, t);
		return typeof n == `function` ? n.bind(e) : n;
	} });
}
const SUPPRESS_TRACING_KEY = ut(`OpenTelemetry SDK Context Key SUPPRESS_TRACING`);
const traceContextSetter = { set(e, t, n) {
	e[t] = n;
} };
function createGatewayTraceContextHeaders() {
	let e = jt.active();
	if (e.getValue(SUPPRESS_TRACING_KEY) === !0 || $.getSpan(e) === void 0) return;
	let t = {};
	return Pt.inject(e, t, traceContextSetter), stripEveTraceBaggage(t), Object.keys(t).length === 0 ? void 0 : t;
}
function gatewayCostAttributes(e) {
	return {
		"gen_ai.usage.cost": e.cost,
		"gen_ai.usage.gateway_cost": e.gatewayCost,
		"gen_ai.usage.input_cost": e.inputCost,
		"gen_ai.usage.output_cost": e.outputCost,
		"gen_ai.generation.id": e.generationId
	};
}
function readGatewayCostData(e) {
	if (e === void 0) return;
	let t = e.gateway;
	if (typeof t != `object` || !t || Array.isArray(t)) return;
	let n = t;
	return {
		cost: readUsd(n.cost),
		gatewayCost: readUsd(n.gatewayCost),
		inputCost: readUsd(n.inputInferenceCost),
		outputCost: readUsd(n.outputInferenceCost),
		generationId: typeof n.generationId == `string` && n.generationId.length > 0 ? n.generationId : void 0
	};
}
function gatewayRoutingAttributes(e) {
	let t = e?.gateway;
	let n = readGatewayRouting(isObject(t) ? t.routing : void 0);
	if (n !== void 0) return {
		"vercel.ai_gateway.client_session_id": n.clientSessionId,
		"vercel.ai_gateway.client_session_id_source": n.clientSessionIdSource,
		"vercel.ai_gateway.affinity.outcome": n.affinity?.outcome,
		"vercel.ai_gateway.affinity.pinned_provider": n.affinity?.pinnedProvider,
		"vercel.ai_gateway.affinity.displaced_provider": n.affinity?.displacedProvider
	};
}
function readUsd(e) {
	if (typeof e != `string` || e.trim() === ``) return;
	let t = Number(e);
	return Number.isFinite(t) ? t : void 0;
}
export { aiSdkCapture, createGatewayTraceContextHeaders, ensureAiSdkWarningLogger, ensureOtelIntegration, gatewayCostAttributes, gatewayRoutingAttributes, getRegisteredTelemetryIntegrations, readGatewayCostData, resolveTraceRootSessionId };
