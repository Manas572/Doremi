import { createLogger, logError } from "./eve18.mjs";
import { Fc } from "./eve31.mjs";
const log = createLogger(`channel.forwarded-principal`);
const attributeValueSchema = Fc.union([Fc.string(), Fc.array(Fc.string()).readonly()]);
const forwardedPrincipalContextSchema = Fc.object({
	attributes: Fc.record(Fc.string(), attributeValueSchema).readonly(),
	authenticator: Fc.string().min(1),
	issuer: Fc.string().min(1).optional(),
	principalId: Fc.string().min(1),
	principalType: Fc.string().min(1),
	subject: Fc.string().min(1).optional()
}).strict();
const forwardedPrincipalSchema = Fc.object({
	current: forwardedPrincipalContextSchema,
	initiator: forwardedPrincipalContextSchema.optional()
}).strict();
async function resolveForwardedPrincipal(e) {
	let t = e.payload.forwardedPrincipal;
	if (t === void 0) return {
		accepted: !1,
		auth: e.forwarder
	};
	if (e.trustedForwarders === void 0) return Response.json({
		error: `This deployment does not accept a forwarded principal.`,
		ok: !1
	}, { status: 403 });
	let n = parseForwardedPrincipal(t);
	if (!n.ok) return Response.json({
		error: n.message,
		ok: !1
	}, { status: 400 });
	let r = stampForwardedBy(n.forwardedPrincipal.current, e.forwarder.principalId);
	let i = n.forwardedPrincipal.initiator === void 0 ? r : stampForwardedBy(n.forwardedPrincipal.initiator, e.forwarder.principalId);
	let a;
	try {
		a = await e.trustedForwarders(e.forwarder, { principal: {
			current: r,
			initiator: i
		} });
	} catch (t) {
		let n = logError(log, `trustedForwarders handler failed`, t, { forwarder: e.forwarder.principalId });
		return Response.json({
			error: `trustedForwarders handler failed.`,
			errorId: n,
			ok: !1
		}, { status: 500 });
	}
	return a ? {
		accepted: !0,
		auth: r,
		initiatorAuth: i
	} : Response.json({
		error: `Caller is not authorized to assert a forwarded principal.`,
		ok: !1
	}, { status: 403 });
}
function parseForwardedPrincipal(e) {
	let t = forwardedPrincipalSchema.safeParse(e);
	if (t.success) {
		let e = toSessionAuthContext(t.data.current);
		return {
			forwardedPrincipal: t.data.initiator === void 0 ? { current: e } : {
				current: e,
				initiator: toSessionAuthContext(t.data.initiator)
			},
			ok: !0
		};
	}
	return {
		cause: t.error,
		message: formatForwardedPrincipalParseError(t.error),
		ok: !1
	};
}
function stampForwardedBy(e, t) {
	return {
		...e,
		attributes: {
			...e.attributes,
			["eve:forwarded-by"]: t
		}
	};
}
function toSessionAuthContext(e) {
	let t = {
		attributes: e.attributes,
		authenticator: e.authenticator,
		principalId: e.principalId,
		principalType: e.principalType
	};
	return e.issuer !== void 0 && (t.issuer = e.issuer), e.subject !== void 0 && (t.subject = e.subject), t;
}
function formatForwardedPrincipalParseError(e) {
	return `Invalid forwardedPrincipal metadata: ${e.issues.map((e) => `${e.path.length === 0 ? `forwardedPrincipal` : `forwardedPrincipal.${e.path.join(`.`)}`}: ${e.message}`).join(`; `)}`;
}
export { resolveForwardedPrincipal };
