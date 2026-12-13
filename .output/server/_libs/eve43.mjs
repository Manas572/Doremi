function createResolvedRuntimeTurnAgent(e) {
	let t = e.agent;
	let n = t.config;
	let r = e.id ?? n?.name;
	if (r === void 0) throw Error(`Expected a path-derived agent id while resolving agent resources.`);
	let i = {
		id: r,
		compactionModel: n?.compaction?.model,
		nodeId: e.nodeId,
		reasoning: n?.reasoning,
		tools: [...e.tools],
		workspaceSpec: t.workspaceSpec
	};
	return n === void 0 ? {
		...i,
		configResolver: !0
	} : n.dynamicModel === void 0 ? {
		...i,
		model: n.model
	} : {
		...i,
		dynamicModel: n.dynamicModel
	};
}
export { createResolvedRuntimeTurnAgent };
