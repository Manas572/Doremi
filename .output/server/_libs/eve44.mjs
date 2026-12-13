import { attachClientContext, readClientContext } from "./eve20.mjs";
import { attachInputText, readInputText } from "./eve21.mjs";
function createUserMessage(e, t, n) {
	let r = {
		content: t,
		kind: e,
		role: `user`
	};
	return n === void 0 ? r : {
		...r,
		metadata: n
	};
}
const IMPORTED_CALL_ID_PREFIX = `imported_`;
function createImportedHistoryMessages(e, t = []) {
	let n = nextImportedCallIndex(t);
	let r = [];
	for (let t of e) {
		if (t.role === `user`) {
			r.at(-1)?.role === `tool` && r.push({
				content: `…`,
				role: `assistant`
			});
			let e = t.text === void 0 ? t.parts.some((e) => e.type === `file`) ? userContentOf(t.parts) : t.parts.map((e) => e.type === `text` ? e.text : ``).join(`
`) : t.text;
			r.push(createUserMessage(`user`, e, { ["eve.imported"]: !0 }));
			continue;
		}
		if (`text` in t && t.text !== void 0) {
			r.push({
				content: t.text,
				role: `assistant`
			});
			continue;
		}
		let { messages: e, nextIndex: i } = lowerAssistantHistoryParts(t.parts, n);
		n = i, r.push(...e);
	}
	return r;
}
function lowerAssistantHistoryParts(e, t) {
	let n = t;
	let r = [];
	let i = [];
	let a = [];
	let flushCalls = () => {
		a.length !== 0 && (r.push({
			content: [...i, ...a.map(({ call: e, toolCallId: t }) => ({
				input: e.input ?? {},
				toolCallId: t,
				toolName: e.name,
				type: `tool-call`
			}))],
			role: `assistant`
		}), r.push({
			content: a.map(({ call: e, toolCallId: t }) => ({
				output: e.error === void 0 ? typeof e.output == `string` ? {
					type: `text`,
					value: e.output
				} : {
					type: `json`,
					value: e.output
				} : {
					type: `error-text`,
					value: e.error
				},
				toolCallId: t,
				toolName: e.name,
				type: `tool-result`
			})),
			role: `tool`
		}), i = [], a = []);
	};
	for (let t of e) t.type === `text` ? (flushCalls(), i.push({
		text: t.text,
		type: `text`
	})) : a.push({
		call: t,
		toolCallId: `${IMPORTED_CALL_ID_PREFIX}${String(n++)}`
	});
	return flushCalls(), i.length > 0 && r.push({
		content: i.length === 1 ? i[0].text : i,
		role: `assistant`
	}), {
		messages: r,
		nextIndex: n
	};
}
function nextImportedCallIndex(e) {
	let t = 0;
	for (let n of e) if (n.role === `assistant` && typeof n.content != `string`) for (let e of n.content) {
		if (e.type !== `tool-call` || !e.toolCallId.startsWith(IMPORTED_CALL_ID_PREFIX)) continue;
		let n = Number(e.toolCallId.slice(9));
		Number.isInteger(n) && n >= t && (t = n + 1);
	}
	return t;
}
function createFrameworkUserMessage(e, t, n) {
	return createUserMessage(e, t, n);
}
const TURN_ANCHOR_KEY = `eve.turn`;
function anchorToTurn(e, t) {
	return {
		...e,
		metadata: {
			...e.metadata,
			[TURN_ANCHOR_KEY]: t
		}
	};
}
function turnAnchorOf(e) {
	if (e.role !== `user`) return;
	let t = e.metadata?.[TURN_ANCHOR_KEY];
	return typeof t == `string` ? t : void 0;
}
function isUserMessageKind(e) {
	return e === `user` || isFrameworkMessageKind(e);
}
function isUserModelMessage(e) {
	if (e.role !== `user`) return !1;
	let { kind: t } = e;
	return isUserMessageKind(t);
}
function validateHarnessModelMessages(e) {
	let t = [];
	for (let n of e) if (n.role !== `user`) t.push(n);
	else {
		if (!isUserModelMessage(n)) throw TypeError(`Expected every user-role model message to have a kind.`);
		t.push(n);
	}
	return t;
}
function isFrameworkMessageKind(e) {
	return e === `context.instruction` || e === `context.state` || e === `context.compaction` || e === `memory.load` || e === `execution.continuation` || e === `execution.retry` || e === `task.result`;
}
function markFrameworkStepInput(e, t) {
	return {
		...e,
		frameworkMessageKind: t
	};
}
function frameworkMessageKindForStepInput(e) {
	if (e === void 0) return;
	let { frameworkMessageKind: t } = e;
	return isFrameworkMessageKind(t) ? t : void 0;
}
function coalesceTurnInputs(e, t) {
	let n = coalesceAnswers({
		a: e.answers,
		b: t.answers
	});
	let r = coalesceMessage({
		a: e.message,
		b: t.message
	});
	let i = coalesceContext({
		a: e.context,
		b: t.context
	});
	let a = [...e.history ?? [], ...t.history ?? []];
	let o = coalesceFrameworkMessageKind({
		a: e,
		b: t
	});
	let s = coalesceContext({
		a: readClientContext(e),
		b: readClientContext(t)
	});
	let c = t.outputSchema ?? e.outputSchema;
	let l = {};
	let u = [...e.deliveries ?? [], ...t.deliveries ?? []];
	u.length > 0 && (l.deliveries = u), n !== void 0 && (l.answers = n), r !== void 0 && (l.message = r), i !== void 0 && (l.context = i), a.length > 0 && (l.history = a), c !== void 0 && (l.outputSchema = c);
	let d = normalizeMessage(e.message) === void 0 ? readInputText(t) : normalizeMessage(t.message) === void 0 ? readInputText(e) : void 0;
	return attachClientContext(attachInputText(o === void 0 ? l : markFrameworkStepInput(l, o), d), s);
}
function normalizeMessage(e) {
	if (e === void 0) return;
	if (typeof e == `string`) return e.trim().length > 0 ? e : void 0;
	let t = e.filter((e) => e.type !== `text` || e.text.trim().length > 0);
	if (t.length !== 0) return t.length === e.length ? e : t;
}
function followsToolResults(e) {
	return e.findLast((e) => e.role !== `user`)?.role === `tool`;
}
function normalizeModelMessages(e) {
	return e.flatMap((e) => {
		if (typeof e.content == `string`) return e.content.trim().length > 0 ? [e] : [];
		let t = e.content.filter((e) => e.type !== `text` || e.text.trim().length > 0);
		return t.length === 0 ? [] : t.length === e.content.length ? [e] : [{
			...e,
			content: t
		}];
	});
}
function resolveAssistantStepText(e, t) {
	for (let t = e.length - 1; t >= 0; --t) {
		let n = e[t];
		if (n?.role !== `assistant`) continue;
		let r = extractMessageText(n);
		if (r.trim().length > 0) return r;
	}
	return t !== void 0 && t.trim().length > 0 ? t : null;
}
function extractMessageText(e) {
	return typeof e.content == `string` ? e.content : Array.isArray(e.content) ? e.content.flatMap((e) => typeof e == `string` ? [e] : `type` in e && e.type === `text` && typeof e.text == `string` ? [e.text] : []).join(``) : ``;
}
function coalesceAnswers(e) {
	let t = e.a ?? [];
	let n = e.b ?? [];
	if (t.length !== 0 || n.length !== 0) return [...t, ...n];
}
function coalesceContext(e) {
	let t = e.a ?? [];
	let n = e.b ?? [];
	if (t.length !== 0 || n.length !== 0) return [...t, ...n];
}
function coalesceFrameworkMessageKind(e) {
	let t = frameworkMessageKindForStepInput(e.a);
	let n = frameworkMessageKindForStepInput(e.b);
	return e.a.message === void 0 ? n : e.b.message === void 0 || t === n ? t : void 0;
}
function coalesceMessage(e) {
	let t = normalizeMessage(e.a);
	let n = normalizeMessage(e.b);
	return t === void 0 ? n : n === void 0 ? t : appendMessage({
		appended: n,
		existing: t
	});
}
function appendMessage(e) {
	return typeof e.existing == `string` && typeof e.appended == `string` ? `${e.existing}\n\n${e.appended}` : [...partsOf(e.existing), ...partsOf(e.appended)];
}
function partsOf(e) {
	return typeof e == `string` ? e.length > 0 ? [{
		text: e,
		type: `text`
	}] : [] : e;
}
function userContentOf(e) {
	return typeof e == `string` ? e : [...e];
}
export { anchorToTurn, appendMessage, coalesceTurnInputs, createFrameworkUserMessage, createImportedHistoryMessages, createUserMessage, followsToolResults, frameworkMessageKindForStepInput, isUserMessageKind, isUserModelMessage, normalizeMessage, normalizeModelMessages, resolveAssistantStepText, turnAnchorOf, userContentOf, validateHarnessModelMessages };
