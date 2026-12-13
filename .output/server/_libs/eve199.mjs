import { normalizeModelPath, prepareFilePathAlias, resolveAbsoluteFilePath } from "./eve196.mjs";
import { prepareJsonSchema } from "./eve193.mjs";
import { frameworkTool } from "./eve62.mjs";
import { defineJsonSchema } from "./eve39.mjs";
import { defineTool } from "./eve133.mjs";
import { toolOutput } from "./eve191.mjs";
import { toolLabel } from "./eve63.mjs";
import { hasCanonicalFileWriter, isCanonicalSandboxPath, runInternalCommand, writeCanonicalTextFile } from "./eve65.mjs";
import { shellQuote } from "./eve185.mjs";
async function executeWriteFileOnSandbox(e, t) {
	let { filePath: n, content: r } = t;
	let i = await resolveAbsoluteFilePath(e, n);
	let a = normalizeModelPath(i);
	let o = shellQuote(i);
	if (!hasCanonicalFileWriter(e)) {
		let t = (await runInternalCommand(e, {
			command: `test -e ${o}`,
			readOnly: !0
		})).exitCode === 0;
		return await e.writeTextFile({
			content: r,
			path: i
		}), {
			existed: t,
			path: a
		};
	}
	let { canonicalPath: s, existed: c } = parseWriteProbe(await runInternalCommand(e, {
		command: `if test -e ${o}; then printf '1\\0'; else printf '0\\0'; fi; realpath -m -z -- ${o} 2>/dev/null || true`,
		readOnly: !0
	}));
	return s === void 0 ? await e.writeTextFile({
		content: r,
		path: i
	}) : await writeCanonicalTextFile(e, {
		content: r,
		evictPaths: s === i ? void 0 : [i],
		path: s
	}), {
		existed: c,
		path: a
	};
}
function parseWriteProbe(e) {
	let t = e.stdout.split(`\0`);
	if (e.exitCode === 0 && t.length >= 2 && (t[0] === `0` || t[0] === `1`)) {
		let e = t[1];
		return {
			canonicalPath: t.length >= 3 && t[2] === `` && e !== void 0 && isCanonicalSandboxPath(e) ? e : void 0,
			existed: t[0] === `1`
		};
	}
	return {
		canonicalPath: void 0,
		existed: e.exitCode === 0
	};
}
const WRITE_FILE_INPUT_SCHEMA = prepareJsonSchema({
	type: `object`,
	properties: {
		content: {
			type: `string`,
			description: `Complete replacement file contents.`
		},
		filePath: {
			type: `string`,
			description: `The path to the file to write: absolute, relative to the workspace root, or beginning with ~/ or $HOME/.`
		}
	},
	required: [`content`, `filePath`],
	additionalProperties: !1
}, prepareFilePathAlias);
const WRITE_FILE_OUTPUT_SCHEMA = defineJsonSchema({
	type: `object`,
	properties: {
		existed: { type: `boolean` },
		path: { type: `string` }
	},
	required: [`existed`, `path`],
	additionalProperties: !1
});
const writeFile = frameworkTool(defineTool({
	label: { start: (e) => toolLabel(`Write`, e.filePath) },
	description: "Write a file to the local filesystem, creating missing parent directories and overwriting any existing file at the path.\nPrefer `edit_file` for targeted changes to existing files.",
	async execute(e, t) {
		return await executeWriteFileOnSandbox(await t.getSandbox(), e);
	},
	inputSchema: WRITE_FILE_INPUT_SCHEMA,
	outputSchema: WRITE_FILE_OUTPUT_SCHEMA,
	toModelOutput: writeFileModelOutput
}));
const WRITE_FILE_OUTPUT_KEYS = /* @__PURE__ */ new Set([`existed`, `path`]);
function writeFileModelOutput(e) {
	return typeof e == `string` ? toolOutput.text(e) : isWriteFileResult(e) ? toolOutput.text(e.existed ? `Overwrote ${e.path}.` : `Wrote ${e.path}.`) : toolOutput.json(e);
}
function isWriteFileResult(e) {
	if (typeof e != `object` || !e) return !1;
	let t = e;
	return Object.keys(t).every((e) => WRITE_FILE_OUTPUT_KEYS.has(e)) && typeof t.path == `string` && typeof t.existed == `boolean`;
}
export { WRITE_FILE_INPUT_SCHEMA, WRITE_FILE_OUTPUT_SCHEMA, writeFile };
