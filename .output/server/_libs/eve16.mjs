function readEnv(e) {
	return typeof process > `u` ? void 0 : process.env[e];
}
function nodeCwd() {
	return typeof process > `u` ? void 0 : process.cwd();
}
function nodeBuiltin(e) {
	return typeof process > `u` ? void 0 : process.getBuiltinModule?.(e);
}
export { nodeBuiltin, nodeCwd, readEnv };
