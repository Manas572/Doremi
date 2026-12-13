import { o } from "./eve99.mjs";
import { b, m, x, y } from "./eve71.mjs";
import e from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";
createRequire(import.meta.url);
const c = fileURLToPath(import.meta.url);
e.dirname(c);
var l = m((n) => {
	Object.defineProperty(n, "__esModule", { value: !0 }), n.getMachineId = void 0;
	var a = o(), o$1 = (x(), y(b));
	async function s() {
		try {
			let e = (await (0, a.execAsync)(`ioreg -rd1 -c "IOPlatformExpertDevice"`)).stdout.split(`
`).find((e) => e.includes(`IOPlatformUUID`));
			if (!e) return;
			let t = e.split(`" = "`);
			if (t.length === 2) return t[1].slice(0, -1);
		} catch (e) {
			o$1.diag.debug(`error reading machine id: ${e}`);
		}
	}
	n.getMachineId = s;
})();
export { l };
