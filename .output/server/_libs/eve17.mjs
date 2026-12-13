import { LocalDevRequestKey, resolveKey } from "./eve13.mjs";
import { eveGlobal } from "./eve6.mjs";
import { nodeBuiltin } from "./eve16.mjs";
var ContextContainer = class {
	_durableValues = /* @__PURE__ */ new Map();
	_virtualValues = /* @__PURE__ */ new Map();
	constructor(e) {
		let t = e !== void 0 && Object.hasOwn(e, `localDevRequest`) ? e.localDevRequest : contextStorage.getStore()?.localDevRequest;
		t !== void 0 && this._durableValues.set(LocalDevRequestKey.name, t);
	}
	get localDevRequest() {
		return this.get(LocalDevRequestKey);
	}
	get(e) {
		return this._virtualValues.has(e.name) ? this._virtualValues.get(e.name) : this._durableValues.get(e.name);
	}
	require(e) {
		if (!this.has(e)) throw Error(`Context key "${e.name}" is not set.`);
		return this.get(e);
	}
	has(e) {
		return this._virtualValues.has(e.name) || this._durableValues.has(e.name);
	}
	set(e, t) {
		let n = typeof t == `function` ? t(this.get(e)) : t;
		return this._durableValues.set(e.name, n), n;
	}
	ensure(e, t) {
		return this.has(e) ? this.require(e) : this.set(e, t());
	}
	delete(e) {
		let t = this._durableValues.delete(e.name);
		let n = this._virtualValues.delete(e.name);
		return t || n;
	}
	clearVirtualContext() {
		this._virtualValues.clear();
	}
	setVirtualContext(e, t) {
		this._virtualValues.set(e.name, t);
	}
	*entries() {
		for (let [e, t] of this._durableValues) {
			let n = resolveKey(e);
			n !== void 0 && (yield [n, t]);
		}
	}
};
function scopesConflict(e, t) {
	let n = e;
	let r = t;
	if (n?.context !== void 0 && r?.context !== void 0 && n.context !== r.context) return !0;
	if (n?.values !== void 0 && r?.values !== void 0) {
		for (let [e, t] of n.values) if (r.values.has(e) && r.values.get(e) !== t) return !0;
	}
	return !1;
}
function createFallbackScopeStorage() {
	let e = [];
	let t = 0;
	return {
		getStore: () => e.at(-1)?.store,
		run(n, r) {
			if (e.some((e) => e.pending && scopesConflict(n, e.store))) throw Error(`Concurrent async context scopes require native AsyncLocalStorage or TC39 AsyncContext.`);
			let i = {
				active: !0,
				id: t += 1,
				pending: !1,
				store: n
			};
			e.push(i);
			let pop = () => {
				i.active = !1, i.pending = !1;
				let t = e.lastIndexOf(i);
				t !== -1 && e.splice(t, 1);
			};
			try {
				let e = r();
				return i.pending = e instanceof Promise, i.pending ? e.finally(pop) : e;
			} finally {
				i.pending || pop();
			}
		},
		suspend(t) {
			let n = e.splice(0, e.length);
			let restore = () => {
				for (let t of n) t.active && e.push(t);
			};
			let r = !1;
			try {
				let e = t();
				return r = e instanceof Promise, r ? e.finally(restore) : e;
			} finally {
				r || restore();
			}
		}
	};
}
const hasNativeAsyncContext = (() => {
	let e = globalThis;
	return (e.AsyncLocalStorage ?? nodeBuiltin(`node:async_hooks`)?.AsyncLocalStorage) !== void 0 || e.AsyncContext !== void 0;
})();
function createScopeStorage() {
	let e = globalThis;
	let t = e.AsyncLocalStorage ?? nodeBuiltin(`node:async_hooks`)?.AsyncLocalStorage;
	if (t !== void 0) return new t();
	if (e.AsyncContext !== void 0) {
		let t = new e.AsyncContext.Variable();
		return {
			getStore: () => t.get(),
			run: (e, n) => t.run(e, n)
		};
	}
	return createFallbackScopeStorage();
}
const storage = eveGlobal(`eve.context-storage`, () => createScopeStorage());
const contextStorage = {
	getStore: () => storage.getStore()?.context,
	run: (e, t) => {
		let n = storage.getStore();
		return storage.run(n?.values === void 0 ? { context: e } : {
			context: e,
			values: n.values
		}, t);
	}
};
function contextScopeValue(e) {
	return storage.getStore()?.values?.get(e);
}
function withContextScopeValue(e, t, n) {
	let r = storage.getStore();
	let i = new Map(r?.values);
	return i.set(e, t), storage.run({
		context: r?.context,
		values: i
	}, n);
}
function loadContext() {
	let e = contextStorage.getStore();
	if (e === void 0) throw Error(`No active eve context. Call this function only from code eve runs, such as tools, hooks, channel handlers, and model callbacks.`);
	return e;
}
export { ContextContainer, contextScopeValue, contextStorage, hasNativeAsyncContext, loadContext, withContextScopeValue };
