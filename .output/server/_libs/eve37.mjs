import { activeTurn } from "./eve8.mjs";
function isUsageReading(e) {
	return e !== void 0 && e >= 0 && e < 1 / 0;
}
function addTokenUsage(e, t) {
	return {
		cacheReadTokens: e.cacheReadTokens + t.cacheReadTokens,
		cacheWriteTokens: e.cacheWriteTokens + t.cacheWriteTokens,
		costUsd: e.costUsd === void 0 && t.costUsd === void 0 ? void 0 : (e.costUsd ?? 0) + (t.costUsd ?? 0),
		inputTokens: e.inputTokens + t.inputTokens,
		outputTokens: e.outputTokens + t.outputTokens
	};
}
function sameTokenUsage(e, t) {
	return t !== void 0 && e.inputTokens === t.inputTokens && e.outputTokens === t.outputTokens && e.cacheReadTokens === t.cacheReadTokens && e.cacheWriteTokens === t.cacheWriteTokens && e.costUsd === t.costUsd;
}
function usageSince(e, t) {
	return t === void 0 ? e : {
		cacheReadTokens: e.cacheReadTokens - t.cacheReadTokens,
		cacheWriteTokens: e.cacheWriteTokens - t.cacheWriteTokens,
		costUsd: e.costUsd === void 0 ? void 0 : e.costUsd - (t.costUsd ?? 0),
		inputTokens: e.inputTokens - t.inputTokens,
		outputTokens: e.outputTokens - t.outputTokens
	};
}
function defined(e) {
	return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
function fact(e, t) {
	return {
		data: defined(t),
		type: e
	};
}
function usageOf(e) {
	let tokens = (e) => isUsageReading(e) ? e : 0;
	return defined({
		cacheReadTokens: tokens(e.cacheReadTokens),
		cacheWriteTokens: tokens(e.cacheWriteTokens),
		costUsd: isUsageReading(e.costUsd) ? e.costUsd : void 0,
		inputTokens: tokens(e.inputTokens),
		outputTokens: tokens(e.outputTokens)
	});
}
function errorInfoOf(e) {
	let { errorId: t, hint: n } = e.details ?? {};
	return defined({
		code: e.code,
		hint: typeof n == `string` && n.trim().length > 0 ? n.trim() : void 0,
		id: typeof t == `string` ? t : void 0,
		message: e.message
	});
}
function sessionEndedFacts(e, t) {
	let n = [];
	e !== void 0 && e.view.session.status === `new` && n.push(fact(`session.started`, {}));
	for (let e of t.settles ?? []) n.push(...controlSettled(e));
	let { control: r } = t;
	r !== void 0 && n.push(controlAdmitted(r, `reset`), deliveryApplied(r.deliveryId));
	let i = r === void 0 ? t.cause : { deliveryId: r.deliveryId };
	return n.push(fact(`session.ended`, {
		cause: i,
		error: t.error,
		outcome: t.outcome
	})), n;
}
function turnSettled(e, t, n = activeTurn(e.view)?.turnId) {
	if (n === void 0) return [];
	let r = e.view.turns[n]?.reply;
	return [fact(`turn.settled`, {
		...t,
		reply: r !== void 0 && r.length > 0 ? r : void 0,
		turnId: n
	})];
}
function runRequested(e, t) {
	return fact(`model.requested`, {
		owner: e,
		runId: t
	});
}
function runStarted(e) {
	let { attempt: t, modelId: n, runId: r } = e;
	return fact(`model.started`, {
		attempt: t,
		modelId: n,
		runId: r
	});
}
function runSettledFacts(e) {
	let { usage: t, ...n } = e;
	let r = [fact(`model.settled`, n)];
	return t !== void 0 && r.push(runUsageRecorded(e.runId, t)), r;
}
function runUsageRecorded(e, t) {
	return fact(`usage.recorded`, {
		kind: `model`,
		owner: { runId: e },
		usage: t
	});
}
function delegatedUsageFact(e, t) {
	let n = usageOf(t);
	return e === void 0 ? fact(`usage.recorded`, {
		kind: `delegated-late`,
		usage: n
	}) : fact(`usage.recorded`, {
		kind: `model`,
		owner: { callId: e },
		usage: n
	});
}
function contextStarted(e) {
	return fact(`context.started`, e);
}
function controlAdmitted(e, t) {
	return fact(`delivery.admitted`, {
		deliveryId: e.deliveryId,
		principal: e.principal,
		source: { control: t }
	});
}
function controlSettled(e) {
	let { control: t, outcome: n, reason: r, source: i } = e;
	return [controlAdmitted(t, i), fact(`delivery.settled`, {
		deliveryId: t.deliveryId,
		outcome: n,
		...r !== void 0 && { reason: r }
	})];
}
function deliveryApplied(e) {
	return fact(`delivery.settled`, {
		deliveryId: e,
		outcome: `applied`
	});
}
export { addTokenUsage, contextStarted, controlAdmitted, controlSettled, defined, delegatedUsageFact, deliveryApplied, errorInfoOf, fact, isUsageReading, runRequested, runSettledFacts, runStarted, runUsageRecorded, sameTokenUsage, sessionEndedFacts, turnSettled, usageOf, usageSince };
