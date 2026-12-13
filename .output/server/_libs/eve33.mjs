import { conforming, envelopeOf, id, jsonValue } from "./eve32.mjs";
import { Fc } from "./eve31.mjs";
const HEARTBEAT_RECORD = { $eve: `heartbeat` };
const LEASE_ENDED_RECORD = { $eve: `stream.lease-ended` };
const STREAM_ENDED_RECORD = { $eve: `stream.ended` };
function classifyRecord(e) {
	if (typeof e != `object` || !e || Array.isArray(e)) return {
		kind: `invalid`,
		value: e
	};
	let t = e;
	if (typeof t.$eve == `string`) switch (t.$eve) {
		case `position`: return typeof t.next == `number` && Number.isSafeInteger(t.next) ? {
			kind: `transport`,
			record: {
				$eve: `position`,
				next: t.next
			}
		} : {
			kind: `unknown-transport`,
			name: t.$eve
		};
		case `heartbeat`:
		case `stream.lease-ended`:
		case `stream.ended`: return {
			kind: `transport`,
			record: { $eve: t.$eve }
		};
		default: return {
			kind: `unknown-transport`,
			name: t.$eve
		};
	}
	return Array.isArray(t.facts) && typeof t.at == `string` ? {
		kind: `commit`,
		line: e
	} : t.progress !== null && typeof t.progress == `object` ? {
		kind: `progress`,
		line: e
	} : {
		kind: `invalid`,
		value: e
	};
}
function isStoredLine(e) {
	let { kind: t } = classifyRecord(e);
	return t === `commit` || t === `progress`;
}
function encodeLine(e) {
	return `${JSON.stringify(e)}\n`;
}
var SessionLineTooLargeError = class extends Error {
	bytes;
	constructor(e, t = 8388608) {
		super(`Session commit is ${e} bytes; the limit is ${t}. A commit cannot be split. Reduce inline content or use a supported value reference.`), this.name = `SessionLineTooLargeError`, this.bytes = e;
	}
};
const lineEncoder = new TextEncoder();
function encodeLineBytes(e) {
	let t = lineEncoder.encode(encodeLine(e));
	if (t.byteLength > 8388608) throw new SessionLineTooLargeError(t.byteLength);
	return t;
}
const MAX_DATA_VALUE_BYTES = 1048576;
const encoder = new TextEncoder();
const dataPayloadSchema = conforming()(Fc.object({
	id: id.optional(),
	kind: Fc.string().min(1),
	value: jsonValue
}));
const dataSchemas = { "data.emitted": envelopeOf(`data.emitted`, dataPayloadSchema) };
function validateCustomDataPayload(e, t, n) {
	if (typeof e != `string` || e.trim().length === 0) throw TypeError(`emitData: "kind" must be a non-empty string.`);
	if (n?.id !== void 0 && (typeof n.id != `string` || n.id.length === 0)) throw TypeError(`emitData: "id" must be a non-empty string when provided.`);
	let r;
	try {
		r = JSON.stringify(t);
	} catch (t) {
		throw TypeError(`emitData("${e}"): "value" must be JSON-serializable: ${t instanceof Error ? t.message : String(t)}`);
	}
	if (r === void 0) throw TypeError(`emitData("${e}"): "value" must be JSON-serializable (got undefined).`);
	let i = JSON.parse(r);
	let a = n?.id === void 0 ? {
		kind: e,
		value: i
	} : {
		id: n.id,
		kind: e,
		value: i
	};
	let o = encoder.encode(JSON.stringify(a)).byteLength;
	if (o > MAX_DATA_VALUE_BYTES) throw new SessionLineTooLargeError(o, MAX_DATA_VALUE_BYTES);
	return a;
}
export { HEARTBEAT_RECORD, LEASE_ENDED_RECORD, STREAM_ENDED_RECORD, dataSchemas, encodeLineBytes, isStoredLine, validateCustomDataPayload };
