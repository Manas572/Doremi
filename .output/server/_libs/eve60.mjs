const listeners = /* @__PURE__ */ new Set();
function onSandboxLifecycle(e) {
	return listeners.add(e), () => {
		listeners.delete(e);
	};
}
function emitSandboxLifecycle(e) {
	for (let t of listeners) t(e);
}
export { emitSandboxLifecycle, onSandboxLifecycle };
