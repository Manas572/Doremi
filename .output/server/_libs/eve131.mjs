import { logicalSessionToken, sessionInboxHookToken } from "./eve15.mjs";
import { eveGlobal } from "./eve6.mjs";
import { HookNotFoundError, isRunNotFound, isRunTargetGone } from "./eve130.mjs";
function hosts() {
	return eveGlobal(`eve.hosts`, () => ({
		remoteBindings: /* @__PURE__ */ new Map(),
		routes: /* @__PURE__ */ new Set(),
		runs: /* @__PURE__ */ new Map(),
		streams: /* @__PURE__ */ new Map()
	}));
}
function readInProcessRemoteBinding(e, t) {
	return hosts().remoteBindings.get(`${e}\0${t}`);
}
function readInProcessRun(e) {
	return hosts().runs.get(e)?.();
}
function installDurableHost(e) {
	let t = hosts();
	if (t.durable === void 0) t.durable = e;
	else if (t.durable.name !== e.name) throw Error(`This realm's durable host is "${t.durable.name}"; "${e.name}" can't replace it.`);
}
function durableHostFor(e) {
	let { durable: t } = hosts();
	if (t === void 0) throw new HookNotFoundError(e);
	return t;
}
function installedDurableHost() {
	return hosts().durable;
}
function installedSubscriptionOwners() {
	let e = hosts();
	return e.subscriptions ?? e.durable?.subscriptions;
}
let defaultSessionRuntimeFactory;
function registerDefaultSessionRuntimeFactory(e) {
	defaultSessionRuntimeFactory = e;
}
function installedInProcessRuntime() {
	return hosts().inProcessRuntime;
}
function activeSessionRuntime(e) {
	let t = hosts().inProcessRuntime;
	if (t !== void 0) return t;
	if (e?.compiledArtifactsSource !== void 0) {
		if (e.createRuntime !== void 0) return e.createRuntime({
			compiledArtifactsSource: e.compiledArtifactsSource,
			nodeId: e.nodeId
		});
		let t = hosts().durable;
		if (t !== void 0) return t.createRuntime({
			compiledArtifactsSource: e.compiledArtifactsSource,
			nodeId: e.nodeId
		});
	}
	if (defaultSessionRuntimeFactory !== void 0) return defaultSessionRuntimeFactory(e);
	throw Error(`No active session runtime is configured in this process.`);
}
function sessionSignInCallbacks(e) {
	for (let t of hosts().routes) {
		let n = t.signInCallbacks?.(e);
		if (n !== void 0) return n;
	}
	let { durable: t } = hosts();
	let n = t?.callbackBaseUrl();
	return t === void 0 || n === void 0 ? void 0 : {
		callbackBaseUrl: n,
		deliver: t.deliver
	};
}
function isRetriedStep() {
	return (stepAttempt() ?? 1) > 1;
}
function stepAttempt() {
	for (let e of hosts().routes) {
		let t = e.stepAttempt?.();
		if (t !== void 0) return t;
	}
	return hosts().durable?.stepAttempt();
}
async function deliverToHostedHook(e, t) {
	for (let n of hosts().routes) {
		let r = await n.deliver(e, t);
		if (r === `delivered`) return !0;
		if (r === `gone`) throw new HookNotFoundError(e);
	}
	return !1;
}
function signInDelivery(e) {
	return (t, n) => e({ signIn: t }, n);
}
async function resumeRoutedHook(e, t) {
	await deliverToHostedHook(e, t) || await durableHostFor(e).deliver({ hook: e }, t);
}
async function resumeRoutedSessionInbox(e, t) {
	let n = sessionInboxHookToken(logicalSessionToken(e));
	await deliverToHostedHook(n, t) || await durableHostFor(n).deliver({ session: e }, t);
}
function hostedRunEnded(e) {
	for (let t of hosts().routes) {
		let n = t.runEnded(e);
		if (n !== void 0) return n;
	}
}
function isRunning(e) {
	return e === `pending` || e === `running`;
}
async function routedRunEnded(e) {
	let t = hostedRunEnded(e);
	if (t !== void 0) return t;
	let n = hosts().durable;
	return n === void 0 || await durableRunEnded(n, e);
}
async function durableRunEnded(e, t) {
	try {
		return !isRunning(await e.runStatus(t));
	} catch (e) {
		if (isRunNotFound(e)) return !1;
		if (isRunTargetGone(e)) return !0;
		throw e;
	}
}
async function routedRunLive(e) {
	let t = hostedRunEnded(e);
	if (t !== void 0) return !t;
	try {
		return isRunning(await durableHostFor(e).runStatus(e));
	} catch (e) {
		return !isRunTargetGone(e);
	}
}
async function cancelRoutedRun(e, t) {
	for (let n of hosts().routes) {
		let r = n.cancelRun(e, t);
		if (r !== void 0) return r;
	}
	return await durableHostFor(e).cancelRun(e, t), !0;
}
function sessionLineStore(e) {
	let t = hosts().streams.get(e);
	if (t !== void 0) return t;
	let { durable: n } = hosts();
	if (n === void 0) throw Object.assign(Error(`No host in this realm holds session "${e}".`), { name: `WorkflowRunNotFoundError` });
	return n.lineStore;
}
export { activeSessionRuntime, cancelRoutedRun, deliverToHostedHook, durableRunEnded, installDurableHost, installedDurableHost, installedInProcessRuntime, installedSubscriptionOwners, isRetriedStep, readInProcessRemoteBinding, readInProcessRun, registerDefaultSessionRuntimeFactory, resumeRoutedHook, resumeRoutedSessionInbox, routedRunEnded, routedRunLive, sessionLineStore, sessionSignInCallbacks, signInDelivery };
