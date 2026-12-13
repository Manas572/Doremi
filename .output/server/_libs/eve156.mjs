import { isObject } from "./eve7.mjs";
import { P } from "./eve34.mjs";
import "./eve155.mjs";
import { isSessionInboxHookToken } from "./eve15.mjs";
import { walkCauseChain } from "./eve40.mjs";
import "./eve157.mjs";
import { Wt, _e, he } from "./eve90.mjs";
import { pn } from "./eve88.mjs";
import { resolveInstalledPackageInfo } from "./eve5.mjs";
import { createHmac, timingSafeEqual } from "node:crypto";
function isOwnerDeploymentDeletedError(e) {
	for (let t of walkCauseChain(e)) if (t instanceof Error && t.name === `RunKeyFetchError` && t.status === 404 && t.message.includes(`Deployment not found`)) return !0;
	return !1;
}
const MAX_HANDLE_LENGTH = 8192;
const InboxHookSchema = pn.omit({
	metadata: !0,
	resumeCapabilities: !0
});
function parseInboxHook(e) {
	let t = InboxHookSchema.safeParse(e);
	return t.success ? t.data : void 0;
}
function signingKey() {
	let e = process.env.EVE_INBOX_HANDLE_SECRET;
	return e !== void 0 && e.length >= 32 ? e : void 0;
}
function signature(e, t) {
	return createHmac(`sha256`, t).update(`eve:inbox:v1:`).update(e).digest();
}
function issueInboxHandle(e) {
	let t = signingKey();
	if (t === void 0) return;
	let n = parseInboxHook(e);
	if (n?.resumeContext?.encryptionPublicKey === void 0) return;
	let r = {
		...n,
		resumeContext: {
			...n.resumeContext,
			traceCarrier: void 0
		}
	};
	let i = Buffer.from(JSON.stringify(r)).toString(`base64url`);
	let a = `v1.${i}.${signature(i, t).toString(`base64url`)}`;
	return a.length <= MAX_HANDLE_LENGTH ? a : void 0;
}
function readInboxHandle(e) {
	let t = signingKey();
	if (t === void 0 || e.length > MAX_HANDLE_LENGTH) return;
	let [n, r, i, a] = e.split(`.`);
	if (n !== `v1` || r === void 0 || i === void 0 || a !== void 0) return;
	let o = signature(r, t);
	let s = Buffer.from(i, `base64url`);
	if (o.length === s.length && timingSafeEqual(o, s)) try {
		return parseInboxHook(JSON.parse(Buffer.from(r, `base64url`).toString(`utf8`)));
	} catch {
		return;
	}
}
const rememberedOwners = /* @__PURE__ */ new Map();
function rememberInboxOwner(e, t) {
	let n = parseInboxHook(e);
	if (n?.resumeContext?.encryptionPublicKey !== void 0) {
		if (rememberedOwners.delete(n.token), rememberedOwners.size >= 1e4) {
			let e = rememberedOwners.keys().next();
			e.done !== !0 && rememberedOwners.delete(e.value);
		}
		rememberedOwners.set(n.token, {
			hook: n,
			sessionId: t
		});
	}
}
function recallInboxOwner(e) {
	return rememberedOwners.get(e);
}
function forgetInboxOwner(e) {
	rememberedOwners.delete(e);
}
const RUNNABLE_OWNER_CACHE_LIMIT = 1e4;
const runnableOwnerRunIds = /* @__PURE__ */ new Set();
const directReplyOwnerRunIds = /* @__PURE__ */ new Set();
function routesToOwnerDeployment(e) {
	return e.capabilities?.deploymentAffinity === !0;
}
function isRunnableOwnerRun(e) {
	return e.attributes["$eve.version"] === resolveInstalledPackageInfo().version;
}
async function findRetiredOwnerRun(e, t) {
	if (runnableOwnerRunIds.has(t)) return;
	let n = await e.runs.get(t, { resolveData: `none` });
	if (!isRunnableOwnerRun(n)) return n;
	runnableOwnerRunIds.size >= RUNNABLE_OWNER_CACHE_LIMIT && runnableOwnerRunIds.clear(), runnableOwnerRunIds.add(t);
}
async function supportsDirectReplyOwner(e, t) {
	return directReplyOwnerRunIds.has(t) ? !0 : (await e.runs.get(t, { resolveData: `none` })).attributes["$eve.direct_reply"] === `1` && (directReplyOwnerRunIds.size >= RUNNABLE_OWNER_CACHE_LIMIT && directReplyOwnerRunIds.clear(), directReplyOwnerRunIds.add(t), !0);
}
function isDirectReplyPayload(e) {
	return isObject(e) && (e.kind === `send` || e.kind === `deliver`) && e.reply === !0;
}
async function assertDirectReplyOwner(e) {
	if (!await supportsDirectReplyOwner(await Wt(), e)) throw Error("This session predates Session.reply() and can't post a direct reply.");
}
var StrandedSessionOwnerError = class extends Error {
	hook;
	ownerRun;
	constructor(e, t) {
		super(`Session owner run "${e.runId}" is stranded.`), this.name = `StrandedSessionOwnerError`, this.hook = t, this.ownerRun = e;
	}
	get ownerRunId() {
		return this.ownerRun.runId;
	}
	get eveVersion() {
		return this.ownerRun.attributes["$eve.version"];
	}
};
async function resumeRunnableHook(e, t, n, r) {
	let i = isDirectReplyPayload(t);
	let a = n !== void 0 || r !== void 0 ? await Wt() : void 0;
	if (a !== void 0 && routesToOwnerDeployment(a) && a.capabilities !== void 0 && `resolvedHookResume` in a.capabilities && a.capabilities.resolvedHookResume === !0) {
		let o = n !== void 0 && n.length <= 8192 ? readInboxHandle(n) : void 0;
		let s = o?.token === e ? o : r?.token === e ? r : void 0;
		if (s !== void 0) {
			let e = !i;
			if (i) try {
				e = await supportsDirectReplyOwner(a, s.runId);
			} catch {
				e = !1;
			}
			if (e) try {
				return await _e(s, t);
			} catch (e) {
				if (!P.is(e)) throw e;
			}
		}
	}
	if (isSessionInboxHookToken(e)) {
		if (i) {
			let t = await findSessionHookHolder(e);
			if (t === void 0) throw new P(e);
			await assertRunnableSessionOwner(t), await assertDirectReplyOwner(t.runId);
		} else await assertRunnableSessionInbox(e);
	}
	return await _e(e, t);
}
async function resumeSignInCallback(e, t) {
	try {
		await resumeRunnableHook(e, t);
	} catch (e) {
		if (!P.is(e)) throw e;
	}
}
async function assertRunnableSessionInbox(e) {
	let t = await Wt();
	if (routesToOwnerDeployment(t)) return;
	let n = await findSessionHookHolder(e);
	n !== void 0 && await assertRunnableOwner(t, n);
}
async function assertRunnableSessionOwner(e) {
	let t = await Wt();
	routesToOwnerDeployment(t) || await assertRunnableOwner(t, e);
}
async function findSessionHookHolder(e) {
	try {
		return await he(e);
	} catch (e) {
		if (P.is(e)) return;
		throw e;
	}
}
async function strandedIfDeploymentDeleted(e, t) {
	if (!isOwnerDeploymentDeletedError(e)) return e;
	let n = typeof t == `string` ? t : t.runId;
	let r = typeof t == `string` ? void 0 : t;
	try {
		return new StrandedSessionOwnerError(await (await Wt()).runs.get(n, { resolveData: `none` }), r);
	} catch {
		return e;
	}
}
async function assertRunnableOwner(e, t) {
	let n = typeof t == `string` ? t : t.runId;
	let r = typeof t == `string` ? void 0 : t;
	let i = await findRetiredOwnerRun(e, n);
	if (i !== void 0) throw new StrandedSessionOwnerError(i, r);
}
export { StrandedSessionOwnerError, assertDirectReplyOwner, assertRunnableSessionInbox, assertRunnableSessionOwner, findRetiredOwnerRun, findSessionHookHolder, forgetInboxOwner, isDirectReplyPayload, isOwnerDeploymentDeletedError, issueInboxHandle, recallInboxOwner, rememberInboxOwner, resumeRunnableHook, resumeSignInCallback, routesToOwnerDeployment, strandedIfDeploymentDeleted };
