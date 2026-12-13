const disposals = /* @__PURE__ */ new WeakMap();
const poolings = /* @__PURE__ */ new WeakMap();
function withSandboxConnectionDisposal(e, t, n) {
	let r;
	return disposals.set(e, () => r ??= t()), n !== void 0 && poolings.set(e, n), e;
}
function sandboxConnectionDisposal(e) {
	return disposals.get(e);
}
function sandboxConnectionPooling(e) {
	return poolings.get(e);
}
export { sandboxConnectionDisposal, sandboxConnectionPooling, withSandboxConnectionDisposal };
