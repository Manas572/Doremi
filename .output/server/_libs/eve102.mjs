import { b, f, m, x, y } from "./eve71.mjs";
import e from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";
createRequire(import.meta.url);
const c = fileURLToPath(import.meta.url);
e.dirname(c);
var l = m((t) => {
	Object.defineProperty(t, "__esModule", { value: !0 }), t.getMachineId = void 0;
	var a = f(`fs`), o = (x(), y(b));
	async function s() {
		for (let e of [`/etc/machine-id`, `/var/lib/dbus/machine-id`]) try {
			return (await a.promises.readFile(e, { encoding: `utf8` })).trim();
		} catch (e) {
			o.diag.debug(`error reading machine id: ${e}`);
		}
	}
	t.getMachineId = s;
})();
export { l };
