import { __exportAll } from "../_runtime.mjs";
var api_exports = /* @__PURE__ */ __exportAll({
	DiagConsoleLogger: () => ft,
	DiagLogLevel: () => pt,
	INVALID_SPANID: () => Ot,
	INVALID_SPAN_CONTEXT: () => At,
	INVALID_TRACEID: () => kt,
	ProxyTracer: () => vt,
	ProxyTracerProvider: () => yt,
	ROOT_CONTEXT: () => dt,
	SamplingDecision: () => bt,
	SpanKind: () => xt,
	SpanStatusCode: () => St,
	TraceFlags: () => Ct,
	ValueType: () => ht,
	baggageEntryMetadataFromString: () => lt,
	context: () => jt,
	createContextKey: () => ut,
	createNoopMeter: () => mt,
	createTraceState: () => wt,
	default: () => Ft,
	defaultTextMapGetter: () => gt,
	defaultTextMapSetter: () => _t,
	diag: () => Mt,
	isSpanContextValid: () => Tt,
	isValidSpanId: () => Dt,
	isValidTraceId: () => Et,
	metrics: () => Nt,
	propagation: () => Pt,
	trace: () => $
});
var e = Object.defineProperty;
var t = (t, n) => {
	let r = Object.setPrototypeOf({}, null);
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n & 1 || e(r, Symbol.toStringTag, { value: `Module` }), n & 2 ? r : Object.preventExtensions(r);
};
const n = `1.9.1`;
const r = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;
function i(e) {
	let t = /* @__PURE__ */ new Set([e]), n = /* @__PURE__ */ new Set(), i = e.match(r);
	if (!i) return () => !1;
	let a = {
		major: +i[1],
		minor: +i[2],
		patch: +i[3],
		prerelease: i[4]
	};
	if (a.prerelease != null) return function(t) {
		return t === e;
	};
	function o(e) {
		return n.add(e), !1;
	}
	function s(e) {
		return t.add(e), !0;
	}
	return function(e) {
		if (t.has(e)) return !0;
		if (n.has(e)) return !1;
		let i = e.match(r);
		if (!i) return o(e);
		let c = {
			major: +i[1],
			minor: +i[2],
			patch: +i[3],
			prerelease: i[4]
		};
		return c.prerelease != null || a.major !== c.major ? o(e) : a.major === 0 ? a.minor === c.minor && a.patch <= c.patch ? s(e) : o(e) : a.minor <= c.minor ? s(e) : o(e);
	};
}
const a = i(n);
const o = n.split(`.`)[0];
const s = Symbol.for(`opentelemetry.js.api.${o}`);
const c = typeof globalThis == `object` ? globalThis : typeof self == `object` ? self : typeof window == `object` ? window : typeof global == `object` ? global : {};
function l(e, t, r, i = !1) {
	let a = c[s] = c[s] ?? { version: n };
	if (!i && a[e]) {
		let t = Error(`@opentelemetry/api: Attempted duplicate registration of API: ${e}`);
		return r.error(t.stack || t.message), !1;
	}
	if (a.version !== `1.9.1`) {
		let t = Error(`@opentelemetry/api: Registration of version v${a.version} for ${e} does not match previously registered API v${n}`);
		return r.error(t.stack || t.message), !1;
	}
	return a[e] = t, r.debug(`@opentelemetry/api: Registered a global for ${e} v${n}.`), !0;
}
function u(e) {
	let t = c[s]?.version;
	if (t && a(t)) return c[s]?.[e];
}
function d(e, t) {
	t.debug(`@opentelemetry/api: Unregistering a global for ${e} v${n}.`);
	let r = c[s];
	r && delete r[e];
}
var ee = class {
	constructor(e) {
		this._namespace = e.namespace || `DiagComponentLogger`;
	}
	debug(...e) {
		return f(`debug`, this._namespace, e);
	}
	error(...e) {
		return f(`error`, this._namespace, e);
	}
	info(...e) {
		return f(`info`, this._namespace, e);
	}
	warn(...e) {
		return f(`warn`, this._namespace, e);
	}
	verbose(...e) {
		return f(`verbose`, this._namespace, e);
	}
};
function f(e, t, n) {
	let r = u(`diag`);
	if (r) return r[e](t, ...n);
}
var p;
(function(e) {
	e[e.NONE = 0] = `NONE`, e[e.ERROR = 30] = `ERROR`, e[e.WARN = 50] = `WARN`, e[e.INFO = 60] = `INFO`, e[e.DEBUG = 70] = `DEBUG`, e[e.VERBOSE = 80] = `VERBOSE`, e[e.ALL = 9999] = `ALL`;
})(p ||= {});
function te(e, t) {
	e < p.NONE ? e = p.NONE : e > p.ALL && (e = p.ALL), t ||= {};
	function n(n, r) {
		let i = t[n];
		return typeof i == `function` && e >= r ? i.bind(t) : function() {};
	}
	return {
		error: n(`error`, p.ERROR),
		warn: n(`warn`, p.WARN),
		info: n(`info`, p.INFO),
		debug: n(`debug`, p.DEBUG),
		verbose: n(`verbose`, p.VERBOSE)
	};
}
var m = class e {
	static instance() {
		return this._instance ||= new e(), this._instance;
	}
	constructor() {
		function e(e) {
			return function(...t) {
				let n = u(`diag`);
				if (n) return n[e](...t);
			};
		}
		let t = this;
		t.setLogger = (e, n = { logLevel: p.INFO }) => {
			if (e === t) {
				let e = Error(`Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation`);
				return t.error(e.stack ?? e.message), !1;
			}
			typeof n == `number` && (n = { logLevel: n });
			let r = u(`diag`), i = te(n.logLevel ?? p.INFO, e);
			if (r && !n.suppressOverrideMessage) {
				let e = Error().stack ?? `<failed to generate stacktrace>`;
				r.warn(`Current logger will be overwritten from ${e}`), i.warn(`Current logger will overwrite one already registered from ${e}`);
			}
			return l(`diag`, i, t, !0);
		}, t.disable = () => {
			d(`diag`, t);
		}, t.createComponentLogger = (e) => new ee(e), t.verbose = e(`verbose`), t.debug = e(`debug`), t.info = e(`info`), t.warn = e(`warn`), t.error = e(`error`);
	}
};
var ne = class e {
	constructor(e) {
		this._entries = e ? new Map(e) : /* @__PURE__ */ new Map();
	}
	getEntry(e) {
		let t = this._entries.get(e);
		if (t) return Object.assign({}, t);
	}
	getAllEntries() {
		return Array.from(this._entries.entries());
	}
	setEntry(t, n) {
		let r = new e(this._entries);
		return r._entries.set(t, n), r;
	}
	removeEntry(t) {
		let n = new e(this._entries);
		return n._entries.delete(t), n;
	}
	removeEntries(...t) {
		let n = new e(this._entries);
		for (let e of t) n._entries.delete(e);
		return n;
	}
	clear() {
		return new e();
	}
};
const re = Symbol(`BaggageEntryMetadata`);
const ie = m.instance();
function ae(e = {}) {
	return new ne(new Map(Object.entries(e)));
}
function oe(e) {
	return typeof e != `string` && (ie.error(`Cannot create baggage metadata from unknown type: ${typeof e}`), e = ``), {
		__TYPE__: re,
		toString() {
			return e;
		}
	};
}
function h(e) {
	return Symbol.for(e);
}
const g = new class e {
	constructor(t) {
		let n = this;
		n._currentContext = t ? new Map(t) : /* @__PURE__ */ new Map(), n.getValue = (e) => n._currentContext.get(e), n.setValue = (t, r) => {
			let i = new e(n._currentContext);
			return i._currentContext.set(t, r), i;
		}, n.deleteValue = (t) => {
			let r = new e(n._currentContext);
			return r._currentContext.delete(t), r;
		};
	}
}();
const _ = [
	{
		n: `error`,
		c: `error`
	},
	{
		n: `warn`,
		c: `warn`
	},
	{
		n: `info`,
		c: `info`
	},
	{
		n: `debug`,
		c: `debug`
	},
	{
		n: `verbose`,
		c: `trace`
	}
];
const v = {};
if (typeof console < `u`) for (let e of [
	`error`,
	`warn`,
	`info`,
	`debug`,
	`trace`,
	`log`
]) typeof console[e] == `function` && (v[e] = console[e]);
var y = class {
	constructor() {
		function e(e) {
			return function(...t) {
				let n = v[e];
				if (typeof n != `function` && (n = v.log), typeof n != `function` && console && (n = console[e], typeof n != `function` && (n = console.log)), typeof n == `function`) return n.apply(console, t);
			};
		}
		for (let t = 0; t < _.length; t++) this[_[t].n] = e(_[t].c);
	}
};
var se = class {
	constructor() {}
	createGauge(e, t) {
		return _e;
	}
	createHistogram(e, t) {
		return ve;
	}
	createCounter(e, t) {
		return ge;
	}
	createUpDownCounter(e, t) {
		return ye;
	}
	createObservableGauge(e, t) {
		return xe;
	}
	createObservableCounter(e, t) {
		return be;
	}
	createObservableUpDownCounter(e, t) {
		return Se;
	}
	addBatchObservableCallback(e, t) {}
	removeBatchObservableCallback(e) {}
};
var b = class {};
var ce = class extends b {
	add(e, t) {}
};
var le = class extends b {
	add(e, t) {}
};
var ue = class extends b {
	record(e, t) {}
};
var de = class extends b {
	record(e, t) {}
};
var x = class {
	addCallback(e) {}
	removeCallback(e) {}
};
var fe = class extends x {};
var pe = class extends x {};
var me = class extends x {};
const he = new se();
const ge = new ce();
const _e = new ue();
const ve = new de();
const ye = new le();
const be = new fe();
const xe = new pe();
const Se = new me();
function Ce() {
	return he;
}
var S;
(function(e) {
	e[e.INT = 0] = `INT`, e[e.DOUBLE = 1] = `DOUBLE`;
})(S ||= {});
const C = {
	get(e, t) {
		if (e != null) return e[t];
	},
	keys(e) {
		return e == null ? [] : Object.keys(e);
	}
};
const w = { set(e, t, n) {
	e != null && (e[t] = n);
} };
var we = class {
	active() {
		return g;
	}
	with(e, t, n, ...r) {
		return t.call(n, ...r);
	}
	bind(e, t) {
		return t;
	}
	enable() {
		return this;
	}
	disable() {
		return this;
	}
};
const T = `context`;
const Te = new we();
var E = class e {
	constructor() {}
	static getInstance() {
		return this._instance ||= new e(), this._instance;
	}
	setGlobalContextManager(e) {
		return l(T, e, m.instance());
	}
	active() {
		return this._getContextManager().active();
	}
	with(e, t, n, ...r) {
		return this._getContextManager().with(e, t, n, ...r);
	}
	bind(e, t) {
		return this._getContextManager().bind(e, t);
	}
	_getContextManager() {
		return u(T) || Te;
	}
	disable() {
		this._getContextManager().disable(), d(T, m.instance());
	}
};
var D;
(function(e) {
	e[e.NONE = 0] = `NONE`, e[e.SAMPLED = 1] = `SAMPLED`;
})(D ||= {});
const O = `0000000000000000`;
const k = `00000000000000000000000000000000`;
const A = {
	traceId: k,
	spanId: O,
	traceFlags: D.NONE
};
var j = class {
	constructor(e = A) {
		this._spanContext = e;
	}
	spanContext() {
		return this._spanContext;
	}
	setAttribute(e, t) {
		return this;
	}
	setAttributes(e) {
		return this;
	}
	addEvent(e, t) {
		return this;
	}
	addLink(e) {
		return this;
	}
	addLinks(e) {
		return this;
	}
	setStatus(e) {
		return this;
	}
	updateName(e) {
		return this;
	}
	end(e) {}
	isRecording() {
		return !1;
	}
	recordException(e, t) {}
};
const M = h(`OpenTelemetry Context Key SPAN`);
function N(e) {
	return e.getValue(M) || void 0;
}
function Ee() {
	return N(E.getInstance().active());
}
function P(e, t) {
	return e.setValue(M, t);
}
function De(e) {
	return e.deleteValue(M);
}
function Oe(e, t) {
	return P(e, new j(t));
}
function ke(e) {
	return N(e)?.spanContext();
}
const F = new Uint8Array([
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	1,
	1,
	1,
	1,
	1,
	1,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	1,
	1,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	1,
	1,
	1,
	1
]);
function Ae(e, t) {
	if (typeof e != `string` || e.length !== t) return !1;
	let n = 0;
	for (let t = 0; t < e.length; t += 4) n += (F[e.charCodeAt(t)] | 0) + (F[e.charCodeAt(t + 1)] | 0) + (F[e.charCodeAt(t + 2)] | 0) + (F[e.charCodeAt(t + 3)] | 0);
	return n === t;
}
function I(e) {
	return Ae(e, 32) && e !== `00000000000000000000000000000000`;
}
function L(e) {
	return Ae(e, 16) && e !== `0000000000000000`;
}
function R(e) {
	return I(e.traceId) && L(e.spanId);
}
function je(e) {
	return new j(e);
}
const z = E.getInstance();
var B = class {
	startSpan(e, t, n = z.active()) {
		if (t?.root) return new j();
		let r = n && ke(n);
		return Me(r) && R(r) ? new j(r) : new j();
	}
	startActiveSpan(e, t, n, r) {
		let i, a, o;
		if (arguments.length < 2) return;
		arguments.length === 2 ? o = t : arguments.length === 3 ? (i = t, o = n) : (i = t, a = n, o = r);
		let s = a ?? z.active(), c = this.startSpan(e, i, s), l = P(s, c);
		return z.with(l, o, void 0, c);
	}
};
function Me(e) {
	return typeof e == `object` && !!e && `spanId` in e && typeof e.spanId == `string` && `traceId` in e && typeof e.traceId == `string` && `traceFlags` in e && typeof e.traceFlags == `number`;
}
const Ne = new B();
var V = class {
	constructor(e, t, n, r) {
		this._provider = e, this.name = t, this.version = n, this.options = r;
	}
	startSpan(e, t, n) {
		return this._getTracer().startSpan(e, t, n);
	}
	startActiveSpan(e, t, n, r) {
		let i = this._getTracer();
		return Reflect.apply(i.startActiveSpan, i, arguments);
	}
	_getTracer() {
		if (this._delegate) return this._delegate;
		let e = this._provider.getDelegateTracer(this.name, this.version, this.options);
		return e ? (this._delegate = e, this._delegate) : Ne;
	}
};
const Pe = new class {
	getTracer(e, t, n) {
		return new B();
	}
}();
var H = class {
	getTracer(e, t, n) {
		return this.getDelegateTracer(e, t, n) ?? new V(this, e, t, n);
	}
	getDelegate() {
		return this._delegate ?? Pe;
	}
	setDelegate(e) {
		this._delegate = e;
	}
	getDelegateTracer(e, t, n) {
		return this._delegate?.getTracer(e, t, n);
	}
};
var U;
(function(e) {
	e[e.NOT_RECORD = 0] = `NOT_RECORD`, e[e.RECORD = 1] = `RECORD`, e[e.RECORD_AND_SAMPLED = 2] = `RECORD_AND_SAMPLED`;
})(U ||= {});
var W;
(function(e) {
	e[e.INTERNAL = 0] = `INTERNAL`, e[e.SERVER = 1] = `SERVER`, e[e.CLIENT = 2] = `CLIENT`, e[e.PRODUCER = 3] = `PRODUCER`, e[e.CONSUMER = 4] = `CONSUMER`;
})(W ||= {});
var G;
(function(e) {
	e[e.UNSET = 0] = `UNSET`, e[e.OK = 1] = `OK`, e[e.ERROR = 2] = `ERROR`;
})(G ||= {});
const K = `[_0-9a-z-*/]`;
const Fe = RegExp(`^(?:${`[a-z]${K}{0,255}`}|${`[a-z0-9]${K}{0,240}@[a-z]${K}{0,13}`})$`);
const Ie = /^[ -~]{0,255}[!-~]$/;
const Le = /,|=/;
function Re(e) {
	return Fe.test(e);
}
function ze(e) {
	return Ie.test(e) && !Le.test(e);
}
var Be = class e {
	constructor(e) {
		this._internalState = /* @__PURE__ */ new Map(), e && this._parse(e);
	}
	set(e, t) {
		let n = this._clone();
		return n._internalState.has(e) && n._internalState.delete(e), n._internalState.set(e, t), n;
	}
	unset(e) {
		let t = this._clone();
		return t._internalState.delete(e), t;
	}
	get(e) {
		return this._internalState.get(e);
	}
	serialize() {
		return Array.from(this._internalState.keys()).reduceRight((e, t) => (e.push(t + `=` + this.get(t)), e), []).join(`,`);
	}
	_parse(e) {
		e.length > 512 || (this._internalState = e.split(`,`).reduceRight((e, t) => {
			let n = t.trim(), r = n.indexOf(`=`);
			if (r !== -1) {
				let i = n.slice(0, r), a = n.slice(r + 1, t.length);
				Re(i) && ze(a) && e.set(i, a);
			}
			return e;
		}, /* @__PURE__ */ new Map()), this._internalState.size > 32 && (this._internalState = new Map(Array.from(this._internalState.entries()).reverse().slice(0, 32))));
	}
	_keys() {
		return Array.from(this._internalState.keys()).reverse();
	}
	_clone() {
		let t = new e();
		return t._internalState = new Map(this._internalState), t;
	}
};
function Ve(e) {
	return new Be(e);
}
const He = E.getInstance();
const Ue = m.instance();
const We = new class {
	getMeter(e, t, n) {
		return he;
	}
}();
const q = `metrics`;
const Ge = class e {
	constructor() {}
	static getInstance() {
		return this._instance ||= new e(), this._instance;
	}
	setGlobalMeterProvider(e) {
		return l(q, e, m.instance());
	}
	getMeterProvider() {
		return u(q) || We;
	}
	getMeter(e, t, n) {
		return this.getMeterProvider().getMeter(e, t, n);
	}
	disable() {
		d(q, m.instance());
	}
}.getInstance();
var Ke = class {
	inject(e, t) {}
	extract(e, t) {
		return e;
	}
	fields() {
		return [];
	}
};
const J = h(`OpenTelemetry Baggage Key`);
function qe(e) {
	return e.getValue(J) || void 0;
}
function Je() {
	return qe(E.getInstance().active());
}
function Ye(e, t) {
	return e.setValue(J, t);
}
function Xe(e) {
	return e.deleteValue(J);
}
const Y = `propagation`;
const Ze = new Ke();
const Qe = class e {
	constructor() {
		this.createBaggage = ae, this.getBaggage = qe, this.getActiveBaggage = Je, this.setBaggage = Ye, this.deleteBaggage = Xe;
	}
	static getInstance() {
		return this._instance ||= new e(), this._instance;
	}
	setGlobalPropagator(e) {
		return l(Y, e, m.instance());
	}
	inject(e, t, n = w) {
		return this._getGlobalPropagator().inject(e, t, n);
	}
	extract(e, t, n = C) {
		return this._getGlobalPropagator().extract(e, t, n);
	}
	fields() {
		return this._getGlobalPropagator().fields();
	}
	disable() {
		d(Y, m.instance());
	}
	_getGlobalPropagator() {
		return u(Y) || Ze;
	}
}.getInstance();
const X = `trace`;
const $e = class e {
	constructor() {
		this._proxyTracerProvider = new H(), this.wrapSpanContext = je, this.isSpanContextValid = R, this.deleteSpan = De, this.getSpan = N, this.getActiveSpan = Ee, this.getSpanContext = ke, this.setSpan = P, this.setSpanContext = Oe;
	}
	static getInstance() {
		return this._instance ||= new e(), this._instance;
	}
	setGlobalTracerProvider(e) {
		let t = l(X, this._proxyTracerProvider, m.instance());
		return t && this._proxyTracerProvider.setDelegate(e), t;
	}
	getTracerProvider() {
		return u(X) || this._proxyTracerProvider;
	}
	getTracer(e, t) {
		return this.getTracerProvider().getTracer(e, t);
	}
	disable() {
		d(X, m.instance()), this._proxyTracerProvider = new H();
	}
}.getInstance();
var et = t({
	DiagConsoleLogger: () => y,
	DiagLogLevel: () => p,
	INVALID_SPANID: () => O,
	INVALID_SPAN_CONTEXT: () => A,
	INVALID_TRACEID: () => k,
	ProxyTracer: () => V,
	ProxyTracerProvider: () => H,
	ROOT_CONTEXT: () => g,
	SamplingDecision: () => U,
	SpanKind: () => W,
	SpanStatusCode: () => G,
	TraceFlags: () => D,
	ValueType: () => S,
	baggageEntryMetadataFromString: () => oe,
	context: () => He,
	createContextKey: () => h,
	createNoopMeter: () => Ce,
	createTraceState: () => Ve,
	default: () => tt,
	defaultTextMapGetter: () => C,
	defaultTextMapSetter: () => w,
	diag: () => Ue,
	isSpanContextValid: () => R,
	isValidSpanId: () => L,
	isValidTraceId: () => I,
	metrics: () => Ge,
	propagation: () => Qe,
	trace: () => $e
});
var tt = {
	context: He,
	diag: Ue,
	metrics: Ge,
	propagation: Qe,
	trace: $e
};
function nt(e) {
	let t = /^1\.(\d+)\.\d+(?:[-+].*)?$/u.exec(e);
	return t !== null && Number(t[1]) >= 3;
}
function rt(e, t, n) {
	for (let r = e;; r = n.dirname(r)) {
		let e = n.join(r, `node_modules`, `@opentelemetry`, `api`);
		if (t.existsSync(n.join(e, `package.json`))) return {
			directory: r,
			packageRoot: e
		};
		if (n.dirname(r) === r) return;
	}
}
function it(e, t, n) {
	try {
		let r = JSON.parse(t.readFileSync(n.join(e, `package.json`), `utf8`));
		return typeof r == `object` && r && r.name === `@opentelemetry/api` && typeof r.version == `string` && nt(r.version) ? r : void 0;
	} catch {
		return;
	}
}
const at = /* @__PURE__ */ new Set([
	`node`,
	`import`,
	`module-sync`,
	`default`
]);
function Z(e) {
	if (typeof e == `string`) return e;
	if (Array.isArray(e)) for (let t of e) {
		let e = Z(t);
		if (e !== void 0) return e;
	}
	else if (typeof e == `object` && e) for (let [t, n] of Object.entries(e)) {
		if (!at.has(t)) continue;
		let e = Z(n);
		if (e !== void 0) return e;
	}
}
function ot(e, t, n) {
	let r = t.exports, i = Z(typeof r == `object` && r && !Array.isArray(r) && Object.keys(r).some((e) => e.startsWith(`.`)) ? r[`.`] : r);
	return typeof i == `string` && i.startsWith(`./`) ? n.join(e, i) : `@opentelemetry/api`;
}
function st(e) {
	return typeof e == `object` && !!e && typeof e.context?.active == `function` && typeof e.context?.with == `function` && typeof e.diag?.error == `function` && typeof e.metrics?.getMeter == `function` && typeof e.metrics?.getMeterProvider == `function` && typeof e.propagation?.extract == `function` && typeof e.propagation?.inject == `function` && typeof e.trace?.getTracer == `function` && typeof e.trace?.getTracerProvider == `function` && typeof e.createContextKey == `function` && typeof e.createTraceState == `function`;
}
function ct() {
	if (typeof process != `object` || process === null || typeof process.getBuiltinModule != `function`) return;
	let e = process.getBuiltinModule(`node:module`), t = process.getBuiltinModule(`node:fs`), n = process.getBuiltinModule(`node:path`), r = process.getBuiltinModule(`node:url`);
	if (typeof e?.createRequire != `function` || typeof t?.existsSync != `function` || typeof t?.readFileSync != `function` || typeof n?.dirname != `function` || typeof n?.join != `function`) return;
	let i = [], a = typeof process.env == `object` && process.env !== null ? process.env.EVE_DEV_WORKER_APP_ROOT : void 0;
	if (typeof a == `string` && a.length > 0 && i.push(a), typeof import.meta.url == `string` && import.meta.url.startsWith(`file:`) && typeof r?.fileURLToPath == `function`) try {
		i.push(n.dirname(r.fileURLToPath(import.meta.url)));
	} catch {}
	if (typeof process.cwd == `function`) try {
		i.push(process.cwd());
	} catch {}
	for (let r of i) try {
		let i = rt(r, t, n);
		if (i === void 0) continue;
		let a = it(i.packageRoot, t, n);
		if (a === void 0) continue;
		let o = e.createRequire(n.join(i.directory, `package.json`))(ot(i.packageRoot, a, n));
		if (st(o)) return o;
	} catch {}
}
const Q = ct() ?? et;
const lt = Q.baggageEntryMetadataFromString ?? oe;
const ut = Q.createContextKey ?? h;
const dt = Q.ROOT_CONTEXT ?? g;
const ft = Q.DiagConsoleLogger ?? y;
const pt = Q.DiagLogLevel ?? p;
const mt = Q.createNoopMeter ?? Ce;
const ht = Q.ValueType ?? S;
const gt = Q.defaultTextMapGetter ?? C;
const _t = Q.defaultTextMapSetter ?? w;
const vt = Q.ProxyTracer ?? V;
const yt = Q.ProxyTracerProvider ?? H;
const bt = Q.SamplingDecision ?? U;
const xt = Q.SpanKind ?? W;
const St = Q.SpanStatusCode ?? G;
const Ct = Q.TraceFlags ?? D;
const wt = Q.createTraceState ?? Ve;
const Tt = Q.isSpanContextValid ?? R;
const Et = Q.isValidTraceId ?? I;
const Dt = Q.isValidSpanId ?? L;
const Ot = Q.INVALID_SPANID ?? `0000000000000000`;
const kt = Q.INVALID_TRACEID ?? `00000000000000000000000000000000`;
const At = Q.INVALID_SPAN_CONTEXT ?? A;
const jt = Q.context;
const Mt = Q.diag;
const Nt = Q.metrics;
const Pt = Q.propagation;
const $ = Q.trace;
var Ft = {
	context: jt,
	diag: Mt,
	metrics: Nt,
	propagation: Pt,
	trace: $
};
export { $, At, Ct, Dt, Et, Ft, Mt, Nt, Ot, Pt, St, Tt, _t, api_exports, bt, dt, ft, gt, ht, jt, kt, lt, mt, pt, ut, vt, wt, xt, yt };
