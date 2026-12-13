import { resolvedCoreHost } from "./eve18.mjs";
function buildPackageUserAgent() {
	return resolvedCoreHost().telemetry.packageUserAgent();
}
function joinUserAgentProducts(...e) {
	return e.filter(Boolean).join(` `);
}
function appendUserAgentProduct(e, t) {
	let n = e.get(`user-agent`);
	return n?.split(/\s+/).includes(t) || e.set(`user-agent`, joinUserAgentProducts(n, t)), e;
}
function appendPackageUserAgent(e) {
	return appendUserAgentProduct(e, buildPackageUserAgent());
}
function withPackageUserAgent(e) {
	return (t, n) => {
		let r = new Headers(n?.headers ?? (typeof t == `object` && `headers` in t ? t.headers : void 0));
		return appendPackageUserAgent(r), (e ?? globalThis.fetch)(t, {
			...n,
			headers: r
		});
	};
}
export { appendPackageUserAgent, withPackageUserAgent };
