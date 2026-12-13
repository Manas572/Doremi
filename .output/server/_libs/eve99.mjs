import { f, m } from "./eve71.mjs";
import e from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";
createRequire(import.meta.url);
const a = fileURLToPath(import.meta.url);
e.dirname(a);
var o = m((e) => {
	Object.defineProperty(e, "__esModule", { value: !0 }), e.execAsync = void 0;
	var n = f(`child_process`);
	e.execAsync = f(`util`).promisify(n.exec);
});
export { o };
