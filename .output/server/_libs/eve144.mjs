import "./eve128.mjs";
const DEFINED_AGENT = Symbol.for(`eve.defined-agent`);
function defineAgent(e) {
	return Object.defineProperty(e, DEFINED_AGENT, {
		configurable: !0,
		value: !0
	}), e;
}
function isDefinedAgent(e) {
	return typeof e == `object` && !!e && Reflect.get(e, DEFINED_AGENT) === !0;
}
export { defineAgent, isDefinedAgent };
