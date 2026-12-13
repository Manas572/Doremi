const clientContextKey = `__eveClientContext`;
function attachClientContext(e, t) {
	return t !== void 0 && (e[clientContextKey] = t), e;
}
function readClientContext(e) {
	return e?.[clientContextKey];
}
function hasEphemeralClientContext(e) {
	return readClientContext(e) !== void 0;
}
function omitClientContext(e) {
	if (readClientContext(e) === void 0) return e;
	let { [clientContextKey]: t, ...n } = e;
	return n;
}
function preserveClientContext(e, t) {
	return attachClientContext(omitClientContext(e), readClientContext(t));
}
function hasWakingTurnInput(e) {
	return e !== void 0 && (e.message !== void 0 || (e.context?.length ?? 0) > 0 || e.outputSchema !== void 0 || (e.runtimeActionResults?.length ?? 0) > 0);
}
export { attachClientContext, hasEphemeralClientContext, hasWakingTurnInput, omitClientContext, preserveClientContext, readClientContext };
