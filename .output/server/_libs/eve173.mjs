import "./eve36.mjs";
import "./eve155.mjs";
import "./eve13.mjs";
import { eveGlobal } from "./eve6.mjs";
import { N } from "./eve91.mjs";
import { f } from "./eve35.mjs";
import { isObject } from "./eve7.mjs";
import { P, x } from "./eve34.mjs";
import { k } from "./eve88.mjs";
import { Wt, _e, he } from "./eve90.mjs";
import { logicalSessionInboxToken, logicalSessionToken, sessionCommandHookToken, sessionInboxHookToken } from "./eve15.mjs";
import { Ba } from "./eve95.mjs";
import { StrandedSessionOwnerError, assertDirectReplyOwner, assertRunnableSessionOwner, findSessionHookHolder, forgetInboxOwner, isDirectReplyPayload, isOwnerDeploymentDeletedError, issueInboxHandle, recallInboxOwner, rememberInboxOwner, resumeRunnableHook, strandedIfDeploymentDeleted } from "./eve156.mjs";
import { coalesceTurnInputs } from "./eve44.mjs";
const stubResponseNamespace = (e) => `eve.tool-stubs.${e}`;
const sessions = eveGlobal(`eve.in-process.tool-stub-sessions`, () => /* @__PURE__ */ new Map());
function readInProcessMatchedStubRules(e) {
	let t = sessions.get(e);
	return t === void 0 ? void 0 : [...t.matched];
}
function readInProcessStubFailure(e) {
	return sessions.get(e)?.failure;
}
const PRE_V27_ANSWERS_KEY = `inputResponses`;
function withPreV27Answers(e) {
	let t = e;
	return t.kind === `send` && isPayload(t.payload) ? {
		...e,
		payload: withAnswersAlias(t.payload)
	} : t.kind === `deliver` && Array.isArray(t.payloads) ? {
		...e,
		payloads: t.payloads.map(withAnswersAlias)
	} : e;
}
function withAnswersAlias(e) {
	return e.answers === void 0 || e.answers.length === 0 ? e : {
		...e,
		[PRE_V27_ANSWERS_KEY]: e.answers.map((e) => {
			let t = { requestId: e.interactionId };
			return e.optionId !== void 0 && (t.optionId = e.optionId), e.text !== void 0 && (t.text = e.text), t;
		})
	};
}
function isPayload(e) {
	return typeof e == `object` && !!e;
}
const COALESCED_DELIVER_FIELDS = [
	`context`,
	`history`,
	`answers`,
	`message`,
	`outputSchema`
];
function coalesceDeliverPayloads(e) {
	if (e.length === 0) return {};
	if (e.length === 1) return e[0] ?? {};
	let t = {};
	let n = {};
	for (let r of e) {
		for (let [e, n] of Object.entries(r)) n !== void 0 && (t[e] = n);
		n = coalesceTurnInputs(n, r);
	}
	for (let e of COALESCED_DELIVER_FIELDS) delete t[e];
	return Object.assign(t, n);
}
var UnsupportedLegacySessionError = class extends Error {
	constructor() {
		super(`This session predates eve 0.45 and cannot be continued. Start a new session.`), this.name = `UnsupportedLegacySessionError`;
	}
};
async function resolveLegacyInbox(e) {
	let t = await he(e);
	let n = await t.metadata;
	let r = isObject(n) && typeof n.sessionId == `string` ? n.sessionId : t.runId;
	try {
		return {
			hook: await he(sessionInboxHookToken(sessionCommandHookToken(r))),
			sessionId: r,
			current: !0
		};
	} catch (e) {
		if (!P.is(e)) throw e;
		return {
			hook: t,
			sessionId: r,
			current: !1
		};
	}
}
async function resumeLegacyInbox(e, t) {
	let n = await resolveLegacyInbox(e);
	let r = t;
	if (!n.current) {
		let e = await n.hook.metadata;
		r = encodeLegacyCommand(t, isObject(e) ? e.sessionInboxWireVersion : void 0), await assertRunnableSessionOwner(n.hook);
	}
	return {
		ownerRunId: (await resumeRunnableHook(n.hook.token, r)).runId,
		sessionId: Promise.resolve(n.sessionId)
	};
}
function encodeLegacyCommand(e, t) {
	let n = t;
	if (typeof n != `number` || !Number.isInteger(n) || n < 1 || n > 7) throw new UnsupportedLegacySessionError();
	if (e.kind !== `send` && e.kind !== `deliver`) return {
		...e,
		version: n
	};
	if (e.reply === !0) throw Error("This session predates Session.reply() and can't post a direct reply.");
	let r = e.kind === `send` ? [e.payload] : e.payloads;
	let i = e.caller;
	let a = e.kind === `send` ? e.delivery === void 0 ? void 0 : [{
		...e.delivery,
		payloadIndex: 0
	}] : e.deliveryMetadata;
	return n < 3 && a !== void 0 && (a = a.map(({ acceptedDeploymentId: e, ...t }) => t)), {
		auth: e.auth,
		caller: i,
		deliveryMetadata: a,
		kind: `deliver`,
		payload: coalesceDeliverPayloads(r),
		payloads: r,
		requestId: e.requestId,
		turnPolicy: e.turnPolicy,
		version: n
	};
}
async function resumeSessionInbox(e, t) {
	t = withPreV27Answers(t);
	let n = logicalSessionToken(e);
	let r = typeof e == `string` ? void 0 : e.sessionId;
	let i = sessionInboxHookToken(n);
	let a = recallInboxOwner(i);
	let o;
	try {
		o = await resumeCurrentOwner(i, t, typeof e == `string` ? void 0 : e.inbox, a?.hook);
	} catch (e) {
		if (forgetInboxOwner(i), !P.is(e)) throw e;
		if (r !== void 0) {
			let e = await resumeSessionStartHook(r, t);
			if (e !== void 0) return {
				ownerRunId: e.runId,
				sessionId: Promise.resolve(r),
				startAddress: e.address
			};
		}
		if (t.kind === `session-failure` || t.kind === `session-prewarm`) throw e;
		return await resumeLegacyInbox(n, t).catch(rethrowUnsupportedAsNotFound);
	}
	a !== void 0 && a.hook.hookId !== o.hookId && forgetInboxOwner(i);
	let s;
	return {
		ownerRunId: o.runId,
		inbox: issueInboxHandle(o),
		get sessionId() {
			return s ??= (async () => {
				try {
					let e;
					return r === void 0 ? e = a !== void 0 && a.hook.hookId === o.hookId ? await liveSessionId(a) : requireSessionId(await o.metadata) : (t.kind === `reset` && await assertLiveResetOwner(o), e = r), rememberInboxOwner(o, e), e;
				} catch (e) {
					if (forgetInboxOwner(i), e instanceof StrandedSessionOwnerError) throw e;
					let t = await strandedIfDeploymentDeleted(e, o);
					throw t === e ? new AcceptedSessionIdentityError(e) : t;
				}
			})();
		}
	};
}
async function assertLiveResetOwner(e) {
	let t = await Wt();
	if (t.getEncryptionKeyForRun !== void 0) try {
		let n = e.resumeContext?.deploymentId ?? (await t.runs.get(e.runId, { resolveData: `none` })).deploymentId;
		await t.getEncryptionKeyForRun(e.runId, { deploymentId: n });
	} catch (t) {
		let n = await strandedIfDeploymentDeleted(t, e);
		if (n !== t) throw n;
	}
}
async function liveSessionId({ hook: e, sessionId: t }) {
	return await (await Wt()).getEncryptionKeyForRun?.(e.runId, { deploymentId: e.resumeContext?.deploymentId }), t;
}
async function resumeCurrentOwner(e, t, n, r) {
	try {
		return await resumeRunnableHook(e, t, n, r);
	} catch (n) {
		if (!isOwnerDeploymentDeletedError(n)) throw n;
		let r = await findSessionHookHolder(e);
		if (r === void 0) throw n;
		let i = await r.metadata.then(() => void 0, (e) => e ?? n);
		if (i === void 0) return await resumeRunnableHook(e, t);
		let a = await strandedIfDeploymentDeleted(i, r);
		throw a === i ? n : a;
	}
}
var AcceptedSessionIdentityError = class extends Error {
	constructor(e) {
		super(`Session command accepted, but its session identity could not be resolved.`, { cause: e }), this.name = `AcceptedSessionIdentityError`;
	}
};
function requireSessionId(e) {
	let t = isObject(e) ? e["sessionId"] : void 0;
	if (typeof t != `string` || t.length === 0) throw Error(`Session hook metadata is missing its session ID.`);
	return t;
}
async function resolveSessionInbox(e) {
	let t = sessionInboxHookToken(e);
	let n;
	try {
		n = await he(t);
		let e = requireSessionId(await n.metadata);
		return rememberInboxOwner(n, e), { sessionId: e };
	} catch (r) {
		if (n !== void 0) {
			let e = await strandedIfDeploymentDeleted(r, n);
			if (e !== r) throw e;
		}
		if (!P.is(r)) throw r;
		return forgetInboxOwner(t), { sessionId: (await resolveLegacyInbox(e)).sessionId };
	}
}
async function resumeSessionStartHook(e, t) {
	if (!e.startsWith(`wrun_`)) return;
	let n;
	try {
		n = await (await Wt()).hooks.get(k(e), { resolveData: `none` });
	} catch (e) {
		if (isMissingHook(e)) return;
		throw e;
	}
	let r = logicalSessionInboxToken(n.token);
	if (n.runId !== e || r === void 0) return;
	await assertRunnableSessionOwner(n.runId), isDirectReplyPayload(t) && await assertDirectReplyOwner(n.runId);
	let { metadata: i, ...a } = n;
	let o = isObject(t) && t.kind === `reset`;
	try {
		let e = await _e(a, t);
		return o && await assertLiveResetOwner(e), {
			address: r,
			runId: e.runId
		};
	} catch (e) {
		if (P.is(e)) return;
		if (o) {
			if (e instanceof StrandedSessionOwnerError) throw e;
			let t = await strandedIfDeploymentDeleted(e, n.runId);
			if (t !== e) throw t;
		}
		throw e;
	}
}
function isMissingHook(e) {
	return P.is(e) || x.is(e) && e.status === 404;
}
function rethrowUnsupportedAsNotFound(e) {
	throw e instanceof UnsupportedLegacySessionError ? new P(e.message) : e;
}
async function publishStubResultStep(e) {
	if (e.matchedRuleId !== void 0) {
		let t = N({ namespace: "eve.tool-stubs.matches" }).getWriter();
		try {
			await t.write(e.matchedRuleId);
		} finally {
			t.releaseLock();
		}
	}
	let t = N({ namespace: stubResponseNamespace(e.callId) }).getWriter();
	try {
		await t.write(e.result);
	} finally {
		t.releaseLock();
	}
}
async function publishStubFailureStep(e) {
	let t = N({ namespace: "eve.tool-stubs.failure" }).getWriter();
	try {
		await t.write(e);
	} finally {
		t.releaseLock();
	}
}
async function callToolStubStep(e, t) {
	return await requestStub(e, {
		kind: `call`,
		call: t
	});
}
async function reportStubFailureStep(e, t, n) {
	try {
		await requestStub(e, {
			kind: `failure`,
			callId: t,
			error: n
		});
	} catch (t) {
		if (e.rootSessionId === void 0) throw t;
		await Ba(e.rootSessionId).cancel({ cancelReason: `Could not record a tool stub output-processing failure.` });
	}
}
async function requestStub(e, t) {
	let n = e.rootSessionId;
	if (n === void 0) throw Error(`Tool stub session is missing its durable playback owner.`);
	let r = t.kind === `call` ? t.call.callId : `${t.callId}:failure`;
	await _e(e.token, t);
	let i = Ba(n).getReadable({ namespace: stubResponseNamespace(r) }).getReader();
	try {
		let { done: e, value: t } = await i.read();
		if (e) throw Error(`Tool stub session ended without a response.`);
		return t;
	} finally {
		await i.cancel(), i.releaseLock();
	}
}
function isMissingWorkflowWorld(e) {
	return e instanceof Error && (e.message.includes(`@workflow/core createWorld()`) || e.message.includes(`can only be called inside a workflow`));
}
async function readStubFailure(e) {
	try {
		let t = Ba(e);
		let n = t.getReadable({ namespace: "eve.tool-stubs.failure" });
		if (await n.getTailIndex() < 0) {
			await n.cancel();
			let e = await t.status;
			return e === `failed` || e === `cancelled` ? `Tool stub session failed before verification.` : void 0;
		}
		let r = n.getReader();
		try {
			return (await r.read()).value;
		} finally {
			await r.cancel(), r.releaseLock();
		}
	} catch (t) {
		if (isMissingWorkflowWorld(t)) return readInProcessStubFailure(e);
		throw t;
	}
}
async function failStubSessionStep(e) {
	await resumeSessionInbox({ sessionId: e }, {
		kind: `session-failure`,
		error: `Tool stub playback failed.`
	});
}
async function readMatchedStubRules(e) {
	let t = readInProcessMatchedStubRules(e);
	if (t !== void 0) return t;
	try {
		let t = Ba(e).getReadable({ namespace: "eve.tool-stubs.matches" });
		let n = await t.getTailIndex();
		let r = t.getReader();
		let i = /* @__PURE__ */ new Set();
		try {
			for (let e = 0; e <= n; e++) {
				let { done: e, value: t } = await r.read();
				if (e) throw Error(`Tool stub match records ended unexpectedly.`);
				i.add(t);
			}
			return [...i];
		} finally {
			await r.cancel(), r.releaseLock();
		}
	} catch (e) {
		if (isMissingWorkflowWorld(e)) return [];
		throw e;
	}
}
f("step//eve@1.11.0//publishStubResultStep", publishStubResultStep);
f("step//eve@1.11.0//publishStubFailureStep", publishStubFailureStep);
f("step//eve@1.11.0//callToolStubStep", callToolStubStep);
f("step//eve@1.11.0//reportStubFailureStep", reportStubFailureStep);
f("step//eve@1.11.0//failStubSessionStep", failStubSessionStep);
export { AcceptedSessionIdentityError, callToolStubStep, coalesceDeliverPayloads, failStubSessionStep, publishStubFailureStep, publishStubResultStep, readMatchedStubRules, readStubFailure, reportStubFailureStep, requireSessionId, resolveSessionInbox, resumeSessionInbox, resumeSessionStartHook };
