import { o } from "./eve99.mjs";
import { b, f, m, x, y } from "./eve71.mjs";
import e from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";
createRequire(import.meta.url);
const l = fileURLToPath(import.meta.url);
e.dirname(l);
var u = m((n) => {
	Object.defineProperty(n, "__esModule", { value: !0 }), n.getMachineId = void 0;
	var o$1 = f(`process`), s = o(), c = (x(), y(b));
	async function l() {
		let e = `%windir%\\System32\\REG.exe`;
		o$1.arch === `ia32` && `PROCESSOR_ARCHITEW6432` in o$1.env && (e = `%windir%\\sysnative\\cmd.exe /c ` + e);
		try {
			let t = (await (0, s.execAsync)(`${e} QUERY HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Cryptography /v MachineGuid`)).stdout.split(`REG_SZ`);
			if (t.length === 2) return t[1].trim();
		} catch (e) {
			c.diag.debug(`error reading machine id: ${e}`);
		}
	}
	n.getMachineId = l;
})();
export { u };
