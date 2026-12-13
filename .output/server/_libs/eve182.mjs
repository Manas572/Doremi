import { defineSandboxProvider } from "./eve167.mjs";
import { isObject } from "./eve7.mjs";
import "./eve129.mjs";
import { VERCEL_EVE_SANDBOX_IMAGE, adaptMultiplexedCommandToSandboxProcess, adaptStreamingCommandToSandboxProcess, buildDockerBaseSetupScript, createSandboxProviderIdentity, invalidPreparedSandboxArtifactError, invalidSandboxSessionStateError } from "./eve180.mjs";
import { withConnectionFastPaths } from "./eve65.mjs";
import { sandboxConnectionDisposal, withSandboxConnectionDisposal } from "./eve181.mjs";
import { createLogger } from "./eve18.mjs";
import { walkCauseChain } from "./eve40.mjs";
import { SANDBOX_AGENT_ENV, SandboxSessionGoneError, SandboxTemplateNotProvisionedError } from "./eve168.mjs";
import { G } from "./eve34.mjs";
import { decodeVercelOidcTokenClaims } from "./eve46.mjs";
import { withPackageUserAgent } from "./eve146.mjs";
import { a as a$1 } from "./eve139.mjs";
import { posix } from "node:path";
import { randomBytes } from "node:crypto";
import { Readable } from "node:stream";
const log = createLogger(`execution.sandbox.vercel`);
function createVercelTimeout(e) {
	let t = Math.max(1, Math.min(6e4, Math.floor((e.timeout ?? 18e5) / 3)));
	let n = 0;
	let r = !1;
	let i;
	let a;
	let o;
	let s = 0;
	let c = !1;
	async function extend() {
		try {
			let i = e.timeout;
			if (i === void 0 || r || n === 0 || Date.now() < s) return;
			let a = e.currentSession();
			if (a.status !== `running` && a.status !== `pending`) return;
			let l = (a.startedAt ?? a.createdAt).getTime() + a.timeout - Date.now();
			if (l <= 0 || l > i / 2) return;
			s = Date.now() + t;
			let u = new AbortController();
			o = u, await a.extendTimeout(i - l, { signal: AbortSignal.any([u.signal, AbortSignal.timeout(Math.min(1e4, t))]) }), c = !1;
		} catch (t) {
			o?.signal.aborted ? s = 0 : c || (c = !0, log.warn(`failed to extend an active Vercel sandbox's timeout; its current deadline still applies`, {
				error: t,
				sandboxName: e.name
			}));
		} finally {
			o = void 0;
		}
	}
	async function renew() {
		return await a, a ??= extend().finally(() => {
			a = void 0;
		});
	}
	function schedule() {
		r || n === 0 || i !== void 0 || (i = setTimeout(() => {
			i = void 0, renew().then(schedule);
		}, t), i.unref());
	}
	async function acquire(e) {
		if (e?.throwIfAborted(), r) throw Error(`The Vercel sandbox connection is closed. Request the sandbox again before using it.`);
		n++;
		let t = !1;
		let release = () => {
			t || (t = !0, e?.removeEventListener(`abort`, release), --n === 0 && (clearTimeout(i), i = void 0, o?.abort()));
		};
		if (e?.addEventListener(`abort`, release, { once: !0 }), await renew(), schedule(), r) throw release(), Error(`The Vercel sandbox connection closed before the operation started.`);
		return e?.throwIfAborted(), release;
	}
	return {
		acquire,
		async run(e, t) {
			let n = await acquire(t);
			try {
				return await e();
			} finally {
				n();
			}
		},
		async close() {
			r = !0, clearTimeout(i), i = void 0, o?.abort(), await a;
		}
	};
}
function resolveVercelSandboxTags(e, t) {
	let n = {};
	if (e !== void 0) for (let [t, r] of Object.entries(e)) n[t] = r;
	if (t !== void 0) for (let [e, r] of Object.entries(t)) n[e] = r;
	let r = Object.keys(n).length;
	if (r !== 0) {
		if (r > 5) throw Error(`Vercel Sandbox supports at most 5 tags. eve reserves "agent", "channel", and "sessionId"; remove or consolidate custom tags.`);
		return n;
	}
}
async function ensureVercelSandboxTags(e, t) {
	t === void 0 || areVercelSandboxTagsEqual(e.tags, t) || await e.update({ tags: t });
}
function areVercelSandboxTagsEqual(e, t) {
	let n = e ?? {};
	let r = Object.entries(n);
	let i = Object.entries(t);
	return r.length === i.length && i.every(([e, t]) => n[e] === t);
}
function errorMessage(e) {
	if (e instanceof Error) {
		let t = Reflect.get(e, `json`);
		let n = Reflect.get(e, `text`);
		let r = typeof n == `string` && n.length > 0 ? n : t === void 0 ? void 0 : JSON.stringify(t);
		return r === void 0 ? e.message : `${e.message}: ${r}`;
	}
	return String(e);
}
const TRANSIENT_NETWORK_CODES = /* @__PURE__ */ new Set([
	`ECONNREFUSED`,
	`ECONNRESET`,
	`EPIPE`,
	`ETIMEDOUT`,
	`UND_ERR_CONNECT_TIMEOUT`,
	`UND_ERR_SOCKET`
]);
function isVercelSandboxConnectionUnhealthyError(e) {
	if (SandboxSessionGoneError.is(e)) return !0;
	for (let t of walkCauseChain(e)) {
		if (t instanceof TypeError) return !0;
		let e = readErrorStatus(t);
		if (e === 401 || e === 403 || e === 404 || e === 408 || e === 410 || e === 429 || e !== void 0 && e >= 500 || isObject(t) && typeof t.code == `string` && TRANSIENT_NETWORK_CODES.has(t.code)) return !0;
	}
	return !1;
}
function toVercelRateLimitRetryableError(e, t) {
	let n = readVercelRateLimitRetryAfter(e);
	if (n === void 0) return;
	let r = t ?? (errorMessage(e) || `Vercel Sandbox rate limited`);
	let i = new G(r, { retryAfter: n });
	return i.cause = e, i;
}
function isVercelSnapshotUnavailableError(e) {
	return errorChainContainsStatus(e, 410);
}
function isVercelSnapshotNotFoundError(e) {
	for (let t of walkCauseChain(e)) if (readErrorStatus(t) === 410 && isObject(t) && (isObject(t.json) && isObject(t.json.error) ? t.json.error : void 0)?.code === `snapshot_not_found`) return !0;
	return !1;
}
function isVercelSandboxNameConflictError(e) {
	for (let t of walkCauseChain(e)) {
		let e = readErrorStatus(t);
		if (e === 409 || e === 400 && /\bsandbox with the name\b.*\balready exists\b/is.test(readErrorText(t))) return !0;
	}
	return !1;
}
function readErrorText(e) {
	if (!isObject(e)) return ``;
	let t = [];
	typeof e.message == `string` && t.push(e.message), typeof e.text == `string` && t.push(e.text);
	let n = isObject(e.json) && isObject(e.json.error) ? e.json.error : void 0;
	return n !== void 0 && typeof n.message == `string` && t.push(n.message), t.join(`
`);
}
function isVercelSandboxMissingError(e) {
	return errorChainContainsStatus(e, 404);
}
function errorChainContainsStatus(e, t) {
	for (let n of walkCauseChain(e)) if (readErrorStatus(n) === t) return !0;
	return !1;
}
const VERCEL_RETRY_HINT_PATTERN = /\bRetry:\s*wait\s+about\s+(\d+)\s+seconds?\b/i;
function readVercelRateLimitRetryAfter(e) {
	for (let t of walkCauseChain(e)) {
		if (readErrorStatus(t) !== 429 || !isObject(t)) continue;
		for (let e of [
			isObject(t.response) ? t.response.headers : void 0,
			t.headers,
			t.responseHeaders
		]) {
			let t = parseRetryAfter(readRetryAfterHeader(e));
			if (t !== void 0) return t;
		}
		let e = parseRetryAfterHint(readErrorText(t));
		if (e !== void 0) return e;
	}
}
function parseRetryAfterHint(e) {
	let t = VERCEL_RETRY_HINT_PATTERN.exec(e);
	if (t === null) return;
	let n = Number(t[1]);
	if (!(!Number.isSafeInteger(n) || n < 1 || n > 3600)) return new Date(Date.now() + n * 1e3);
}
function readRetryAfterHeader(e) {
	if (!isObject(e)) return;
	let t = Reflect.get(e, `get`);
	return typeof t == `function` ? Reflect.apply(t, e, [`retry-after`]) ?? Reflect.apply(t, e, [`Retry-After`]) : Object.entries(e).find(([e]) => e.toLowerCase() === `retry-after`)?.[1];
}
function parseRetryAfter(e) {
	if (typeof e != `string`) return;
	let t = e.trim();
	let n = /^\d+$/.test(t) ? Date.now() + Number(t) * 1e3 : /[A-Za-z].*\d{2}:\d{2}:\d{2}/.test(t) ? Date.parse(t) : NaN;
	let r = new Date(n);
	return Number.isNaN(r.getTime()) ? void 0 : r;
}
function readErrorStatus(e) {
	if (isObject(e)) return typeof e.status == `number` ? e.status : typeof e.statusCode == `number` ? e.statusCode : isObject(e.response) && typeof e.response.status == `number` ? e.response.status : void 0;
}
function getVercelSandboxFetch(e) {
	let t = Reflect.get(e, `fetch`);
	return withPackageUserAgent(typeof t == `function` ? t : void 0);
}
async function getVercelSandboxCredentials(e) {
	let t = readNonEmptyString(e, `teamId`) ?? readNonEmptyEnvironmentVariable(`VERCEL_TEAM_ID`) ?? readNonEmptyEnvironmentVariable(`VERCEL_ORG_ID`);
	let n = readNonEmptyString(e, `projectId`) ?? readNonEmptyEnvironmentVariable(`VERCEL_PROJECT_ID`);
	let withIds = (e) => e && t && n ? {
		projectId: n,
		teamId: t,
		token: e
	} : void 0;
	let r = withIds(readNonEmptyString(e, `token`));
	if (r) return r;
	let i = withIds(readNonEmptyEnvironmentVariable(`VERCEL_TOKEN`));
	if (i && !readNonEmptyEnvironmentVariable(`VERCEL_OIDC_TOKEN`)) return i;
	try {
		let e = await a$1({
			project: n,
			team: t,
			expirationBufferMs: 3e5
		});
		return withIds(e) ?? getVercelSandboxCredentialsFromOidcToken(e);
	} catch (e) {
		if (i) return i;
		throw e;
	}
}
async function resolveVercelSandboxCredentials(e) {
	try {
		return await getVercelSandboxCredentials(e);
	} catch {
		return {};
	}
}
function readNonEmptyString(e, t) {
	let n = Reflect.get(e, t);
	return typeof n == `string` && n.trim().length > 0 ? n.trim() : void 0;
}
function readNonEmptyEnvironmentVariable(e) {
	let t = process.env[e];
	return typeof t == `string` && t.trim().length > 0 ? t.trim() : void 0;
}
function getVercelSandboxCredentialsFromOidcToken(e) {
	let t = decodeVercelOidcTokenClaims(e);
	if (t.ownerId === void 0 || t.projectId === void 0) throw Error(`Invalid Vercel OIDC token: missing owner_id or project_id.`);
	return {
		projectId: t.projectId,
		teamId: t.ownerId,
		token: e
	};
}
async function getNamedVercelSandbox(e) {
	try {
		return await e.sandboxModule.Sandbox.get(await getVercelSandboxGetOptions(e));
	} catch (t) {
		if (isVercelSandboxMissingError(t)) return null;
		throw Error(`Failed to look up Vercel sandbox "${e.sandboxName}": ${errorMessage(t)}`, { cause: t });
	}
}
async function isVercelSnapshotCreated(e) {
	try {
		return (await e.sandboxModule.Snapshot.get({
			...await resolveVercelSandboxCredentials(e.createOptions),
			fetch: getVercelSandboxFetch(e.createOptions),
			signal: e.createOptions.signal,
			snapshotId: e.snapshotId
		})).status === `created`;
	} catch (t) {
		if (isVercelSandboxMissingError(t) || isVercelSnapshotUnavailableError(t)) return !1;
		throw Error(`Failed to look up Vercel snapshot "${e.snapshotId}": ${errorMessage(t)}`, { cause: t });
	}
}
async function getVercelSandboxGetOptions(e) {
	return {
		...await resolveVercelSandboxCredentials(e.createOptions),
		fetch: getVercelSandboxFetch(e.createOptions),
		name: e.sandboxName,
		resume: !1,
		signal: e.createOptions.signal
	};
}
async function ensureVercelSandboxBaseRuntime(e) {
	let t = createVercelTimeout(e);
	try {
		await t.run(() => runSandboxInitializationStep(e, {
			failureMessage: `Failed to initialize Vercel sandbox base runtime.`,
			script: buildDockerBaseSetupScript()
		}));
	} finally {
		await t.close();
	}
}
async function applyInitialVercelNetworkPolicy(e, t) {
	t !== void 0 && await e.update({ networkPolicy: t });
}
function withBaseSetupNetworkPolicy(e) {
	return {
		...e,
		networkPolicy: `allow-all`
	};
}
function createVercelNetworkPolicySetter(e) {
	return async (t, n) => {
		let r = toVercelNetworkPolicy(t);
		n?.persist === !1 ? await e.updateNetworkPolicy(r) : await e.update({ networkPolicy: r });
	};
}
function toVercelNetworkPolicy(e) {
	return e;
}
async function runSandboxInitializationStep(e, t) {
	let n = await runInitializationCommand(e, t.script);
	if (n === null) return;
	let r = await runInitializationCommandWithSudo(e, t.script);
	if (r === null) return;
	let i = [n, r].filter(Boolean).join(`
`);
	throw Error(`${t.failureMessage}${i ? `\n${i}` : ``}`);
}
async function runInitializationCommand(e, t) {
	return await readInitializationFailure(await e.runCommand({
		args: [`-lc`, t],
		cmd: `bash`
	}));
}
async function runInitializationCommandWithSudo(e, t) {
	return await readInitializationFailure(await e.runCommand({
		args: [
			`-n`,
			`bash`,
			`-lc`,
			t
		],
		cmd: `sudo`
	}));
}
async function readInitializationFailure(e) {
	if (e.exitCode === 0) return null;
	let t = await e.stdout();
	let n = await e.stderr();
	return [t.trim(), n.trim()].filter(Boolean).join(`
`);
}
async function createVercelEveImageSandbox(e) {
	let { image: t, runtime: n, source: r, ...i } = e.createOptions;
	let a = {
		...i,
		...await resolveVercelSandboxCredentials(e.createOptions),
		fetch: getVercelSandboxFetch(e.createOptions)
	};
	return r?.type === `snapshot` ? await e.sandboxModule.Sandbox.create({
		...a,
		source: r
	}) : await e.sandboxModule.Sandbox.create({
		...a,
		source: r,
		image: t ?? VERCEL_EVE_SANDBOX_IMAGE
	});
}
async function deleteNamedVercelSandbox(e) {
	let t = await getNamedVercelSandbox({
		createOptions: e.signal === void 0 ? e.createOptions : {
			...e.createOptions,
			signal: e.signal
		},
		sandboxModule: e.sandboxModule,
		sandboxName: e.sandboxName
	});
	if (t !== null) try {
		await stopVercelSandbox(t), await t.delete({
			deleteOrphanSnapshots: !0,
			signal: e.signal
		});
	} catch (e) {
		if (!isVercelSandboxMissingError(e)) throw e;
	}
}
async function deleteUnusableVercelSandbox(e) {
	await (await e.sandboxModule.Sandbox.get({
		...await resolveVercelSandboxCredentials(e.createOptions),
		fetch: getVercelSandboxFetch(e.createOptions),
		name: e.sandboxName,
		resume: !1
	})).delete({ deleteOrphanSnapshots: !0 });
}
async function stopVercelSandbox(e, t) {
	(e.status === `running` || e.status === `pending`) && await e.stop(t === void 0 ? void 0 : { signal: t });
}
function normalizeVercelReadStream(e, t, n) {
	if (e === null) return t(), null;
	let r = isWebReadableStream(e) ? e : e instanceof Readable ? Readable.toWeb(e) : void 0;
	if (r === void 0) throw TypeError(`Vercel Sandbox returned an unsupported file stream.`);
	let i = r.getReader();
	let finish = () => {
		t(), i.releaseLock();
	};
	return new ReadableStream({
		async pull(e) {
			try {
				let { done: t, value: n } = await i.read();
				t ? (finish(), e.close()) : e.enqueue(n);
			} catch (t) {
				n?.(t), finish(), e.error(t);
			}
		},
		async cancel(e) {
			t();
			try {
				await i.cancel(e);
			} finally {
				finish();
			}
		}
	});
}
function isWebReadableStream(e) {
	return `getReader` in e && typeof e.getReader == `function`;
}
function withToolSessionRetention(e) {
	return {
		...e,
		keepLastSnapshots: { count: 1 },
		snapshotExpiration: 864e5
	};
}
function createVercelSandbox(e = {}) {
	let t = e.loadSandboxModule ?? (async () => await import("./_17.mjs"));
	let n = {
		...e.createOptions,
		env: {
			...SANDBOX_AGENT_ENV,
			...e.createOptions?.env
		},
		timeout: e.createOptions?.timeout ?? DEFAULT_SANDBOX_TIMEOUT_MS
	};
	let r = e.createSandbox ?? createVercelEveImageSandbox;
	let i = n.image ?? VERCEL_EVE_SANDBOX_IMAGE;
	let a = n.source === void 0 && (i === VERCEL_EVE_SANDBOX_IMAGE || i === "vcr.vercel.com/vercel/eve/git:git-b1b22745529e");
	return {
		async onSessionEnd(e, r, { signal: i }) {
			try {
				await retryVercelRateLimit(async () => {
					await deleteNamedVercelSandbox({
						createOptions: n,
						sandboxModule: await t(),
						sandboxName: r?.sandboxName ?? vercelSessionName(e.session.id),
						signal: i
					});
				}, i);
			} catch (e) {
				throw toVercelRateLimitRetryableError(e) ?? e;
			}
		},
		async onSessionIdle(e, r, { signal: i }) {
			try {
				await retryVercelRateLimit(async () => {
					let a = await getNamedVercelSandbox({
						createOptions: i === void 0 ? n : {
							...n,
							signal: i
						},
						sandboxModule: await t(),
						sandboxName: r?.sandboxName ?? vercelSessionName(e.session.id)
					});
					a !== null && await stopVercelSandbox(a, i);
				}, i);
			} catch (e) {
				if (isVercelSandboxMissingError(e)) return;
				throw toVercelRateLimitRetryableError(e) ?? e;
			}
		},
		async prepare(e) {
			if (e.isEmpty && n.source === void 0) return {};
			try {
				let a = `eve-sbx-tpl-vercel-${e.templateKey({
					createOptions: vercelIdentityOptions(n),
					resolvedImage: n.source === void 0 ? i : void 0,
					version: 4
				}).slice(0, 32)}`;
				return { snapshotId: await retryVercelRateLimit(() => ensureTemplate({
					context: e,
					createOptions: n,
					createSandbox: r,
					loadSandboxModule: t,
					templateKey: a
				})) };
			} catch (e) {
				let t = `Failed to prepare Vercel sandbox snapshot: ${errorMessage(e)}`;
				throw toVercelRateLimitRetryableError(e, t) ?? Error(t, { cause: e });
			}
		},
		async resume(e, r, i) {
			let o = requirePreparedVercelTemplate(r);
			let s = requireVercelSessionState(i);
			try {
				return await retryVercelRateLimit(async () => {
					let e = await t();
					let r = await getNamedVercelSandbox({
						createOptions: n,
						sandboxModule: e,
						sandboxName: s.sandboxName
					});
					if (r === null) throw new SandboxSessionGoneError(`Vercel sandbox session "${s.sandboxName}" no longer exists.`);
					return r.status === `running` && a && o.snapshotId !== void 0 && r.sourceSnapshotId === o.snapshotId && mountsDoNotShadowBaseRuntime(r.mounts) && mountsDoNotShadowBaseRuntime(n.mounts) || await ensureVercelSandboxBaseRuntime(r), createVercelConnection(r);
				});
			} catch (e) {
				throw isVercelSnapshotNotFoundError(e) ? new SandboxSessionGoneError(`Vercel sandbox session "${s.sandboxName}" can no longer resume: its snapshot expired or was deleted.`) : toVercelRateLimitRetryableError(e) ?? e;
			}
		},
		async start(e, t, n) {
			let r = vercelSessionName(e.session.id);
			return {
				connection: createVercelConnection(await openSession(e, t, n, r)),
				state: {
					sandboxName: r,
					version: 3
				}
			};
		},
		toolSessions: !0
	};
	async function openSession(e, i, o, s) {
		let c = requirePreparedVercelTemplate(o);
		let { mounts: l, networkPolicy: u, ...d } = i ?? {};
		let f = e.kind === `tool-session`;
		let p = {
			...n,
			...d,
			env: {
				...SANDBOX_AGENT_ENV,
				...d.env ?? n.env
			}
		};
		let m = u === void 0 ? p : {
			...p,
			networkPolicy: toVercelNetworkPolicy(u)
		};
		let h = f ? withToolSessionRetention(m) : m;
		let g = resolveVercelSandboxTags(h.tags, { sessionId: e.session.id });
		let _ = await t();
		let v = {
			createOptions: h,
			createSandbox: r,
			mounts: l === void 0 ? void 0 : toVercelMounts(l),
			preferCreate: !f,
			sandboxModule: _,
			sessionKey: s,
			snapshotId: c.snapshotId,
			tags: g
		};
		try {
			return (await retryVercelRateLimit(async () => ensureUsableSession({
				expired: f ? isVercelSnapshotNotFoundError : isVercelSnapshotUnavailableError,
				inheritsBaseRuntime: c.snapshotId !== void 0 && mountsDoNotShadowBaseRuntime(v.mounts ?? h.mounts) && a,
				input: v,
				session: await ensureSession(v)
			}))).sandbox;
		} catch (t) {
			if (isVercelSnapshotUnavailableError(t) && c.snapshotId !== void 0) throw new SandboxTemplateNotProvisionedError({
				providerName: `vercel`,
				reason: `The Vercel Sandbox snapshot expired or was deleted.`,
				templateKey: c.snapshotId
			});
			let n = `Failed to open Vercel sandbox session "${e.session.id}": ${errorMessage(t)}`;
			throw toVercelRateLimitRetryableError(t, n) ?? Error(n, { cause: t });
		}
	}
}
const MAX_INLINE_RATE_LIMIT_DELAY_MS = 5e3;
async function retryVercelRateLimit(e, t) {
	for (let n = 0;; n += 1) try {
		return await e();
	} catch (e) {
		if (n >= 3 || t?.aborted === !0) throw e;
		let r = readVercelRateLimitRetryAfter(e);
		if (r === void 0) throw e;
		let i = r.getTime() - Date.now();
		if (i <= 0 || i > MAX_INLINE_RATE_LIMIT_DELAY_MS) throw e;
		await delayWithSignal(Math.min(MAX_INLINE_RATE_LIMIT_DELAY_MS, Math.max(250, i) * 2 ** n) + Math.floor(Math.random() * 500), t);
	}
}
async function delayWithSignal(e, t) {
	if (t?.aborted === !0) throw t.reason instanceof Error ? t.reason : Error(`Aborted`);
	await new Promise((n, r) => {
		let onAbort = () => {
			clearTimeout(i), r(t?.reason instanceof Error ? t.reason : Error(`Aborted`));
		};
		let i = setTimeout(() => {
			t?.removeEventListener(`abort`, onAbort), n();
		}, e);
		t?.addEventListener(`abort`, onAbort, { once: !0 });
	});
}
function vercelSessionName(e) {
	return `eve-sbx-vercel-${createSandboxProviderIdentity({
		sessionId: e,
		version: 2
	}).slice(0, 32)}`;
}
function vercelIdentityOptions(e) {
	if (e === void 0) return;
	let t = /* @__PURE__ */ new Set([
		`fetch`,
		`projectId`,
		`signal`,
		`teamId`,
		`token`
	]);
	return Object.fromEntries(Object.entries(e).filter(([e]) => !t.has(e)));
}
function requireVercelSessionState(e) {
	if (!isObject(e) || e.version !== 3 || typeof e.sandboxName != `string`) throw invalidSandboxSessionStateError(`Vercel sandbox`);
	return {
		sandboxName: e.sandboxName,
		version: 3
	};
}
function requirePreparedVercelTemplate(e) {
	if (!isObject(e) || e.snapshotId !== void 0 && typeof e.snapshotId != `string`) throw invalidPreparedSandboxArtifactError(`Vercel sandbox`);
	return e.snapshotId === void 0 ? {} : { snapshotId: e.snapshotId };
}
function toVercelMounts(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, `mode` in t ? {
		drive: t.drive,
		mode: t.mode
	} : {
		drive: t.name,
		mode: `read-write`
	}]));
}
async function ensureTemplate(e) {
	let t = await e.loadSandboxModule();
	let n = await getNamedVercelSandbox({
		createOptions: e.createOptions,
		sandboxModule: t,
		sandboxName: e.templateKey
	});
	let r = n?.sourceSnapshotId;
	if (r !== void 0 && await isVercelSnapshotCreated({
		createOptions: e.createOptions,
		sandboxModule: t,
		snapshotId: r
	})) return e.context.log(`reusing prepared sandbox template`), r;
	let i = await prepareTemplateSnapshot(e, t);
	return await publishTemplatePointer(e, t, n, i).catch((t) => {
		e.context.log(`could not publish sandbox template: ${errorMessage(t)}`);
	}), i;
}
async function prepareTemplateSnapshot(e, t) {
	let n = await e.createSandbox({
		sandboxModule: t,
		createOptions: withBaseSetupNetworkPolicy({
			...e.createOptions,
			name: `${e.templateKey}-${randomBytes(4).toString(`hex`)}`,
			persistent: !1
		})
	});
	try {
		e.context.log(`preparing base runtime inside sandbox`), await ensureVercelSandboxBaseRuntime(n), await applyInitialVercelNetworkPolicy(n, e.createOptions.networkPolicy);
		let t = createVercelConnection(n);
		try {
			await e.context.populate(t);
		} finally {
			await sandboxConnectionDisposal(t)?.();
		}
		return await ensureVercelSandboxBaseRuntime(n), (await n.snapshot()).snapshotId;
	} finally {
		await n.delete().catch((t) => {
			e.context.log(`could not delete sandbox ${n.name}: ${errorMessage(t)}`);
		});
	}
}
async function publishTemplatePointer(e, t, n, r) {
	if (n !== null) try {
		await n.delete();
	} catch (e) {
		if (!isVercelSandboxMissingError(e)) throw e;
	}
	let { credentials: i, image: a, runtime: o, source: s, ...c } = e.createOptions;
	let l;
	try {
		l = await e.createSandbox({
			sandboxModule: t,
			createOptions: {
				...c,
				name: e.templateKey,
				persistent: !1,
				source: {
					snapshotId: r,
					type: `snapshot`
				}
			}
		});
	} catch (e) {
		if (isVercelSandboxNameConflictError(e)) return;
		throw e;
	}
	await stopVercelSandbox(l);
}
async function ensureUsableSession(e) {
	let ensureBaseRuntime = async (t) => {
		t.created && e.inheritsBaseRuntime || await ensureVercelSandboxBaseRuntime(t.sandbox);
	};
	try {
		return await ensureBaseRuntime(e.session), e.session;
	} catch (t) {
		if (e.session.created || !e.expired(t)) throw t;
	}
	try {
		await deleteUnusableVercelSandbox({
			createOptions: e.input.createOptions,
			sandboxModule: e.input.sandboxModule,
			sandboxName: e.session.sandbox.name
		});
	} catch (e) {
		if (!isVercelSandboxMissingError(e)) throw e;
	}
	let t = await ensureSession(e.input);
	return await ensureBaseRuntime(t), t;
}
const BASE_RUNTIME_PROTECTED_PATHS = [
	"/workspace",
	`/dev/fd`,
	`/proc/self/fd`,
	`/bin`,
	`/sbin`,
	`/etc`,
	`/usr/bin`,
	`/usr/sbin`,
	`/usr/local/bin`,
	`/usr/local/sbin`,
	`/home/vercel-sandbox/.local/bin`,
	`/lib`,
	`/lib64`,
	`/usr/lib`,
	`/usr/lib64`
];
function normalizeMountPath(e) {
	let t = posix.normalize(e).replace(/\/+$/u, ``);
	return t.length === 0 ? `/` : t;
}
function mountsDoNotShadowBaseRuntime(e) {
	if (e === void 0) return !0;
	for (let t of Object.keys(e)) {
		if (!t.startsWith(`/`)) return !1;
		let e = normalizeMountPath(t);
		if (!e.startsWith(`/`) || e === `/`) return !1;
		for (let t of BASE_RUNTIME_PROTECTED_PATHS) if (t === e || t.startsWith(`${e}/`) || e.startsWith(`${t}/`)) return !1;
	}
	return !0;
}
async function ensureSession(e) {
	let t = e.sessionKey;
	if (e.preferCreate !== !0) {
		let n = await getNamedVercelSandbox({
			createOptions: e.createOptions,
			sandboxModule: e.sandboxModule,
			sandboxName: t
		});
		if (n !== null) return await ensureVercelSandboxTags(n, e.tags), {
			created: !1,
			sandbox: n
		};
	}
	let n = createSessionCreateParams(e, t);
	e.tags !== void 0 && (n.tags = e.tags);
	try {
		return {
			created: !0,
			sandbox: await e.createSandbox({
				createOptions: n,
				sandboxModule: e.sandboxModule
			})
		};
	} catch (n) {
		if (e.preferCreate !== !0 && !isVercelSandboxNameConflictError(n)) throw n;
		let r = await getNamedVercelSandbox({
			...e,
			sandboxName: t
		}).catch(() => null);
		if (r === null) throw n;
		return await ensureVercelSandboxTags(r, e.tags), {
			created: !1,
			sandbox: r
		};
	}
}
function createSessionCreateParams(e, t) {
	let n = { ...e.createOptions };
	if (e.mounts !== void 0 && (n.mounts = e.mounts), e.snapshotId === void 0) return {
		...n,
		name: t,
		persistent: !0
	};
	let { image: r, runtime: i, source: a, ...o } = n;
	return {
		...o,
		name: t,
		persistent: !0,
		source: {
			snapshotId: e.snapshotId,
			type: `snapshot`
		}
	};
}
function isVercelSandboxReusable(e) {
	let t = e.currentSession();
	if (t.status !== `running`) return !1;
	let n = (t.startedAt ?? t.createdAt)?.getTime();
	return n === void 0 || t.timeout === void 0 || n + t.timeout > Date.now() + 15e3;
}
function createVercelConnection(e, t = { ok: !0 }) {
	let n;
	let r = !1;
	let i;
	let noteError = (e, n) => {
		!r && n?.aborted !== !0 && isVercelSandboxConnectionUnhealthyError(e) && (t.ok = !1);
	};
	let runTracked = async (e, t) => {
		try {
			return await (await activeTimeout()).run(e, t);
		} catch (e) {
			throw noteError(e, t), e;
		}
	};
	let activeTimeout = async () => {
		for (; i !== void 0;) await i;
		if (r) throw Error(`This sandbox handle belongs to a finished execution scope. Call ctx.getSandbox() in the current scope.`);
		return n ??= createVercelTimeout(e);
	};
	let close = (t = !1) => {
		let r = Promise.resolve(i).catch(() => void 0).then(async () => {
			let r = n;
			n = void 0, await r?.close(), t && await stopVercelSandbox(e);
		}).finally(() => {
			i === r && (i = void 0);
		});
		return i = r, r;
	};
	let a = createVercelNetworkPolicySetter(e);
	let o = {
		extensions: {
			name: e.name,
			setNetworkPolicy: (e, t) => runTracked(() => a(e, t))
		},
		async readFile(t) {
			let n = await (await activeTimeout()).acquire(t.signal);
			try {
				return normalizeVercelReadStream(await e.readFile({ path: t.path }, { signal: t.signal }), n, (e) => noteError(e, t.signal));
			} catch (e) {
				throw noteError(e, t.signal), n(), e;
			}
		},
		async removePath(t) {
			await runTracked(() => e.fs.rm(t.path, {
				force: t.force,
				recursive: t.recursive,
				signal: t.signal
			}), t.signal);
		},
		async spawn(t) {
			let n = await (await activeTimeout()).acquire(t.signal);
			try {
				let r = await e.runCommand({
					args: [`-lc`, t.command],
					cmd: `bash`,
					cwd: t.workingDirectory,
					detached: !0,
					env: t.env,
					signal: t.signal,
					stdin: t.stdin
				});
				let i = r.wait({ signal: t.signal }).catch((e) => {
					throw noteError(e, t.signal), e;
				});
				return i.then(n, n), adaptMultiplexedCommandToSandboxProcess({
					abortSignal: t.signal,
					command: {
						async kill() {
							try {
								await r.kill();
							} catch (e) {
								throw noteError(e, t.signal), e;
							} finally {
								n();
							}
						},
						logs: (e) => r.logs(e),
						wait: () => i
					},
					getOutput: (e) => e.stream,
					stdin: t.stdin === !0 ? r : void 0
				});
			} catch (e) {
				throw noteError(e, t.signal), n(), e;
			}
		},
		stop: () => close(!0),
		async writeFiles(t) {
			t.files.length !== 0 && await runTracked(async () => {
				await e.writeFiles(await resolveVercelWriteFiles(e, t.files, t.signal), { signal: t.signal });
			}, t.signal);
		}
	};
	let runSingleRequest = async (t, n) => {
		let r = await (await activeTimeout()).acquire(n.signal);
		let i;
		let a = !1;
		let o = !1;
		let killOnAbort = () => {
			a || o || i === void 0 || (o = !0, Promise.resolve(i.kill?.()).catch(() => void 0));
		};
		n.signal?.addEventListener(`abort`, killOnAbort, { once: !0 });
		try {
			let r = await e.runCommand({
				args: t,
				cmd: `bash`,
				cwd: n.workingDirectory,
				detached: !1,
				env: n.env,
				onStart(e) {
					i = e, n.signal?.aborted && killOnAbort();
				},
				signal: n.signal
			});
			a = !0;
			let [o, s] = await Promise.all([r.stdout(), r.stderr()]);
			return {
				exitCode: r.exitCode,
				stderr: s,
				stdout: o
			};
		} catch (e) {
			throw n.signal?.aborted && i !== void 0 && killOnAbort(), a = !0, n.signal?.aborted ? n.signal.reason : (noteError(e, n.signal), e);
		} finally {
			n.signal?.removeEventListener(`abort`, killOnAbort), r();
		}
	};
	return withConnectionFastPaths(o, {
		runFast: (e) => runSingleRequest([
			`--noprofile`,
			`--norc`,
			`-c`,
			e.command
		], e),
		runLogin: (e) => runSingleRequest([`-lc`, e.command], e),
		async spawnBounded(t) {
			let n = await (await activeTimeout()).acquire(t.signal);
			try {
				return await adaptStreamingCommandToSandboxProcess({
					abortSignal: t.signal,
					onRelease: n,
					start: async ({ onStart: n, stderr: r, stdout: i }) => {
						try {
							return await e.runCommand({
								args: [`-lc`, t.command],
								cmd: `bash`,
								cwd: t.workingDirectory,
								detached: !1,
								env: t.env,
								onStart: n,
								signal: t.signal,
								stderr: r,
								stdout: i
							});
						} catch (e) {
							throw noteError(e, t.signal), e;
						}
					}
				});
			} catch (e) {
				throw noteError(e, t.signal), n(), e;
			}
		},
		async writeCanonicalFiles(t) {
			t.files.length !== 0 && await runTracked(async () => {
				await e.writeFiles(t.files.map((e) => ({
					content: e.content,
					path: e.path
				})), { signal: t.signal });
			}, t.signal);
		}
	}), withSandboxConnectionDisposal(o, async () => {
		r = !0, await close();
	}, {
		isReusable: () => t.ok && isVercelSandboxReusable(e),
		reopen: () => createVercelConnection(e, t)
	});
}
async function resolveVercelWriteFiles(e, t, n) {
	let r = [];
	let i = [];
	let a = 0;
	for (let o of t) {
		let t = Buffer.byteLength(o.path) + 1;
		i.length > 0 && a + t > 65536 && (r.push(...await resolveVercelPaths(e, i, n)), i = [], a = 0), i.push(o.path), a += t;
	}
	return r.push(...await resolveVercelPaths(e, i, n)), t.map((e, t) => {
		let n = r[t];
		if (n === void 0 || !n.startsWith(`/`)) throw Error(`Failed to resolve Vercel Sandbox write path: ${e.path}`);
		return {
			content: e.content,
			path: n
		};
	});
}
async function resolveVercelPaths(e, t, n) {
	let r = await e.runCommand({
		args: [
			`-m`,
			`-z`,
			`--`,
			...t
		],
		cmd: `realpath`,
		signal: n
	});
	if (r.exitCode !== 0) {
		let e = (await r.stderr()).trim();
		throw Error(`Failed to resolve Vercel Sandbox write paths with realpath: ${e}`);
	}
	let i = (await r.stdout()).split(`\0`).slice(0, -1);
	if (i.length !== t.length) throw Error(`Failed to resolve Vercel Sandbox write paths: realpath printed ${i.length} paths for ${t.length} files.`);
	return i;
}
const DEFAULT_SANDBOX_TIMEOUT_MS = 18e5;
const VercelSandbox = defineSandboxProvider({
	name: `vercel`,
	environment: (e) => createVercelSandbox({ createOptions: e })
});
export { VercelSandbox };
