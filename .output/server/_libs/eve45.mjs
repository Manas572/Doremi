const WARN_ONCE = Symbol.for(`eve.toolModelOutput.warnOnce`);
function defaultToolModelOutput(e) {
	return typeof e == `string` ? {
		type: `text`,
		value: e
	} : {
		type: `json`,
		value: e ?? null
	};
}
export { WARN_ONCE, defaultToolModelOutput };
