import { defineSandbox } from "./eve141.mjs";
import { isObject } from "./eve7.mjs";
import { isEveDevEnvironment } from "./eve2.mjs";
import { getSandboxEnvironmentRuntime } from "./eve129.mjs";
import { ToolSessionSandboxUnsupportedError, withAdoptedSandboxSessionStates, withRecordedSandboxProvider } from "./eve166.mjs";
import { defineSandboxProvider } from "./eve167.mjs";
import { SandboxSessionGoneError } from "./eve168.mjs";
const SELECTED_PROVIDERS = [
	`docker`,
	`just-bash`,
	`vercel`
];
const NO_PROVIDER_MESSAGE = `DefaultSandbox has no sandbox provider for this build: it did not run on Vercel, no Docker daemon was reachable, and production builds do not fall back to just-bash. Start Docker and rebuild, deploy to Vercel, or select a provider explicitly in your sandbox module, such as agent/sandbox/sandbox.ts.`;
const JUST_BASH_NETWORK_POLICY_MESSAGE = `DefaultSandbox selected just-bash, which always allows network access and accepts only the "allow-all" network policy. Start Docker so DefaultSandbox selects it, or select VercelSandbox or DockerSandbox explicitly.`;
const DefaultSandbox = defineSandboxProvider({
	name: `default`,
	environment(e) {
		if (e.justBash && Object.keys(e.justBash).some((e) => e !== `autoInstall` && e !== `prepare`)) throw Error(`DefaultSandbox justBash settings support autoInstall and prepare only. Use JustBashSandbox.environment({ experimental }) for customCommands or filesystem.`);
		let t = /* @__PURE__ */ new Map();
		let provider = (n) => {
			let r = t.get(n);
			return r === void 0 && (r = createEnvironment(n, e).then((e) => getSandboxEnvironmentRuntime(e)).catch((e) => {
				throw t.delete(n), e;
			}), t.set(n, r)), r;
		};
		async function requireProvider(e, t) {
			let n = await provider(e);
			if (t === `tool-session` && n.implementation.toolSessions !== !0) throw new ToolSessionSandboxUnsupportedError(e);
			return n;
		}
		async function recordedProvider(e, t) {
			let n = isDefaultSandboxSessionState(e) ? e : null;
			let r = n?.provider ?? (isDefaultSandboxPreparedArtifact(t) ? t.provider : null);
			if (r === null) return;
			let i = await provider(r);
			let a = n?.stateProtocolVersion === i.stateProtocolVersion ? n.state : null;
			return {
				implementation: i.implementation,
				state: a
			};
		}
		let n = {
			async onSessionEnd(e, t, n) {
				let r = await recordedProvider(t, void 0);
				await r?.implementation.onSessionEnd(e, r.state, n);
			},
			async onSessionIdle(e, t, n) {
				let r = await recordedProvider(t, void 0);
				await r?.implementation.onSessionIdle?.(e, r.state, n);
			},
			async prepare(e) {
				let t = await selectProvider();
				return t === null ? (e.log(NO_PROVIDER_MESSAGE), { provider: null }) : {
					artifact: await (await provider(t)).implementation.prepare(e),
					provider: t
				};
			},
			async start(e, t, n) {
				if (n.provider === null) throw Error(NO_PROVIDER_MESSAGE);
				let r = await requireProvider(n.provider, e.kind);
				let i = await r.implementation.start(e, innerOpenOptions(n.provider, t), n.artifact);
				return {
					connection: withNetworkPolicy(i.connection),
					state: {
						provider: n.provider,
						state: i.state,
						stateProtocolVersion: r.stateProtocolVersion
					}
				};
			},
			async resume(e, t, n) {
				if (t.provider === null || t.provider !== n.provider) throw new SandboxSessionGoneError(`The session's ${n.provider} sandbox cannot resume because this build selected ${t.provider ?? `no provider`}.`);
				let r = await requireProvider(n.provider, e.kind);
				if (n.stateProtocolVersion !== r.stateProtocolVersion) throw new SandboxSessionGoneError(`The session's ${n.provider} sandbox state uses protocol ${n.stateProtocolVersion}, not ${r.stateProtocolVersion}.`);
				return withNetworkPolicy(await r.implementation.resume(e, t.artifact, n.state));
			},
			toolSessions: !0
		};
		return withRecordedSandboxProvider(n, recordedProvider, (e) => {
			let t = isDefaultSandboxSessionState(e) ? e : null;
			return t === null || t.provider !== `just-bash`;
		}), withAdoptedSandboxSessionStates(n, (e) => {
			let t = e.providerName;
			if (isSelectedProvider(t)) return {
				provider: t,
				state: e.state,
				stateProtocolVersion: e.stateProtocolVersion
			};
		});
	}
});
async function selectProvider() {
	if (process.env.VERCEL?.trim()) return `vercel`;
	let { isLinuxDockerDaemonAvailableSync: e } = await import("./_57.mjs");
	return e() ? `docker` : isEveDevEnvironment() ? `just-bash` : null;
}
async function createEnvironment(e, t) {
	switch (e) {
		case `docker`: {
			let { createDockerSandboxProvider: e, DOCKER_PROVIDER_NAME: n } = await import("./_57.mjs");
			return defineSandboxProvider({
				name: n,
				environment: (t) => e(t)
			}).environment(t.docker ?? {});
		}
		case `just-bash`: {
			let { createJustBashSandboxProvider: e, JUST_BASH_PROVIDER_NAME: n } = await import("./_57.mjs");
			return defineSandboxProvider({
				name: n,
				environment: (t) => e(t)
			}).environment(t.justBash ?? {});
		}
		case `vercel`: return (await import("./_55.mjs")).VercelSandbox.environment(t.vercel ?? {});
	}
}
function innerOpenOptions(e, t) {
	if (e !== `just-bash`) return t;
	if (t?.networkPolicy !== void 0 && t.networkPolicy !== `allow-all`) throw Error(JUST_BASH_NETWORK_POLICY_MESSAGE);
}
function withNetworkPolicy(e) {
	let t = e.extensions ?? {};
	return typeof Reflect.get(t, `setNetworkPolicy`) == `function` ? e : {
		...e,
		extensions: {
			...t,
			setNetworkPolicy: rejectJustBashNetworkPolicy
		}
	};
}
async function rejectJustBashNetworkPolicy(e) {
	if (e !== `allow-all`) throw Error(JUST_BASH_NETWORK_POLICY_MESSAGE);
}
function isSelectedProvider(e) {
	return SELECTED_PROVIDERS.some((t) => t === e);
}
function isDefaultSandboxSessionState(e) {
	return isObject(e) && isSelectedProvider(e.provider) && typeof e.stateProtocolVersion == `number` && `state` in e;
}
function isDefaultSandboxPreparedArtifact(e) {
	return isObject(e) && (e.provider === null || isSelectedProvider(e.provider) && `artifact` in e);
}
const environment = DefaultSandbox.environment();
var sandbox_default = defineSandbox(() => environment.open());
export { environment, sandbox_default };
