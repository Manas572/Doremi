import { displayTitle } from "./eve26.mjs";
import { defineJsonSchema, isPlainJsonSchema, isToolSchema, markPlainJsonSchema, serializeInputSchema } from "./eve39.mjs";
import "./eve42.mjs";
import "./eve10.mjs";
import { isObject } from "./eve7.mjs";
function formatDuration(e) {
	if (e < 1e3) return `${String(Math.max(0, Math.round(e)))}ms`;
	let t = Math.round(e / 1e3);
	let n = Math.floor(t / 3600);
	let r = Math.floor(t % 3600 / 60);
	let i = t % 60;
	let a = [];
	return n > 0 && a.push(`${String(n)}h`), r > 0 && a.push(`${String(r)}m`), i > 0 && a.push(`${String(i)}s`), a.join(` `);
}
const TASK_SYSTEM_BLOCK_OPENING = [
	`Tasks`,
	`- A call that returns "Started task <id>" is a task: it keeps working while you continue. Every agent call is a task.`,
	`- Each result arrives once, in a <task_result> message. Until then you know nothing about it, so don't guess or report its result.`,
	`- Ending your reply doesn't end your turn. While tasks work, eve holds your turn and calls you again with each result.`
];
const TASK_SYSTEM_BLOCK_CLOSING = [`- Don't redo work you delegated. Never use sleep or shell commands to wait for a task.`, `- To correct or continue an agent, or any task that accepts more input, call its tool again with its taskId. A new message never stops your tasks: answer it if it asks you something, decide whether it changes the work, then keep each task, correct an agent by taskId, or stop a task with eve__task_cancel.`];
const TASK_SYSTEM_BLOCK = [
	...TASK_SYSTEM_BLOCK_OPENING,
	`- If the person asked for the result, or you have nothing to tell them until it arrives, call eve__task_wait. Start every independent task first, then wait; do not send an interim confirmation in place of the requested result.`,
	`- If the person should hear from you now, for example to confirm work is underway when they don't need the result yet, reply. When results arrive, report them without repeating yourself.`,
	...TASK_SYSTEM_BLOCK_CLOSING
].join(`
`);
const FINAL_REPLY_TASK_SYSTEM_BLOCK = [
	...TASK_SYSTEM_BLOCK_OPENING,
	`- Only your final reply reaches your caller. While tasks work, call eve__task_wait instead of replying. Start every independent task first, then wait.`,
	...TASK_SYSTEM_BLOCK_CLOSING
].join(`
`);
function renderTaskReceipt(e) {
	let t = `Started task ${e.id}. Its result will arrive in a <task_result> message.`;
	return e.resumable ? `${t} To send it another message, call ${e.tool} again with taskId ${e.id}.` : t;
}
function renderTaskSentReceipt(e) {
	return `Sent to task ${e}. Its reply will arrive in a <task_result> message.`;
}
function renderUnknownTaskError(e, t) {
	return `No task "${e}" is available to ${t}: it may have ended or belong to another tool. Start a new one by calling ${t} without taskId.`;
}
function renderTooManyTasksError(e, t) {
	return `${String(e)} tasks are already working (${t.join(`, `)}). Wait with eve__task_wait or stop one with eve__task_cancel, then try again.`;
}
function renderFinalOutputWhileWorkingError(e) {
	return `You can't give your final reply while tasks you started are working (${e.join(`, `)}). Wait for their results with eve__task_wait, or stop a task with eve__task_cancel, then call eve__reply.`;
}
function renderTaskResults(e) {
	let t = {
		bytes: 51200,
		lines: 2e3
	};
	return e.map((e) => {
		let n = fitToBudget(escapeTaskResultBody(e.body), t);
		return `<task_result ${`id="${escapeAttribute(e.taskId)}" tool="${escapeAttribute(e.tool)}" status="${e.status}"`}>${n}</task_result>`;
	}).join(`
`);
}
const TASK_RESULT_BLOCK = RegExp(`<task_result id="([^"]*)" tool="([^"]*)" status="(completed|failed)">([\\s\\S]*?)</task_result>`, `g`);
function readTaskResults(e) {
	return [...e.matchAll(TASK_RESULT_BLOCK)].map(([, e, t, n, r]) => ({
		body: r.replaceAll(`<\\/task_result`, `</task_result`),
		status: n,
		taskId: e,
		tool: t
	}));
}
function fitToBudget(e, t) {
	let n = new TextEncoder();
	let r = e.split(`
`);
	let i = [];
	for (let e of r) {
		let r = n.encode(e).byteLength + 1;
		if (t.lines === 0 || r > t.bytes) {
			let r = t.lines === 0 ? `` : cutToBytes(n, e, t.bytes - 1);
			r !== `` && i.push(r), i.push(`[truncated]`), t.lines = 0, t.bytes = 0;
			break;
		}
		i.push(e), --t.lines, t.bytes -= r;
	}
	return i.join(`
`);
}
function cutToBytes(e, t, n) {
	if (n <= 0) return ``;
	let { read: r } = e.encodeInto(t, new Uint8Array(n));
	return t.slice(0, r);
}
function escapeTaskResultBody(e) {
	return e.replaceAll(`</task_result`, `<\\/task_result`);
}
function renderModelOutputText(e) {
	if (typeof e == `string`) return e;
	if (isModelOutput(e)) switch (e.type) {
		case `text`:
		case `error-text`: return String(e.value);
		case `json`: return JSON.stringify(e.value);
		case `content`: return renderContentParts(e.value);
	}
	return JSON.stringify(e ?? null);
}
function renderContentParts(e) {
	return Array.isArray(e) ? e.map((e) => e.type === `text` ? String(e.text) : `[file: ${typeof e.filename == `string` ? e.filename : String(e.mediaType)}]`).join(`
`) : ``;
}
function isModelOutput(e) {
	if (typeof e != `object` || !e) return !1;
	let t = Reflect.get(e, `type`);
	return (t === `text` || t === `error-text` || t === `json` || t === `content`) && `value` in e;
}
function renderTasksNote(e) {
	let t = ["[Tasks]", `<tasks>`];
	for (let n of e.working) t.push(`<task ${listedTaskAttributes(n)} status="working"/>`);
	if (t.push(`</tasks>`), e.idle.length > 0) {
		t.push(`<idle>`);
		for (let n of e.idle) t.push(`<task ${listedTaskAttributes(n)}/>`);
		t.push(`</idle>`);
	}
	return t.join(`
`);
}
function listedTaskAttributes(e) {
	return `id="${escapeAttribute(e.id)}" tool="${escapeAttribute(e.tool)}"`;
}
function escapeAttribute(e) {
	return e.replaceAll(`&`, `&amp;`).replaceAll(`"`, `&quot;`).replaceAll(`<`, `&lt;`).replaceAll(`>`, `&gt;`);
}
function entryPointOf(e) {
	let t = dispatchTargetOf(e);
	return t === void 0 ? `execute` : t.kind === `workflow-tool-call` ? t.entryPoint : `serve`;
}
function isTaskTool(e) {
	return e?.frameworkAction === `task-wait` || e?.frameworkAction === `task-cancel`;
}
function isWorkflowTool(e) {
	return e?.workflowId !== void 0 || isTaskTool(e);
}
function startsTasks(e) {
	return entryPointOf(e) !== `execute`;
}
function isAgentTool(e) {
	let t = dispatchTargetOf(e);
	return t !== void 0 && t.kind !== `workflow-tool-call`;
}
function isProgramTool(e) {
	return e?.workflowProgram?.tools === !0;
}
function withoutModelOutput(e) {
	if (e.toModelOutput === void 0) return e;
	let { toModelOutput: t, ...n } = e;
	return n;
}
function withOwnOutputs(e) {
	return { get: (t) => {
		let n = e.get(t);
		return n === void 0 ? void 0 : withoutModelOutput(n);
	} };
}
function dispatchTargetOf(e) {
	let t = e?.behavior?.handling;
	if (t?.kind === `dispatch`) return t.target;
}
function normalizePresentationText(e) {
	return e.replace(/\p{Cc}/gu, ` `).replace(/\s+/g, ` `).trim().slice(0, 500);
}
function firstSentence(e) {
	for (let t of e.split(/\r?\n/u)) {
		let e = normalizePresentationText(t);
		if (e !== ``) return e.split(/(?<=[.!?])(?<!(?:^|\s)\d{1,2}\.)\s+(?=[\p{Lu}"'`(])/u, 1)[0];
	}
}
function refineJsonSchema(e, t) {
	let n = defineJsonSchema(e);
	let r = { "~standard": {
		...n[`~standard`],
		validate: async (e) => {
			let r = await n[`~standard`].validate(e);
			return r.issues === void 0 ? await t(r.value) : r;
		}
	} };
	return markPlainJsonSchema(r), r;
}
function guardSchema(e, t) {
	let n = e;
	let r = { "~standard": {
		...n[`~standard`],
		validate: async (e) => t(e) ?? await n[`~standard`].validate(e)
	} };
	return typeof e == `object` && e && isPlainJsonSchema(e) && markPlainJsonSchema(r), r;
}
function withOptionalStringProperty(e, t) {
	let emit = () => addOptionalStringProperty(serializeInputSchema(e), t);
	let n = { "~standard": {
		version: 1,
		vendor: `eve`,
		validate: (n) => validateWithProperty(e, t.name, n),
		jsonSchema: {
			input: emit,
			output: emit
		}
	} };
	return isPlainJsonSchema(e) && markPlainJsonSchema(n), n;
}
function addOptionalStringProperty(e, t) {
	let n = isObject(e.properties) ? e.properties : {};
	return {
		...e,
		type: e.type ?? `object`,
		properties: {
			...n,
			[t.name]: {
				description: t.description,
				type: `string`
			}
		}
	};
}
async function validateWithProperty(e, t, n) {
	if (!isObject(n) || !(t in n)) return await e[`~standard`].validate(n);
	let { [t]: r, ...i } = n;
	if (typeof r != `string`) return { issues: [{
		message: `Expected "${t}" to be a string.`,
		path: [t]
	}] };
	let a = await e[`~standard`].validate(i);
	return a.issues !== void 0 || !isObject(a.value) ? a : { value: {
		...a.value,
		[t]: r
	} };
}
function withTaskIdSchema(e) {
	return withOptionalStringProperty(e, {
		description: "Existing task id (from its \"Started task\" receipt or [Tasks] note) to continue; omit to start a new task.",
		name: "taskId"
	});
}
function withTaskIdInput(e) {
	let t = e.inputSchema;
	if (!isToolSchema(t)) throw Error(`Tool "${e.name}" has no input schema eve can add taskId to.`);
	let n = isAgentTool(e);
	let r = {
		...e,
		description: appendSentence(e.description, n ? "Runs asynchronously as a task with no prior conversation context. Batch independent calls before waiting; pass taskId only to follow up with an existing agent, or omit to start a new one." : "Runs asynchronously as a task (start independent calls together). Pass taskId to send more input; omit to start a new task."),
		inputSchema: withTaskIdSchema(t)
	};
	return !n || e.label === !1 || e.label?.start !== void 0 ? r : {
		...r,
		label: {
			...e.label,
			start: (t) => agentCallLabel(e.name, t)
		}
	};
}
function agentCallLabel(e, t) {
	let n = typeof t == `object` && t ? t.message : void 0;
	let r = typeof n == `string` ? firstSentence(n) : void 0;
	return r === void 0 ? displayTitle(e) : e === "agent" ? r : `${displayTitle(e)}: ${r}`;
}
const ABSENT_TASK_IDS = /* @__PURE__ */ new Set([
	``,
	`undefined`,
	`null`
]);
function splitTaskIdInput(e) {
	let { ["taskId"]: t, ...n } = e;
	return typeof t != `string` || ABSENT_TASK_IDS.has(t) ? { input: n } : {
		input: n,
		taskId: t
	};
}
function appendSentence(e, t) {
	let n = e.trimEnd();
	return n === `` ? t : `${n} ${t}`;
}
export { FINAL_REPLY_TASK_SYSTEM_BLOCK, TASK_SYSTEM_BLOCK, entryPointOf, firstSentence, formatDuration, guardSchema, isAgentTool, isProgramTool, isTaskTool, isWorkflowTool, normalizePresentationText, readTaskResults, refineJsonSchema, renderFinalOutputWhileWorkingError, renderModelOutputText, renderTaskReceipt, renderTaskResults, renderTaskSentReceipt, renderTasksNote, renderTooManyTasksError, renderUnknownTaskError, splitTaskIdInput, startsTasks, withOwnOutputs, withTaskIdInput, withTaskIdSchema, withoutModelOutput };
