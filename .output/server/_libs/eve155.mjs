import { At, Bn, Cn, Ct, Dn, Et, Fn, Gt, K, L, Ln, On, Ot, Pt, Tn, U, Vn, Wt, Xt, _n, bn, en, hn, jn, jt, kn, me, mn, nn, pn, qt, un, vn, vt, wn, yn, zn } from "./eve90.mjs";
import { $i, Ai as Ai$1, Bi as Bi$1, Ci as Ci$1, Di as Di$1, Ei as Ei$1, Ft, Gi as Gi$1, Gi$1 as Gi, Hi, Ii as Ii$1, Jt, Ki, Li as Li$1, Mi as Mi$1, Mt, Nt, Pi as Pi$1, Ri as Ri$1, Ti as Ti$1, Tr, Vi, Wt as Wt$1, Xi, Xt as Xt$1, Zt, a as a$1, aa, bi as bi$1, ca, di as di$1, dn, ea, fa, fi as fi$1, gr, jt as jt$1, la, ln, mn as mn$1, na, on, on$1, pi as pi$1, pn as pn$1, r as r$1, ra, rn, sa, sn as sn$1, sn$1 as sn, ui as ui$1, un as un$1, vi as vi$1, wi as wi$1, xi as xi$1, xr, yi as yi$1, zt } from "./eve95.mjs";
import { $i as $i$1, $l, $r as $r$1, Ad, Ar, Br, Bt$1 as Bt, Ci as Ci$2, Cn as Cn$1, Cr, Dr, Ed, Er, Fa, Fe, Fr, Ft$1, Gi as Gi$2, Gn, Gr, Hr, Ir, J$1 as J, Ji, Jr as Jr$1, Ki as Ki$1, Kn, Kr, Ln as Ln$1, Lr, Mr, Nn, Nr, Od, Or, Pa, Pd, Pr, Qi, Qr as Qr$1, Qt, Rr, Sa, Se, Si as Si$1, Sr, St, Tr as Tr$1, Ua, Ur, Vr, Wl, Wn, Wr, X, Xa, Xr as Xr$1, Ya, Yr as Yr$1, Z, Zr as Zr$1, _a, _e, _n as _n$1, _r, bn as bn$1, br, bt, di as di$2, dt, e, ea as ea$1, ei as ei$1, eu, g, ga, gn, gr as gr$1, hr, hu, ii as ii$1, il, ja, jd, jr, ka, kd, kr, ma, mr, ni as ni$1, nl, or, pa, pu, qi, qr, ri as ri$1, rl, s$1, sr, td, ti as ti$1, tl, va, vn as vn$1, vr, w, wi as wi$2, wr, xe, xn, xr as xr$1, xt, ya, yn as yn$1, yr, za, zr } from "./eve88.mjs";
import { i as i$1, n as n$1, p as p$1, r as r$2, t } from "./eve35.mjs";
import { F, G, H, O, P, R, V, W, de, ie, ne, p as p$2, re, se, x } from "./eve34.mjs";
import { types } from "node:util";
import Q from "node:assert/strict";
const WORKFLOW_SHIM_SYMBOL = Symbol.for(`eve.in-process-workflow-shim`);
function getInProcessWorkflowShim() {
	return globalThis[WORKFLOW_SHIM_SYMBOL];
}
function activeInProcessWorkflowShim() {
	let e = getInProcessWorkflowShim();
	return e?.hasHost() ? e : void 0;
}
const n = /^[A-Za-z0-9_-]{43}$/;
function r() {
	let e = /* @__PURE__ */ new Uint8Array(32);
	globalThis.crypto.getRandomValues(e);
	let t = ``;
	for (let n of e) t += String.fromCharCode(n);
	return btoa(t).replace(/\+/g, `-`).replace(/\//g, `_`).replace(/=+$/, ``);
}
function i(e) {
	return typeof e == `string` && n.test(e);
}
function a() {
	return e(`@workflow/utils//queueAuthKey`, 1, () => ({ key: r() })).key;
}
function o(e, t = a()) {
	if (typeof e != `string` || typeof t != `string` || e.length !== t.length) return !1;
	let n = 0;
	for (let r = 0; r < t.length; r++) n |= e.charCodeAt(r) ^ t.charCodeAt(r);
	return n === 0;
}
const s = () => e(`@workflow/utils//queueAuthKeySources`, 1, () => ({ sources: /* @__PURE__ */ new Map() }));
function c(e, t) {
	let { sources: n } = s();
	t ? n.set(e, t) : n.delete(e);
}
async function l(e) {
	let { sources: t } = s();
	if (t.size === 0) return o(e);
	for (let n of t.values()) if (o(e, n.current())) return !0;
	let n = await Promise.all([...t.values()].map((e) => e.reload()));
	return i(e) && n.some((t) => o(e, t));
}
function f(e) {
	return e.status === 401 && e.headers.get(`x-workflow-auth-refused`) === `1`;
}
function p(e = 6e4) {
	let t = -1 / 0, n = 0;
	return (r) => {
		let i = Date.now();
		if (i - t < e) {
			n++;
			return;
		}
		t = i;
		let a = n + 1;
		n = 0, r(a);
	};
}
const Jr = `WORKFLOW_QUEUE_AUTH`;
function Yr(e) {
	return e.queueAuthMode === `loopback`;
}
function Xr() {
	return process.env[Jr]?.trim().toLowerCase() === `off`;
}
function Zr(e) {
	return Yr(e) ? !Xr() || At() : !1;
}
const Qr = () => e(`@workflow/core//queueAuthSettingLogs`, 1, () => ({
	off: p(),
	refusedOff: p(),
	unrecognized: p()
}));
const $r = () => e(`@workflow/core//queueAuthRefusalLog`, 1, () => ({ limit: p() }));
const ei = () => e(`@workflow/core//undeclaredQueueAuthModeWarning`, 1, () => ({ limit: p() }));
function ti() {
	ei().limit((e) => {
		Xa.warn(`This World declares no queueAuthMode, so the runtime does not authenticate deliveries to the flow route (POST /.well-known/workflow/v1/flow): a request from outside the app can start runs, fail a running one, or re-trigger its steps. Protect that route at the network edge. Declaring a queueAuthMode becomes required in Workflow SDK v6.`, { routesSinceLastLog: e });
	});
}
function ni(e) {
	if (e.queueAuthMode === void 0) {
		ti();
		return;
	}
	if (!Yr(e)) return;
	let t = process.env[Jr], n = Qr();
	if (Xr()) {
		if (At()) {
			n.refusedOff((e) => Xa.error(`${Jr}=off is refused because dynamic workflows are enabled (WORKFLOW_EXPERIMENTAL_DYNAMIC_WORKFLOWS). Queue deliveries are still authenticated: a delivery that does not carry the app’s queue key is refused with a 401.`, { routesSinceLastLog: e }));
			return;
		}
		n.off((e) => Xa.warn(`QUEUE DELIVERY AUTHENTICATION IS OFF (${Jr}=off). The workflow queue routes accept unauthenticated requests: anyone who can reach this server can start runs, fail a running one, or re-trigger its steps. Only use this for local development or on a trusted network.`, { routesSinceLastLog: e }));
	} else t !== void 0 && t.trim() !== `` && t.trim().toLowerCase() !== `on` && n.unrecognized((e) => Xa.warn(`Unrecognized ${Jr} value "${t}"; expected "on" or "off". Queue deliveries stay authenticated.`, { routesSinceLastLog: e }));
}
async function ri(e, t) {
	if (!Zr(e)) return;
	let n = t.headers.get("x-workflow-auth");
	if (!await l(n)) return {
		reason: n ? `wrong-key` : `no-key`,
		response: Response.json({
			error: `Unauthorized queue delivery`,
			code: "QUEUE_AUTH_REFUSED"
		}, {
			status: 401,
			headers: { ["x-workflow-auth-refused"]: `1` }
		})
	};
}
function ii() {
	return () => $r().limit((e) => {
		Xa.warn(`Refused a queue delivery with a 401: it did not carry the app’s current queue key. No run was touched. Right after the app, the CLI or a script starts, this is expected: it wrote a new key, and the sender reloads it and retries on its own. If refusals persist, the sender cannot get the app’s key (another data directory, user or release); only then, and on a trusted network only, set ${Jr}=off on this app.`, { refusedSinceLastLog: e });
	});
}
function ai() {
	let e = process.env.WORKFLOW_OPTIMISTIC_INLINE_START;
	return e === void 0 || e === `` ? !1 : e === `1` || e.toLowerCase() === `true`;
}
function oi() {
	return s$1(`WORKFLOW_INLINE_OWNERSHIP_LEASE_SECONDS`, 860, {
		integer: !0,
		min: 1,
		max: 900
	});
}
function si() {
	return s$1(`WORKFLOW_PRECONDITION_MAX_INPROCESS_RESTARTS`, 3, { integer: !0 });
}
function ci() {
	return s$1(`WORKFLOW_PRECONDITION_MAX_REINVOCATIONS`, 5, { integer: !0 });
}
function li() {
	return s$1(`WORKFLOW_PRECONDITION_REINVOKE_DELAY_SECONDS`, 2, { integer: !0 });
}
function ui() {
	let e = Ct();
	return e === 0 ? 3 : e;
}
const di = (e) => `eventData` in e && e.eventData && `ownerMessageId` in e.eventData && typeof e.eventData.ownerMessageId == `string` ? e.eventData.ownerMessageId : void 0;
function fi(e, t, n) {
	if (!e) return 0;
	let r = 0, i = /* @__PURE__ */ new Map();
	for (let n of e) {
		if (n.eventType !== `step_started` || n.correlationId !== t) continue;
		let e = di(n);
		e === void 0 ? r++ : i.set(e, (i.get(e) ?? 0) + 1);
	}
	if (n === void 0) {
		let e = r;
		for (let t of i.values()) e += t;
		return e;
	}
	if (n.type === `ownedBy`) return i.get(n.messageId) ?? 0;
	let a = 0;
	for (let e of i.values()) e > a && (a = e);
	return r + a;
}
var pi = class {
	#e = /* @__PURE__ */ new Map();
	#t = /* @__PURE__ */ new Set();
	get ids() {
		return this.#t;
	}
	get size() {
		return this.#e.size;
	}
	get running() {
		let e = 0;
		for (let t of this.#e.values()) t.outcome || e++;
		return e;
	}
	track(e, t, n) {
		let r = {
			step: e,
			done: t.then((e) => {
				r.outcome = {
					status: `fulfilled`,
					value: e
				};
			}, (e) => {
				r.outcome = {
					status: `rejected`,
					reason: e
				};
			}),
			startSettled: Promise.race([n, t]).then(() => {}, () => {})
		};
		this.#e.set(e.correlationId, r), this.#t.add(e.correlationId);
	}
	async settle(e) {
		return this.#e.size === 0 ? {
			early: !1,
			settled: []
		} : (await Promise.race([...this.#e.values()].map((e) => e.done)), this.#n(e) && (await Promise.all([...this.#e.values()].map((e) => e.startSettled)), this.#n(e)) ? {
			early: !0,
			settled: this.#r((e) => !!e.outcome)
		} : {
			early: !1,
			settled: await this.settleAll()
		});
	}
	async settleAll() {
		return await Promise.all([...this.#e.values()].map((e) => e.done)), this.#r(() => !0);
	}
	#n(e) {
		let t = 0;
		for (let n of this.#e.values()) if (n.outcome) {
			if (!e(n.outcome)) return !1;
			t++;
		}
		return t > 0 && t < this.#e.size;
	}
	#r(e) {
		let t = [];
		for (let [n, r] of this.#e) e(r) && r.outcome && (t.push({
			step: r.step,
			outcome: r.outcome
		}), this.#e.delete(n), this.#t.delete(n));
		return t;
	}
};
function mi(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Map();
	for (let r of e) switch (r.eventType) {
		case `hook_created`:
			t.add(r.correlationId);
			break;
		case `hook_disposed`:
			t.delete(r.correlationId);
			break;
		case `wait_created`:
			n.set(r.correlationId, hi(r.eventData?.resumeAt));
			break;
		case `wait_completed`: n.delete(r.correlationId);
	}
	let r;
	for (let e of n.values()) (r === void 0 || e < r) && (r = e);
	return {
		openHook: t.size > 0,
		openWait: n.size > 0,
		earliestOpenWaitResumeAtMs: r
	};
}
function hi(e) {
	let t;
	if (e instanceof Date) t = e.getTime();
	else if (typeof e == `number`) t = e;
	else if (typeof e == `string`) t = new Date(e).getTime();
	else return -1 / 0;
	return Number.isFinite(t) ? t : -1 / 0;
}
function gi(e, t) {
	return e.earliestOpenWaitResumeAtMs !== void 0 && e.earliestOpenWaitResumeAtMs <= t;
}
function _i(e, t) {
	if (t && e.events && e.cursor !== void 0) return {
		events: e.events,
		cursor: e.cursor,
		hasMore: e.hasMore ?? !1
	};
}
async function vi(e) {
	let { world: t$2, workflowRunId: n, workflowName: r, workflowStartedAt: i, stepId: a, stepName: o } = e, s = !!process.env.VERCEL_URL, c = (e.runSpecVersion ?? 0) >= 5, l = e.replayRecoveryReporter ?? Ri$1.inert(), u = async (e, r) => l.withEventCreate(pn(r), (r) => t$2.events.create(n, e, r)), d = {
		computeInstanceId: on(),
		...e.requestId ? { requestId: e.requestId } : {}
	}, f = `step.execute ${Se(o)}`;
	return ka(f, {}, async (l) => {
		if (l?.setAttributes({
			...Pr(o),
			...gn(r),
			...vn$1(n),
			...Fr(a)
		}), Q(!(e.lazyStepInput !== void 0 && e.preclaimedStart), `executeStep: lazyStepInput and preclaimedStart are mutually exclusive`), e.preclaimedStart && e.preclaimedStart.owned === !1) return Xa.debug(`Pre-claimed step start lost, skipping`, {
			stepName: o,
			stepId: a,
			workflowRunId: n
		}), l?.setAttributes({
			...Gr(!0),
			...Kr(`running`)
		}), { type: `skipped` };
		let f = Vn(t$2, n), p = p$1(o);
		if (!p || typeof p != `function`) {
			let t = `Step "${o}" is not registered in the current deployment. This usually indicates a build or bundling issue that caused the step to not be included in the deployment.`;
			if (Xa.error(`Step function not registered, failing step`, {
				workflowRunId: n,
				stepName: o,
				stepId: a
			}), e.lazyStepInput !== void 0) try {
				e.runReadyBarrier && await e.runReadyBarrier.catch(() => {}), await u({
					eventType: `step_started`,
					specVersion: 8,
					correlationId: a,
					eventData: {
						stepName: o,
						workflowName: r,
						input: e.lazyStepInput,
						...e.ownerMessageId === void 0 ? {} : { ownerMessageId: e.ownerMessageId }
					}
				}, d);
			} catch (e) {
				if (F.is(e)) return { type: `skipped` };
				if (R.is(e)) return { type: `gone` };
				throw e;
			}
			try {
				await u({
					eventType: `step_failed`,
					specVersion: 8,
					correlationId: a,
					eventData: {
						stepName: o,
						error: await Ad(new W(t), n, await f(), [], globalThis, c)
					}
				});
			} catch (e) {
				if (F.is(e)) return { type: `skipped` };
				throw e;
			}
			return l?.setAttributes({
				...Lr(`failed`),
				...Zr$1(!0)
			}), { type: `failed` };
		}
		let m = p.maxRetries ?? 3;
		if (l?.setAttributes({ ...Rr(m) }), e.authoritativeAttempt !== void 0 && e.authoritativeAttempt > m + 1) {
			let t$1 = m, r = `Step "${o}" exceeded max retries (${t$1} ${t(`retry`, `retries`, t$1)})`;
			Ya.error(`Step exceeded max retries`, {
				workflowRunId: n,
				stepName: o,
				stepId: a,
				attempt: e.authoritativeAttempt,
				maxRetries: m
			});
			try {
				await u({
					eventType: `step_failed`,
					specVersion: 8,
					correlationId: a,
					eventData: {
						stepName: o,
						error: await Ad(new W(r), n, await f(), [], globalThis, c)
					}
				});
			} catch (e) {
				if (F.is(e)) return Xa.info(`Tried failing step for exceeded retries, but step has already finished.`, {
					workflowRunId: n,
					stepId: a,
					stepName: o,
					message: e instanceof Error ? e.message : String(e)
				}), { type: `skipped` };
				if (R.is(e)) return { type: `gone` };
				throw e;
			}
			return l?.setAttributes({
				...Lr(`failed`),
				...Qr$1(!0)
			}), { type: `failed` };
		}
		let h = (e) => {
			if (H.is(e)) {
				let t = Math.max(1, typeof e.retryAfter == `number` ? e.retryAfter : 1);
				return Xa.info(`Throttled on step_started, deferring`, { retryAfterSeconds: t }), {
					type: `throttled`,
					timeoutSeconds: t
				};
			}
			if (R.is(e)) return Xa.info(`Workflow run "${n}" has already completed, skipping step "${a}": ${e.message}`), { type: `gone` };
			if (F.is(e)) return Xa.debug(`Step in terminal state, skipping`, {
				stepName: o,
				stepId: a,
				workflowRunId: n,
				error: e instanceof Error ? e.message : String(e)
			}), l?.setAttributes({
				...Gr(!0),
				...Kr(`completed`)
			}), { type: `skipped` };
			if (V.is(e)) {
				let t = Math.max(1, e.retryAfter ?? 1);
				return Xa.debug(`Step retryAfter timestamp not yet reached`, {
					stepName: o,
					stepId: a,
					timeoutSeconds: t
				}), {
					type: `retry`,
					timeoutSeconds: t
				};
			}
		}, g = e.preclaimedStart === void 0 && e.lazyStepInput !== void 0 && e.suppressOptimisticStart !== !0 && (ai() || e.forceOptimisticStart === !0 && !Et());
		e.preclaimedStart ? l?.setAttributes(Wr(`batch_preclaimed`)) : e.lazyStepInput !== void 0 && l?.setAttributes(Wr(g ? `optimistic` : `awaited`));
		let _, v = d, y, b, x, C = async () => {
			if (!x) return;
			let e = await x;
			if (e.ok) return;
			let t = h(e.err);
			if (!t) throw e.err;
			return t;
		};
		if (e.preclaimedStart?.owned) _ = e.preclaimedStart.step, y = e.preclaimedStart.batchPostSentAtMs, b = e.preclaimedStart.claimCompletedAtMs, e.onStartSettled?.();
		else if (g) {
			x = (e.runReadyBarrier ?? Promise.resolve()).then(() => (y = Date.now(), u({
				eventType: `step_started`,
				specVersion: 8,
				correlationId: a,
				eventData: {
					stepName: o,
					workflowName: r,
					input: e.lazyStepInput,
					...e.ownerMessageId === void 0 ? {} : { ownerMessageId: e.ownerMessageId }
				}
			}, v))).then(() => ({ ok: !0 }), (e) => ({
				ok: !1,
				err: e
			})), e.onStartSettled && x.then(e.onStartSettled);
			let t = /* @__PURE__ */ new Date();
			_ = {
				runId: n,
				stepId: a,
				stepName: o,
				status: `running`,
				input: e.lazyStepInput,
				attempt: 1,
				startedAt: t,
				createdAt: t,
				updatedAt: t
			};
		} else try {
			let t = e.ownerMessageId === void 0 ? {} : { ownerMessageId: e.ownerMessageId };
			e.runReadyBarrier && await e.runReadyBarrier.catch(() => {}), y = Date.now();
			let i = await u({
				eventType: `step_started`,
				specVersion: 8,
				correlationId: a,
				eventData: e.lazyStepInput === void 0 ? {
					stepName: o,
					...t
				} : {
					stepName: o,
					workflowName: r,
					input: e.lazyStepInput,
					...t
				}
			}, v);
			if (b = Date.now(), e.onStartSettled?.(), !i.step) throw new O(`step_started for step "${a}" of run "${n}" returned no step entity`);
			_ = i.step;
		} catch (t) {
			e.onStartSettled?.();
			let n = h(t);
			if (n) return n;
			throw t;
		}
		Xa.debug(`Step execution details`, {
			stepName: o,
			stepId: _.stepId,
			status: _.status,
			attempt: _.attempt
		}), l?.setAttributes({ ...Lr(_.status) });
		let w;
		if (_.attempt > m + 1 && _.error) {
			let e = _.attempt - 1, t$3 = `Step "${o}" exceeded max retries (${e} ${t(`retry`, `retries`, e)})`;
			Ya.error(`Step exceeded max retries`, {
				workflowRunId: n,
				stepName: o,
				retryCount: e
			});
			let r = new W(t$3);
			if (_.error != null) try {
				r.cause = await jd(_.error, n, await f());
			} catch {}
			try {
				await u({
					eventType: `step_failed`,
					specVersion: 8,
					correlationId: a,
					eventData: {
						stepName: o,
						error: await Ad(r, n, await f(), [], globalThis, c)
					}
				});
			} catch (e) {
				if (F.is(e)) return Xa.info(`Tried failing step, but step has already finished.`, {
					workflowRunId: n,
					stepId: a,
					stepName: o,
					message: e.message
				}), { type: `skipped` };
				throw e;
			}
			return l?.setAttributes({
				...Lr(`failed`),
				...Qr$1(!0)
			}), { type: `failed` };
		}
		let T = [], E = [], D = [], O$1 = !0, k, A = () => {
			if (!k || k.rsfs !== void 0) return;
			let t = e.latencyTracking?.rsfsAnchorMs;
			t !== void 0 && y !== void 0 && (k.rsfs = Math.max(0, y - t), l && l.setAttributes({ ...Vr(k.rsfs) }));
		};
		try {
			let u = _.attempt;
			if (!_.startedAt) throw new O(`Step "${a}" has no "startedAt" timestamp`);
			let d = _.startedAt, h = e.encryptionKey ?? await f(), v = e.stateContext ?? tl(_.input), x = await ka(`step.hydrate`, {}, async (t) => {
				let r = Date.now(), i = await Od(_.input, n, h, E, globalThis, {}, e.workflowDeploymentId, D, g ? e.runReadyBarrier : void 0, v);
				v = tl(i) ?? v;
				let a = Date.now() - r;
				return t?.setAttributes({
					...nl(v),
					...qr(i.args.length),
					...Qi(a)
				}), i;
			});
			if (ra(x)) {
				let { message: e, hint: t } = Z(`step arguments`, void 0);
				throw new se(e, { hint: t });
			}
			let S = x.args, j = x.thisVal ?? null, M = a$1(s ? `https://${process.env.VERCEL_URL}` : `http://localhost:${await xr() ?? 3e3}`), ee, N = !1, P = Date.now();
			k = Ki({
				tracking: e.latencyTracking,
				stepCodeStartedAtMs: P,
				attempt: u,
				lazyStepStart: e.lazyStepInput !== void 0,
				optimisticStart: g,
				preclaimedStart: e.preclaimedStart !== void 0,
				stepStartPostSentAtMs: y
			}), k && l?.setAttributes({
				...k.ttfs === void 0 ? {} : zr(k.ttfs),
				...k.stso === void 0 ? {} : Br(k.stso),
				...k.rsfs === void 0 ? {} : Vr(k.rsfs),
				...k.finalSchedulingReplay === void 0 ? {} : Hr(k.finalSchedulingReplay),
				...Ur(k.optimizations ?? [])
			});
			let te = () => {
				let t = e.resumeTracking;
				if (!t || t.reported) return;
				let n = pn$1({
					tracking: t,
					attempt: u,
					stepClaimStartedAtMs: y,
					stepClaimCompletedAtMs: b,
					stepCodeStartedAtMs: Date.now()
				});
				n && (t.reported = !0, l?.setAttributes(n));
			}, ne = `ok`, F = performance.now();
			try {
				w = await ka(`step.execute`, {}, async () => await $l.run({
					stepMetadata: {
						stepName: o,
						stepId: a,
						stepStartedAt: /* @__PURE__ */ new Date(+d),
						attempt: u,
						maxAttempts: m + 1
					},
					workflowMetadata: {
						workflowName: r,
						workflowRunId: n,
						workflowStartedAt: /* @__PURE__ */ new Date(+i),
						url: M,
						features: { encryption: !!h }
					},
					workflowDeploymentId: e.workflowDeploymentId,
					rootRunId: e.rootRunId,
					ops: E,
					preCompletionOps: T,
					streamStates: D,
					closureVars: x.closureVars,
					encryptionKey: h,
					runReadyBarrier: g ? e.runReadyBarrier?.then(() => {}, () => {}) : void 0,
					runSpecVersion: e.runSpecVersion
				}, () => (te(), t$2.telemetry?.recordStepExecution?.(a), p.apply(j, S))));
			} catch (e) {
				ne = `error`, ee = e, N = !0;
			} finally {
				Pa(performance.now() - F, ne);
			}
			let re = Date.now() - P;
			if (td(...S, j, x.closureVars), N) throw await ea(D).catch((e) => {
				Xa.warn(`Failed to drain released streams after step error`, {
					workflowRunId: n,
					stepId: a,
					error: e instanceof Error ? e.message : String(e)
				});
			}), ee;
			if (l?.setAttributes({ ...$i$1(re) }), w = await ka(`step.dehydrate`, {}, async (t) => {
				let r = Date.now(), i = rl(v), a = await kd(w, n, h, E, globalThis, !1, !1, c, g ? e.runReadyBarrier : void 0, E, !0, v), o = Date.now() - r;
				return t?.setAttributes({
					...il(v, i),
					...ea$1(o),
					...Jr$1(typeof a)
				}), a;
			}), E.length > 0) {
				let e = Promise.all(E);
				K(e, (e) => {
					Xa.warn(`Background flush of step stream ops failed`, {
						workflowRunId: n,
						stepId: a,
						error: e instanceof Error ? e.message : String(e)
					});
				}), O$1 = !1;
				let t = Promise.race([e.then(() => {
					O$1 = !0;
				}, (e) => {
					if ($i(e)) O$1 = !0;
					else throw e;
				}), new Promise((e) => setTimeout(e, 500))]);
				t.catch(() => {}), await ea(D), await t;
			}
			if (g) {
				let e = await C();
				if (e) return e;
				A();
			}
			T.length > 0 && await Promise.all(T).catch(() => {});
		} catch (e) {
			if (Xt$1(e), Wl.is(e)) throw e;
			if (g) {
				let e = await C();
				if (e) return e;
				A();
			}
			T.length > 0 && await Promise.all(T).catch(() => {});
			let t$5 = zt(e), r = await Zt(t$5), i = r.stack || Nt(t$5) || ``, s = `unwrapped` in r ? zt(r.unwrapped) : t$5, d = {
				...Wt$1(s),
				stack: i
			}, p = async (e, t) => {
				let r = await f();
				return Jt(e, t, (e) => Ad(e, n, r, [], globalThis, c), (e) => Ya.warn(`Step error could not be serialized, recording it as plain errors`, {
					workflowRunId: n,
					stepName: o,
					message: Mt(e)
				}));
			};
			s instanceof Error && l?.recordException?.(s);
			let h = W.is(s);
			if (l?.setAttributes({
				...Yr$1(jt$1(s)),
				...Xr$1(r.message),
				...Ji(jt$1(s)),
				...ma(h ? `fatal` : G.is(s) ? `retryable` : `transient`),
				...pa(!h)
			}), R.is(e)) return Ya.info(`Workflow run already completed, skipping step`, {
				workflowRunId: n,
				stepId: a,
				message: e.message
			}), { type: `gone` };
			if (h) {
				Ya.error(`Encountered FatalError while executing step, bubbling up to parent workflow`, {
					workflowRunId: n,
					stepName: o,
					errorStack: i
				}), types.isNativeError(s) && i && mn$1(s, i);
				try {
					await u({
						eventType: `step_failed`,
						specVersion: 8,
						correlationId: a,
						eventData: {
							stepName: o,
							error: await p(s, d),
							...k
						}
					}, { afterStepBody: !0 });
				} catch (e) {
					if (F.is(e)) return Xa.info(`Tried failing step, but step has already finished.`, {
						workflowRunId: n,
						stepId: a,
						stepName: o,
						message: e.message
					}), { type: `skipped` };
					throw e;
				}
				return l?.setAttributes({
					...Lr(`failed`),
					...Zr$1(!0)
				}), { type: `failed` };
			}
			let v = _.attempt;
			if (l?.setAttributes({
				...Ir(v),
				...Rr(m)
			}), v >= m + 1) {
				let e = _.attempt - 1;
				Ya.error(`Max retries reached, bubbling error to parent workflow`, {
					workflowRunId: n,
					stepName: o,
					attempt: _.attempt,
					retryCount: e,
					errorStack: i
				});
				let t$4 = `Step "${o}" failed after ${m} ${t(`retry`, `retries`, m)}: ${r.message}`, c = new W(t$4);
				c.cause = s, i && (c.stack = i);
				try {
					await u({
						eventType: `step_failed`,
						specVersion: 8,
						correlationId: a,
						eventData: {
							stepName: o,
							error: await p(c, {
								name: c.name,
								message: t$4,
								stack: i
							}),
							...k
						}
					}, { afterStepBody: !0 });
				} catch (e) {
					if (F.is(e)) return Xa.info(`Tried failing step, but step has already finished.`, {
						workflowRunId: n,
						stepId: a,
						stepName: o,
						message: e.message
					}), { type: `skipped` };
					throw e;
				}
				return l?.setAttributes({
					...Lr(`failed`),
					...Qr$1(!0)
				}), { type: `failed` };
			}
			G.is(s) ? Ya.info(`Encountered RetryableError, step will be retried`, {
				workflowRunId: n,
				stepName: o,
				attempt: v,
				message: s.message
			}) : Ya.info(`Encountered Error, step will be retried`, {
				workflowRunId: n,
				stepName: o,
				attempt: v,
				errorStack: i
			}), types.isNativeError(s) && i && mn$1(s, i);
			try {
				await u({
					eventType: `step_retrying`,
					specVersion: 8,
					correlationId: a,
					eventData: {
						stepName: o,
						error: await p(s, d),
						...G.is(s) && { retryAfter: s.retryAfter }
					}
				});
			} catch (e) {
				if (F.is(e)) return Xa.info(`Tried retrying step, but step has already finished.`, {
					workflowRunId: n,
					stepId: a,
					stepName: o,
					message: e.message
				}), { type: `skipped` };
				throw e;
			}
			let y = Math.max(1, G.is(s) ? Math.ceil((+s.retryAfter.getTime() - Date.now()) / 1e3) : 1);
			return l?.setAttributes({
				...$r$1(y),
				...ei$1(!0)
			}), {
				type: `retry`,
				timeoutSeconds: y
			};
		}
		let j;
		try {
			j = await u({
				eventType: `step_completed`,
				specVersion: 8,
				correlationId: a,
				eventData: {
					stepName: o,
					workflowName: r,
					result: w,
					...k
				}
			}, e.inlineDeltaSinceCursor === void 0 ? void 0 : { sinceCursor: e.inlineDeltaSinceCursor });
		} catch (e) {
			if (F.is(e)) return Xa.info(`Tried completing step, but step has already finished.`, {
				workflowRunId: n,
				stepId: a,
				stepName: o,
				message: e.message
			}), { type: `skipped` };
			if (R.is(e)) return Ya.info(`Workflow run already completed, skipping step`, {
				workflowRunId: n,
				stepId: a,
				message: e.message
			}), { type: `gone` };
			throw e;
		}
		let M = _i(j, e.inlineDeltaSinceCursor !== void 0);
		return l?.setAttributes({
			...Lr(`completed`),
			...Jr$1(typeof w)
		}), E.length > 0 && Ya.debug(`Step has pending ops`, {
			workflowRunId: n,
			stepName: o,
			opsCount: E.length
		}), {
			type: `completed`,
			hasPendingOps: !O$1,
			inlineDelta: M
		};
	});
}
function yi(e) {
	return e.hasCreatedEvent === !0 && e.ownerMessageId !== void 0 && e.sawRetrying !== !0;
}
function bi(e, t) {
	if (e.lastStartedAt === void 0) return 0;
	let n = oi(), r = e.lastStartedAt + n * 1e3 - t;
	return Math.min(n, Math.max(0, Math.ceil(r / 1e3)));
}
function xi(e) {
	return `${e.correlationId}:backstop:${e.lastStartedAt}`;
}
function Si(e, t, n) {
	let r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set();
	for (let t of e) if (t.correlationId !== void 0) {
		if (t.eventType === `step_started`) {
			let e = `eventData` in t && t.eventData && `ownerMessageId` in t.eventData && typeof t.eventData.ownerMessageId == `string` ? t.eventData.ownerMessageId : void 0;
			r.set(t.correlationId, e);
		} else t.eventType === `step_retrying` && i.add(t.correlationId);
	}
	for (let e of t) if (e !== void 0 && !i.has(e) && r.get(e) === n) return !0;
	return !1;
}
function Ci(e, t, n, r = {}) {
	return aa(e, t, n, async (e) => e?.settled.type === `retry` && r.carryFoldedRetry && e.state.publishedAfter && !e.state.carried ? (e.state.carried = !0, await e.state.publishedAfter, e.settled) : { type: `skipped` }, r.logLevel, (e) => e.type === `skipped`, {
		publishedAfter: r.retryPublishedUnderDispatchKeyAfter,
		carried: !1
	});
}
async function wi({ suspension: e, world: n, run: i, span: a, requestId: o, eventLog: s, terminalDrain: c, runReadyBarrier: l, replayRecoveryReporter: u, stepDispatch: f, ownerMessageId: p, allowDeferredBatchWork: m, forceClaimVictimWakes: h, inFlightStepCorrelationIds: g }) {
	let y = i.runId, x$2 = L(n, y, s?.events, { alreadyWoken: h }), S = async () => {
		if (l) try {
			await l;
		} catch {}
	}, C = u ?? Ri$1.inert(), w = (e, t) => C.withEventCreate(t, (t) => n.events.create(y, e, t)), T = 0, E = 0, O = !1, k = async (e, t) => {
		if (E++, !s) return w(e, t);
		let n = s, r = await w(e, {
			...t,
			...wn(n.events)
		});
		if (typeof t?.sinceCursor == `string`) return n.cursor === t.sinceCursor && r.events !== void 0 && r.hasMore !== !0 && (_n(n.events, r.events), n.cursor = r.cursor ?? n.cursor, O = !0), r;
		let i = vn(n.events, r);
		return T += i.added, i.truncated ? Xa.debug(`Dropped a truncated skipped-slot report`, {
			workflowRunId: y,
			eventType: e.eventType,
			eventId: r.event?.eventId,
			offered: i.offered
		}) : i.added > 0 && Xa.debug(`Suspension write skipped occupied slots`, {
			workflowRunId: y,
			eventType: e.eventType,
			eventId: r.event?.eventId,
			reported: i.added
		}), r;
	}, A = e.items.filter((e) => e.type === `step` && !g?.has(e.correlationId)), j = e.items.filter((e) => e.type === `hook` && !(c && e.isSystem && !e.hasCreatedEvent && !e.abortRequested)), M = e.items.filter((e) => e.type === `wait`), ee = e.items.filter((e) => e.type === `attribute`), N = j.filter((e) => !e.hasCreatedEvent), P = /* @__PURE__ */ new Map();
	for (let e of j) (!e.hasCreatedEvent || e.disposed) && P.set(e.token, (P.get(e.token) ?? 0) + 1);
	let te = A.some((e) => !e.hasCreatedEvent) || M.some((e) => !e.hasCreatedEvent) || ee.length > 0 || j.some((e) => e.disposed || e.abortRequested), ne = s ? (i.specVersion ?? 0) < 6 ? `unsupported_spec` : te ? `other_suspension_writes` : N.some((e) => e.force || P.get(e.token) !== 1) ? `dependent_hooks` : void 0 : `no_event_log`, re = ne ? [] : N, I = re.length > 1 && s ? yn(s.events) : void 0, L$1 = new Set(I === void 0 ? [] : re.map((e) => e.correlationId)), R$1 = /* @__PURE__ */ new Map(), ie = async (e, t) => {
		E++;
		let n = await w(e, {
			...t,
			resolveData: `all`
		});
		return e.correlationId && R$1.set(e.correlationId, n), n;
	}, ae = await la({
		suspension: e,
		world: n,
		run: i,
		runId: y,
		requestId: o,
		allHookItems: j,
		hooksNeedingCreation: N,
		eventLog: s,
		forceClaimVictimWakes: h,
		createGuarded: k,
		hookCreateEvent: (e) => L$1.has(e.correlationId) ? ie : void 0,
		eventSpecVersion: 8,
		beforeWrites: S,
		terminalDrain: c
	}), { encryptionKey: oe, compression: se$1, dehydrateInput: ce, blockers: ue, hookConflictCorrelationIds: de, awaitedHookCorrelationIds: fe, hookOp: pe } = ae, z = 0, he = new Set(A.filter((e) => !e.hasCreatedEvent).map((e) => e.correlationId)), V = /* @__PURE__ */ new Set(), ge = /* @__PURE__ */ new Set(), _e = async (t, n) => {
		Xa.warn(`Step arguments failed to serialize; failing the step so the workflow can observe the error`, {
			workflowRunId: y,
			correlationId: t.correlationId,
			stepName: t.stepName,
			error: n.message
		}), await S();
		let r = await Ed(na(), y, oe, e.globalThis, !1, se$1);
		try {
			await k({
				eventType: `step_created`,
				specVersion: 8,
				correlationId: t.correlationId,
				eventData: {
					stepName: t.stepName,
					workflowName: i.workflowName,
					input: r
				}
			}, { requestId: o });
		} catch (e) {
			if (F.is(e)) Xa.info(`Step already exists, continuing`, {
				workflowRunId: y,
				correlationId: t.correlationId,
				message: e.message
			});
			else if (R.is(e)) return;
			else throw e;
		}
		try {
			await k({
				eventType: `step_failed`,
				specVersion: 8,
				correlationId: t.correlationId,
				eventData: {
					stepName: t.stepName,
					error: await Ad(n, y, oe, [], e.globalThis, se$1)
				}
			}, { requestId: o });
		} catch (e) {
			if (F.is(e) || R.is(e)) Xa.info(`Tried failing step, but step or run has already finished.`, {
				workflowRunId: y,
				correlationId: t.correlationId,
				message: e.message
			});
			else throw e;
		}
		ge.add(t.correlationId), H.delete(t.correlationId);
	}, ve = N.some((e) => e.hasConflictAwaiter === !0), ye = A.filter((e) => he.has(e.correlationId)), be = Math.max(0, ui() - (g?.size ?? 0)), H = new Set(ye.slice(0, be).map((e) => e.correlationId)), U = Math.min(ye.length, ui()) - H.size, xe = /* @__PURE__ */ new Map(), W$1 = [];
	pe && W$1.push(pe);
	let Se = /* @__PURE__ */ new Set(), Ce = typeof n.events.createBatch == `function` && (i.specVersion ?? 0) >= 6 && ee.length === 0, G = [], we = [], Te = Ce && p !== void 0 && !ve && (H.size >= 2 || H.size === 1 && N.length > 0), De = /* @__PURE__ */ new Map(), Oe, q = () => (Oe ??= f?.getTraceCarrier() ?? Promise.resolve({}), Oe), ke = 0;
	for (let e of A) if (he.has(e.correlationId)) {
		let t = Te && H.has(e.correlationId), n = ke;
		ke += t ? 2 : 1;
		let r = (async () => {
			let r;
			try {
				r = await ce({
					args: e.args,
					closureVars: e.closureVars,
					thisVal: e.thisVal
				}, {
					source: `step_input`,
					correlationId: e.correlationId
				});
			} catch (t) {
				if (!se.is(t) || !f) throw t;
				await _e(e, t);
				return;
			}
			if (H.has(e.correlationId)) {
				xe.set(e.correlationId, {
					correlationId: e.correlationId,
					stepName: e.stepName,
					dehydratedInput: r
				}), t && (G.push({
					order: n,
					kind: `inline-created`,
					correlationId: e.correlationId,
					event: {
						eventType: `step_created`,
						specVersion: 8,
						correlationId: e.correlationId,
						eventData: {
							stepName: e.stepName,
							workflowName: i.workflowName,
							input: r
						}
					}
				}), G.push({
					order: n + 1,
					kind: `inline-started`,
					correlationId: e.correlationId,
					event: {
						eventType: `step_started`,
						specVersion: 8,
						correlationId: e.correlationId,
						eventData: {
							stepName: e.stepName,
							...p === void 0 ? {} : { ownerMessageId: p }
						}
					}
				}));
				return;
			}
			let a = {
				eventType: `step_created`,
				specVersion: 8,
				correlationId: e.correlationId,
				eventData: {
					stepName: e.stepName,
					workflowName: i.workflowName,
					input: r
				}
			};
			if (Ce) G.push({
				order: n,
				kind: `step`,
				correlationId: e.correlationId,
				stepName: e.stepName,
				event: a
			});
			else try {
				await S(), await k(a, { requestId: o }), V.add(e.correlationId);
			} catch (t) {
				if (F.is(t)) Xa.info(`Step already exists, continuing`, {
					workflowRunId: y,
					correlationId: e.correlationId,
					message: t.message
				});
				else throw t;
			}
		})();
		W$1.push(r), Ce && we.push(r.catch(() => {}));
	}
	for (let e of M) if (!e.hasCreatedEvent) {
		let t = {
			eventType: `wait_created`,
			specVersion: 8,
			correlationId: e.correlationId,
			eventData: { resumeAt: e.resumeAt }
		};
		if (Ce) {
			G.push({
				order: ke++,
				kind: `wait`,
				correlationId: e.correlationId,
				event: t
			});
			continue;
		}
		W$1.push((async () => {
			try {
				await S(), await k(t, { requestId: o });
			} catch (t) {
				if (F.is(t)) Xa.info(`Wait already exists, continuing`, {
					workflowRunId: y,
					correlationId: e.correlationId,
					message: t.message
				});
				else throw t;
			}
		})());
	}
	let Ae;
	Ce && W$1.push((async () => {
		if (await Promise.all(we), G.length === 0) return;
		let e = [...G].sort((e, t) => e.order - t.order);
		await S();
		let a = async (e) => {
			try {
				await k(e.event, { requestId: o }), e.kind === `step` && V.add(e.correlationId);
			} catch (t) {
				if (F.is(t)) Xa.info(e.kind === `step` ? `Step already exists, continuing` : `Wait already exists, continuing`, {
					workflowRunId: y,
					correlationId: e.correlationId,
					message: t.message
				});
				else throw t;
			}
		};
		if (e.length === 1) {
			await a(e[0]);
			return;
		}
		let c = s ? (yn(s.events) ?? 0) + 1 : void 0, l = (e) => {
			let t = [], n = [];
			for (let r = 0; r < e.length; r++) {
				let i = e[r], a = e[r + 1], o = i.kind === `inline-created` && a?.kind === `inline-started` && a.correlationId === i.correlationId, s = o ? 2 : 1;
				n.length > 0 && n.length + s > 16 && (t.push(n), n = []), n.push(i), o && (n.push(a), r++);
			}
			return n.length > 0 && t.push(n), t;
		}, u = (e) => e.kind === `inline-created` || e.kind === `inline-started`, d = l(e.filter((e) => u(e))), p = e.filter((e) => !u(e)), h = p.length === 1 ? [p] : l(p), g = p.length === 1 ? h[0] : void 0, v = [...d, ...h], b = f !== void 0;
		if (b) for (let t of e) t.kind === `step` && Se.add(t.correlationId);
		let x$1 = 0, C, w = async (e) => {
			let t = Date.now();
			E++;
			let { results: r } = await n.events.createBatch(y, e.map((e) => ({
				event: e.event,
				...e.kind === `inline-started` ? { computeInstanceId: on() } : {}
			})), { requestId: o }), i = Date.now();
			for (let [n, a] of r.entries()) {
				let r = e[n];
				if (a.error === void 0) {
					if (r.kind === `step`) V.add(r.correlationId);
					else if (r.kind === `inline-started`) {
						let e = xe.get(r.correlationId);
						if (e === void 0) throw new x(`no dehydrated input for pre-claimed step ${r.correlationId}`, { status: 500 });
						let n = /* @__PURE__ */ new Date(), o = a.step?.startedAt ? {
							...a.step,
							startedAt: a.step.startedAt
						} : {
							runId: y,
							stepId: r.correlationId,
							stepName: e.stepName,
							status: `running`,
							attempt: 1,
							createdAt: n,
							updatedAt: n,
							startedAt: n
						};
						De.set(r.correlationId, {
							owned: !0,
							step: {
								...o,
								input: e.dehydratedInput
							},
							batchPostSentAtMs: t,
							claimCompletedAtMs: i
						});
					}
				} else if (a.status === 409) {
					if (r.kind === `inline-created` || r.kind === `inline-started`) {
						De.set(r.correlationId, { owned: !1 }), Xa.info(`Inline step pre-claim lost, continuing`, {
							workflowRunId: y,
							correlationId: r.correlationId,
							message: a.message
						});
						continue;
					}
					Xa.info(r.kind === `step` ? `Step already exists, continuing` : `Wait already exists, continuing`, {
						workflowRunId: y,
						correlationId: r.correlationId,
						message: a.message
					});
				} else throw new x(`batched ${r.event.eventType} for ${r.correlationId} failed: ${a.error}: ${a.message}`, { status: a.status });
			}
			let a = yn(r.flatMap((e) => e.error === void 0 && e.event ? [e.event] : []));
			x$1 += r.filter((e) => e.error === void 0).length, a !== void 0 && (C === void 0 || a > C) && (C = a);
		}, T = async (e) => {
			if (!b) return;
			let a = e.filter((e) => e.kind === `step`);
			if (a.length === 0) return;
			let o = await q();
			await Ln(n, f.queueName, a.map((e) => ({
				message: {
					runId: y,
					stepId: e.correlationId,
					stepName: e.stepName,
					traceCarrier: o,
					requestedAt: /* @__PURE__ */ new Date(),
					runContext: kn(i)
				},
				opts: { idempotencyKey: jn(e.correlationId, e.stepName) }
			})));
		}, O = v.map((e) => e === g ? a(e[0]) : w(e)), A = v.map(async (e, t) => {
			await O[t], await T(e);
		}), j = (async () => {
			let e = await Promise.allSettled([...O, ...A]);
			if (c !== void 0 && C !== void 0) {
				let e = C - c + 1 - x$1;
				e > 0 && Xa.debug(`Batched fan-out committed above snapshot`, {
					workflowRunId: y,
					expectedFirstSlot: c,
					maxCommittedSlot: C,
					committedCount: x$1,
					interleaved: e
				});
			}
			let t = e.find((e) => e.status === `rejected`);
			if (t) throw t.reason;
		})(), M = v.flatMap((e, t) => e.some((e) => e.kind === `inline-started`) ? [O[t]] : []);
		if (m) {
			if (j.catch(() => {}), Ae = j, M.length > 0) try {
				await Promise.all(M);
			} catch (e) {
				throw await j.catch(() => {}), e;
			}
		} else await j;
	})());
	for (let e of ee) W$1.push((async () => {
		try {
			await S(), await k({
				eventType: `attr_set`,
				specVersion: 8,
				correlationId: e.correlationId,
				eventData: {
					changes: e.changes,
					writer: { type: `workflow` },
					...e.allowReservedAttributes ? { allowReservedAttributes: !0 } : {}
				}
			}, { requestId: o });
		} catch (t) {
			if (F.is(t)) Xa.info(`Workflow attribute event already exists, continuing`, {
				workflowRunId: y,
				correlationId: e.correlationId,
				message: t.message
			});
			else if (sa(t)) {
				let e = new W(`setAttributes failed World validation: ${t instanceof Error ? t.message : String(t)}`);
				throw e.cause = t, e;
			} else throw t;
		}
	})());
	let je = Promise.allSettled(W$1.filter((e) => e !== pe)).then(() => Date.now());
	try {
		await ca(W$1);
	} finally {
		await x$2;
	}
	let Me = () => {
		if (ne) return ne;
		if (!s || I === void 0) return `missing_frontier`;
		if (R$1.size !== L$1.size) return `missing_response`;
		if (E !== R$1.size) return `other_suspension_writes`;
		if (yn(s.events) !== I) return `prefix_changed`;
		if (bn(s.events) !== void 0) return `prefix_gap`;
		let e = [];
		for (let t of re) {
			let n = R$1.get(t.correlationId), r = n.event;
			if (!r) return `missing_event`;
			if (n.hasMore === !0) return `incomplete_response`;
			if (r.runId !== y || r.correlationId !== t.correlationId || r.eventType !== `hook_created` && r.eventType !== `hook_conflict` || r.eventData.token !== t.token) return `event_mismatch`;
			if (r.eventType === `hook_created` && (r.eventData.metadata !== void 0 && !(r.eventData.metadata instanceof Uint8Array) || t.metadata !== void 0 && r.eventData.metadata === void 0)) return `unresolved_metadata`;
			let i = X(r.eventId);
			if (i === null) return `non_slot_event`;
			e.push({
				event: r,
				slot: i,
				cursor: n.eventCursor
			});
		}
		if (e.sort((e, t) => e.slot - t.slot), !e.every(({ slot: e }, t) => e === I + t + 1)) return `nonconsecutive_slots`;
		let t = e.at(-1);
		if (!t?.cursor) return `missing_event_cursor`;
		s.events.push(...e.map(({ event: e }) => e)), s.cursor = t.cursor;
	}, Ne = !1;
	if (N.length > 1) {
		let e = Me();
		Ne = e === void 0, a?.setAttributes({
			"workflow.concurrent_hooks.count": N.length,
			"workflow.concurrent_hooks.carried_forward": Ne,
			"workflow.concurrent_hooks.fallback_reason": e ?? `none`
		}), Xa.debug(`Reconciled concurrent hook registrations`, {
			workflowRunId: y,
			hookCount: N.length,
			carriedForward: Ne,
			...e ? { fallbackReason: e } : {}
		});
	}
	let Pe = ae.hookGroupsWindow();
	if (Pe?.endMs !== void 0) {
		let e = Math.max(Pe.startMs, await je);
		z += Math.max(0, Pe.endMs - e);
	}
	let Fe = [];
	for (let e of H) {
		let t = xe.get(e);
		t && Fe.push(t);
	}
	let J = Date.now(), Y;
	for (let e of M) {
		let t = e.resumeAt.getTime(), n = Math.max(1e3, t - J), r = Math.ceil(n / 1e3);
		(!Y || r < Y.seconds) && (Y = {
			seconds: r,
			correlationId: e.correlationId,
			resumeAtMs: t
		});
	}
	return a?.setAttributes({
		...yn$1(`workflow_suspended`),
		..._r(A.length),
		...vr(N.length),
		...yr(M.length),
		...ge.size > 0 ? br(ge.size) : {}
	}), {
		pendingSteps: A,
		createdStepCorrelationIds: V,
		failedStepCorrelationIds: ge,
		queuedStepCorrelationIds: Se,
		inlineSlotsHeldBack: U,
		lazyInlineSteps: Fe,
		inlineClaims: De,
		deferredBatchWork: Ae,
		waitTimeout: de.length > 0 ? void 0 : Y,
		hasHookConflict: de.length > 0,
		hookConflictCorrelationIds: de,
		hasAwaitedHookCreation: fe.length > 0,
		awaitedHookCorrelationIds: fe,
		eventLogCarriedForward: O && E === 1 || Ne,
		hasAttributeEvents: ee.length > 0,
		hasHookEvents: N.length > 0,
		hookCreationMs: z,
		serializationBlockerCount: ue.count,
		serializationBlockers: ue.sample,
		reportedEventCount: T
	};
}
function Ti(e, t, n) {
	return async (r, i) => {
		await wi({
			suspension: r,
			world: e,
			run: i,
			runReadyBarrier: t,
			terminalDrain: !0,
			inFlightStepCorrelationIds: n
		});
	};
}
function Ei(e, t) {
	let n = 0;
	for (let r of e) t.has(r) || n++;
	return n;
}
function $(e) {
	return e.cursor === null ? { type: `loadAll` } : {
		type: `loadAfter`,
		events: e.events,
		cursor: e.cursor
	};
}
function Di(e) {
	return e.flatMap(({ step: e, outcome: t }) => t.status === `fulfilled` && t.value.type === `retry` ? [{
		step: e,
		delaySeconds: t.value.timeoutSeconds
	}] : []);
}
function Oi(e) {
	let t = e.filter((e) => e.status === `rejected`);
	return t.find((e) => de.is(e.reason)) ?? t[0];
}
function ki(e) {
	if (e.status !== `fulfilled`) return !1;
	let t = e.value;
	return t.type === `completed` && !t.hasPendingOps || t.type === `failed` || t.type === `skipped`;
}
var Ai = class {
	#e = /* @__PURE__ */ new Map();
	track(e) {
		this.#e.get(e)?.();
		let { promise: t, resolve: n } = n$1();
		return this.#e.set(e, n), t;
	}
	published(e) {
		for (let t of e) this.#e.get(t)?.(), this.#e.delete(t);
	}
	releaseAll() {
		for (let e of this.#e.values()) e();
		this.#e.clear();
	}
};
async function ji(e) {
	let t = new pi(), n = new Ai();
	try {
		return await Mi(e, t, n);
	} finally {
		try {
			await t.settleAll();
		} finally {
			n.releaseAll();
		}
	}
}
async function Mi(e, t, i) {
	let { workflowCode: a, namespace: o, metadata: c, activity: l, world: u, span: f, runLogger: p, workflowName: g$1, requestId: _, nextTraceCarrier: y, replayBudget: b, prefetchedRun: x, runSpecVersion: S } = e, { resumeTracking: C } = e, { runId: w$1, stepId: E, stepName: O$2, replayDivergence: P$1, preconditionReinvocations: F$1, deploymentMismatchRetryCount: re$1, runInput: I, hookInput: L, runContext: R$2, hookResumeTiming: ie$1, waitContinuation: se } = e.message, ce = Date.now(), ue = await wi$1(u, ce), pe = ce + ue + Pt(), me = !1, B = {
		inert: 0,
		observedHook: 0,
		unknownHook: 0,
		abortSignal: 0,
		systemHook: 0,
		externalStep: 0,
		waitDue: 0
	}, V = 0, ve = /* @__PURE__ */ new Set(), ye = P$1 ? new Ri$1(P$1.count, P$1.eventIds ?? [P$1.eventId]) : Ri$1.inert(), be, H, U = await ja((e) => {
		if (e && !Gi(e) && !Mi$1(e.executionContext)) return H !== e.workflowName && (H = e.workflowName, be = ui$1(a, e.workflowName), be.catch(() => {})), be;
	}), W$2 = r$2(() => {
		let e = Bn(u, w$1);
		return e.catch(() => {}), e;
	}), G, Te = (e) => {
		if (e && !Gi(e)) return G ||= new pu(W$2.value), G;
	}, Ee = (e) => {
		e.eventType === `run_created` && (Te(e.eventData), U(e.eventData)), G?.prepareEvent(e);
	}, Oe = async (e, t) => {
		let n = Me(e, t), r = {
			...Ae(),
			resolveData: "skip-step-inputs",
			...t
		}, i = await ye.withEventCreate(n === void 0 ? r : {
			...r,
			sinceCursor: n
		}, (t) => u.events.create(w$1, e, t));
		return n !== void 0 && Ne(n, i), i;
	}, q = (e, t) => ka(`workflow.replay.load`, async (n) => {
		let r = 0;
		n?.setAttributes({
			...vn$1(w$1),
			...Ln$1(e)
		});
		try {
			let e = await t((e) => {
				r++, Ee(e);
			});
			return r = e.events?.length ?? r, e;
		} finally {
			n?.setAttributes(xn(r));
		}
	}), Ae = () => J.type === `loadAll` ? {} : wn(J.events), Me = (e, t) => {
		if (!(Ue || J.type !== `ready` || t?.sinceCursor !== void 0 || t?.preloadEvents === !0 || Fe(e.eventType))) return J.cursor ?? void 0;
	}, Ne = (e, t) => {
		J.type === `ready` && J.cursor === e && t.events !== void 0 && t.hasMore !== !0 && hn(J, {
			events: t.events,
			cursor: t.cursor
		});
	}, J = { type: `loadAll` }, Y, Ie, Le = -1, Re, ze, Ve = 0, He, Ue = Ot() && I !== void 0 && Bi$1(I) && c.attempt === 1 && E === void 0 && !P$1;
	f?.setAttributes(Kn(Ue));
	let We, Ge = async () => {
		if (We) try {
			await We;
		} catch {}
	}, Je = async (e) => {
		let t = Ti$1(e);
		return t ? (await Ei$1({
			world: u,
			workflowRun: Y,
			runId: w$1,
			workflowName: g$1,
			requestId: _,
			err: e,
			errorCode: t,
			logMessage: `Fatal runtime error during workflow setup`
		}), !0) : !1;
	}, Ye = /* @__PURE__ */ new Set(), Xe = (e) => {
		Ye.size > 0 && Xa.error(`Invariant violation: acking the workflow message while owned inline steps are still executing — crash recovery for these steps is broken`, {
			workflowRunId: w$1,
			ackPath: e,
			stepIds: [...Ye]
		});
	}, Ze = async (e) => {
		if (e.length === 0) return;
		let t = Y;
		Q(t, `Inline steps ran before the run was loaded`);
		let n = await y();
		await Promise.all(e.map(({ step: e, delaySeconds: i }) => Fn(u, Xt(g$1, o), {
			runId: w$1,
			stepId: e.correlationId,
			stepName: e.stepName,
			traceCarrier: n,
			requestedAt: /* @__PURE__ */ new Date(),
			runContext: kn(t)
		}, {
			delaySeconds: i,
			idempotencyKey: jn(e.correlationId, e.stepName)
		}))), i.published(e.map(({ step: e }) => e.correlationId));
	}, et = async () => ({
		runId: w$1,
		traceCarrier: await y(),
		requestedAt: /* @__PURE__ */ new Date(),
		runSpecVersion: S
	}), tt = async (e, n) => {
		let r = await t.settleAll();
		await Ze(Di(r));
		let i = e;
		for (let { outcome: e } of r) e.status === `fulfilled` && e.value.type === `throttled` && (i = Math.max(i, e.value.timeoutSeconds));
		if (Xe(`reinvoke`), !Ue) return { timeoutSeconds: i };
		await Fn(u, Xt(g$1, o), {
			...await et(),
			...n
		}, i > 0 ? { delaySeconds: i } : void 0);
	}, rt = 0, it = null, at = (e) => {
		let t = it;
		if (!t) return;
		it = null;
		let n = new Set(e.map((e) => e.eventId)), r = Ei(n, t.ids), i = Ei(t.ids, n), a = i > 0 ? `shrank` : r > 0 ? `grew` : `unchanged`;
		Xa.warn(`Restarted replay reloaded its event log after a stale-snapshot rejection`, {
			workflowRunId: w$1,
			outcome: a,
			added: r,
			dropped: i,
			eventsBefore: t.ids.size,
			eventsAfter: n.size,
			preconditionRestarts: t.restart,
			reason: t.reason,
			source: t.source,
			loopIteration: V
		});
	}, ot = (e, t, { allowDelta: n = !0 } = {}) => {
		if (rt >= si()) return !1;
		rt++, X = null;
		let r = n && rt === 1 ? Tn(t, w$1) : null, i = r !== null && J.type !== `loadAll`;
		return it = J.type === `loadAll` ? null : {
			ids: new Set(J.events.map((e) => e.eventId)),
			restart: rt,
			reason: e,
			source: i ? `inline-delta` : `full-reload`
		}, r && J.type !== `loadAll` ? (hn(J, r), J = {
			...J,
			type: `ready`
		}) : (J = { type: `loadAll` }, G?.resetScan()), Xa.warn(`Event creation rejected as stale; restarting replay in-process`, {
			workflowRunId: w$1,
			reason: e,
			loopIteration: V,
			preconditionRestarts: rt,
			source: i ? `inline-delta` : `full-reload`
		}), f?.setAttributes({ "workflow.precondition_restarts": rt }), !0;
	}, st = async (e, t) => {
		let n = (F$1 ?? 0) + 1, r = ci();
		return n > r ? {
			reinvoked: !1,
			error: new O(`Event creation was rejected as stale after ${r} re-invocations of ${si()} in-process replay restarts each: this run cannot observe its own event log completely enough to make progress. Last rejection (${e}): ${t instanceof Error ? t.message : String(t)}`, { cause: t })
		} : (Xa.warn(`Event creation rejected as stale after in-process restarts; re-invoking run for a fresh replay`, {
			workflowRunId: w$1,
			reason: e,
			loopIteration: V,
			preconditionReinvocations: n,
			maxReinvocations: r
		}), f?.setAttributes({ "workflow.precondition_reinvocations": n }), {
			reinvoked: !0,
			result: await tt(li(), { preconditionReinvocations: n })
		});
	}, ct = async (e, t, n) => {
		let { outcome: r, spanAttributes: i } = await Ai$1({
			world: u,
			run: e,
			workflowName: g$1,
			requestId: _,
			retryCount: re$1,
			beforeStop: n,
			isDeploymentUnavailableError: u.isDeploymentUnavailableError,
			reenqueue: async ({ deploymentId: e, specVersion: n, deploymentMismatchRetryCount: r, delaySeconds: i }) => {
				await Fn(u, Xt(g$1, o), {
					...await t(),
					deploymentMismatchRetryCount: r
				}, {
					deploymentId: e,
					specVersion: n ?? S,
					delaySeconds: i
				});
			}
		});
		return i && f?.setAttributes(i), r;
	};
	if (E && O$2) try {
		let e, t;
		if (f?.setAttributes(wi$2(R$2 ? `run_context` : `runs_get`)), R$2) t = R$2;
		else {
			let n = x ?? await u.runs.get(w$1, { resolveData: `none` });
			if (n.status !== `running`) {
				Xa.debug(`Run already finished, skipping background step`, {
					workflowRunId: w$1,
					status: n.status
				});
				return;
			}
			e = n, t = {
				deploymentId: n.deploymentId,
				specVersion: n.specVersion ?? 0,
				...n.startedAt ? { startedAt: +n.startedAt } : {},
				rootRunId: On(n.attributes, w$1)
			};
		}
		if (await ct({
			runId: w$1,
			deploymentId: t.deploymentId,
			specVersion: t.specVersion
		}, async () => ({
			...await et(),
			stepId: E,
			stepName: O$2,
			...R$2 ? { runContext: R$2 } : {},
			...ie$1 ? { hookResumeTiming: ie$1 } : {}
		})) !== `continue`) return;
		let n = t.startedAt ?? Date.now(), r = c.attempt, i = p$1(O$2)?.maxRetries ?? 3;
		c.attempt > i + 1 && (r = fi((await mn(w$1)).events, E, { type: `totalAttempts` }) + 1);
		let a = C;
		C = void 0, b.pause();
		let s;
		try {
			s = await Ci(w$1, E, () => vi({
				world: u,
				workflowRunId: w$1,
				workflowDeploymentId: t.deploymentId,
				workflowName: g$1,
				workflowStartedAt: n,
				rootRunId: t.rootRunId ?? w$1,
				requestId: _,
				stepId: E,
				stepName: O$2,
				runSpecVersion: t.specVersion,
				authoritativeAttempt: r,
				...a ? { resumeTracking: a } : {}
			}), { carryFoldedRetry: !0 });
		} finally {
			b.resume();
		}
		if (s.type === `retry` || s.type === `throttled`) return { timeoutSeconds: s.timeoutSeconds };
		if (u.capabilities?.invoke && s.type !== `gone` || s.type === `completed` && s.hasPendingOps) {
			await Fn(u, Xt(g$1, o), {
				runId: w$1,
				traceCarrier: await y(),
				requestedAt: /* @__PURE__ */ new Date(),
				runSpecVersion: S
			});
			return;
		}
		if (s.type === `completed` || s.type === `failed` || s.type === `skipped`) {
			let t = await mn(w$1);
			J = $(t);
			let r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
			for (let e of t.events) e.eventType === `step_created` || e.eventType === `step_started` ? r.add(e.correlationId) : (e.eventType === `step_completed` || e.eventType === `step_failed`) && i.add(e.correlationId);
			let a = /* @__PURE__ */ new Set();
			for (let e of r) i.has(e) || a.add(e);
			if (a.size > 0) {
				if (Si(t.events, a, c.messageId)) Xa.debug(`Background step done; falling through to recover an inline step owned by this message`, { workflowRunId: w$1 });
				else {
					Xa.debug(`Background step done but other steps pending, returning`, { workflowRunId: w$1 });
					return;
				}
			}
			Xa.debug(`All parallel steps done, replaying inline after background step`, { workflowRunId: w$1 });
			let o = e ?? x ?? await u.runs.get(w$1, { resolveData: `none` });
			if (dt(o.status)) {
				Xa.debug(`Run already finished, skipping inline replay after background step`, {
					workflowRunId: w$1,
					status: o.status
				});
				return;
			}
			U(o);
			let s = t.events.find((e) => e.eventType === `run_created`), l;
			if (s) l = s.eventData.input;
			else {
				if (!Ft$1(o.specVersion)) throw new O(`Workflow run "${w$1}" has no "run_created" event`);
				let e = await u.runs.get(w$1, { resolveData: `all` });
				if (e.status !== `running`) return;
				l = e.input;
			}
			Y = {
				...o,
				input: l,
				status: `running`,
				output: void 0,
				error: void 0,
				completedAt: void 0
			}, Le = n;
		} else return;
	} catch (e) {
		let t = Ti$1(e);
		if (!t) throw e;
		await Ei$1({
			world: u,
			workflowRun: Y,
			runId: w$1,
			workflowName: g$1,
			requestId: _,
			err: e,
			errorCode: t,
			logMessage: `Fatal error while preparing background workflow step`
		});
		return;
	}
	if (!Y && L?.deploymentId !== void 0 && u.capabilities?.deploymentAffinity === !0) {
		let e = L.deploymentId, t;
		try {
			t = await u.getDeploymentId();
		} catch {
			t = void 0;
		}
		if (t !== void 0 && t !== e && await ct(await u.runs.get(w$1, { resolveData: `none` }), async () => ({
			...await et(),
			hookInput: L,
			...ie$1 ? { hookResumeTiming: ie$1 } : {}
		}), Ge) !== `continue`) return;
	}
	let lt = !1;
	if (!Y && L && L.resumeId !== void 0 && L.payloadDigest !== void 0) {
		let t = L, n;
		try {
			n = new Date(g(t.resumeId));
		} catch {
			n = void 0;
		}
		try {
			f?.addEvent(`workflow.hook_received.create.start`, { "workflow.hook_received.preload_events": !0 });
			let r = await q(`hook_preload`, (e) => Oe({
				eventType: `hook_received`,
				specVersion: 8,
				correlationId: t.hookId,
				eventData: {
					token: t.token,
					payload: t.payload
				}
			}, {
				requestId: _,
				occurredAt: n,
				resumeId: t.resumeId,
				resumePayloadDigest: t.payloadDigest,
				preloadEvents: !0,
				replayEventObserver: e
			}));
			if (lt = !0, r.run !== void 0 && r.run.startedAt !== void 0 && r.event !== void 0 && r.events !== void 0 && r.events.length > 0 && r.cursor != null && r.hasMore === !1 && typeof r.maxEvents == `number` && r.events.some((e) => e.eventType === `run_created`) && r.events.some((e) => e.eventType === `run_started`) && r.events.some((e) => e.eventType === `hook_received` && e.resumeId === t.resumeId) && r.run?.startedAt && r.events) {
				let t = r.events.find((e) => e.runId === w$1 && (e.eventType === `run_completed` || e.eventType === `run_failed` || e.eventType === `run_cancelled`));
				if (t) {
					f?.setAttributes({
						...yn$1(t.eventType === `run_completed` ? `completed` : t.eventType === `run_failed` ? `failed` : `cancelled`),
						...Ci$2(`hook_received_stream`)
					}), Xa.info(`Run already finished during lazy hook setup, skipping`, {
						workflowRunId: w$1,
						eventType: t.eventType
					});
					return;
				}
				if (await vi$1({
					world: u,
					message: e.message,
					metadata: c,
					run: r.run,
					singleOrchestrator: !1
				})) return;
				Y = r.run, U(Y), Ie = xi$1(r.maxEvents), ze = Date.now(), C && (C.setupSource = `hook_preload`), J = {
					type: `ready`,
					events: r.events,
					cursor: r.cursor
				}, Le = +r.run.startedAt, f?.setAttributes({
					...yn$1(r.run.status),
					...bn$1(Le),
					...Ci$2(`hook_received_stream`)
				});
			} else f?.setAttributes(Ci$2(`hook_received_fallback`));
		} catch (e) {
			if (P.is(e) || R.is(e)) {
				Xa.info(`Run already finished during lazy hook setup, skipping`, {
					workflowRunId: w$1,
					message: e.message
				});
				return;
			}
			if (await Je(e)) return;
			throw e;
		}
	}
	if (!Y) {
		let t = {
			eventType: `run_started`,
			specVersion: I?.specVersion ?? 8,
			...I ? { eventData: {
				input: I.input,
				deploymentId: I.deploymentId,
				workflowName: I.workflowName,
				executionContext: I.executionContext,
				attributes: I.attributes,
				allowReservedAttributes: I.allowReservedAttributes,
				dynamicWorkflowCode: I.dynamicWorkflowCode,
				dynamicWorkflowCodeRef: I.dynamicWorkflowCodeRef,
				encryptionPublicKey: I.encryptionPublicKey,
				startHook: I.startHook
			} } : {}
		};
		if (Ue && I) {
			f?.addEvent(`workflow.run_started.create.start`, { "workflow.run_started.skip_preload": !0 });
			let e = Oe(t, {
				requestId: _,
				skipPreload: !0
			});
			We = e;
			try {
				U(I), Te(I);
			} catch (e) {
				if (await Ge(), !await Je(e)) throw e;
				return;
			}
			e.then((e) => {
				let t = xi$1(e.maxEvents);
				t !== void 0 && (Ie = t);
			}).catch(() => {}), J = {
				type: `ready`,
				events: [],
				cursor: null
			};
			let n = /* @__PURE__ */ new Date();
			Y = {
				runId: w$1,
				status: `running`,
				deploymentId: I.deploymentId,
				workflowName: I.workflowName,
				specVersion: I.specVersion,
				executionContext: I.executionContext,
				input: I.input,
				...I.dynamicWorkflowCode ? { dynamicWorkflowCode: I.dynamicWorkflowCode } : {},
				attributes: I.attributes ?? {},
				startedAt: n,
				createdAt: n,
				updatedAt: n
			}, Le = +n, ze = +n, f?.setAttributes({
				...yn$1(`running`),
				...bn$1(Le)
			});
		} else try {
			f?.addEvent(`workflow.run_started.create.start`, { "workflow.run_started.skip_preload": !1 });
			let n = q(`run_started`, (e) => Oe(t, {
				requestId: _,
				replayEventObserver: e
			}));
			try {
				U(I), Te(I);
			} catch (e) {
				try {
					await n;
				} catch {}
				throw e;
			}
			let r = await n;
			if (Hi(I, r.run, f), await vi$1({
				world: u,
				message: e.message,
				metadata: c,
				run: r.run,
				singleOrchestrator: !1
			})) return;
			if (Y = r.run, Ie = xi$1(r.maxEvents), ze = Date.now(), C && (C.setupSource = `run_started`), r.events?.length) {
				let e = {
					events: [...r.events],
					cursor: r.cursor ?? null
				};
				J = r.hasMore ? $(e) : {
					...e,
					type: `ready`
				};
			}
			if (Le = +r.run.startedAt, f?.setAttributes({
				...yn$1(r.run.status),
				...bn$1(Le)
			}), r.run.status !== `running`) {
				Xa.info(`Workflow already completed or failed, skipping`, {
					workflowRunId: w$1,
					status: r.run.status
				});
				return;
			}
			U(Y);
		} catch (e) {
			if (Vi(e, I, w$1, f)) return;
			if (F.is(e) || R.is(e)) {
				Xa.info(`Run already finished during setup, skipping`, {
					workflowRunId: w$1,
					message: e.message
				});
				return;
			}
			if (!await Je(e)) throw e;
			return;
		}
	}
	if (Q(Y, `Workflow run must be loaded before replay`), C && C.setupSource === void 0 && (C.setupSource = `event_load`), await ct(Y, async () => ({
		...await et(),
		...L ? { hookInput: L } : {},
		...ie$1 ? { hookResumeTiming: ie$1 } : {}
	}), Ge) !== `continue`) return;
	if (L && !lt && !(L.resumeId !== void 0 && J.type !== `loadAll` && J.events.some((e) => e.eventType === `hook_received` && e.resumeId === L.resumeId))) {
		let e;
		try {
			e = L.resumeId === void 0 ? void 0 : new Date(g(L.resumeId));
		} catch {
			e = void 0;
		}
		let t;
		try {
			let n = await u.events.create(w$1, {
				eventType: `hook_received`,
				specVersion: 8,
				correlationId: L.hookId,
				eventData: {
					token: L.token,
					payload: L.payload
				}
			}, {
				requestId: _,
				occurredAt: e,
				resumeId: L.resumeId,
				resumePayloadDigest: L.payloadDigest
			});
			f?.setAttributes(Si$1(!0));
			let r = n.event;
			t = r ? {
				...r,
				eventData: {
					token: L.token,
					payload: L.payload
				}
			} : void 0;
		} catch (e) {
			if (P.is(e) || R.is(e)) return;
			throw e;
		}
		J.type !== `loadAll` && t ? (un(J.events, t), Ee(t)) : J = { type: `loadAll` };
	}
	let ft;
	try {
		ft = await Di$1(a, Y, () => W$2.value, u, Ge);
	} catch (e) {
		if (await Ge(), !await Je(e)) throw e;
		return;
	}
	let pt = ft.code, mt = ft.dynamicWorkflow;
	mt && (f?.setAttributes({
		...Cn$1(!0),
		...Nn(mt.sourceHash)
	}), p.info(`Executing stored dynamic workflow code`, { sourceHash: mt.sourceHash }));
	let ht = mt && !Gi(Y) ? di$1(pt, Y.workflowName) : void 0, X = null, _t = /* @__PURE__ */ new Set(), vt = /* @__PURE__ */ new Set(), bt$1 = async (e, t) => {
		let n = [], r = !1, i;
		for (let a = 0; a < e.length; a++) {
			let o = t[a], s = e[a];
			o.type === `retry` ? n.push({
				step: s,
				delaySeconds: o.timeoutSeconds
			}) : o.type === `throttled` ? i = Math.max(i ?? 0, o.timeoutSeconds) : o.type === `completed` && o.hasPendingOps && (r = !0);
		}
		return i === void 0 ? (await Ze(n), r ? (Xa.debug(`Breaking loop: inline step has pending ops`, {
			workflowRunId: w$1,
			loopIteration: V
		}), await Fn(u, Xt(g$1, o), {
			runId: w$1,
			traceCarrier: await y(),
			requestedAt: /* @__PURE__ */ new Date(),
			runSpecVersion: S
		}), {
			done: !0,
			value: void 0
		}) : n.length > 0 ? {
			done: !0,
			value: void 0
		} : { done: !1 }) : {
			done: !0,
			value: await tt(i)
		};
	}, xt$1 = async () => {
		b.pause();
		let e;
		try {
			e = await t.settleAll();
		} finally {
			b.resume();
		}
		let n = Oi(e.map(({ outcome: e }) => e));
		if (n) {
			if (!de.is(n.reason)) throw n.reason;
			if (await Ze(Di(e)), ot(`inline-claim`, n.reason, { allowDelta: !1 })) return { done: !1 };
			let t = await st(`inline-claim`, n.reason);
			if (t.reinvoked) return {
				done: !0,
				value: t.result
			};
			throw t.error;
		}
		let r = await bt$1(e.map(({ step: e }) => e), e.map(({ outcome: e }) => e.value));
		return !r.done && J.type === `ready` && (J = $(J)), r;
	}, Ct = async (e) => {
		let n = t.running;
		if (t.size === 0) return;
		n > 0 && f?.setAttributes(wr(n));
		let r = (await t.settleAll()).filter(({ outcome: e }) => e.status === `fulfilled` && (e.value.type === `retry` || e.value.type === `throttled`));
		r.length !== 0 && (f?.setAttributes(Tr$1(r.length)), Xa.info(`Inline step settled after ${e}; its remaining attempts will not run`, {
			workflowRunId: w$1,
			stepIds: r.map(({ step: e }) => e.correlationId),
			outcomes: r.map(({ outcome: e }) => e.status === `fulfilled` ? e.value.type : `rejected`)
		}));
	}, wt = 0, Tt = 0;
	for (;;) {
		let e = l?.revision ?? 0;
		if (V++, t.size > 0 && (b.isExhausted() || Date.now() - ce >= ue)) {
			Xa.info(`Handing off the run: waiting for every inline step still running`, {
				workflowRunId: w$1,
				loopIteration: V,
				running: t.running,
				reason: b.isExhausted() ? `replay-budget` : `inline-window`
			});
			let e = await xt$1();
			if (e.done) return e.value;
		}
		if (b.isExhausted()) {
			await ln({
				runId: w$1,
				workflowName: g$1,
				requestId: _,
				attempt: c.attempt,
				limitMs: b.configuredLimitMs,
				slotSnapshot: Ae(),
				runSpecVersion: Y?.specVersion
			});
			return;
		}
		if (Date.now() - ce >= ue) {
			Xa.info(`V2 timeout reached, re-scheduling workflow`, {
				workflowRunId: w$1,
				loopIteration: V,
				elapsedMs: Date.now() - ce
			}), await Fn(u, Xt(g$1, o), {
				runId: w$1,
				traceCarrier: await y(),
				requestedAt: /* @__PURE__ */ new Date(),
				runSpecVersion: S
			});
			return;
		}
		let a = 0, s = !1;
		try {
			if (Gi(Y)) {
				Xa.debug(`Using QuickJS VM engine`, {
					workflowRunId: w$1,
					loopIteration: V
				}), await Ge(), J.type === `loadAfter` && (hn(J, await mn(w$1, J.cursor)), J = {
					...J,
					type: `ready`
				});
				let { runWorkflowWithQuickJS: e } = await import("./_20.mjs"), t = await e({
					workflowCode: pt,
					workflowName: g$1,
					workflowRun: Y,
					preloadedEvents: J.type === `ready` ? J.events : void 0,
					preloadedEventsComplete: J.type === `ready`,
					preloadedCursor: J.type === `ready` ? J.cursor : void 0,
					runInput: I,
					parentSpan: f,
					maxEventsLimit: Ie,
					namespace: o,
					nextTraceCarrier: y,
					waitContinuation: se,
					deliveryAttempt: c.attempt,
					ownerMessageId: c.messageId,
					requestId: _
				});
				return t?.timeoutSeconds === void 0 ? void 0 : await tt(t.timeoutSeconds);
			}
			if (J.type !== `ready`) {
				me = !1;
				let e = await mn(w$1, J.type === `loadAfter` ? J.cursor : void 0);
				J.type === `loadAfter` ? (hn(J, e), J = {
					...J,
					type: `ready`
				}) : J = {
					...e,
					type: `ready`
				};
			}
			if (Q(J.type === `ready`), at(J.events), Ci$1(J.events, w$1)) return;
			let e = Date.now(), r = new Set(J.events.filter((e) => e.eventType === `wait_completed`).map((e) => e.correlationId)), i = J.events.filter((t) => t.eventType === `wait_created` && t.correlationId !== void 0 && !r.has(t.correlationId) && e >= t.eventData.resumeAt.getTime()).map((e) => ({
				eventType: `wait_completed`,
				specVersion: 8,
				correlationId: e.correlationId,
				eventData: { resumeAt: e.eventData.resumeAt }
			}));
			for (let e of i) try {
				let t = await Oe(e, { requestId: _ });
				vn(J.events, t);
			} catch (t) {
				if (F.is(t)) {
					Xa.info(`Wait already completed, skipping`, {
						workflowRunId: w$1,
						correlationId: e.correlationId
					});
					continue;
				}
				throw t;
			}
			Q(J.type === `ready`);
			let l = new Set(J.events.filter((e) => e.eventType === `wait_completed`).map((e) => e.correlationId)), d = i.filter((e) => !l.has(e.correlationId));
			if (d.length > 0) {
				if (me = !1, J.cursor) {
					let e = await mn(w$1, J.cursor), t = new Set(e.events.filter((e) => e.eventType === `wait_completed`).map((e) => e.correlationId));
					d.every((e) => t.has(e.correlationId)) ? hn(J, e) : J = {
						...await mn(w$1),
						type: `ready`
					};
				} else J = {
					...await mn(w$1),
					type: `ready`
				};
			}
			let p = await Cn(w$1, {
				events: J.events,
				cursor: J.cursor
			});
			if (J = {
				...p.log,
				type: `ready`
			}, p.gap !== void 0) throw new ne(`Event log for run ${w$1} has a hole at slot ${p.gap.firstMissingSlot}: ${p.gap.missingCount} of the ${p.gap.maxSlot} slots up to the log's maximum hold no event.`);
			if (Ci$1(J.events, w$1)) return;
			if (Ie !== void 0) {
				let e = J.events.reduce((e, t) => w(t) ? e : e + 1, 0);
				if (e >= Ie) throw new ie(e, Ie);
				Pi$1({
					runId: w$1,
					workflowName: g$1,
					eventCount: e,
					limit: Ie,
					isQuickJS: !1
				});
			}
			Re ??= J.events.every((e) => e.eventType === `run_created` || e.eventType === `run_started` || e.eventType === `attr_set` || w(e)), Xa.debug(`Starting workflow execution`, {
				workflowRunId: w$1,
				loopIteration: V,
				eventCount: J.events.length,
				executionMode: X ? `retained` : `replay`
			}), a = Date.now(), C && (C.replayStartedAtMs ??= a);
			let m = Te(Y);
			Q(m, `Node workflow replay requires payload preparation`);
			let h = m.prewarm(Y, J.events), b = X ? await pi$1(X, J.events) : { type: `replay` };
			if (s = X !== null && b.type !== `replay`, b.type === `replay`) {
				X = null;
				let e = U(Y);
				Q(e || ht, `Node workflow replay requires compiled scripts`), b = await fi$1({
					workflowCode: pt,
					workflowRun: Y,
					events: J.events,
					encryptionKey: await W$2.value,
					replayPayloadCache: m,
					...e ?? ht ? { compiledWorkflowScripts: await (e ?? ht) } : {},
					drainPendingQueue: Ti(u, We, t.ids),
					worldCapabilities: u.capabilities,
					startHook: hu({
						events: J.events,
						workflowRun: Y,
						runInput: I
					})
				});
			}
			if (await h, b.type === `suspended`) throw X = b.session, b.suspension;
			let x = b.output;
			Xa.debug(`Workflow execution completed`, {
				workflowRunId: w$1,
				loopIteration: V,
				replayMs: Date.now() - a,
				executionMode: X ? `retained` : `replay`
			}), ye.activate();
			try {
				await Ge(), await Oe({
					eventType: `run_completed`,
					specVersion: 8,
					eventData: { output: x }
				}, { requestId: _ });
			} catch (e) {
				if (F.is(e) || R.is(e)) {
					Xa.info(`Tried completing workflow run, but run has already finished.`, {
						workflowRunId: w$1,
						message: e.message
					});
					return;
				}
				throw e;
			}
			await on$1(u, Y ?? w$1, g$1), f?.setAttributes({ ...yn$1(`completed`) }), await Ct(`run_completed`);
			return;
		} catch (n) {
			if (i$1.is(n)) {
				ye.activate();
				let d = Date.now(), p = d - a;
				C && n.stepCount > 0 && (C.nextStepEncounteredAtMs ??= d), Xa.debug(`Workflow suspended`, {
					workflowRunId: w$1,
					loopIteration: V,
					replayMs: p,
					steps: n.stepCount,
					hooks: n.hookCount,
					waits: n.waitCount
				});
				let v = eu(n.stepCount, n.hookCount, n.waitCount);
				v && Xa.debug(v);
				let x = Date.now();
				Q(J.type === `ready`, `Workflow suspended before its event log was loaded`);
				let T;
				try {
					T = await wi({
						suspension: n,
						world: u,
						run: Y,
						span: f,
						requestId: _,
						eventLog: J,
						runReadyBarrier: We,
						replayRecoveryReporter: ye,
						forceClaimVictimWakes: ve,
						stepDispatch: {
							queueName: Xt(g$1, o),
							getTraceCarrier: y
						},
						ownerMessageId: c.messageId,
						allowDeferredBatchWork: !0,
						inFlightStepCorrelationIds: t.ids
					}), T.inlineSlotsHeldBack > 0 && (Tt += T.inlineSlotsHeldBack, f?.setAttributes(Er(Tt)));
				} catch (e) {
					if (de.is(e)) {
						if (ot(`suspension-create`, e)) continue;
						let t = await st(`suspension-create`, e);
						if (t.reinvoked) return t.result;
						throw t.error;
					}
					if (!W.is(e)) throw e;
					let t = St(e);
					Xa.error(`Non-retryable error while committing workflow suspension; failing run`, {
						workflowRunId: w$1,
						errorCode: t,
						errorName: e.name,
						errorMessage: e.message
					});
					let n, r;
					try {
						await Ge(), n = await W$2.value, r = await Pd(e, w$1, n, globalThis, (Y?.specVersion ?? 0) >= 5), await Oe({
							eventType: `run_failed`,
							specVersion: 8,
							eventData: {
								error: r,
								errorCode: t
							}
						}, { requestId: _ });
					} catch (e) {
						if (F.is(e) || R.is(e)) {
							Xa.info(`Tried failing workflow run, but run has already finished.`, {
								workflowRunId: w$1,
								message: e.message
							});
							return;
						}
						throw e;
					}
					await sn(u, Y ?? w$1, g$1, r, n, t), f?.setAttributes({
						...yn$1(`failed`),
						...gr$1(t),
						...mr(e.name),
						...hr(e.message),
						...Ji(e.name)
					}), await Ct(`run_failed`);
					return;
				}
				let E = r$2(() => (Q(J.type === `ready`), mi(J.events))), O = X ? yi$1({
					suspension: n,
					serializationBlockerCount: T.serializationBlockerCount,
					hookContinuation: T.hasAwaitedHookCreation || T.hasHookConflict,
					invocationContinuation: l !== void 0
				}) : void 0;
				O?.retain === !1 && (X = null), T.hasAttributeEvents && He === void 0 && (He = Ve), Ve += T.hookCreationMs, Xa.debug(`Suspension handled`, {
					workflowRunId: w$1,
					suspensionMs: Date.now() - x,
					pendingSteps: T.pendingSteps.length,
					timeoutSeconds: T.waitTimeout?.seconds,
					hasHookConflict: T.hasHookConflict,
					hasAwaitedHookCreation: T.hasAwaitedHookCreation,
					hasAttributeEvents: T.hasAttributeEvents,
					...O ? { workflowVmRetention: O.retain ? `retained` : `replay` } : {},
					...O?.retain === !1 ? { workflowVmRetentionReason: O.reason } : {},
					...T.serializationBlockerCount > 0 ? bi$1(T.serializationBlockers, T.serializationBlockerCount) : {}
				});
				let k = (e, t, n) => {
					let r = !X && n?.allowColdReplay === !0;
					if (!X && !r) return !1;
					let i = e.filter((e) => !_t.has(e));
					if (i.length === 0) return !1;
					for (let e of i) _t.add(e);
					let a = !r && T.eventLogCarriedForward && !E.value.openWait;
					return a || (Q(J.type === `ready`), J = $(J)), Xa.debug(`Continuing over a hook write in-process`, {
						workflowRunId: w$1,
						loopIteration: V,
						settles: t,
						hookIds: i,
						carriedForward: T.eventLogCarriedForward,
						readBeforeResume: !a,
						coldReplay: r
					}), f?.setAttributes({ "workflow.hook_write_continuations": _t.size }), !0;
				};
				if (T.hasHookConflict) {
					if (await T.deferredBatchWork, k(T.hookConflictCorrelationIds, `hook_conflict`)) continue;
					if ([...T.inlineClaims.values()].some((e) => e.owned)) {
						J = $(J);
						continue;
					}
					return await tt(0);
				}
				if (T.hasAttributeEvents) {
					J = $(J);
					continue;
				}
				if (T.failedStepCorrelationIds.size > 0) {
					await T.deferredBatchWork, X = null, J = $(J);
					continue;
				}
				let j = T.pendingSteps;
				if (me && T.waitTimeout !== void 0 && j.length === 0 && !T.hasAwaitedHookCreation && E.value.openWait) {
					Xa.debug(`Re-reading the event log before parking on a wait over an inline delta`, {
						workflowRunId: w$1,
						loopIteration: V,
						waitCorrelationId: T.waitTimeout.correlationId
					}), f?.setAttributes({ "workflow.wait_park_reread": !0 }), J = $(J);
					continue;
				}
				let M = T.lazyInlineSteps, ee = new Set(M.map((e) => e.correlationId)), P = await y(), te = [], ne = Date.now(), F$2 = [], re = 0, I = 0;
				for (let e of T.queuedStepCorrelationIds) vt.add(e);
				let L = C !== void 0 && M.length === 0 && !j.some((e) => !ee.has(e.correlationId) && yi(e) && e.ownerMessageId === c.messageId);
				for (let e of j) {
					if (ee.has(e.correlationId) || T.queuedStepCorrelationIds.has(e.correlationId)) continue;
					let t = yi(e);
					if (t && e.ownerMessageId === c.messageId) {
						F$2.push(e);
						continue;
					}
					let n = t ? bi(e, ne) : 0;
					if (n > 0) {
						re++, Xa.debug(`Pending step is inline-owned by a live invocation; ensuring delayed backstop wake instead of immediate requeue`, {
							workflowRunId: w$1,
							stepId: e.correlationId,
							ownerMessageId: e.ownerMessageId,
							backstopDelaySeconds: n
						}), te.push(Fn(u, Xt(g$1, o), {
							runId: w$1,
							traceCarrier: P,
							requestedAt: /* @__PURE__ */ new Date(),
							runSpecVersion: S
						}, {
							delaySeconds: n,
							idempotencyKey: xi(e)
						}));
						continue;
					}
					if (vt.has(e.correlationId) && e.sawRetrying !== !0) {
						I++;
						continue;
					}
					vt.add(e.correlationId);
					let i = L ? dn(C) : void 0;
					i && (L = !1, C = void 0), te.push(Fn(u, Xt(g$1, o), {
						runId: w$1,
						stepId: e.correlationId,
						stepName: e.stepName,
						traceCarrier: P,
						requestedAt: /* @__PURE__ */ new Date(),
						runContext: kn(Y),
						...i ? { hookResumeTiming: i } : {}
					}, { idempotencyKey: jn(e.correlationId, e.stepName) }));
				}
				if (T.waitTimeout) {
					let e = se?.correlationId === T.waitTimeout.correlationId ? se.attempt + 1 : 0;
					te.push(Fn(u, Xt(g$1, o), {
						runId: w$1,
						traceCarrier: P,
						requestedAt: /* @__PURE__ */ new Date(),
						runSpecVersion: S,
						waitContinuation: {
							correlationId: T.waitTimeout.correlationId,
							attempt: e
						}
					}, Xi(T.waitTimeout.seconds, T.waitTimeout.correlationId, Date.now(), e)));
				}
				let R$3 = Promise.all(te);
				R$3.catch(() => {});
				let ie = [...M.map((e) => {
					let t = T.inlineClaims.get(e.correlationId);
					return t ? {
						correlationId: e.correlationId,
						stepName: e.stepName,
						preclaimedStart: t
					} : {
						correlationId: e.correlationId,
						stepName: e.stepName,
						lazyStepInput: e.dehydratedInput
					};
				}), ...F$2.map((e) => ({
					correlationId: e.correlationId,
					stepName: e.stepName
				}))];
				if ((re > 0 || F$2.length > 0 || I > 0) && f?.setAttributes({
					...F$2.length > 0 ? xr$1(F$2.length) : {},
					...re > 0 ? Sr(re) : {},
					...I > 0 ? Dr(I) : {}
				}), I > 0 && Xa.debug(`Skipped re-publishing step messages this invocation already published on an earlier replay pass`, {
					workflowRunId: w$1,
					loopIteration: V,
					republishesSkipped: I
				}), F$2.length > 0 && Xa.warn(`Re-executing inline steps owned by this queue message — a previous delivery crashed mid-body and this redelivery is recovering them`, {
					workflowRunId: w$1,
					stepIds: F$2.map((e) => e.correlationId)
				}), T.hasAwaitedHookCreation) {
					if (await Promise.all([R$3, T.deferredBatchWork]), k(T.awaitedHookCorrelationIds, `hook_created`, { allowColdReplay: M.length > 0 })) continue;
					if (ie.length === 0 && t.size === 0) return await tt(0);
				}
				if (ie.length === 0 && t.size === 0) {
					if (await Promise.all([R$3, T.deferredBatchWork]), l && Date.now() - ce < ue && await l.waitForActivity(e)) {
						J = $(J);
						continue;
					}
					return;
				}
				let ae = E.value, de$1 = gi(ae, pe) || T.waitTimeout !== void 0 && !(T.waitTimeout.resumeAtMs > pe), fe = t.size === 0 && typeof J.cursor == `string` && n.stepCount === 1 && j.length === 1 && M.length === 1 && F$2.length === 0 && !de$1;
				fe && (ae.openWait || T.waitTimeout !== void 0) && f?.setAttributes({ "workflow.inline_delta_over_pending_wait": !0 });
				let z = M.length > 0 ? Ii$1({
					items: n.items,
					observedHookIds: n.observedHookIds,
					selfExecutedStepIds: /* @__PURE__ */ new Set([
						...t.ids,
						...ee,
						...F$2.map((e) => e.correlationId)
					]),
					waitDue: de$1
				}) : void 0;
				z && (z.inert ? B.inert++ : (z.observedHookCount > 0 && B.observedHook++, z.unknownHookCount > 0 && B.unknownHook++, z.abortSignalHookCount > 0 && B.abortSignal++, z.systemHookCount > 0 && B.systemHook++, z.externalStepCount > 0 && B.externalStep++, z.waitDue && B.waitDue++), f?.setAttributes({
					"workflow.out_of_band.inert_boundaries": B.inert,
					"workflow.out_of_band.observed_hook_boundaries": B.observedHook,
					"workflow.out_of_band.unknown_hook_boundaries": B.unknownHook,
					"workflow.out_of_band.abort_signal_boundaries": B.abortSignal,
					"workflow.out_of_band.system_hook_boundaries": B.systemHook,
					"workflow.out_of_band.external_step_boundaries": B.externalStep,
					"workflow.out_of_band.wait_due_boundaries": B.waitDue
				}));
				let he = ae.openHook || n.hookCount > 0 || T.hasHookEvents, ge = Ue && !T.hasAttributeEvents && !T.waitTimeout && !T.hasHookEvents && !T.hasAwaitedHookCreation && !ae.openHook && !ae.openWait, _e = Gi$1({
					events: J.events,
					invocationStartedClean: Re === !0,
					runCreatedAtMs: Tr(w$1) ?? (Ue ? void 0 : +Y.createdAt),
					runStartedReceivedAtMs: ze,
					replayMs: p,
					preStepBlockingMs: Ve,
					preStepBlockingBeforeAttrMs: He,
					suspensionHasWaits: n.waitCount > 0 || T.waitTimeout !== void 0,
					suspensionCreatedHooks: n.hookCount > 0 || T.hasHookEvents,
					turbo: Ue,
					retained: s
				}), be = C;
				C = void 0, b.pause();
				let H = [], U = [], Se = [], Ce = ie.map((e, n) => {
					let r, a = new Promise((e) => {
						r = e;
					}), o = () => (Q(J.type === `ready`), vi({
						world: u,
						workflowRunId: w$1,
						workflowDeploymentId: Y.deploymentId,
						workflowName: g$1,
						workflowStartedAt: Le,
						requestId: _,
						rootRunId: On(Y.attributes, w$1),
						stepId: e.correlationId,
						stepName: e.stepName,
						runSpecVersion: Y.specVersion,
						authoritativeAttempt: e.lazyStepInput !== void 0 || e.preclaimedStart !== void 0 ? 1 : fi(J.events, e.correlationId, {
							type: `ownedBy`,
							messageId: c.messageId
						}) + 1,
						stateContext: G?.stateContext,
						lazyStepInput: e.lazyStepInput,
						preclaimedStart: e.preclaimedStart,
						ownerMessageId: c.messageId,
						forceOptimisticStart: ge,
						suppressOptimisticStart: he,
						runReadyBarrier: We,
						...n === 0 && (e.lazyStepInput !== void 0 || e.preclaimedStart !== void 0) && _e ? { latencyTracking: _e } : {},
						...be ? { resumeTracking: be } : {},
						...fe && J.cursor ? { inlineDeltaSinceCursor: J.cursor } : {},
						replayRecoveryReporter: ye,
						onStartSettled: r
					}));
					Ye.add(e.correlationId);
					let s = e.lazyStepInput !== void 0 || e.preclaimedStart !== void 0, l = Ci(w$1, e.correlationId, o, {
						logLevel: s ? `debug` : `warn`,
						retryPublishedUnderDispatchKeyAfter: i.track(e.correlationId)
					}).finally(() => Ye.delete(e.correlationId));
					return t.track({
						correlationId: e.correlationId,
						stepName: e.stepName
					}, l, a), l;
				});
				for (let e of Ce) e.catch(() => {});
				try {
					try {
						await Promise.all([R$3, T.deferredBatchWork]);
					} catch (e) {
						throw Se = await t.settleAll(), e;
					}
					let e = await t.settle(ki);
					if (e.early) {
						Xa.debug(`Inline step settled; replaying while sibling inline steps run`, {
							workflowRunId: w$1,
							loopIteration: V,
							settled: e.settled.length,
							running: t.size
						}), f?.setAttributes(Cr(++wt)), J = $(J);
						continue;
					}
					Se = e.settled, H = e.settled.map((e) => e.step);
					let n = Oi(e.settled.map((e) => e.outcome));
					if (n) throw n.reason;
					for (let { outcome: t } of e.settled) U.push(t.value);
				} catch (e) {
					if (de.is(e)) {
						let t = Se.map((e) => e.outcome);
						if (await Ze(Di(Se)), ot(`inline-claim`, e, { allowDelta: !t.some((e) => e.status === `fulfilled` && (e.value.type === `completed` || e.value.type === `failed` || e.value.type === `retry`)) })) continue;
						let n = await st(`inline-claim`, e);
						if (n.reinvoked) return n.result;
						throw n.error;
					}
					throw e;
				} finally {
					b.resume();
				}
				let Te = await bt$1(H, U);
				if (Te.done) return Te.value;
				if (H.length === 1) {
					let e = U[0];
					if (e.type === `completed` && e.inlineDelta) {
						hn(J, e.inlineDelta), me = !e.inlineDelta.hasMore, J = e.inlineDelta.hasMore ? $(J) : {
							...J,
							type: `ready`
						};
						continue;
					}
				}
				J = $(J);
			} else {
				let e = n;
				if (de.is(n)) {
					if (ot(`replay-write`, n)) continue;
					let t = await st(`replay-write`, n);
					if (t.reinvoked) return t.result;
					e = t.error;
				}
				if (xt(n)) throw p.warn(`Transient world error during replay; redelivering via queue instead of failing the run`, {
					errorName: n instanceof Error ? n.name : `UnknownError`,
					errorMessage: n instanceof Error ? n.message : String(n),
					deliveryAttempt: c.attempt
				}), n;
				let t, r = {};
				if (re.is(n)) {
					let i = (P$1?.count ?? 0) + 1, a = jt(), l = [...P$1?.eventIds ?? (P$1 ? [P$1.eventId] : []), n.eventId].slice(-(a + 1));
					if (r = {
						errorCode: p$2.REPLAY_DIVERGENCE,
						divergenceEventId: n.eventId,
						priorDivergenceEventId: P$1?.eventId,
						divergenceEventIds: l,
						divergenceCount: i,
						deliveryAttempt: c.attempt,
						maxRecoveryReplays: a,
						loopIteration: V,
						servedByRetainedSession: s,
						eventLogState: J.type,
						eventLogLength: J.type === `loadAll` ? void 0 : J.events.length,
						eventLogLastEventId: J.type === `loadAll` ? void 0 : J.events.at(-1)?.eventId,
						cursor: J.type === `ready` ? J.cursor ?? void 0 : J.type === `loadAfter` ? J.cursor : void 0,
						hasHookInput: L !== void 0,
						hasWaitContinuation: se !== void 0,
						isRecoveryReplay: P$1 !== void 0,
						setupSource: C?.setupSource
					}, i <= a) {
						p.warn(`Workflow replay diverged; queueing a recovery replay before declaring the event log corrupted`, {
							...r,
							errorMessage: n.message
						}), await Fn(u, Xt(g$1, o), {
							runId: w$1,
							traceCarrier: await y(),
							requestedAt: /* @__PURE__ */ new Date(),
							runSpecVersion: S,
							replayDivergence: {
								eventId: n.eventId,
								count: i,
								eventIds: l
							}
						});
						return;
					}
					t = {
						count: i,
						eventIds: l
					}, e = new ne(`Workflow replay diverged ${i} times after ${a} recovery replays; latest divergent event was ${n.eventId}; divergent event ids: ${l.join(`, `)}. Last divergence: ${n.message}`, { cause: n });
				} else a > 0 && ye.activate();
				let i = await Zt(e), l = `unwrapped` in i ? i.unwrapped : e;
				l instanceof Error && f?.recordException?.(l);
				let d = i.name || jt$1(l), h = i.message, v = i.stack || Nt(l);
				if (v) {
					let e = _e(g$1)?.moduleSpecifier || g$1;
					v = gr(v, e, pt);
				}
				let b = St(l);
				Xa.error(`Error while running workflow`, {
					...r,
					workflowRunId: w$1,
					errorCode: b,
					errorName: d,
					errorMessage: h,
					errorStack: v,
					errorCause: Ft(l) || void 0
				}), types.isNativeError(l) && v && mn$1(l, v);
				let x, T;
				try {
					await Ge(), x = await W$2.value;
					let e = x;
					T = await Jt(l, {
						...Wt$1(l),
						stack: v
					}, (t) => Pd(t, w$1, e, globalThis, (Y?.specVersion ?? 0) >= 5), (e) => Xa.warn(`Run error could not be serialized, recording it as plain errors`, {
						workflowRunId: w$1,
						message: Mt(e)
					})), await Oe({
						eventType: `run_failed`,
						specVersion: 8,
						eventData: {
							error: T,
							errorCode: b
						}
					}, {
						requestId: _,
						...t === void 0 ? {} : {
							replayDivergenceCount: t.count,
							...Li$1(t.eventIds)
						}
					});
				} catch (e) {
					if (F.is(e) || R.is(e)) {
						Xa.info(`Tried failing workflow run, but run has already finished.`, {
							workflowRunId: w$1,
							message: e.message
						});
						return;
					}
					if (bt(e)) {
						Xa.error(`Fatal world contract error while recording workflow failure`, {
							workflowRunId: w$1,
							errorCode: p$2.WORLD_CONTRACT_ERROR,
							error: e instanceof Error ? e.message : String(e)
						});
						return;
					}
					throw e;
				}
				await sn(u, Y ?? w$1, g$1, T, x, b), f?.setAttributes({
					...yn$1(`failed`),
					...gr$1(b),
					...mr(d),
					...hr(h),
					...Ji(d)
				}), await Ct(`run_failed`);
				return;
			}
		}
	}
}
const Ni = {
	countsTowardMaxDeliveries: () => !0,
	async writeMaxDeliveriesFailure(e, t, n, r) {
		return { run: (await e.events.create(t, {
			eventType: `run_failed`,
			specVersion: 8,
			eventData: n
		}, { requestId: r }))?.run };
	},
	runDelivery: ji
};
e(`@workflow/core//quickjsPrecompiledModules`, 1, () => ({ modules: void 0 }));
let Ii;
async function Li(e) {
	return e < 9 ? Ni : (Ii ??= import("./_22.mjs").then((e) => e.spec9Orchestrator, (e) => {
		throw Ii = void 0, e;
	}), Ii);
}
function Ri({ world: e, runInput: t, runId: n, runLogger: r }) {
	let i = t?.environment;
	if (!i) return !1;
	let a = e.getEnvironment?.();
	return !a || a === i ? !1 : (r.error(`Refusing to run this workflow: it was created in the "${i}" environment but this deployment runs in "${a}". Executing it here would create a second copy of the same run id in both environments — one pending forever, one running — so the queue message is being discarded without executing and without retrying. The client that called start() wrote the run to its own environment but addressed the queue message to a deployment in another one. Check that the environment that client authenticates as (WORKFLOW_VERCEL_ENV for CLI and CI clients, or the OIDC token's environment inside a deployment) matches the environment of the deployment it targets. The run it created is still pending in "${i}" and will not run.`, {
		workflowRunId: n,
		creatorEnvironment: i,
		currentEnvironment: a,
		pinnedDeploymentId: t?.deploymentId
	}), !0);
}
async function zi({ world: e, runInput: t, runId: n, runLogger: r }) {
	let i = t?.deploymentId;
	if (!i) return;
	let a;
	try {
		a = await e.getDeploymentId();
	} catch {
		return;
	}
	a && a !== i && r.error(`Queue message was delivered to a deployment it was not pinned to. The run was created targeting a different deployment, so this invocation may be replaying against code the run was not started on. Continuing — this is expected if the Workflow SDK version changed mid-run in local development, where the deployment id is derived from that version.`, {
		workflowRunId: n,
		pinnedDeploymentId: i,
		currentDeploymentId: a
	});
}
function Bi(t, n) {
	r$1(n?.basePath);
	let r = `${n?.basePath ?? ``}/.well-known/workflow/v1/flow`, o = Bt(n?.namespace), s = J(`workflow`, o), c = (e) => e.createQueueHandler(s, U(e)(async (n, r, c) => {
		let u = Date.now(), d = en(n);
		if (d) {
			await nn(d, e.specVersion);
			return;
		}
		let f = Qt.parse(n), { runId: p, traceCarrier: m, requestedAt: h, stepId: g, runInput: _, hookResumeTiming: v } = f, b = un$1(v, g === void 0 ? `inline` : `dispatched`);
		b && g === void 0 && (b.consumerStartedAtMs = u), b && !Number.isFinite(b.consumerStartedAtMs) && (b = void 0);
		let S = _a(m) ? m : void 0, { requestId: C } = r, w = r.queueName.slice(s.length), T = Xa.forRun(p, w), E = await qt(f), D = vt(), k;
		try {
			k = await Li(E.specVersion);
		} catch (e) {
			let t = r.attempt > D;
			if (T.error(t ? `Failed to load the orchestrator for spec version ${E.specVersion} after ${r.attempt} delivery attempts. The message is being acknowledged, and the run will remain in its current state until manually resolved. This points to a broken deployment bundle.` : `Failed to load the orchestrator for spec version ${E.specVersion}; retrying via queue redelivery (${r.attempt}/${D})`, {
				attempt: r.attempt,
				specVersion: E.specVersion,
				errorName: e instanceof Error ? e.name : `UnknownError`,
				errorMessage: e instanceof Error ? e.message : String(e),
				errorStack: e instanceof Error ? e.stack : void 0
			}), t) return;
			throw e;
		}
		if (r.attempt > D && k.countsTowardMaxDeliveries(f)) {
			let e = rn(void 0, p$2.MAX_DELIVERIES_EXCEEDED);
			T.error(`Workflow handler exceeded max deliveries (${r.attempt}/${D})`, {
				attempt: r.attempt,
				errorCode: e.errorCode,
				errorAttribution: e.attribution
			});
			let t, n, a, o = Error(`Max-deliveries failure of run "${p}" was refused by the in-band fence; redelivering to retry it`);
			try {
				let e = await Wt(), s = Vn(e, p), c = new W(`Workflow exceeded maximum queue deliveries (${r.attempt}/${D})`);
				t = await s(), n = await Pd(c, p, t);
				let l = await k.writeMaxDeliveriesFailure(e, p, {
					error: n,
					errorCode: p$2.MAX_DELIVERIES_EXCEEDED
				}, C);
				if (l === `superseded`) throw T.warn(`Max-deliveries failure refused by the in-band fence; retrying via queue redelivery`, { attempt: r.attempt }), o;
				a = l.run;
			} catch (e) {
				if (e === o) throw e;
				if (F.is(e) || R.is(e)) return;
				if (xt(e)) throw T.warn(`Transient error marking run as failed after max deliveries, retrying via queue redelivery`, {
					attempt: r.attempt,
					errorName: e instanceof Error ? e.name : `UnknownError`,
					errorMessage: e instanceof Error ? e.message : String(e)
				}), e;
				T.error(`Failed to mark run as failed after ${r.attempt} delivery attempts. A persistent error is preventing the run from being terminated. The run will remain in its current state until manually resolved. This is most likely due to a persistent outage of the workflow backend or a bug in the workflow runtime and should be reported to the Workflow team.`, {
					attempt: r.attempt,
					errorName: e instanceof Error ? e.name : `UnknownError`,
					errorMessage: e instanceof Error ? e.message : String(e),
					errorStack: e instanceof Error ? e.stack : void 0
				});
				return;
			}
			await sn(await Wt(), a ?? p, w, n, t, p$2.MAX_DELIVERIES_EXCEEDED);
			return;
		}
		let A = ga(), j = () => va(A, S), M = await ya(A, S), ee = new sn$1(), N = A === `continuous` ? S : void 0, te = await za(`CONSUMER`);
		return await Sa(N, async () => await Ua({
			workflowRunId: p,
			workflowName: w
		}, async () => {
			let e = await ka(`workflow.route.get_world`, async () => Wt());
			if (!Ri({
				world: e,
				runInput: _,
				runId: p,
				runLogger: T
			})) return await zi({
				world: e,
				runInput: _,
				runId: p,
				runLogger: T
			}), ka(`workflow.execute ${xe(w)}`, {
				kind: te,
				links: M
			}, async (n) => (n?.setAttributes({
				...gn(w),
				..._n$1(`execute_v2`),
				...ti$1(`vercel-queue`),
				...ni$1(r.queueName),
				...ri$1(r.messageId),
				...ii$1(`process`),
				...zn({ requestedAt: h }),
				...vn$1(p),
				...Wn(!!S),
				...Gn(A),
				...di$2(E.specVersion),
				...or(r.attempt),
				...r.deliveryCount === void 0 ? {} : sr(r.deliveryCount)
			}), k.runDelivery({
				message: f,
				metadata: r,
				activity: c,
				workflowCode: t,
				namespace: o,
				world: e,
				span: n,
				runLogger: T,
				workflowName: w,
				requestId: C,
				resumeTracking: b,
				nextTraceCarrier: j,
				replayBudget: ee,
				prefetchedRun: E.run,
				runSpecVersion: E.specVersion
			})));
		}));
	})), u, d = 0, f = Date.now(), p = typeof n?.routeModuleBodyStartedAt == `number` ? f - n.routeModuleBodyStartedAt : void 0;
	return Dn(async (e) => {
		d += 1;
		let t = u !== void 0, n = await za(`SERVER`);
		return ka(`workflow.route.flow`, {
			kind: n,
			attributes: {
				...Or(`flow`),
				...Nr(on()),
				...kr(t),
				...Ar(d),
				...jr(Date.now() - f),
				...p === void 0 ? {} : Mr(p),
				...Gi$2(e.method),
				...Ki$1(r)
			}
		}, async (t) => {
			u ||= await ka(`workflow.route.init`, async () => {
				let e = await ka(`workflow.route.get_world_handlers`, async () => Wt());
				return ni(e), {
					handler: c(e),
					world: e,
					logQueueAuthRefusal: ii()
				};
			});
			let n = await ri(u.world, e);
			if (n) return u.logQueueAuthRefusal(), Fa({
				world: me(),
				route: "/.well-known/workflow/v1/flow",
				reason: n.reason
			}), t?.setAttributes(qi(n.response.status)), n.response;
			let r = await u.handler(e);
			return r instanceof Response && t?.setAttributes(qi(r.status)), r;
		});
	});
}
const start = (async (e, t, n) => {
	let r = activeInProcessWorkflowShim();
	return r === void 0 ? await fa(e, t, n) : await r.start(e, t);
});
function setWorld(e) {
	Gt(e);
}
export { Bi, a, activeInProcessWorkflowShim, c, f, getInProcessWorkflowShim, i, p, r, setWorld, start };
