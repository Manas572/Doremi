const connectionFastPaths = /* @__PURE__ */ new WeakMap();
const sessionFastPaths = /* @__PURE__ */ new WeakMap();
function withConnectionFastPaths(e, t) {
	return connectionFastPaths.set(e, t), e;
}
function getConnectionFastPaths(e) {
	return connectionFastPaths.get(e);
}
function withSessionFastPaths(e, t) {
	return sessionFastPaths.set(e, t), e;
}
function getSessionJobsRoot(e) {
	return sessionFastPaths.get(e)?.jobsRoot;
}
function getSessionSkillsRoot(e) {
	return sessionFastPaths.get(e)?.skillsRoot;
}
function forwardSessionFastPaths(e, t, n) {
	let r = sessionFastPaths.get(e);
	if (r === void 0) return t;
	if (n === void 0) return sessionFastPaths.set(t, r), t;
	let { jobsRoot: i, runFast: a, skillsRoot: o, spawnBounded: s, writeCanonicalFiles: c } = r;
	return sessionFastPaths.set(t, {
		...i !== void 0 && { jobsRoot: i },
		...a !== void 0 && { runFast: (e) => a({
			...e,
			signal: n(e.signal)
		}) },
		...o !== void 0 && { skillsRoot: o },
		...s !== void 0 && { spawnBounded: (e) => s({
			...e,
			signal: n(e.signal)
		}) },
		...c !== void 0 && { writeCanonicalFiles: (e) => c({
			...e,
			signal: n(e.signal)
		}) }
	}), t;
}
async function runInternalCommand(e, t) {
	let n = sessionFastPaths.get(e)?.runFast;
	if (n !== void 0) return await n(t);
	let { maxOutputBytes: r, readOnly: i, ...a } = t;
	return await e.run(a);
}
async function spawnBoundedCommand(e, t) {
	let n = sessionFastPaths.get(e)?.spawnBounded;
	return n !== void 0 && t.stdin !== !0 ? await n(t) : await e.spawn(t);
}
function isCanonicalSandboxPath(e) {
	if (e.length === 0 || !e.startsWith(`/`) || e.includes(`\0`)) return !1;
	if (e === `/`) return !0;
	if (e.endsWith(`/`)) return !1;
	for (let t of e.slice(1).split(`/`)) if (t.length === 0 || t === `.` || t === `..`) return !1;
	return !0;
}
function hasCanonicalFileWriter(e) {
	return sessionFastPaths.get(e)?.writeCanonicalFiles !== void 0;
}
async function writeCanonicalTextFile(e, t) {
	let n = sessionFastPaths.get(e)?.writeCanonicalFiles;
	if (n !== void 0 && isCanonicalSandboxPath(t.path)) {
		await n({
			evictPaths: t.evictPaths,
			files: [{
				content: Buffer.from(t.content, t.encoding ?? `utf-8`),
				path: t.path
			}],
			signal: t.signal
		});
		return;
	}
	let { evictPaths: r, ...i } = t;
	await e.writeTextFile(i);
}
export { forwardSessionFastPaths, getConnectionFastPaths, getSessionJobsRoot, getSessionSkillsRoot, hasCanonicalFileWriter, isCanonicalSandboxPath, runInternalCommand, spawnBoundedCommand, withConnectionFastPaths, withSessionFastPaths, writeCanonicalTextFile };
