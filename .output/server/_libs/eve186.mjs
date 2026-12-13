import { isErrnoCode, isObject } from "./eve7.mjs";
import { toErrorMessage } from "./eve40.mjs";
import { DEFAULT_EVE_SANDBOX_IMAGE, adaptMultiplexedCommandToSandboxProcess, buildDockerBaseSetupScript, createSandboxProviderIdentity, invalidPreparedSandboxArtifactError, invalidSandboxSessionStateError } from "./eve180.mjs";
import "./eve167.mjs";
import "./eve129.mjs";
import { SANDBOX_AGENT_ENV, SandboxSessionGoneError, SandboxTemplateNotProvisionedError } from "./eve168.mjs";
import { withConnectionFastPaths } from "./eve65.mjs";
import { shellQuote } from "./eve185.mjs";
import "./eve187.mjs";
import { pathToFileURL } from "node:url";
import { basename, dirname, join, resolve } from "node:path";
import { existsSync } from "node:fs";
import { createHash, randomUUID } from "node:crypto";
import { access, chmod, cp, lstat, mkdir, mkdtemp, readFile, rename, rm, utimes, writeFile } from "node:fs/promises";
import { Readable, Writable } from "node:stream";
import { tmpdir } from "node:os";
import { spawn, spawnSync } from "node:child_process";
import { dirname as dirname$1 } from "node:path/posix";
var DockerUnavailableError = class extends Error {
	hint = "Install and start Docker Desktop, OrbStack, Colima, or another runtime exposing a Docker-compatible `docker` CLI (or point EVE_DOCKER_PATH at one, e.g. Podman). Alternatively use the dependency-free JustBashSandbox, VercelSandbox, or DefaultSandbox to pick by availability.";
	constructor(e) {
		super("The Docker sandbox provider requires Docker, but the `docker` CLI was not found.", { cause: e }), this.name = `DockerUnavailableError`;
	}
};
var DockerDaemonUnavailableError = class extends Error {
	hint = "Start Docker Desktop (or your Docker-compatible runtime) and retry. Alternatively use the dependency-free JustBashSandbox (installed automatically by `eve dev`, or `pnpm add -D just-bash`), VercelSandbox, or DefaultSandbox to pick by availability.";
	constructor(e) {
		super(`The Docker sandbox provider requires a running Docker daemon, but it is not reachable. Docker reported: ${e}`), this.name = `DockerDaemonUnavailableError`;
	}
};
async function assertDockerDaemonAvailable(e) {
	let t = await e.run([
		`version`,
		`--format`,
		`{{.Server.Version}}`
	]);
	if (t.exitCode !== 0) throw new DockerDaemonUnavailableError(firstLine(t.stderr) || `exit ${t.exitCode}`);
}
function resolveDockerExecutable() {
	let e = process.env.EVE_DOCKER_PATH?.trim();
	return e !== void 0 && e.length > 0 ? e : `docker`;
}
let cachedLinuxDockerAvailability;
function isLinuxDockerDaemonAvailableSync() {
	return cachedLinuxDockerAvailability ??= readAdoptedAvailability() ?? probeLinuxDockerDaemonSync(), cachedLinuxDockerAvailability;
}
function readAdoptedAvailability() {
	let e = process.env["EVE_DEVELOPMENT_LINUX_DOCKER_AVAILABLE"];
	return e === `1` || e !== `0` && void 0;
}
function probeLinuxDockerDaemonSync() {
	try {
		let e = spawnSync(resolveDockerExecutable(), [
			`version`,
			`--format`,
			`{{.Server.Os}}`
		], {
			encoding: `utf8`,
			stdio: [
				`ignore`,
				`pipe`,
				`ignore`
			],
			timeout: 5e3,
			windowsHide: !0
		});
		return e.status === 0 && e.stdout.trim().toLowerCase() === `linux`;
	} catch {
		return !1;
	}
}
function createDockerCli() {
	return {
		async run(e, t = {}) {
			throwIfAborted(t.signal);
			let n = spawn(resolveDockerExecutable(), e, {
				signal: t.signal,
				stdio: [
					t.stdin === void 0 ? `ignore` : `pipe`,
					`pipe`,
					`pipe`
				],
				windowsHide: !0
			});
			let r = [];
			let i = [];
			n.stdout?.on(`data`, (e) => r.push(e)), n.stderr?.on(`data`, (e) => i.push(e)), t.stdin !== void 0 && n.stdin?.end(t.stdin);
			let a = await new Promise((e, t) => {
				n.on(`error`, (e) => t(adaptSpawnError(e))), n.on(`close`, (t) => e(t ?? 1));
			});
			let o = Buffer.concat(r);
			return {
				exitCode: a,
				stderr: Buffer.concat(i).toString(`utf8`),
				stdout: o.toString(`utf8`),
				stdoutBytes: o
			};
		},
		stream(e, t = {}) {
			throwIfAborted(t.signal);
			let n = spawn(resolveDockerExecutable(), e, {
				signal: t.signal,
				stdio: [
					`pipe`,
					`pipe`,
					`pipe`
				],
				windowsHide: !0
			});
			t.stdin !== !0 && n.stdin.end();
			let r = new Promise((e, t) => {
				n.on(`error`, (e) => t(adaptSpawnError(e))), n.on(`close`, (t) => e(t ?? 1));
			});
			return r.catch(() => {}), {
				stdin: t.stdin === !0 ? Writable.toWeb(n.stdin) : void 0,
				stdout: Readable.toWeb(n.stdout),
				stderr: Readable.toWeb(n.stderr),
				async wait() {
					return { exitCode: await r };
				},
				async kill() {
					n.kill(`SIGKILL`), await r.catch(() => {});
				}
			};
		}
	};
}
function adaptSpawnError(e) {
	return e.code === `ENOENT` ? new DockerUnavailableError(e) : e.code === `ABORT_ERR` ? new DOMException(`The operation was aborted.`, `AbortError`) : e;
}
function throwIfAborted(e) {
	if (e?.aborted) throw new DOMException(`The operation was aborted.`, `AbortError`);
}
function firstLine(e) {
	return e.split(`
`, 1)[0]?.trim() ?? ``;
}
function expectDockerSuccess(e, t) {
	if (e.exitCode !== 0) {
		let n = e.stderr.trim() || e.stdout.trim() || `exit code ${e.exitCode}`;
		throw Error(`Failed to ${t}: ${n}`);
	}
}
function getDevelopmentSandboxRunId() {
	let e = process.env["EVE_DEVELOPMENT_SANDBOX_RUN_ID"];
	return e === void 0 || e.trim() === `` ? void 0 : e;
}
function withDevelopmentSandboxTags(e) {
	let t = getDevelopmentSandboxRunId();
	return t === void 0 ? e : {
		...e,
		["devRunId"]: t
	};
}
const DOCKER_KEEPALIVE_ARGS = [`-c`, `sleep 2147483647`];
async function startDockerContainer(e) {
	let t = [
		`run`,
		`-d`,
		`--name`,
		e.containerName,
		`--label`,
		`eve.sandbox=1`,
		`--label`,
		`eve.sandbox.role=${e.role}`
	];
	for (let [n, r] of Object.entries(withDevelopmentSandboxTags(e.tags) ?? {})) t.push(`--label`, `eve.sandbox.tag.${n}=${r}`);
	for (let [n, r] of Object.entries({
		...SANDBOX_AGENT_ENV,
		...e.options.env
	})) t.push(`-e`, `${n}=${r}`);
	e.initialNetworkPolicy === `deny-all` && t.push(`--network`, `none`), e.resourcesPath !== void 0 && t.push(`--mount`, `type=bind,src=${e.resourcesPath},dst=/eve/resources,readonly`), t.push(`--workdir`, "/workspace", `--entrypoint`, `/bin/sh`, e.image, ...DOCKER_KEEPALIVE_ARGS), expectDockerSuccess(await e.cli.run(t), `start sandbox container "${e.containerName}" from "${e.image}"`);
}
async function runDockerBaseSetup(e, t) {
	expectDockerSuccess(await e.run([
		`exec`,
		`--user`,
		`root`,
		t,
		`/bin/sh`,
		`-c`,
		buildDockerBaseSetupScript()
	]), `prepare base runtime in sandbox container "${t}"`);
}
async function stopDockerContainerIfRunning(e, t) {
	await e.run([
		`stop`,
		`-t`,
		`0`,
		t
	]).catch(() => {});
}
function assertDockerNetworkPolicy(e) {
	if (e !== `allow-all` && e !== `deny-all`) throw Error(`The local Docker sandbox provider supports only the "allow-all" and "deny-all" network policies. Domain-level allow-lists and credential brokering require the Vercel provider (VercelSandbox).`);
}
async function setDockerNetworkPolicy(e, t, n) {
	assertDockerNetworkPolicy(n);
	let r = await e.run([
		`container`,
		`inspect`,
		`--format`,
		`{{json .NetworkSettings.Networks}}`,
		t
	]);
	expectDockerSuccess(r, `inspect networks of sandbox container "${t}"`);
	let i = JSON.parse(r.stdout.trim() === `` ? `{}` : r.stdout);
	if (typeof i != `object` || !i) throw Error(`Docker returned invalid network settings for "${t}".`);
	let a = Object.keys(i);
	if (n === `deny-all`) for (let n of a) expectDockerSuccess(await e.run([
		`network`,
		`disconnect`,
		`--force`,
		n,
		t
	]), `disconnect sandbox container "${t}" from network "${n}"`);
	else a.includes(`bridge`) || (a.includes(`none`) && expectDockerSuccess(await e.run([
		`network`,
		`disconnect`,
		`--force`,
		`none`,
		t
	]), `detach sandbox container "${t}" from the none network`), expectDockerSuccess(await e.run([
		`network`,
		`connect`,
		`bridge`,
		t
	]), `connect sandbox container "${t}" to the bridge network`));
}
const DOCKER_SPAWN_PID_FILE_PREFIX = `/tmp/.eve-sbx-spawn-`;
function createDockerConnection(e) {
	let { cli: t, containerIdentity: n } = e;
	async function killSpawnTree(e) {
		await t.run([
			`exec`,
			n,
			`bash`,
			`-c`,
			`pid_file="$1"
target="$(cat "$pid_file" 2>/dev/null)" || exit 0
[ -n "$target" ] || exit 0
kill_tree() {
  local parent="$1" dir child ppid line
  for dir in /proc/[0-9]*; do
    child="\${dir#/proc/}"
    ppid=""
    while IFS= read -r line; do
      case "$line" in
        PPid:*) ppid="\${line#PPid:}"; ppid="\${ppid//[^0-9]/}"; break ;;
      esac
    done < "$dir/status" 2>/dev/null
    [ "$ppid" = "$parent" ] && kill_tree "$child"
  done
  kill -9 "$parent" 2>/dev/null
}
kill_tree "$target"
rm -f "$pid_file"
exit 0`,
			`eve-kill-tree`,
			e
		]).catch(() => {});
	}
	return withConnectionFastPaths({
		extensions: { setNetworkPolicy: (e) => setDockerNetworkPolicy(t, n, e) },
		async spawn(e) {
			let r = [
				`exec`,
				...e.stdin === !0 ? [`-i`] : [],
				`-w`,
				e.workingDirectory
			];
			for (let [t, n] of Object.entries(e.env)) r.push(`-e`, `${t}=${n}`);
			let i = `${DOCKER_SPAWN_PID_FILE_PREFIX}${randomUUID()}.pid`;
			let a = `echo "$$" > ${shellQuote(i)}; bash -lc ${shellQuote(e.command)}; status=$?; rm -f ${shellQuote(i)}; exit $status`;
			r.push(n, `bash`, `-c`, a);
			let o = t.stream(r, {
				signal: e.signal,
				stdin: e.stdin
			});
			return e.signal?.addEventListener(`abort`, () => void killSpawnTree(i), { once: !0 }), {
				stdin: o.stdin,
				stdout: o.stdout,
				stderr: o.stderr,
				async wait() {
					return await o.wait();
				},
				async kill() {
					await killSpawnTree(i), await o.kill();
				}
			};
		},
		async readFile(e) {
			let r = shellQuote(e.path);
			let i = await t.run([
				`exec`,
				n,
				`sh`,
				`-c`,
				`if [ -e ${r} ]; then exec cat ${r}; else exit 43; fi`
			], { signal: e.signal });
			return i.exitCode === 43 ? null : (expectDockerSuccess(i, `read "${e.path}" from sandbox container`), i.stdoutBytes);
		},
		async removePath(e) {
			let r = `${e.recursive === !0 ? `r` : ``}${e.force === !0 ? `f` : ``}`;
			let i = [
				`exec`,
				n,
				`rm`,
				...r.length > 0 ? [`-${r}`] : [],
				`--`,
				e.path
			];
			expectDockerSuccess(await t.run(i, { signal: e.signal }), `remove "${e.path}" from sandbox container`);
		},
		stop: () => stopDockerContainerIfRunning(t, n),
		async writeFiles(e) {
			for (let r of e.files) expectDockerSuccess(await t.run([
				`exec`,
				`-i`,
				n,
				`sh`,
				`-c`,
				`mkdir -p ${shellQuote(dirname$1(r.path))} && cat > ${shellQuote(r.path)}`
			], {
				signal: e.signal,
				stdin: r.content
			}), `write "${r.path}" into sandbox container`);
		}
	}, { async runFast(e) {
		let r = [
			`exec`,
			`-w`,
			e.workingDirectory
		];
		for (let [t, n] of Object.entries(e.env)) r.push(`-e`, `${t}=${n}`);
		if (r.push(n, `bash`, `--noprofile`, `--norc`, `-c`), e.signal === void 0) {
			let n = await t.run([...r, e.command]);
			return {
				exitCode: n.exitCode,
				stderr: n.stderr,
				stdout: n.stdout
			};
		}
		let i = `${DOCKER_SPAWN_PID_FILE_PREFIX}${randomUUID()}.pid`;
		let a = shellQuote(i);
		let o = `echo "$$" > ${a}; (eval ${shellQuote(e.command)}); status=$?; rm -f ${a}; exit $status`;
		let onAbort = () => void killSpawnTree(i);
		e.signal.addEventListener(`abort`, onAbort, { once: !0 });
		try {
			let n = await t.run([...r, o], { signal: e.signal });
			return {
				exitCode: n.exitCode,
				stderr: n.stderr,
				stdout: n.stdout
			};
		} finally {
			e.signal.removeEventListener(`abort`, onAbort);
		}
	} });
}
const DEFAULT_DOCKER_SANDBOX_IMAGE = DEFAULT_EVE_SANDBOX_IMAGE;
function resolveDockerSandboxOptions(e = {}) {
	return {
		env: e.env ?? {},
		image: e.image ?? DEFAULT_DOCKER_SANDBOX_IMAGE,
		pullPolicy: e.pullPolicy ?? `if-not-present`
	};
}
function createDockerSandboxOptionsHash(e) {
	return createHash(`sha256`).update(JSON.stringify(dockerOptionsForHash(e))).digest(`hex`).slice(0, 20);
}
function dockerOptionsForHash(e) {
	return {
		env: sortStringRecord(e.env),
		image: e.image,
		pullPolicy: e.pullPolicy
	};
}
function sortStringRecord(e) {
	return Object.fromEntries(Object.entries(e).sort(([e], [t]) => e.localeCompare(t)));
}
function dockerTemplateImageReference(e) {
	return dockerTemplateImageReferenceFromTag(dockerTemplateImageTag(e));
}
function dockerTemplateImageReferenceFromTag(e) {
	return `eve-sandbox-template:${e}`;
}
function dockerTemplateImageTag(e) {
	return `${e.templateKey.toLowerCase()}-${e.optionsHash}`;
}
function resolveDockerTemplateMarkerPath(e, t) {
	return join(resolveDockerTemplateMarkersDirectory(e), dockerTemplateImageTag(t));
}
async function touchDockerTemplateMarker(e, t) {
	await mkdir(dirname(e), { recursive: !0 });
	try {
		let t = /* @__PURE__ */ new Date();
		await utimes(e, t, t);
	} catch {
		await writeFile(e, `${t}\n`);
	}
}
async function dockerImageExists(e, t) {
	return (await e.run([
		`image`,
		`inspect`,
		`--format`,
		`{{.Id}}`,
		t
	])).exitCode === 0;
}
async function commitDockerTemplateImage(e) {
	let t = await e.cli.run([
		`commit`,
		`--change`,
		`LABEL eve.sandbox=1`,
		`--change`,
		`LABEL eve.sandbox.role=template`,
		`--change`,
		`LABEL eve.sandbox.template-key=${e.templateKey}`,
		e.containerIdentity,
		e.imageReference
	]);
	if (t.exitCode === 0) return `committed`;
	let n = !1;
	if (/already(?:\s*|-)?exists/iu.test(`${t.stderr}\n${t.stdout}`)) {
		for (let t of [
			0,
			25,
			50,
			100,
			200,
			400,
			800
		]) if (t > 0 && await new Promise((e) => setTimeout(e, t)), await dockerImageExists(e.cli, e.imageReference)) {
			n = !0;
			break;
		}
	}
	return n || expectDockerSuccess(t, `commit sandbox template image "${e.imageReference}"`), `reused`;
}
const DOCKER_PULL_RETRY_DELAYS_MS = [1e3, 3e3];
const TRANSIENT_DOCKER_PULL_ERROR_RE = /(?:\bEOF\b|unexpected EOF|connection reset|TLS handshake timeout|i\/o timeout|timeout awaiting response headers|temporary failure in name resolution|server misbehaving|received unexpected HTTP status: 5\d\d|502 Bad Gateway|503 Service Unavailable|504 Gateway Timeout|toomanyrequests|429 Too Many Requests)/iu;
function isTransientDockerPullError(e) {
	return TRANSIENT_DOCKER_PULL_ERROR_RE.test(e);
}
async function pullDockerBaseImage(e, t, n, r) {
	let i = await e.run([`pull`, t]);
	for (let a of r) {
		if (i.exitCode === 0) return;
		if (!isTransientDockerPullError(`${i.stderr}\n${i.stdout}`)) break;
		if (a > 0 && await new Promise((e) => setTimeout(e, a)), n !== `always` && await dockerImageExists(e, t)) return;
		i = await e.run([`pull`, t]);
	}
	expectDockerSuccess(i, `pull base image "${t}"`);
}
async function ensureDockerBaseImage(e, t, n = DOCKER_PULL_RETRY_DELAYS_MS) {
	if (t.pullPolicy === `always`) await pullDockerBaseImage(e, t.image, t.pullPolicy, n);
	else if (!await dockerImageExists(e, t.image)) {
		if (t.pullPolicy === `never`) throw Error(`The local sandbox base image "${t.image}" is not present locally and pullPolicy is "never". Pull the image manually or relax the pull policy.`);
		await pullDockerBaseImage(e, t.image, t.pullPolicy, n);
	}
}
function resolveDockerTemplateMarkersDirectory(e) {
	return join(e, `docker`, `templates`);
}
async function materializeSandboxDockerfile(e) {
	let t;
	try {
		t = await e.files.read(`Dockerfile`);
	} catch (e) {
		if (e instanceof Error && `code` in e && e.code === `ENOENT`) return;
		throw e;
	}
	let n = await e.files.list();
	let r = createHash(`sha256`);
	let i = await Promise.all(n.map(async (t) => ({
		content: await e.files.read(t),
		path: t
	})));
	for (let e of i) r.update(e.path).update(`\0`).update(e.content).update(`\0`);
	let a = r.digest(`hex`);
	let o = join(e.storagePath, `dockerfiles`, a);
	try {
		return await access(join(o, `Dockerfile`)), {
			contentHash: a,
			contextPath: o,
			path: join(o, `Dockerfile`)
		};
	} catch (e) {
		if (!isFileNotFoundError(e)) throw e;
	}
	let s = `${o}.${randomUUID()}.tmp`;
	await Promise.all(i.map(async (e) => {
		let t = join(s, e.path);
		await mkdir(dirname(t), { recursive: !0 }), await writeFile(t, e.content);
	})), n.includes(`Dockerfile`) || (await mkdir(s, { recursive: !0 }), await writeFile(join(s, `Dockerfile`), t)), await mkdir(dirname(o), { recursive: !0 });
	try {
		await rename(s, o);
	} catch (e) {
		try {
			await access(join(o, `Dockerfile`));
		} catch {
			throw e;
		}
	} finally {
		await rm(s, {
			force: !0,
			recursive: !0
		});
	}
	return {
		contentHash: a,
		contextPath: o,
		path: join(o, `Dockerfile`)
	};
}
function dockerfileImageReference(e) {
	return `eve-sandbox-dockerfile:${createHash(`sha256`).update(`${e.templateKey}:${e.dockerfile.contentHash}`).digest(`hex`).slice(0, 24)}`;
}
async function buildSandboxDockerfile(e) {
	expectDockerSuccess(await e.cli.run([
		`build`,
		`--file`,
		e.dockerfile.path,
		`--tag`,
		e.imageReference,
		e.dockerfile.contextPath
	]), `build sandbox Dockerfile "${e.dockerfile.path}"`);
}
function isFileNotFoundError(e) {
	return e instanceof Error && `code` in e && e.code === `ENOENT`;
}
const DOCKER_PROVIDER_NAME = `docker`;
const templatePreparations = /* @__PURE__ */ new Map();
function createDockerSandboxProvider(e, t) {
	let n = t ?? createDockerCli();
	let r = resolveDockerSandboxOptions(e);
	let i = createDockerSandboxOptionsHash(r);
	let a;
	function ensureDaemon() {
		return a ??= assertDockerDaemonAvailable(n).catch((e) => {
			throw a = void 0, e;
		}), a;
	}
	async function inspectContainerRunning(e) {
		let t = await n.run([
			`container`,
			`inspect`,
			`--format`,
			`{{.State.Running}}`,
			e
		]);
		if (t.exitCode === 0) return t.stdout.trim() === `true`;
		/no such (?:container|object)/iu.test(t.stderr) || (a = void 0, expectDockerSuccess(t, `inspect sandbox session container "${e}"`));
	}
	async function openDockerSession(e, t, i, a, o) {
		await ensureDaemon();
		let s = await inspectContainerRunning(a);
		if (s === void 0) {
			if (!o) throw new SandboxSessionGoneError(`Docker sandbox session container "${a}" no longer exists.`);
			let c = requirePreparedDockerArtifact(i);
			if (!await dockerImageExists(n, c.imageReference)) throw new SandboxTemplateNotProvisionedError({
				providerName: "docker",
				reason: "The Docker daemon has no image with that name: it was removed, for example by `docker image prune -a`, or the build used another Docker daemon.",
				templateKey: c.imageReference
			});
			try {
				await startDockerContainer({
					cli: n,
					containerName: a,
					image: c.imageReference,
					initialNetworkPolicy: t?.networkPolicy ?? `allow-all`,
					options: r,
					role: `session`,
					tags: {
						agent: e.session.id,
						sessionId: e.session.id
					}
				}), s = !0;
			} catch (e) {
				if (s = /is already in use/u.test(toErrorMessage(e)) ? await inspectContainerRunning(a) : void 0, s === void 0) throw e;
			}
		}
		return s || expectDockerSuccess(await n.run([`start`, a]), `restart sandbox session container "${a}"`), createDockerConnection({
			cli: n,
			containerIdentity: await resolveDockerHandleIdentity(n, a)
		});
	}
	return {
		async onSessionEnd(e, t, { signal: r }) {
			await ensureDaemon();
			let i = t?.containerName ?? dockerSessionName(e);
			let a = await n.run([
				`rm`,
				`-f`,
				i
			], { signal: r });
			a.exitCode !== 0 && !/no such container/iu.test(a.stderr) && expectDockerSuccess(a, `delete sandbox session container "${i}"`);
		},
		async onSessionIdle(e, t, { signal: r }) {
			await ensureDaemon();
			let i = t?.containerName ?? dockerSessionName(e);
			let a = await n.run([
				`stop`,
				`-t`,
				`0`,
				i
			], { signal: r });
			a.exitCode !== 0 && !/no such container/iu.test(a.stderr) && expectDockerSuccess(a, `stop idle sandbox session container "${i}"`);
		},
		async prepare(e) {
			e.log(`checking Docker daemon`), await ensureDaemon();
			let t = await materializeSandboxDockerfile({
				files: e.files,
				storagePath: e.storagePath
			});
			let a = e.templateKey({
				dockerfile: t?.contentHash,
				optionsHash: i,
				version: 2
			}).slice(0, 24);
			let o = {
				optionsHash: i,
				templateKey: a
			};
			let s = dockerTemplateImageReference(o);
			let c = resolveDockerTemplateMarkerPath(e.storagePath, o);
			let l = templatePreparations.get(s);
			if (l !== void 0) return await l, await touchDockerTemplateMarker(c, s), { imageReference: s };
			let u = (async () => {
				if (e.log(`checking cached template image "${s}"`), await dockerImageExists(n, s)) {
					e.log(`reusing cached template image`);
					return;
				}
				let i = await e.resourcesDirectory();
				let o = r.image;
				t === void 0 ? (e.log(`checking base image "${r.image}"`), await ensureDockerBaseImage(n, r)) : (o = dockerfileImageReference({
					dockerfile: t,
					templateKey: a
				}), e.log(`building sandbox Dockerfile "${t.path}"`), await buildSandboxDockerfile({
					cli: n,
					dockerfile: t,
					imageReference: o
				}));
				let c = `${a}-build-${randomUUID().slice(0, 8)}`;
				e.log(`starting template build container`), await startDockerContainer({
					cli: n,
					containerName: c,
					image: o,
					initialNetworkPolicy: `allow-all`,
					options: r,
					resourcesPath: i,
					role: `template-build`
				});
				try {
					let t = await resolveDockerHandleIdentity(n, c);
					e.log(`preparing base runtime inside container`), await runDockerBaseSetup(n, t), await e.populate(createDockerConnection({
						cli: n,
						containerIdentity: t
					}), i === void 0 ? void 0 : { mountedAt: "/eve/resources" }), e.log(`stopping template build container`), expectDockerSuccess(await n.run([
						`stop`,
						`-t`,
						`0`,
						t
					]), `stop template build container "${c}"`), e.log(`committing template image "${s}"`), await commitDockerTemplateImage({
						cli: n,
						containerIdentity: t,
						imageReference: s,
						templateKey: a
					}) === `reused` && e.log(`reusing concurrently published template image`);
				} finally {
					await n.run([
						`rm`,
						`-f`,
						c
					]).catch(() => {}), t !== void 0 && await n.run([`rmi`, o]).catch(() => {});
				}
			})().finally(() => {
				templatePreparations.delete(s);
			});
			return templatePreparations.set(s, u), await u, await touchDockerTemplateMarker(c, s), { imageReference: s };
		},
		async resume(e, t, n) {
			return await openDockerSession(e, void 0, t, requireDockerSessionState(n).containerName, !1);
		},
		async start(e, t, n) {
			t?.networkPolicy !== void 0 && assertDockerNetworkPolicy(t.networkPolicy);
			let r = dockerSessionName(e);
			return {
				connection: await openDockerSession(e, t, n, r, !0),
				state: {
					containerName: r,
					version: 2
				}
			};
		}
	};
}
function dockerSessionName(e) {
	return `eve-sbx-${createSandboxProviderIdentity({
		namespace: e.storagePath,
		sessionId: e.session.id,
		version: 2
	}).slice(0, 32)}`;
}
function requirePreparedDockerArtifact(e) {
	if (!isObject(e) || typeof e.imageReference != `string`) throw invalidPreparedSandboxArtifactError(`Docker sandbox`);
	return { imageReference: e.imageReference };
}
function requireDockerSessionState(e) {
	if (!isObject(e) || e.version !== 2 || typeof e.containerName != `string`) throw invalidSandboxSessionStateError(`Docker sandbox`);
	return {
		containerName: e.containerName,
		version: 2
	};
}
async function resolveDockerHandleIdentity(e, t) {
	let n = await e.run([
		`container`,
		`inspect`,
		`--format`,
		`{{.Id}}`,
		t
	]);
	expectDockerSuccess(n, `resolve sandbox container identity for "${t}"`);
	let r = n.stdout.trim();
	if (r.length === 0) throw Error(`Docker returned an empty identity for sandbox container "${t}".`);
	return r;
}
async function pathExists(e) {
	try {
		return await access(e), !0;
	} catch {
		return !1;
	}
}
async function copyDirectoryAtomically(e, t) {
	let n = `${t}.${randomUUID()}.tmp`;
	await rm(n, {
		force: !0,
		recursive: !0
	}), await mkdir(dirname(t), { recursive: !0 });
	try {
		await cp(e, n, {
			recursive: !0,
			verbatimSymlinks: !0
		}), await rename(n, t);
	} catch (e) {
		if (await rm(n, {
			force: !0,
			recursive: !0
		}).catch(() => {}), await pathExists(t)) return;
		throw e;
	}
}
async function touchDirectory(e) {
	let t = /* @__PURE__ */ new Date();
	await utimes(e, t, t);
}
function resolveLocalProviderTemplateRootPath(e, t, n) {
	return join(resolveLocalProviderTemplatesDirectory(e, t), n);
}
function resolveLocalProviderTemplatesDirectory(e, t) {
	return join(e, t, `templates`);
}
function resolveLocalProviderSessionRootPath(e, t, n) {
	return join(e, t, `sessions`, n);
}
async function importInstalledEnginePackage(e) {
	return await import(await resolveInstalledEnginePackageEntrypointHref(e));
}
async function importOptionalEnginePackage(e) {
	try {
		return await e.importModule();
	} catch (t) {
		try {
			return await importInstalledEnginePackage(e);
		} catch (n) {
			throw Error(e.missingMessage, { cause: AggregateError([t, n]) });
		}
	}
}
async function resolveInstalledEnginePackageEntrypointHref(e) {
	let t = findInstalledPackageRoot(e);
	let n = join(t, `package.json`);
	let r = resolvePackageEntryPoint(JSON.parse(await readFile(n, `utf8`)));
	if (r.startsWith(`/`)) throw Error(`Invalid absolute entrypoint for optional package "${e.packageName}".`);
	return pathToFileURL(join(t, r)).href;
}
function findInstalledPackageRoot(e) {
	let t = e.packageName.split(`/`);
	let n = [];
	let r = e.appRoot;
	for (;;) {
		let i = join(r, `node_modules`, ...t);
		if (n.push(i), existsSync(join(i, `package.json`))) return i;
		let a = dirname(r);
		if (a === r) throw Error(`Could not find installed optional dependency "${e.packageName}". Checked: ${n.join(`, `)}`);
		r = a;
	}
}
function resolvePackageEntryPoint(e) {
	let t = readDotExport(e.exports);
	return t === void 0 ? typeof e.module == `string` && e.module.length > 0 ? e.module : typeof e.main == `string` && e.main.length > 0 ? e.main : `index.js` : t;
}
function readDotExport(e) {
	if (typeof e == `string` && e.length > 0) return e;
	if (typeof e != `object` || !e) return;
	let t = `.` in e ? e[`.`] : e;
	if (typeof t == `string` && t.length > 0) return t;
	if (typeof t != `object` || !t) return;
	let n = t;
	if (typeof n.import == `string` && n.import.length > 0) return n.import;
	if (typeof n.default == `string` && n.default.length > 0) return n.default;
}
function pruned() {
	throw new Error("Optional local sandbox engines cannot be installed in production server runtimes.");
}
const loadOptionalEnginePackage = pruned;
const JUST_BASH_PACKAGE = {
	importModule: async () => await import(`just-bash`),
	missingMessage: "The just-bash sandbox provider requires the `just-bash` package, which is not bundled with eve. Install it in your application (for example `pnpm add -D just-bash`), or use DockerSandbox or DefaultSandbox instead.",
	packageName: `just-bash`
};
async function installJustBashModule(e) {
	return await loadOptionalEnginePackage({
		...JUST_BASH_PACKAGE,
		appRoot: e.appRoot,
		autoInstall: e.autoInstall,
		ignoredOptionalDependencies: [`@mongodb-js/zstd`, `node-liblzma`]
	});
}
async function importJustBashModule(e) {
	return await importOptionalEnginePackage({
		...JUST_BASH_PACKAGE,
		appRoot: e
	});
}
async function createBashSandbox(e) {
	let { justBash: t } = e;
	let n = resolveLocalSandboxFilesystemRootPath(e.rootPath);
	let r = resolveLocalSandboxMetadataPath(e.rootPath);
	let i = await readLocalMetadata(r);
	await mkdir(n, { recursive: !0 });
	let a = runFilesystemMutationsTrusted(new t.ReadWriteFs({
		allowSymlinks: !0,
		maxFileReadSize: 2 ** 53 - 1,
		root: n
	}), t.DefenseInDepthBox);
	let o = a;
	let s = e.experimental?.filesystem;
	if (s !== void 0) {
		try {
			o = await s({
				defaultFilesystem: a,
				resolveProjectPath: (t) => e.resolveProjectPath(t),
				storagePath: e.storagePath,
				justBash: t
			});
		} catch (e) {
			throw Error(`Failed to create the custom just-bash filesystem.`, { cause: e });
		}
		o !== a && (o = runFilesystemMutationsTrusted(o, t.DefenseInDepthBox));
	}
	await o.mkdir("/workspace", { recursive: !0 });
	let c = await t.Sandbox.create({
		cwd: "/workspace",
		customCommands: [t.defineCommand(`realpath`, async (e, t) => {
			let n = e.at(-1);
			if (e.length !== 4 || e[0] !== `-e` || e[1] !== `-z` || e[2] !== `--` || !n) return {
				stdout: ``,
				stderr: `realpath: expected -e -z -- path`,
				exitCode: 2
			};
			try {
				let e = await t.fs.realpath(n);
				return await t.fs.stat(e), {
					stdout: e + `\0`,
					stderr: ``,
					exitCode: 0
				};
			} catch (e) {
				return {
					stdout: ``,
					stderr: `realpath: ${String(e)}`,
					exitCode: 1
				};
			}
		}), ...e.experimental?.customCommands ?? []],
		env: i === null ? void 0 : { ...i.env },
		fs: o,
		javascript: e.javascript,
		network: { dangerouslyAllowFullInternetAccess: !0 },
		python: e.python
	});
	return {
		async captureState() {
			await writeLocalMetadata(r, {
				env: { ...c.bashEnvInstance.getEnv() },
				version: 1
			});
		},
		async readFile({ path: e }) {
			try {
				return await o.readFileBuffer(e);
			} catch (t) {
				if (!await o.exists(e)) return null;
				throw t;
			}
		},
		async removePath(e) {
			await o.rm(e.path, {
				force: e.force,
				recursive: e.recursive
			});
		},
		async spawn(e) {
			if (e.signal?.aborted) throw new DOMException(`The operation was aborted.`, `AbortError`);
			if (e.stdin === !0) throw Error("The just-bash sandbox does not support `stdin` on spawn yet.");
			let t = `( cd ${shellQuote(e.workingDirectory)} && {\n${e.command}\n} )`;
			let n = await c.runCommand({
				args: [t],
				cmd: `eval`,
				detached: !0,
				env: {
					...SANDBOX_AGENT_ENV,
					...e.env
				},
				signal: e.signal
			});
			return adaptMultiplexedCommandToSandboxProcess({
				abortSignal: e.signal,
				command: n,
				getOutput: (e) => e.type
			});
		},
		async stop() {
			await c.stop();
		},
		async writeFiles({ files: e }) {
			for (let t of e) await o.mkdir(dirname(t.path), { recursive: !0 }), await o.writeFile(t.path, t.content);
		}
	};
}
function resolveLocalSandboxFilesystemRootPath(e) {
	return `${e}/fs`;
}
function resolveLocalSandboxMetadataPath(e) {
	return `${e}/metadata.json`;
}
async function readLocalMetadata(e) {
	if (!await pathExists(e)) return null;
	let t = JSON.parse(await readFile(e, `utf8`));
	return !isObject(t) || t.version !== 1 || !isStringRecord(t.env) ? null : {
		env: t.env,
		version: 1
	};
}
async function writeLocalMetadata(e, t) {
	await mkdir(dirname(e), { recursive: !0 }), await writeFile(e, `${JSON.stringify(t, null, 2)}\n`);
}
function isStringRecord(e) {
	return isObject(e) && Object.values(e).every((e) => typeof e == `string`);
}
const FILESYSTEM_MUTATION_METHODS = /* @__PURE__ */ new Set([
	`appendFile`,
	`chmod`,
	`cp`,
	`createExclusive`,
	`link`,
	`mkdir`,
	`mv`,
	`rm`,
	`symlink`,
	`utimes`,
	`writeFile`
]);
function wrapFilesystemMethod(e, t, n, r) {
	return FILESYSTEM_MUTATION_METHODS.has(t) ? (...t) => r.runTrustedAsync(() => Reflect.apply(n, e, t)) : n.bind(e);
}
function runFilesystemMutationsTrusted(e, t) {
	let n = Object.getPrototypeOf(e);
	if (n === Object.prototype || n === null) {
		let r = Object.create(n);
		for (let n of Reflect.ownKeys(e)) {
			let i = Reflect.getOwnPropertyDescriptor(e, n);
			i !== void 0 && (`value` in i ? Object.defineProperty(r, n, {
				...i,
				value: typeof i.value == `function` ? wrapFilesystemMethod(e, n, i.value, t) : i.value
			}) : Object.defineProperty(r, n, {
				...i,
				get: i.get === void 0 ? void 0 : () => {
					let r = Reflect.apply(i.get, e, []);
					return typeof r == `function` ? wrapFilesystemMethod(e, n, r, t) : r;
				},
				set: i.set === void 0 ? void 0 : (t) => {
					Reflect.apply(i.set, e, [t]);
				}
			}));
		}
		return r;
	}
	return new Proxy(e, { get(e, n) {
		let r = Reflect.get(e, n, e);
		if (typeof r != `function` || n === `constructor`) return r;
		let i = Reflect.getOwnPropertyDescriptor(e, n);
		return i !== void 0 && !i.configurable && `value` in i && !i.writable ? r : wrapFilesystemMethod(e, n, r, t);
	} });
}
const FALLBACK_PREFIX = `eve-sandbox-cache-`;
const PROVIDER_DIR = `just-bash`;
const JUST_BASH_PROVIDER_NAME = `just-bash`;
const fallbackStoragePaths = /* @__PURE__ */ new Map();
function createJustBashSandboxProvider(e = {}) {
	let t = e.autoInstall ?? !0;
	let n = {
		...e.javascript === !0 && { javascript: !0 },
		...e.python === !0 && { python: !0 }
	};
	let connect = async (t, r, i) => createBashSandbox({
		...n,
		experimental: e.experimental,
		justBash: await importJustBashModule(t.resolveProjectPath(`.`)),
		resolveProjectPath: (e) => t.resolveProjectPath(e),
		rootPath: r,
		storagePath: i
	});
	return {
		async onSessionEnd(e, t) {
			if (t != null) {
				let n = sessionLocation(e.storagePath, t.rootPath);
				n !== void 0 && (!n.fallback || await verifyFallbackRoot(n.storagePath, !1) && await isOwnedDir(n.rootPath, { allowMissing: !0 })) && await rm(n.rootPath, {
					force: !0,
					recursive: !0
				});
				return;
			}
			let n = sessionKey(e);
			try {
				await rm(resolveLocalProviderSessionRootPath(e.storagePath, PROVIDER_DIR, n), {
					force: !0,
					recursive: !0
				});
			} catch (e) {
				if (!isReadOnlyError(e)) throw e;
			}
			let r = fallbackStoragePaths.get(e.storagePath);
			if (r !== void 0) {
				let e = await r;
				if (await verifyFallbackRoot(e, !1)) {
					let t = resolveLocalProviderSessionRootPath(e, PROVIDER_DIR, n);
					await isOwnedDir(t, { allowMissing: !0 }) && await rm(t, {
						force: !0,
						recursive: !0
					});
				}
			}
		},
		async prepare(e) {
			let r = e.templateKey({
				...n,
				version: 2
			}).slice(0, 24);
			let i = resolveLocalProviderTemplateRootPath(e.storagePath, PROVIDER_DIR, r);
			if (await pathExists(i)) return await touchDirectory(i), e.log(`reusing cached template filesystem`), { templateKey: r };
			let a = `${i}.${randomUUID()}.tmp`;
			let o = !1;
			let s = await createBashSandbox({
				...n,
				justBash: await installJustBashModule({
					appRoot: e.resolveProjectPath(`.`),
					autoInstall: t
				}),
				resolveProjectPath: (t) => e.resolveProjectPath(t),
				rootPath: a,
				storagePath: e.storagePath
			});
			try {
				await e.populate(s), await s.captureState(), await mkdir(dirname(i), { recursive: !0 });
				try {
					await rename(a, i), o = !0;
				} catch (e) {
					if (await pathExists(i)) return { templateKey: r };
					throw e;
				}
			} finally {
				await s.stop(), o || await rm(a, {
					force: !0,
					recursive: !0
				});
			}
			return { templateKey: r };
		},
		async resume(e, t, n) {
			let { rootPath: r } = requireSessionState(n);
			let i = sessionLocation(e.storagePath, r);
			if (!(i !== void 0 && (i.fallback ? await verifyFallbackRoot(i.storagePath, !1) && await isOwnedDir(i.rootPath) : await pathExists(i.rootPath)))) throw new SandboxSessionGoneError(`just-bash session root "${r}" no longer exists.`);
			return await connect(e, i.rootPath, i.storagePath);
		},
		async start(e, t, n) {
			let { templateKey: r } = requirePreparedArtifact(n);
			let i = resolveLocalProviderTemplateRootPath(e.storagePath, PROVIDER_DIR, r);
			let a = sessionKey(e);
			let o = e.storagePath;
			let s = resolveLocalProviderSessionRootPath(o, PROVIDER_DIR, a);
			try {
				await ensureSessionRoot(i, s);
			} catch (t) {
				if (!isReadOnlyError(t)) throw t;
				if (o = await writableFallbackRoot(e.storagePath), s = resolveLocalProviderSessionRootPath(o, PROVIDER_DIR, a), !await isOwnedDir(s, { allowMissing: !0 })) throw Error(`Refusing to use untrusted fallback session root "${s}".`);
				await ensureSessionRoot(i, s);
			}
			return {
				connection: await connect(e, s, o),
				state: {
					rootPath: s,
					version: 2
				}
			};
		},
		toolSessions: !0
	};
}
const sessionKey = (e) => createSandboxProviderIdentity({
	sessionId: e.session.id,
	version: 2
}).slice(0, 24);
const isReadOnlyError = (e) => isErrnoCode(e, `EROFS`) || isErrnoCode(e, `EACCES`) || isErrnoCode(e, `EPERM`);
async function isOwnedDir(e, t = {}) {
	let n;
	try {
		n = await lstat(e);
	} catch (e) {
		return t.allowMissing === !0 && isErrnoCode(e, `ENOENT`);
	}
	return !(!n.isDirectory() || typeof process.getuid == `function` && (n.uid !== process.getuid() || t.requirePrivate === !0 && n.mode & 63));
}
async function verifyFallbackRoot(e, t) {
	if (!await isOwnedDir(e, { requirePrivate: !0 })) return !1;
	for (let n of [join(e, PROVIDER_DIR), join(e, PROVIDER_DIR, `sessions`)]) if (t) try {
		await mkdir(n, { mode: 448 });
	} catch (e) {
		if (isErrnoCode(e, `EEXIST`)) {
			if (!await isOwnedDir(n, { requirePrivate: !0 })) return !1;
		} else if (isErrnoCode(e, `ENOENT`)) return !1;
		else throw e;
	}
	else if (!await isOwnedDir(n, {
		allowMissing: !0,
		requirePrivate: !0
	})) return !1;
	return !0;
}
function sessionLocation(e, t) {
	let n = resolve(t);
	if (n !== t) return;
	let r = dirname(n);
	if (n === r) return;
	if (r === resolve(e, PROVIDER_DIR, `sessions`)) return {
		fallback: !1,
		rootPath: n,
		storagePath: e
	};
	let i = dirname(r);
	let a = dirname(i);
	let o = basename(a);
	if (basename(r) === `sessions` && basename(i) === PROVIDER_DIR && o.startsWith(FALLBACK_PREFIX) && o.length > 18 && dirname(a) === resolve(tmpdir())) return {
		fallback: !0,
		rootPath: n,
		storagePath: a
	};
}
async function writableFallbackRoot(e) {
	let t = fallbackStoragePaths.get(e);
	if (t !== void 0) {
		let n = await t;
		if (await verifyFallbackRoot(n, !0)) return n;
		let r = fallbackStoragePaths.get(e);
		if (r !== void 0 && r !== t) return await r;
	}
	let n = (async () => {
		let e = await mkdtemp(join(resolve(tmpdir()), FALLBACK_PREFIX));
		return process.platform !== `win32` && await chmod(e, 448), await mkdir(join(e, PROVIDER_DIR), { mode: 448 }), await mkdir(join(e, PROVIDER_DIR, `sessions`), { mode: 448 }), e;
	})().catch((t) => {
		throw fallbackStoragePaths.get(e) === n && fallbackStoragePaths.delete(e), t;
	});
	return fallbackStoragePaths.set(e, n), await n;
}
async function ensureSessionRoot(e, t) {
	if (!await pathExists(t)) {
		if (!await pathExists(e)) throw new SandboxTemplateNotProvisionedError({
			providerName: "just-bash",
			reason: `The template directory does not exist: it was deleted, or the build ran on another machine.`,
			templateKey: e
		});
		await copyDirectoryAtomically(e, t);
	}
}
function requirePreparedArtifact(e) {
	if (!isObject(e) || typeof e.templateKey != `string`) throw invalidPreparedSandboxArtifactError(`just-bash sandbox`);
	return { templateKey: e.templateKey };
}
function requireSessionState(e) {
	if (!isObject(e) || e.version !== 2 || typeof e.rootPath != `string`) throw invalidSandboxSessionStateError(`just-bash sandbox`);
	return {
		rootPath: e.rootPath,
		version: 2
	};
}
export { DOCKER_PROVIDER_NAME, JUST_BASH_PROVIDER_NAME, createDockerSandboxProvider, createJustBashSandboxProvider, isLinuxDockerDaemonAvailableSync };
