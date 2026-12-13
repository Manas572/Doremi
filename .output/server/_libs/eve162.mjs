import { deliveryIdForIdempotencyKey, internalSession, prepareSessionHistory } from "./eve28.mjs";
import { createLogger, logError } from "./eve18.mjs";
import { attachClientContext } from "./eve20.mjs";
import { br, fr, hn } from "./eve161.mjs";
import { isEveDevEnvironment, isLocalDevelopmentServer } from "./eve2.mjs";
import { isLoopbackHostname } from "./eve58.mjs";
import "./eve138.mjs";
import { Fc } from "./eve31.mjs";
import { isVercelOidcIssuer } from "./eve46.mjs";
import { HttpError, checkUploadPolicy, createRemoteAgentRouteUrl, createSessionStreamResponse, deliveryResponse, deriveOperationContinuationToken, findRemoteAgentBinding, healthResponse, parseCancelTurnBody, parseCreateBody, parseIncludeTailIndex, parseOptionalJsonRequest, parseResetBody, parseSessionControlBody, parseSessionMessageBody, parseStartIndex, proxyStreamResponse, rememberCurrentSession, requireSessionId, resolveOnMessage, resolveTurnClientContext, sessionCommandErrorResponse, setEveChannelAuth, turnPolicyForRequest } from "./eve151.mjs";
import { SessionNotActiveError } from "./eve25.mjs";
import { FAIL_CLOSED_FORWARDED_TRACE_ASSERTION, formatTraceContentCeiling, intersectInstrumentationDecisions } from "./eve23.mjs";
import { resolveForwardedPrincipal } from "./eve143.mjs";
import { readAgentInfoRouteResponse, readRemoteAgentStreamHeadersResolver, readRouteSessionCreator } from "./eve163.mjs";
import { createEveSessionStreamRoutePath, createEveSubagentStreamRoutePath } from "./eve48.mjs";
import { mergeUploadPolicy } from "./eve56.mjs";
import { DELETE, GET, HEAD, PATCH, POST, PUT, defineChannel } from "./eve124.mjs";
import { Wt } from "./eve90.mjs";
import { Ba } from "./eve95.mjs";
import "./eve153.mjs";
import { readForwardedAudienceBaggage, readForwardedParentSessionBaggage, resolveConversationId } from "./eve69.mjs";
import { scheduleCollectionToolSlot } from "./eve136.mjs";
import { declared } from "./eve127.mjs";
import { readInProcessRun } from "./eve131.mjs";
import "./eve155.mjs";
import { sha256Hex } from "./eve54.mjs";
import { A, R, x } from "./eve34.mjs";
import { resolveInstalledPackageInfo } from "./eve5.mjs";
import "./eve157.mjs";
import { parseTraceparent, readAgentDispatchTraceContext } from "./eve132.mjs";
import { readConversationBaggage } from "./eve76.mjs";
import { i as i$1, r as r$1 } from "./eve11.mjs";
import { formatEarlierRemoteChildStreamError } from "./eve150.mjs";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { networkInterfaces } from "node:os";
function principalIdentity(e) {
	return [
		e.authenticator,
		e.issuer ?? ``,
		e.principalType,
		e.principalId,
		e.subject ?? ``
	];
}
function isAnonymousPrincipal(e) {
	return e.principalType === `anonymous`;
}
function readTrustedDevelopmentClientAddress(e, t) {
	let n = e.get("x-eve-dev-client-address");
	let r = e.get("x-eve-dev-client-address-signature");
	return n !== null && r !== null && isTrustedDevelopmentClientAddress(n, r, t) ? n : void 0;
}
function readTrustedDevelopmentPeer(e) {
	let t = readTrustedDevelopmentClientAddress(e, process.env["EVE_DEV_WORKFLOW_TRANSPORT_SECRET"]);
	if (t !== void 0) return isLocalMachineAddress(t) ? `local` : `remote`;
}
function isLocalMachineAddress(e) {
	if (isLoopbackHostname(e)) return !0;
	let t = e.toLowerCase().replace(/^\[(.*)\]$/u, `$1`).replace(/^::ffff:/u, ``);
	return Object.values(networkInterfaces()).some((e) => e?.some((e) => e.address.toLowerCase() === t));
}
function isTrustedDevelopmentClientAddress(e, t, n) {
	return e.length > 0 && t.length > 0 && n !== void 0 && n.length > 0 && timingSafeEqualStrings(t, signClientAddress(e, n));
}
function timingSafeEqualStrings(e, t) {
	let n = createHash(`sha256`).update(e).digest();
	let r = createHash(`sha256`).update(t).digest();
	return timingSafeEqual(n, r);
}
function signClientAddress(e, t) {
	return createHmac(`sha256`, t).update(e).digest(`base64url`);
}
const STANDARD_PROJECTED_CLAIM_KEYS = /* @__PURE__ */ new Set([
	`aud`,
	`exp`,
	`iat`,
	`iss`,
	`jti`,
	`nbf`,
	`sub`
]);
function normalizeJwtClaims(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) typeof r == `string` ? t[n] = r : Array.isArray(r) && r.every((e) => typeof e == `string`) && (t[n] = Object.freeze([...r]));
	return Object.freeze(t);
}
function createJwtAttributeProjection(e) {
	let t = normalizeJwtClaims(e);
	return Object.freeze(Object.fromEntries(Object.entries(t).filter(([e]) => !STANDARD_PROJECTED_CLAIM_KEYS.has(e))));
}
function areTokenClaimMatchersSatisfied(e, t) {
	let n = normalizeJwtClaims(e);
	if (t.subjects !== void 0) {
		let n = typeof e.sub == `string` ? e.sub : null;
		if (n === null || !t.subjects.some((e) => matchesWildcardPattern(e, n))) return !1;
	}
	return t.claims === void 0 || Object.entries(t.claims).every(([e, t]) => {
		let r = n[e];
		return r === void 0 ? !1 : typeof r == `string` ? t.includes(r) : r.some((e) => t.includes(e));
	});
}
function createJwtAuthenticatedCallerPrincipal(e) {
	let t = readFirstStringClaim(e.payload, [...e.issuerClaims ?? [], `iss`]);
	let n = e.subjectClaim ?? `sub`;
	let r = readFirstStringClaim(e.payload, [n]);
	if (t === void 0 || r === void 0) throw Error(`Expected verified JWT payloads to include string iss and ${n} claims.`);
	let i = normalizeJwtClaims(e.payload);
	return {
		attributes: createJwtAttributeProjection(e.payload),
		authenticator: e.authenticator,
		claims: i,
		issuer: t,
		principalId: `${t}:${r}`,
		principalType: e.principalType,
		subject: r
	};
}
function readFirstStringClaim(e, t) {
	for (let n of t) {
		let t = e[n];
		if (typeof t == `string` && t.length > 0) return t;
	}
}
function matchesWildcardPattern(e, t) {
	if (!e.includes(`*`)) return e === t;
	let n = e.replaceAll(/[.+?^${}()|[\]\\]/g, `\\$&`).replaceAll(`*`, `.*`);
	return RegExp(`^${n}$`).test(t);
}
const oidcDiscoveryDocumentSchema = Fc.object({
	issuer: Fc.string().optional(),
	jwks_uri: Fc.string().url()
}).passthrough();
const oidcDiscoveryDocumentCache = /* @__PURE__ */ new Map();
const oidcJwksCache = /* @__PURE__ */ new Map();
async function authenticateOidcStrategy(e) {
	if (unverifiedIssuer(e.token) !== e.strategy.issuer) return { kind: `not-authenticated` };
	let t;
	try {
		t = await getOidcRemoteJwks(e.strategy);
	} catch (e) {
		return {
			kind: `misconfigured`,
			message: `Failed to load OIDC discovery metadata. ${e instanceof Error ? e.message : `Unknown discovery failure.`}`
		};
	}
	try {
		let n = await hn(e.token, t, {
			audience: [...e.strategy.audiences],
			clockTolerance: e.strategy.clockSkewSeconds,
			issuer: e.strategy.issuer
		});
		if (e.strategy.acceptCurrentVercelProject && isVercelOidcIssuer(e.strategy.issuer) && n.payload.external_sub !== void 0) return typeof n.payload.external_sub != `string` || n.payload.external_sub.length === 0 || !currentVercelProjectMatches({
			payload: n.payload,
			strategy: e.strategy
		}) || !currentVercelEnvironmentMatches({
			payload: n.payload,
			strategy: e.strategy
		}) ? { kind: `caller-not-allowed` } : {
			kind: `authenticated`,
			principal: createJwtAuthenticatedCallerPrincipal({
				authenticator: `oidc`,
				issuerClaims: [`external_iss`, `connector_id`],
				payload: n.payload,
				principalType: `user`,
				subjectClaim: `external_sub`
			})
		};
		if (e.strategy.acceptCurrentVercelProject && isVercelOidcIssuer(e.strategy.issuer) && n.payload.user_id !== void 0) {
			if (typeof n.payload.user_id != `string` || n.payload.user_id.length === 0 || n.payload.environment !== `development` || !currentVercelProjectMatches({
				payload: n.payload,
				strategy: e.strategy
			})) return { kind: `caller-not-allowed` };
			if (currentVercelEnvironmentMatches({
				payload: n.payload,
				strategy: e.strategy
			})) return {
				kind: `authenticated`,
				principal: createJwtAuthenticatedCallerPrincipal({
					authenticator: `oidc`,
					payload: n.payload,
					principalType: `user`,
					subjectClaim: `user_id`
				})
			};
		}
		if (typeof n.payload.sub != `string` || n.payload.sub.length === 0) return { kind: `not-authenticated` };
		let r = e.strategy.acceptCurrentVercelProject && isCurrentVercelProjectToken({
			issuer: e.strategy.issuer,
			payload: n.payload,
			strategy: e.strategy
		});
		let i = r && isCurrentVercelEnvironmentToken({
			payload: n.payload,
			strategy: e.strategy
		});
		return !r && !areTokenClaimMatchersSatisfied(n.payload, e.strategy) ? { kind: `caller-not-allowed` } : {
			kind: `authenticated`,
			principal: createJwtAuthenticatedCallerPrincipal({
				authenticator: `oidc`,
				payload: n.payload,
				principalType: i ? `runtime` : `service`
			})
		};
	} catch {
		return { kind: `not-authenticated` };
	}
}
function unverifiedIssuer(e) {
	try {
		return br(e).iss;
	} catch {
		return;
	}
}
async function getOidcRemoteJwks(e) {
	let t = await getOidcDiscoveryDocument(e.discoveryUrl);
	let n = oidcJwksCache.get(t.jwks_uri);
	if (n !== void 0) return n;
	let r = fr(new URL(t.jwks_uri));
	return oidcJwksCache.set(t.jwks_uri, r), r;
}
async function getOidcDiscoveryDocument(e) {
	let t = oidcDiscoveryDocumentCache.get(e);
	if (t !== void 0) return await t;
	let n = fetch(e, { headers: { accept: `application/json` } }).then(async (e) => {
		if (!e.ok) throw Error(`Discovery route returned HTTP ${e.status}.`);
		return oidcDiscoveryDocumentSchema.parse(await e.json());
	}).catch((t) => {
		throw oidcDiscoveryDocumentCache.delete(e), t;
	});
	return oidcDiscoveryDocumentCache.set(e, n), await n;
}
function isCurrentVercelProjectToken(e) {
	if (!isVercelOidcIssuer(e.issuer)) return !1;
	let t = e.strategy.currentVercelProject;
	return t !== void 0 && typeof e.payload.project_id == `string` && e.payload.project_id === t.projectId;
}
function currentVercelProjectMatches(e) {
	let t = e.strategy.currentVercelProject;
	return t !== void 0 && typeof e.payload.project_id == `string` && e.payload.project_id === t.projectId;
}
function isCurrentVercelEnvironmentToken(e) {
	let t = e.strategy.currentVercelProject?.environment;
	return t === void 0 || t.length === 0 ? !1 : typeof e.payload.environment == `string` && e.payload.environment === t;
}
function currentVercelEnvironmentMatches(e) {
	let t = e.strategy.currentVercelProject?.environment;
	return t === void 0 || t.length === 0 ? !1 : typeof e.payload.environment == `string` && e.payload.environment === t;
}
const projectResolvers = /* @__PURE__ */ new WeakMap();
async function withVercelOidcProjectResolver(e, t) {
	let n = projectResolvers.get(e.request);
	projectResolvers.set(e.request, e.resolveCurrentProject);
	try {
		return await t();
	} finally {
		n === void 0 ? projectResolvers.delete(e.request) : projectResolvers.set(e.request, n);
	}
}
async function resolveVercelOidcCurrentProject(e) {
	let t = projectResolvers.get(e);
	return t === void 0 ? void 0 : await t();
}
function createRuntimeSessionAuthContext(e) {
	return {
		attributes: e.attributes,
		authenticator: e.authenticator,
		issuer: e.issuer,
		principalId: e.principalId,
		principalType: e.principalType,
		subject: e.subject
	};
}
const vercelOidcLog = createLogger(`auth.vercel-oidc`);
createLogger(`auth.http-basic`);
async function runOidcVerification(e, t) {
	if (e === null || e.length === 0) return { kind: `not-authenticated` };
	let n = {
		acceptCurrentVercelProject: t.acceptCurrentVercelProject,
		audiences: [...t.audiences],
		clockSkewSeconds: t.clockSkewSeconds ?? 30,
		discoveryUrl: t.discoveryUrl ?? `${t.issuer.replace(/\/$/, ``)}/.well-known/openid-configuration`,
		issuer: t.issuer,
		kind: `oidc`,
		claims: t.claims,
		subjects: t.subjects
	};
	return await authenticateOidcStrategy({
		strategy: t.currentVercelProject === void 0 ? n : {
			...n,
			currentVercelProject: t.currentVercelProject
		},
		token: e
	});
}
function extractBearerToken(e) {
	if (e === null) return null;
	let t = /^Bearer\s+(.+)$/i.exec(e)?.[1]?.trim();
	return t === void 0 || t.length === 0 ? null : t;
}
function createUnauthorizedResponse(e = {}) {
	let { status: t, ...n } = e;
	return (t === 403 ? new ForbiddenError(n) : new UnauthenticatedError(n)).response;
}
function challengeHeaders(e = []) {
	let t = new Headers();
	for (let n of e) t.append(`www-authenticate`, formatChallenge(n));
	return t;
}
function formatChallenge(e) {
	if (e.parameters === void 0 || Object.keys(e.parameters).length === 0) return e.scheme;
	let t = Object.entries(e.parameters).map(([e, t]) => `${e}="${escapeAuthChallengeParameter(t)}"`).join(`, `);
	return `${e.scheme} ${t}`;
}
function escapeAuthChallengeParameter(e) {
	return e.replaceAll(`\\`, `\\\\`).replaceAll(`"`, `\\"`);
}
var UnauthenticatedError = class extends HttpError {
	static errorName = `UnauthenticatedError`;
	constructor(e = {}) {
		super(401, {
			code: e.code ?? `unauthorized`,
			message: e.message ?? `Authorization is required for this route.`,
			headers: challengeHeaders(e.challenges)
		});
	}
};
var ForbiddenError = class extends HttpError {
	static errorName = `ForbiddenError`;
	constructor(e = {}) {
		super(403, {
			code: e.code ?? `forbidden`,
			message: e.message ?? `Forbidden.`,
			headers: challengeHeaders(e.challenges)
		});
	}
};
const AUTH_CHALLENGES_SYMBOL = Symbol.for(`eve.channels.auth.challenges`);
function withAuthChallenges(e, t) {
	let wrapped = (t) => e(t);
	return Object.defineProperty(wrapped, AUTH_CHALLENGES_SYMBOL, { value: t }), wrapped;
}
function getDeclaredChallenges(e) {
	return e[AUTH_CHALLENGES_SYMBOL];
}
function collectDeclaredChallenges(e) {
	let t = /* @__PURE__ */ new Set();
	let n = [];
	for (let r of e) for (let e of getDeclaredChallenges(r) ?? []) {
		let r = formatChallenge(e);
		t.has(r) || (t.add(r), n.push(e));
	}
	return n;
}
async function routeAuth(e, t) {
	let n = Array.isArray(t) ? t : [t];
	try {
		for (let t of n) {
			let n = await t(e);
			if (n) return n;
		}
	} catch (e) {
		if (HttpError.is(e)) return e.response;
		throw e;
	}
	let r = collectDeclaredChallenges(n);
	return createUnauthorizedResponse({ challenges: r.length > 0 ? addInvalidBearerTokenError(e, r) : [{ scheme: `Bearer` }] });
}
function addInvalidBearerTokenError(e, t) {
	let n = e.headers.get(`authorization`);
	return n === null || !/^Bearer(?:\s|$)/i.test(n.trim()) || !t.some((e) => e.scheme === `Bearer`) ? t : t.map((e) => e.scheme !== `Bearer` || e.parameters?.error !== void 0 ? e : {
		...e,
		parameters: {
			...e.parameters,
			error: `invalid_token`
		}
	});
}
function placeholderAuth() {
	return () => {
		if (process.env.VERCEL_ENV !== `production`) return null;
		throw new UnauthenticatedError({
			code: `eve_production_auth_not_configured`,
			message: `Production auth is not configured. Replace placeholderAuth() in agent/channels/eve.ts with your app's auth provider.`
		});
	};
}
const LOCAL_DEV_AUTH_SYMBOL = Symbol.for(`eve.channels.auth.localDev`);
function localDev() {
	let authenticate = (e) => isLocalDevelopmentServer() && !isCrossSiteBrowserRequest(e) && !isFromRemotePeer(e) ? LOCAL_DEV_SESSION_AUTH_CONTEXT : null;
	return Object.defineProperty(authenticate, LOCAL_DEV_AUTH_SYMBOL, { value: !0 }), authenticate;
}
function isLocalDevAuth(e) {
	return e[LOCAL_DEV_AUTH_SYMBOL] === !0;
}
function isCrossSiteBrowserRequest(e) {
	if (!isLocalMachineAddress(new URL(e.url).hostname)) return !0;
	let t = e.headers.get(`origin`);
	if (t === null) return !1;
	let n = URL.parse(t)?.hostname;
	return n === void 0 || !isLocalMachineAddress(n);
}
function isFromRemotePeer(e) {
	return readTrustedDevelopmentPeer(e.headers) === `remote`;
}
const LOCAL_DEV_SESSION_AUTH_CONTEXT = {
	attributes: {},
	authenticator: `local-dev`,
	principalId: `local-dev`,
	principalType: `local-dev`
};
async function verifyVercelOidc(e, t = {}) {
	if (e === null || e.length === 0) return { ok: !1 };
	let n = decodeUnverifiedJwtClaims(e);
	if (n === null) return vercelOidcLog.debug(`Rejected token that failed to decode as a JWT.`), { ok: !1 };
	if (!isVercelOidcIssuer(n.issuer)) return vercelOidcLog.debug(`Rejected token whose issuer is not a Vercel OIDC issuer.`, { issuer: n.issuer }), { ok: !1 };
	if (n.audiences.length === 0) return vercelOidcLog.debug(`Rejected token with no audience claim.`, { issuer: n.issuer }), { ok: !1 };
	if (!n.audiences.some((e) => e.startsWith(`https://vercel.com/`))) return vercelOidcLog.debug(`Rejected token whose audience is not a Vercel audience.`, {
		audiences: n.audiences,
		issuer: n.issuer
	}), { ok: !1 };
	let r = resolveCurrentVercelProject(t);
	let i = await runOidcVerification(e, {
		acceptCurrentVercelProject: !0,
		audiences: n.audiences,
		currentVercelProject: r,
		issuer: n.issuer,
		subjects: t.subjects ?? []
	});
	return i.kind === `authenticated` ? (vercelOidcLog.debug(`Accepted Vercel OIDC token.`, {
		issuer: n.issuer,
		principalType: i.principal.principalType,
		subject: i.principal.subject
	}), {
		ok: !0,
		sessionAuth: createRuntimeSessionAuthContext(i.principal)
	}) : (vercelOidcLog.debug(`Rejected Vercel OIDC token after verification.`, {
		audiences: n.audiences,
		issuer: n.issuer,
		reason: i.kind,
		subjectsConfigured: (t.subjects ?? []).length > 0,
		detail: i.kind === `misconfigured` ? i.message : void 0
	}), { ok: !1 });
}
function resolveCurrentVercelProject(e) {
	if (e.currentVercelProject !== void 0) return e.currentVercelProject;
	let t = process.env.VERCEL_PROJECT_ID?.trim();
	if (t === void 0 || t.length === 0) return;
	let n = process.env.VERCEL_TARGET_ENV?.trim() || process.env.VERCEL_ENV?.trim();
	return n === void 0 || n.length === 0 ? { projectId: t } : {
		environment: n,
		projectId: t
	};
}
function vercelOidc(e = {}) {
	if (e.subjects?.some((e) => typeof e != `string`)) throw TypeError(`vercelOidc: every subjects entry must be a string. For entries such as { subject, allowToolStubs: true }, use eveVercelOidc from "eve/channels/eve".`);
	return withAuthChallenges(async (t) => {
		let n = extractBearerToken(t.headers.get(`authorization`));
		let r = e.currentVercelProject ?? (n !== null && isLocalDevelopmentVercelOidc() ? await resolveVercelOidcCurrentProject(t) : void 0);
		let i = await verifyVercelOidc(n, r === void 0 ? e : {
			...e,
			currentVercelProject: r
		});
		return i.ok ? i.sessionAuth : null;
	}, [{ scheme: `Bearer` }]);
}
function isLocalDevelopmentVercelOidc() {
	return process.env.VERCEL_ENV === `development` ? !0 : process.env.VERCEL_ENV === `preview` || process.env.VERCEL_ENV === `production` ? !1 : isEveDevEnvironment();
}
function decodeUnverifiedJwtClaims(e) {
	let t;
	try {
		t = br(e);
	} catch {
		return null;
	}
	return typeof t.iss != `string` || t.iss.length === 0 ? null : {
		audiences: typeof t.aud == `string` ? [t.aud] : Array.isArray(t.aud) ? t.aud.filter((e) => typeof e == `string`) : [],
		issuer: t.iss
	};
}
const IDENTITY_KEYS = Object.keys({
	attributes: !0,
	authenticator: !0,
	issuer: !0,
	principalId: !0,
	principalType: !0,
	subject: !0
});
function sessionAuthFromResult(e) {
	let t = {};
	for (let n of IDENTITY_KEYS) e[n] !== void 0 && (t[n] = e[n]);
	return t;
}
var InvalidToolStubTargetError = class extends Error {};
function validateToolStubTargets(e, t) {
	for (let n of e) if (!hasToolPath(t, n.tool.split(`/`))) throw new InvalidToolStubTargetError(`Tool stub "${n.id}" names an unknown or unsupported tool path "${n.tool}".`);
}
function hasToolPath(e, t) {
	if (t.some((e) => e.length === 0)) return !1;
	let n = e.root;
	for (let [r, i] of t.entries()) {
		let a = n.turnAgent.tools.find((e) => e.name === i);
		if (r === t.length - 1) return a === void 0 ? declared(n.agent, `tool`).some((e) => e.extensionNamespace === void 0 || i.startsWith(`${e.extensionNamespace}__`)) || n.subagentRegistry.dynamicResolvers.some((e) => e.name === i) || declared(n.agent, `memory`).some((e) => e.offersTools === !0 && i.startsWith(`${e.slot}__`)) || declared(n.agent, `schedules`).some((e) => e.offersTools === !0 && i.startsWith(`${scheduleCollectionToolSlot(e)}__`)) || i.includes(`__`) && (declared(n.agent, `connection`).length > 0 || n.agent.connections.some((e) => i.startsWith(`${e.connectionName}__`))) : a.behavior?.handling?.kind !== `provider-tool`;
		if (a === void 0) return n.subagentRegistry.dynamicResolvers.some((e) => e.name === i);
		let o = a.behavior?.handling;
		if (o?.kind !== `dispatch` || o.target.kind !== `subagent-call` && o.target.kind !== `self-agent-call`) return !1;
		n = e.nodesByNodeId.get(o.target.nodeId);
	}
	return !1;
}
function invocationOwnerKey(e) {
	let t = e === null ? [`anonymous`] : principalIdentity(e);
	return sha256Hex(JSON.stringify(t));
}
function buildInvocationAttributes(e) {
	return {
		["$eve.invocation_owner"]: e.ownerKey,
		["$eve.invocation_token"]: e.continuationToken
	};
}
async function readWorldRun(e, t) {
	let n;
	try {
		n = await Wt();
	} catch (e) {
		if (e instanceof Error && e.message.includes(`@workflow/core createWorld()`)) return;
		throw e;
	}
	try {
		return await n.runs.get(e, t);
	} catch (e) {
		if (isMissingRun(e)) return;
		throw e;
	}
}
function isMissingRun(e) {
	return A.is(e) || R.is(e) || isUnsafeEntityIdError(e) || x.is(e) && e.status === 400;
}
function isUnsafeEntityIdError(e) {
	return e instanceof Error && e.name === `UnsafeEntityIdError`;
}
const FIRST_SESSION_MEMBERS_VERSION = [
	1,
	10,
	0
];
const SEMVER_PREFIX = /^(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/;
function isSessionOperator(e) {
	return e.principalType === `local-dev` && e.authenticator === `local-dev` || e.principalType === `runtime` && e.authenticator === `oidc`;
}
function sessionMembersAttribute(e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of [
		e.auth,
		e.audienceAuth,
		e.initiatorAuth
	]) n != null && t.add(invocationOwnerKey(n));
	return t.size === 0 ? `-` : [...t].join(` `);
}
async function readSessionMembers(e) {
	let t = readInProcessRun(e);
	if (t !== void 0) {
		let e = t.attributes["$eve.session_readers"];
		return e === void 0 ? { kind: `denied` } : sessionMembers(e);
	}
	let n = await readWorldRun(e, { resolveData: `none` });
	if (n === void 0) return { kind: `denied` };
	let r = n.attributes?.["$eve.session_readers"];
	return r === void 0 ? isLegacySessionRun(n) ? { kind: `legacy` } : { kind: `denied` } : sessionMembers(r);
}
function sessionMembers(e) {
	let t = e === `-` || e.length === 0 ? /* @__PURE__ */ new Set() : new Set(e.split(` `));
	return {
		kind: `members`,
		includes: (e) => t.has(invocationOwnerKey(e))
	};
}
function isLegacySessionRun(e) {
	if (e.expiredAt !== void 0 && e.expiredAt.getTime() <= Date.now()) return !1;
	let t = e.attributes?.["$eve.type"];
	if (t !== `session` && t !== `subagent`) return !1;
	let n = e.attributes?.["$eve.version"];
	return n !== void 0 && isPreMembersVersion(n);
}
function isPreMembersVersion(e) {
	let t = parseVersionCore(e);
	if (t === void 0) return !1;
	let n = parseVersionCore(resolveInstalledPackageInfo().version);
	return compareVersionCore(t, n !== void 0 && compareVersionCore(n, FIRST_SESSION_MEMBERS_VERSION) < 0 ? n : FIRST_SESSION_MEMBERS_VERSION) < 0;
}
function parseVersionCore(e) {
	let t = SEMVER_PREFIX.exec(e.trim());
	if (t !== null) return [
		Number(t[1]),
		Number(t[2]),
		Number(t[3])
	];
}
function compareVersionCore(e, t) {
	return e[0] === t[0] ? e[1] === t[1] ? e[2] - t[2] : e[1] - t[1] : e[0] - t[0];
}
const log$1 = createLogger(`eve.channel.session-access`);
async function admitToSession(e) {
	let { caller: t, forwarded: n, sessionId: r } = e;
	if (isSessionOperator(t)) return;
	let i;
	try {
		i = await readSessionMembers(r);
	} catch (e) {
		let t = logError(log$1, `session access check failed`, e, { sessionId: r });
		return Response.json({
			error: `Session access could not be checked.`,
			errorId: t,
			ok: !1
		}, { status: 503 });
	}
	if (i.kind !== `legacy`) {
		if (i.kind === `denied`) return e.unavailable();
		if (!i.includes(t) && !(n !== void 0 && i.includes(n))) {
			if (e.sessionAccess === void 0) return e.unavailable();
			try {
				return await e.sessionAccess(t, {
					request: e.request,
					sessionId: r
				}) ? void 0 : e.unavailable();
			} catch (e) {
				let n = logError(log$1, `sessionAccess handler failed`, e, {
					caller: t.principalId,
					sessionId: r
				});
				return Response.json({
					error: `sessionAccess handler failed.`,
					errorId: n,
					ok: !1
				}, { status: 500 });
			}
		}
	}
}
async function handleExpiredLegacyAuthorization() {
	return Response.json({
		ok: !1,
		error: `This authorization link predates the session upgrade. Request authorization again.`
	}, { status: 410 });
}
const n = `x-agent-tracing`;
const r = new TextEncoder();
function i(e, t) {
	return typeof e == `string` && e.length === t && /^[a-f0-9]+$/u.test(e) && !/^0+$/u.test(e);
}
function a(e, i) {
	return (a, o) => {
		let s = r$1();
		if (s === void 0) return e(a, o);
		let c = JSON.stringify(s);
		if (r.encode(c).length > i) return e(a, o);
		let l = new Headers(o?.headers ?? (a instanceof Request ? a.headers : void 0));
		return l.set(n, c), e(a, {
			...o,
			headers: l,
			redirect: `error`
		});
	};
}
function o(t, a, o, s) {
	let c = t.get(n);
	if (c === null || c.length > s || r.encode(c).length > s) return o();
	let l, u = (() => {
		try {
			return l = JSON.parse(c), typeof l != `object` || !l || ![
				l.conversationId,
				l.parentRunId,
				l.parentCallId,
				l.agentName
			].every((e) => typeof e == `string` && e.length > 0 && e.length <= 1024) || !i(l.caller.traceId, 32) || !i(l.caller.spanId, 16) || ![0, 1].includes(l.caller.traceFlags) || l.caller.tracestate !== void 0 && (typeof l.caller.tracestate != `string` || l.caller.tracestate.length > 512) || ![
				l.capture.emit,
				l.capture.recordInputs,
				l.capture.recordOutputs
			].every((e) => typeof e == `boolean`) || !a(l) ? void 0 : l;
		} catch {
			return;
		}
	})();
	if (u === void 0) return o();
	let d = {
		...u,
		remote: !0,
		capture: {
			emit: u.capture.emit && u.caller.traceFlags === 1,
			recordInputs: u.capture.emit && u.caller.traceFlags === 1 && u.capture.recordInputs,
			recordOutputs: u.capture.emit && u.caller.traceFlags === 1 && u.capture.recordOutputs
		}
	};
	return i$1(d, () => o(d));
}
function s(t = (e, t) => globalThis.fetch(e, t)) {
	let n = 8192;
	return {
		fetch: a(t, n),
		transport: (e) => a(e, n),
		receive(e, t, r) {
			return o(e, t, r, n);
		},
		resume(t, n) {
			return i$1(t, () => n(t));
		}
	};
}
const transport = s();
const agentDelegation = {
	fetch: transport.fetch,
	resume(e, t) {
		let { context: n } = e;
		let r = n.trace.parentTraceContext;
		if (r === void 0) return t();
		let i = r.decision;
		return transport.resume({
			caller: r,
			conversationId: n.trace.conversationId ?? resolveConversationId(n.parent.rootSessionId),
			parentRunId: n.parent.sessionId,
			parentCallId: n.parent.callId,
			agentName: e.agentName,
			capture: {
				emit: r.traceFlags === 1 && i?.action !== `drop`,
				recordInputs: i?.action === `record` && i.recordInputs,
				recordOutputs: i?.action === `record` && i.recordOutputs
			}
		}, t);
	},
	receive(e, t) {
		return transport.receive(e.headers, (t) => e.delegated && e.trusted && e.parent !== void 0 && t.parentRunId === e.parent.sessionId && t.parentCallId === e.parent.callId && e.callerTrace?.traceId === t.caller.traceId && e.callerTrace.spanId === t.caller.spanId, (n) => {
			let r = e.parentTraceContext;
			let i = n?.capture.emit ? {
				action: `record`,
				recordInputs: n.capture.recordInputs,
				recordOutputs: n.capture.recordOutputs
			} : { action: `drop` };
			let a = n === void 0 || r === void 0 ? r : {
				...r,
				decision: r.decision === void 0 ? i : intersectInstrumentationDecisions(r.decision, i),
				traceFlags: n.capture.emit ? r.traceFlags : 0
			};
			return t({
				conversationId: e.delegated ? n?.conversationId ?? readConversationBaggage(e.headers.get(`baggage`)) : void 0,
				parentTraceContext: a
			});
		});
	}
};
function defaultEveAudience(e) {
	return e.caller.type === `principal` && (e.caller.principal.kind === `user` || e.caller.principal.kind === `service` || e.caller.principal.kind === `runtime`) ? `private` : `unknown`;
}
const log = createLogger(`eve.channel`);
const AGENT_INFO_PRINCIPAL_TYPES = /* @__PURE__ */ new Set([
	`service`,
	`runtime`,
	`local-dev`
]);
const localDevelopmentCaller = localDev();
async function canReadAgentInfo(e, t, n) {
	return t.allowAgentInfo === !0 ? !0 : t.allowAgentInfo === !1 ? !1 : AGENT_INFO_PRINCIPAL_TYPES.has(t.principalType) ? !0 : n && !!await localDevelopmentCaller(e);
}
function sessionNotFoundResponse() {
	return Response.json({
		error: `Session not found.`,
		ok: !1
	}, { status: 404 });
}
function subagentStreamNotFoundResponse() {
	return Response.json({
		error: `Subagent stream not found.`,
		ok: !1
	}, { status: 404 });
}
function sessionNotActiveResponse() {
	return sessionCommandErrorResponse(new SessionNotActiveError());
}
function noActiveSessionResponse() {
	return Response.json({
		ok: !0,
		status: `no_active_session`
	}, {
		headers: { "cache-control": `no-store` },
		status: 200
	});
}
function createdSessionBody(e, t, n) {
	let r = {
		ok: !0,
		sessionId: e
	};
	return n !== void 0 && (r.deliveryId = n), t.callback !== void 0 && (r.status = `accepted`), t.protocolVersion !== void 0 && (r.protocolVersion = t.protocolVersion), r;
}
const lazyRoute = (e) => async (t, n) => await (await e())(t, n);
const lazyWorkflowWebhookHandler = lazyRoute(async () => (await import("./_51.mjs")).handleWorkflowWebhookRequest);
const lazyConnectionCallbackHandler = lazyRoute(async () => (await import("./_44.mjs")).handleConnectionCallbackRequest);
function eveChannel(e) {
	let t = mergeUploadPolicy(e.uploadPolicy);
	let n = (Array.isArray(e.auth) ? e.auth : [e.auth]).some(isLocalDevAuth);
	let admit = (t, n, r, i, a) => admitToSession({
		caller: sessionAuthFromResult(r),
		forwarded: a,
		request: t,
		sessionAccess: e.sessionAccess,
		sessionId: n,
		unavailable: i
	});
	let openSession = async (t, n, r) => {
		let i = await routeAuth(t, e.auth);
		if (i instanceof Response) return i;
		let a = requireSessionId(n);
		return a instanceof Response ? a : await admit(t, a, i, r) ?? {
			authResult: i,
			sessionId: a
		};
	};
	let r = defineChannel({
		cors: e.cors,
		turnPolicy: e.turnPolicy,
		audience: (t) => {
			let n = e.audience ?? defaultEveAudience;
			return typeof n == `function` ? n(t) : n;
		},
		routes: [
			GET("/eve/v1/health", async () => healthResponse()),
			HEAD("/eve/v1/health", async () => healthResponse()),
			GET("/eve/v1/info", async (t, r) => {
				let i = await routeAuth(t, e.auth);
				if (i instanceof Response) return i;
				if (!await canReadAgentInfo(t, i, n)) return Response.json({
					code: "info_forbidden",
					error: "Agent info is served only to operator credentials (principalType \"service\", \"runtime\", or \"local-dev\"). Authenticate as a service principal, for example with Vercel OIDC, or return allowAgentInfo: true from the eve channel's auth for this caller.",
					ok: !1
				}, { status: 403 });
				let a = readAgentInfoRouteResponse(r);
				return a === void 0 ? Response.json({
					error: `Agent info route requires internal channel dispatch context.`,
					ok: !1
				}, { status: 500 }) : await a();
			}),
			GET(`/eve/v1/connections/:name/callback/:token`, handleExpiredLegacyAuthorization),
			POST(`/eve/v1/connections/:name/callback/:token`, handleExpiredLegacyAuthorization),
			GET("/eve/v1/connections/:name/callback/:attemptId/:token", lazyConnectionCallbackHandler),
			POST("/eve/v1/connections/:name/callback/:attemptId/:token", lazyConnectionCallbackHandler),
			POST("/eve/v1/callback/:token", lazyRoute(async () => (await import("./_49.mjs")).handleSessionCallbackRequest)),
			GET("/.well-known/workflow/v1/webhook/:token", lazyWorkflowWebhookHandler),
			POST("/.well-known/workflow/v1/webhook/:token", lazyWorkflowWebhookHandler),
			PUT("/.well-known/workflow/v1/webhook/:token", lazyWorkflowWebhookHandler),
			PATCH("/.well-known/workflow/v1/webhook/:token", lazyWorkflowWebhookHandler),
			DELETE("/.well-known/workflow/v1/webhook/:token", lazyWorkflowWebhookHandler),
			POST("/eve/v1/session", async (n, r) => {
				let i = await routeAuth(n, e.auth);
				if (i instanceof Response) return i;
				let a = sessionAuthFromResult(i);
				let o = await parseOptionalJsonRequest(n);
				if (o instanceof Response) return o;
				if (o.stubs !== void 0 && i.allowToolStubs !== !0) return Response.json({
					ok: !1,
					error: `Tool stubbing is not permitted for this caller.`
				}, { status: 403 });
				let s = await resolveForwardedPrincipal({
					trustedForwarders: e.trustedForwarders,
					forwarder: a,
					payload: o
				});
				if (s instanceof Response) return s;
				let c = parseCreateBody(o);
				if (c instanceof Response) return c;
				let l = c.callback === void 0 ? `absent` : readForwardedParentSessionBaggage(n.headers.get(`baggage`));
				let u;
				if (typeof l == `object`) {
					if (l.callId !== c.callback?.callId) log.warn(`ignoring remote parent lineage with a mismatched callback`, { forwarder: i.principalId });
					else {
						let t = s.accepted;
						if (!t && e.trustedForwarders !== void 0) try {
							t = await e.trustedForwarders(a, {});
						} catch (e) {
							let t = logError(log, `trustedForwarders handler failed`, e, { forwarder: i.principalId });
							return Response.json({
								error: `trustedForwarders handler failed.`,
								errorId: t,
								ok: !1
							}, { status: 500 });
						}
						t ? u = l : log.warn(`ignoring remote parent lineage from an untrusted forwarder`, { forwarder: i.principalId });
					}
				} else l === `malformed` && log.warn(`ignoring malformed remote parent lineage`, { forwarder: i.principalId });
				let d = c.callback === void 0 ? void 0 : parseTraceparent(n.headers.get(`traceparent`));
				let f = c.callback === void 0 ? void 0 : readAgentDispatchTraceContext(n.headers.get(`tracestate`), d) ?? d;
				let p = checkUploadPolicy(c, t);
				if (p !== null) return p;
				if (c.operationId !== void 0 && s.auth.principalType === `anonymous`) return Response.json({
					error: `operationId requires an authenticated principal.`,
					ok: !1
				}, { status: 400 });
				let m = c.operationId === void 0 ? void 0 : await deriveOperationContinuationToken({
					auth: s.auth,
					operationId: c.operationId
				});
				let h = m === void 0 ? void 0 : `delivery:${m}`;
				if (m !== void 0) {
					let e = await r.resolveSession(m);
					if (e !== void 0) return Response.json(createdSessionBody(e.id, c, h), {
						headers: {
							"cache-control": `no-store`,
							["x-eve-session-id"]: e.id
						},
						status: 202
					});
				}
				let g = d === void 0 ? `absent` : readForwardedAudienceBaggage(n.headers.get(`baggage`));
				let _ = s.accepted && d !== void 0 && (d.traceFlags & 1) == 1 ? typeof g == `object` ? g : g === `malformed` ? FAIL_CLOSED_FORWARDED_TRACE_ASSERTION : void 0 : void 0;
				let v = f;
				_ !== void 0 && f !== void 0 && (v = {
					...f,
					forwardedTracePolicy: _
				}), g === `malformed` ? log.warn(`using metadata-only policy for malformed forwarded audience baggage`, { forwarder: i.principalId }) : typeof g == `object` && (_ === void 0 ? log.warn(`ignoring forwarded trace policy without an accepted sampled principal`, { forwarder: i.principalId }) : log.info(`accepted forwarded trace policy`, {
					audience: g.originAudience,
					ceiling: formatTraceContentCeiling(g.ceiling),
					forwarder: i.principalId
				}));
				let y = c.message === void 0 ? {
					auth: s.auth,
					clientContext: resolveTurnClientContext(void 0, c.context)
				} : await resolveOnMessage({
					auth: s.auth,
					clientContext: c.context,
					config: e,
					invocation: u === void 0 || c.operationId === void 0 ? void 0 : { operationId: c.operationId },
					message: c.message,
					request: n
				});
				if (y instanceof Response) return y;
				let b = readRouteSessionCreator(r);
				if (b === void 0) return Response.json({
					error: `Session creation requires internal channel dispatch context.`,
					ok: !1
				}, { status: 500 });
				let x = c.protocolVersion === void 0 || c.protocolVersion === 3 ? void 0 : c.protocolVersion;
				let S;
				try {
					S = await agentDelegation.receive({
						headers: n.headers,
						delegated: c.callback !== void 0,
						trusted: s.accepted,
						parent: u,
						callerTrace: f,
						parentTraceContext: v
					}, ({ conversationId: e, parentTraceContext: t }) => b({
						deliveryId: h,
						audienceAuth: a,
						toolStubs: c.stubs === void 0 ? void 0 : {
							rules: c.stubs,
							token: crypto.randomUUID()
						},
						auth: y.auth,
						capabilities: x === void 0 ? c.capabilities ?? { requestInput: !0 } : { requestInput: !1 },
						callback: c.callback,
						earlierCallerProtocol: x,
						continuationToken: m,
						initiatorAuth: s.accepted ? s.initiatorAuth : void 0,
						input: attachClientContext({
							message: c.message,
							context: y.context,
							history: prepareSessionHistory(`history` in y ? y.history : void 0),
							outputSchema: c.outputSchema
						}, y.clientContext),
						conversationId: e,
						parent: u,
						parentTraceContext: t,
						traceRoot: u === void 0 ? void 0 : { kind: `own` },
						title: y.title
					}));
				} catch (e) {
					if (e instanceof InvalidToolStubTargetError) return Response.json({
						error: e.message,
						ok: !1
					}, { status: 400 });
					let t = logError(log, `session-create request failed`, e);
					return Response.json({
						error: `Failed to create the session.`,
						errorId: t,
						ok: !1
					}, { status: 500 });
				}
				return m === void 0 && rememberCurrentSession(S.sessionId), Response.json(createdSessionBody(S.sessionId, c, h ?? S.deliveryId), {
					headers: {
						"cache-control": `no-store`,
						["x-eve-session-id"]: S.sessionId
					},
					status: 202
				});
			}),
			POST("/eve/v1/session/:sessionId", async (n, { attachSession: r, params: i }) => {
				let a = await routeAuth(n, e.auth);
				if (a instanceof Response) return a;
				let o = requireSessionId(i);
				if (o instanceof Response) return o;
				let s = await parseOptionalJsonRequest(n);
				if (s instanceof Response) return s;
				if (Object.keys(s).length === 0) {
					let e = await admit(n, o, a, noActiveSessionResponse);
					if (e !== void 0) return e;
					try {
						let e = await r(o).prewarm();
						return Response.json({
							ok: !0,
							...e
						}, {
							headers: { "cache-control": `no-store` },
							status: e.status === `accepted` ? 202 : 200
						});
					} catch (e) {
						let t = logError(log, `session-prewarm request failed`, e, { sessionId: o });
						return Response.json({
							ok: !1,
							error: `Failed to prewarm the session.`,
							errorId: t
						}, { status: 500 });
					}
				}
				let c = await resolveForwardedPrincipal({
					trustedForwarders: e.trustedForwarders,
					forwarder: sessionAuthFromResult(a),
					payload: s
				});
				if (c instanceof Response) return c;
				let l = await admit(n, o, a, sessionNotActiveResponse, c.accepted ? c.auth : void 0);
				if (l !== void 0) return l;
				let u = parseSessionMessageBody(s);
				if (u instanceof Response) return u;
				let d = checkUploadPolicy(u, t);
				if (d !== null) return d;
				let f = resolveTurnClientContext(void 0, u.context);
				let p;
				let m;
				let h;
				let g;
				let _ = c.auth;
				if (u.message !== void 0) {
					let t = await resolveOnMessage({
						auth: c.auth,
						clientContext: u.context,
						config: e,
						message: u.message,
						request: n,
						sessionId: o,
						turnPolicy: u.turnPolicy
					});
					if (t instanceof Response) return t;
					f = t.clientContext, p = t.context, m = t.history, h = t.title, g = t.turnPolicy, _ = t.auth;
				}
				let v;
				try {
					let t = r(o);
					let n = attachClientContext({
						auth: _,
						inbox: u.inbox,
						callback: u.callback,
						context: p,
						history: m,
						outputSchema: u.outputSchema,
						turnPolicy: g ?? turnPolicyForRequest(u.turnPolicy, e.turnPolicy),
						title: h,
						...u.idempotencyKey !== void 0 && {
							deliveryId: await deliveryIdForIdempotencyKey(u.idempotencyKey),
							idempotencyKey: u.idempotencyKey
						}
					}, f);
					v = u.answers === void 0 ? await t.send(u.message, n) : await t.respond(u.answers, n);
				} catch (e) {
					let t = sessionCommandErrorResponse(e);
					if (t !== void 0) return t;
					let n = logError(log, `session-message request failed`, e, { sessionId: o });
					return Response.json({
						error: `Failed to send the session message.`,
						errorId: n,
						ok: !1
					}, { status: 500 });
				}
				return deliveryResponse(v);
			}),
			POST("/eve/v1/session/:sessionId/cancel", async (e, { attachSession: t, params: n }) => {
				let r = await openSession(e, n, sessionNotActiveResponse);
				if (r instanceof Response) return r;
				let { authResult: i, sessionId: a } = r;
				let o = await parseCancelTurnBody(e);
				if (o instanceof Response) return o;
				let s;
				try {
					s = await t(a).cancel({
						auth: sessionAuthFromResult(i),
						turnId: o.turnId
					});
				} catch (e) {
					let t = sessionCommandErrorResponse(e);
					if (t !== void 0) return t;
					let n = logError(log, `cancel-turn request failed`, e, { sessionId: a });
					return Response.json({
						error: `Failed to cancel the turn.`,
						errorId: n,
						ok: !1
					}, { status: 500 });
				}
				return deliveryResponse(s);
			}),
			POST("/eve/v1/session/:sessionId/compact", async (e, { attachSession: t, params: n }) => {
				let r = await openSession(e, n, sessionNotActiveResponse);
				if (r instanceof Response) return r;
				let { authResult: i, sessionId: a } = r;
				let o = await parseSessionControlBody(e);
				if (o instanceof Response) return o;
				let s;
				try {
					s = await t(a).compact({ auth: sessionAuthFromResult(i) });
				} catch (e) {
					let t = sessionCommandErrorResponse(e);
					if (t !== void 0) return t;
					let n = logError(log, `session-compaction request failed`, e, { sessionId: a });
					return Response.json({
						error: `Failed to compact the session.`,
						errorId: n,
						ok: !1
					}, { status: 500 });
				}
				return deliveryResponse(s);
			}),
			POST("/eve/v1/session/:sessionId/clear", async (e, { attachSession: t, params: n }) => {
				let r = await openSession(e, n, sessionNotActiveResponse);
				if (r instanceof Response) return r;
				let { authResult: i, sessionId: a } = r;
				let o = await parseSessionControlBody(e);
				if (o instanceof Response) return o;
				let s;
				try {
					s = await t(a).clear({ auth: sessionAuthFromResult(i) });
				} catch (e) {
					let t = sessionCommandErrorResponse(e);
					if (t !== void 0) return t;
					let n = logError(log, `session-clear request failed`, e, { sessionId: a });
					return Response.json({
						error: `Failed to clear the session context.`,
						errorId: n,
						ok: !1
					}, { status: 500 });
				}
				return deliveryResponse(s);
			}),
			...["/eve/v1/session/:sessionId/end", "/eve/v1/session/:sessionId/reset"].map((e) => POST(e, async (e, { attachSession: t, params: n }) => {
				let r = await openSession(e, n, sessionNotActiveResponse);
				if (r instanceof Response) return r;
				let { authResult: i, sessionId: a } = r;
				let o = await parseResetBody(e);
				if (o instanceof Response) return o;
				let s;
				try {
					s = await t(a).end({
						auth: sessionAuthFromResult(i),
						reason: o.reason
					});
				} catch (e) {
					let t = sessionCommandErrorResponse(e);
					if (t !== void 0) return t;
					let n = logError(log, `session-end request failed`, e, { sessionId: a });
					return Response.json({
						error: `Failed to end the session.`,
						errorId: n,
						ok: !1
					}, { status: 500 });
				}
				return deliveryResponse(s);
			})),
			GET("/eve/v1/session/:sessionId/stubs", async (t, { params: n }) => {
				let r = await routeAuth(t, e.auth);
				if (r instanceof Response) return r;
				if (r.allowToolStubs !== !0) return Response.json({
					error: `Tool stubbing is not permitted for this caller.`,
					ok: !1
				}, { status: 403 });
				let i = requireSessionId(n);
				if (i instanceof Response) return i;
				let a = await admit(t, i, r, sessionNotFoundResponse);
				if (a !== void 0) return a;
				try {
					if (readInProcessRun(i) === void 0 && !await Ba(i).exists) return sessionNotFoundResponse();
					let { readMatchedStubRules: e, readStubFailure: t } = await import("./_50.mjs");
					return Response.json({
						error: await t(i) ?? null,
						matchedRuleIds: await e(i)
					}, { headers: { "cache-control": `no-store` } });
				} catch (e) {
					let t = logError(log, `tool-stub verification request failed`, e, { sessionId: i });
					return Response.json({
						error: `Failed to verify tool stubs.`,
						errorId: t,
						ok: !1
					}, { status: 500 });
				}
			}),
			GET("/eve/v1/session/:sessionId/stream", async (e, { attachSession: t, params: n }) => {
				let r = await openSession(e, n, sessionNotFoundResponse);
				return r instanceof Response ? r : await createSessionStreamResponse(e, t(r.sessionId));
			}),
			GET("/eve/v1/session/:sessionId/descendants/stream", async (e, t) => {
				let { descendantStreamResponse: n, unavailable: r } = await import("./_43.mjs");
				let i = await openSession(e, t.params, r);
				return i instanceof Response ? i : n({
					request: e,
					root: t.attachSession(i.sessionId),
					attachSession: t.attachSession,
					resolveHeaders: readRemoteAgentStreamHeadersResolver(t)
				});
			}),
			GET("/eve/v1/session/:parentSessionId/subagents/:callId/:childSessionId/stream", async (t, n) => {
				let r = await routeAuth(t, e.auth);
				if (r instanceof Response) return r;
				let i = n.params.parentSessionId;
				let a = n.params.callId;
				let o = n.params.childSessionId;
				if (!i || !a || !o) return Response.json({
					error: `Missing subagent stream coordinates.`,
					ok: !1
				}, { status: 400 });
				let s = await admit(t, i, r, subagentStreamNotFoundResponse);
				if (s !== void 0) return s;
				let c = parseStartIndex(t);
				if (c instanceof Response) return c;
				let l = parseIncludeTailIndex(t);
				let u = createEveSubagentStreamRoutePath({
					callId: a,
					childSessionId: o,
					parentSessionId: i
				});
				let d;
				try {
					let e = n.attachSession(i);
					let t = await findRemoteAgentBinding({
						callId: a,
						childSessionId: o,
						childStreamPath: u,
						parent: internalSession(e)
					});
					if (t === void 0) throw Error(`Remote subagent binding not found.`);
					d = t;
				} catch {
					return subagentStreamNotFoundResponse();
				}
				if (d.earlierProtocol !== void 0) return Response.json({
					code: "REMOTE_AGENT_PROTOCOL_MISMATCH",
					error: formatEarlierRemoteChildStreamError({
						childVersion: d.earlierProtocol,
						name: d.name
					}),
					ok: !1
				}, { status: 409 });
				let f = readRemoteAgentStreamHeadersResolver(n);
				if (f === void 0) return Response.json({
					error: `Subagent stream proxy requires internal channel dispatch context.`,
					ok: !1
				}, { status: 500 });
				let p;
				try {
					p = await f(d);
				} catch {
					return subagentStreamNotFoundResponse();
				}
				let m = new URL(createRemoteAgentRouteUrl(d.url, createEveSessionStreamRoutePath(o)));
				c !== void 0 && m.searchParams.set(`startIndex`, String(c)), l && m.searchParams.set(`includeTailIndex`, `1`);
				let h = await fetch(m, {
					cache: `no-store`,
					headers: p,
					redirect: `manual`,
					signal: t.signal
				});
				return proxyStreamResponse(h);
			})
		],
		events: e.events,
		fetchFile: e.fetchFile,
		uploadPolicy: e.uploadPolicy
	});
	return setEveChannelAuth(r, e.auth), r;
}
export { agentDelegation, buildInvocationAttributes, eveChannel, invocationOwnerKey, isAnonymousPrincipal, isLocalMachineAddress, localDev, placeholderAuth, principalIdentity, readTrustedDevelopmentClientAddress, sessionMembersAttribute, validateToolStubTargets, vercelOidc, withVercelOidcProjectResolver };
