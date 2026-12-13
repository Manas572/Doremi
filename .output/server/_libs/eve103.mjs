import { b, m, x, y } from "./eve71.mjs";
import e from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";
createRequire(import.meta.url);
const s = fileURLToPath(import.meta.url);
e.dirname(s);
var c = m((t) => {
	Object.defineProperty(t, "__esModule", { value: !0 }), t.getMachineId = void 0;
	var i = (x(), y(b));
	async function a() {
		i.diag.debug(`could not read machine-id: unsupported platform`);
	}
	t.getMachineId = a;
})();
export { c };
