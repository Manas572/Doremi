import { defined } from "./eve37.mjs";
function relayEvent(e, t) {
	return {
		data: defined(t),
		type: e
	};
}
export { relayEvent };
