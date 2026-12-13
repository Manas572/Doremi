import "./eve30.mjs";
var SessionStrandedError = class SessionStrandedError extends Error {
	owner;
	constructor(e, t) {
		super(t ?? describeStrandedSession(e)), this.name = `SessionStrandedError`, this.owner = e;
	}
	static is(e) {
		return e instanceof SessionStrandedError || typeof e == `object` && !!e && Reflect.get(e, `name`) === `SessionStrandedError` && typeof Reflect.get(e, `owner`) == `object`;
	}
};
function describeStrandedSession(e, t) {
	return `This session is stranded: ${e.eveVersion === void 0 ? `it was created by an earlier eve release` : `it was created by eve ${e.eveVersion}`} on a deployment that is no longer available, so it cannot process messages. ${t ?? `Reset the session to start fresh.`}`;
}
const LINEAGE = Symbol.for(`eve.error.lineage`);
var EveError = class EveError extends Error {
	static errorName = `EveError`;
	code;
	constructor(e, t, n) {
		if (super(t, n), new.target !== EveError && !Object.hasOwn(new.target, `errorName`)) throw TypeError(`${new.target.name} must declare its own static errorName.`);
		this.name = new.target.errorName, this.code = e;
		let r = [new.target.errorName];
		for (let e = new.target; e !== EveError;) e = Object.getPrototypeOf(e), r.push(e.errorName);
		Object.defineProperty(this, LINEAGE, { value: Object.freeze(r) });
	}
	static is(e) {
		if (typeof e != `object` || !e) return !1;
		let t = Reflect.get(e, LINEAGE);
		return Array.isArray(t) && t.includes(this.errorName);
	}
};
var SessionNotActiveError = class extends EveError {
	static errorName = `SessionNotActiveError`;
	retryable;
	constructor(e = {}) {
		let t = e.retryable === !0;
		super(t ? `session_not_ready` : `session_not_active`, t ? `The session is not ready to accept commands. Retry shortly.` : `The session is no longer active. Start a new session.`), this.retryable = t;
	}
};
function isUnanswerableResponseError(e) {
	return SessionNotActiveError.is(e) || SessionStrandedError.is(e);
}
const EVE_URL_SCHEME = `eve-url:`;
function serializeUrlFilePart(e) {
	return `${EVE_URL_SCHEME}${e.href}`;
}
function isSerializedUrlFilePart(e) {
	return typeof e == `string` && e.startsWith(EVE_URL_SCHEME);
}
function deserializeUrlFilePart(e) {
	return new URL(e.slice(8));
}
const INTERNAL_REF_SCHEMES = [
	EVE_URL_SCHEME,
	"eve-sandbox:",
	"chat-sdk-file:"
];
function hasInternalRefScheme(e) {
	let t = /^\s*([a-z][a-z\d+.-]*:)/i.exec(e)?.[1]?.toLowerCase();
	return t !== void 0 && INTERNAL_REF_SCHEMES.includes(t);
}
const SCHEME_PREFIX = /^[a-z][a-z\d+.-]*:/i;
const REFERENCE = { kind: `reference` };
const UNREADABLE = { kind: `unreadable` };
function readFileData(e) {
	if (e instanceof Uint8Array) return {
		bytes: Buffer.isBuffer(e) ? e : Buffer.from(e),
		kind: `bytes`
	};
	if (e instanceof ArrayBuffer) return {
		bytes: Buffer.from(new Uint8Array(e)),
		kind: `bytes`
	};
	if (e instanceof URL) return e.protocol === `data:` ? decodeDataUrl(e.href) : {
		kind: `link`,
		url: e
	};
	if (typeof e == `string`) return readStringData(e);
	if (typeof e != `object` || !e) return UNREADABLE;
	let t = e;
	switch (t.type) {
		case `data`: return readFileData(t.data);
		case `url`: return t.url instanceof URL || typeof t.url == `string` ? readFileData(t.url) : UNREADABLE;
		case `text`: return typeof t.text == `string` ? {
			bytes: Buffer.from(t.text, `utf8`),
			kind: `bytes`
		} : UNREADABLE;
		case `reference`: return REFERENCE;
		default: return isProviderReference(e) ? REFERENCE : UNREADABLE;
	}
}
function isUnresolvedFileData(e) {
	if (e instanceof Uint8Array || e instanceof ArrayBuffer) return !1;
	if (typeof e == `string`) return SCHEME_PREFIX.test(e) && !e.startsWith(`data:`);
	if (e instanceof URL) return e.protocol !== `data:`;
	if (typeof e != `object` || !e) return !0;
	let t = e;
	switch (t.type) {
		case `data`: return isUnresolvedFileData(t.data);
		case `url`: return !0;
		case `text`: return typeof t.text != `string`;
		case `reference`: return !1;
		default: return !isProviderReference(e);
	}
}
function getKnownByteLength(e) {
	return e instanceof Uint8Array || e instanceof ArrayBuffer ? e.byteLength : e instanceof URL ? e.protocol === `data:` ? computeStringByteLength(e.href) : null : typeof e == `string` ? e.startsWith(`data:`) ? computeStringByteLength(e) : SCHEME_PREFIX.test(e) ? null : estimateBase64ByteLength(e) : null;
}
function readStringData(e) {
	if (e.startsWith(`data:`)) return decodeDataUrl(e);
	if (SCHEME_PREFIX.test(e)) {
		if (hasInternalRefScheme(e)) return UNREADABLE;
		let t = URL.parse(e);
		return t === null ? UNREADABLE : {
			kind: `link`,
			url: t
		};
	}
	return {
		bytes: Buffer.from(e, `base64`),
		kind: `bytes`
	};
}
function isProviderReference(e) {
	let t = Object.values(e);
	return t.length > 0 && t.every((e) => typeof e == `string`);
}
function decodeDataUrl(e) {
	let t = e.indexOf(`,`);
	if (t === -1) return UNREADABLE;
	let n = e.slice(5, t);
	let r = e.slice(t + 1);
	if (n.endsWith(`;base64`)) return {
		bytes: Buffer.from(r, `base64`),
		kind: `bytes`
	};
	try {
		return {
			bytes: Buffer.from(decodeURIComponent(r), `utf8`),
			kind: `bytes`
		};
	} catch {
		return UNREADABLE;
	}
}
function computeStringByteLength(e) {
	let t = e.indexOf(`,`);
	if (t === -1) return null;
	let n = e.slice(5, t);
	let r = e.slice(t + 1);
	if (n.endsWith(`;base64`)) return estimateBase64ByteLength(r);
	try {
		return Buffer.byteLength(decodeURIComponent(r), `utf8`);
	} catch {
		return Buffer.byteLength(r, `utf8`);
	}
}
function estimateBase64ByteLength(e) {
	let t = e.trimEnd();
	if (t.length === 0) return 0;
	let n = 0;
	return t.endsWith(`==`) ? n = 2 : t.endsWith(`=`) && (n = 1), Math.max(0, Math.floor(t.length * 3 / 4) - n);
}
export { EveError, SessionNotActiveError, SessionStrandedError, describeStrandedSession, deserializeUrlFilePart, getKnownByteLength, hasInternalRefScheme, isSerializedUrlFilePart, isUnanswerableResponseError, isUnresolvedFileData, readFileData, serializeUrlFilePart };
