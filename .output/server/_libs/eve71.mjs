import { api_exports } from "./eve22.mjs";
import e from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";
const i = createRequire(import.meta.url);
const a = fileURLToPath(import.meta.url);
e.dirname(a);
var o = Object.create;
var s = Object.defineProperty;
var c = Object.getOwnPropertyDescriptor;
var l = Object.getOwnPropertyNames;
var u = Object.getPrototypeOf;
var d = Object.prototype.hasOwnProperty;
var f = ((e) => typeof i < `u` ? i : typeof Proxy < `u` ? new Proxy(e, { get: (e, t) => (typeof i < `u` ? i : e)[t] }) : e)(function(e) {
	if (typeof i < `u`) return i.apply(this, arguments);
	throw Error(`Dynamic require of "` + e + `" is not supported`);
});
var p = (e, t) => () => (e && (t = e(e = 0)), t);
var m = (e, t) => () => (t || e((t = { exports: {} }).exports, t), t.exports);
var h = (e, t) => {
	for (var n in t) s(e, n, {
		get: t[n],
		enumerable: !0
	});
};
var g = (e, t, n, r) => {
	if (t && typeof t == `object` || typeof t == `function`) for (let i of l(t)) !d.call(e, i) && i !== n && s(e, i, {
		get: () => t[i],
		enumerable: !(r = c(t, i)) || r.enumerable
	});
	return e;
};
var _ = (e, t, n) => (g(e, t, `default`), n && g(n, t, `default`));
var v = (e, t, n) => (n = e == null ? {} : o(u(e)), g(t || !e || !e.__esModule ? s(n, `default`, {
	value: e,
	enumerable: !0
}) : n, e));
var y = (e) => g(s({}, `__esModule`, { value: !0 }), e);
var b = {};
var x = p(() => {
	_(b, api_exports);
});
export { _, b, f, h, m, p, v, x, y };
