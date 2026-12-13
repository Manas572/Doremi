import "./eve129.mjs";
import { createHash } from "node:crypto";
import { Writable } from "node:stream";
const tag = process.env.EVE_SANDBOX_IMAGE_TAG?.trim() || `dockerfile-ab54608e02d2`;
const DEFAULT_EVE_SANDBOX_IMAGE = `ghcr.io/vercel/eve:${tag}`;
const VERCEL_EVE_SANDBOX_IMAGE = `vcr.vercel.com/vercel/eve/base:${tag}`;
function createSandboxProviderIdentity(e) {
	return createHash(`sha256`).update(serialize(e, /* @__PURE__ */ new WeakSet())).digest(`hex`);
}
function serialize(e, t) {
	if (e === null || typeof e == `boolean` || typeof e == `number` || typeof e == `string`) return JSON.stringify(e);
	if (e === void 0) return `undefined`;
	if (typeof e == `function`) return `function:${e.toString()}`;
	if (Array.isArray(e)) return `[${e.map((e) => serialize(e, t)).join(`,`)}]`;
	if (typeof e != `object`) throw Error(`Unsupported sandbox provider identity value: ${typeof e}`);
	if (t.has(e)) throw Error(`Sandbox provider identity values cannot be circular.`);
	t.add(e);
	let n = `{${Object.entries(e).filter(([, e]) => e !== void 0).sort(([e], [t]) => e.localeCompare(t)).map(([e, n]) => `${JSON.stringify(e)}:${serialize(n, t)}`).join(`,`)}}`;
	return t.delete(e), n;
}
function invalidSandboxSessionStateError(e) {
	return Error(`Invalid ${e} session state. This session's recorded sandbox state does not match the format this eve version expects, usually because the session started under a different eve version. Start a new session to get a fresh sandbox.`);
}
function invalidPreparedSandboxArtifactError(e) {
	return Error(`Invalid prepared ${e} artifact. The artifact recorded by \`eve build\` does not match the format this eve version expects, usually because the build used a different eve version. Run \`eve build\` with the eve version this runtime uses, then redeploy.`);
}
function createOutputChannel() {
	let e = !1;
	let t;
	return {
		stream: new ReadableStream({
			cancel() {
				e = !0;
			},
			start(e) {
				t = e;
			}
		}),
		close() {
			e || t.close();
		},
		enqueue(n) {
			e || t.enqueue(n);
		},
		error(n) {
			e || t.error(n);
		}
	};
}
function createChannelWritable(e) {
	let t = new Writable({ write(t, n, r) {
		let i = typeof t == `string` ? Buffer.from(t, n) : new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
		e.enqueue(i), r();
	} });
	return t.on(`error`, () => void 0), t;
}
function createStdinStream(e, t) {
	let n;
	return new WritableStream({
		start(e) {
			n = AbortSignal.any([...t, e.signal]);
		},
		async write(t) {
			await e.writeStdin(t, { abortSignal: n });
		},
		async close() {
			await e.closeStdin({ abortSignal: n });
		},
		async abort() {
			let n = AbortSignal.any([...t]);
			n.aborted || await e.closeStdin({ abortSignal: n });
		}
	});
}
async function adaptStreamingCommandToSandboxProcess(e) {
	let { abortSignal: t, onRelease: n } = e;
	let r = createOutputChannel();
	let i = createOutputChannel();
	let a = Promise.withResolvers();
	let o = !1;
	let s = !1;
	let c;
	let l;
	let releaseOnce = () => {
		s || (s = !0, n?.());
	};
	let kill = () => c ??= Promise.resolve().then(async () => {
		await l?.kill?.(), releaseOnce();
	});
	let killOnAbort = () => {
		!o && l !== void 0 && kill().catch(() => void 0);
	};
	let disarmKill = () => t?.removeEventListener(`abort`, killOnAbort);
	t?.addEventListener(`abort`, killOnAbort, { once: !0 });
	let u = Promise.resolve().then(() => e.start({
		onStart(e) {
			l = e, a.resolve(e), t?.aborted && killOnAbort();
		},
		stderr: createChannelWritable(i),
		stdout: createChannelWritable(r)
	})).then((e) => (l ??= e, a.resolve(e), o = !0, disarmKill(), releaseOnce(), r.close(), i.close(), { exitCode: e.exitCode }), (e) => {
		t?.aborted && l !== void 0 && kill().catch(() => void 0), a.reject(e), o = !0, disarmKill(), releaseOnce();
		let n = t?.aborted ? t.reason : e;
		throw r.error(n), i.error(n), n;
	});
	return u.catch(() => void 0), await a.promise, {
		stderr: i.stream,
		stdout: r.stream,
		wait: () => u,
		kill
	};
}
function adaptMultiplexedCommandToSandboxProcess(e) {
	let { abortSignal: t, command: n } = e;
	let r = new TextEncoder();
	let i = createOutputChannel();
	let a = createOutputChannel();
	let o = {
		stderr: a,
		stdout: i
	};
	let s = (async () => {
		try {
			for await (let i of n.logs({ signal: t })) o[e.getOutput(i)].enqueue(r.encode(i.data));
			i.close(), a.close();
		} catch (e) {
			let n = t?.aborted ? t.reason : e;
			throw i.error(n), a.error(n), n;
		}
	})();
	let c;
	let l;
	let u = new AbortController();
	let kill = () => (u.abort(), l ??= Promise.resolve().then(() => n.kill()));
	let killOnAbort = () => void kill().catch(() => void 0);
	let disarmKill = () => t?.removeEventListener(`abort`, killOnAbort);
	return t?.aborted && killOnAbort(), t?.addEventListener(`abort`, killOnAbort, { once: !0 }), s.then(disarmKill, () => void 0), {
		stdin: e.stdin === void 0 ? void 0 : createStdinStream(e.stdin, t === void 0 ? [u.signal] : [u.signal, t]),
		stderr: a.stream,
		stdout: i.stream,
		wait() {
			return c ??= Promise.resolve().then(async () => {
				let e = await n.wait({ signal: t });
				return disarmKill(), await s, { exitCode: e.exitCode };
			});
		},
		kill
	};
}
function buildDockerBaseSetupScript() {
	return [
		`set -e`,
		`mkdir -p /workspace`,
		`command -v bash >/dev/null 2>&1 || { echo "the sandbox image must provide bash" >&2; exit 70; }`,
		`if [ ! /dev/fd -ef /proc/self/fd ]; then`,
		`  [ ! -e /dev/fd ] || { echo "the sandbox runtime must expose open descriptors through /dev/fd" >&2; exit 70; }`,
		`  [ -d /proc/self/fd ] || { echo "the sandbox runtime must provide /proc/self/fd" >&2; exit 70; }`,
		`  ln -s /proc/self/fd /dev/fd 2>/dev/null || [ /dev/fd -ef /proc/self/fd ]`,
		`fi`,
		`test /dev/fd -ef /proc/self/fd || { echo "the sandbox runtime must expose open descriptors through /dev/fd" >&2; exit 70; }`
	].join(`
`);
}
export { DEFAULT_EVE_SANDBOX_IMAGE, VERCEL_EVE_SANDBOX_IMAGE, adaptMultiplexedCommandToSandboxProcess, adaptStreamingCommandToSandboxProcess, buildDockerBaseSetupScript, createSandboxProviderIdentity, invalidPreparedSandboxArtifactError, invalidSandboxSessionStateError };
