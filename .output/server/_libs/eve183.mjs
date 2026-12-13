import { isEveDevEnvironment } from "./eve2.mjs";
import "./eve10.mjs";
import { contextScopeValue, withContextScopeValue } from "./eve17.mjs";
import { capLineLength, truncateTail } from "./eve184.mjs";
import "./eve4.mjs";
import { getSessionJobsRoot, runInternalCommand, spawnBoundedCommand } from "./eve65.mjs";
import { shellQuote } from "./eve185.mjs";
import { randomUUID } from "node:crypto";
const TASK_PROMOTION = Symbol.for(`eve.tools.taskPromotion`);
const TASK_PROMOTION_CANCEL = Symbol.for(`eve.tools.taskPromotionCancel`);
const TASK_PROMOTION_ALLOWED = Symbol.for(`eve.tools.taskPromotionAllowed`);
function promoteToTask(e) {
	return {
		[TASK_PROMOTION]: !0,
		...e.onCancel !== void 0 && { [TASK_PROMOTION_CANCEL]: e.onCancel },
		handoff: e.handoff,
		...e.preview !== void 0 && { preview: e.preview },
		workflowId: e.workflowId
	};
}
function isTaskPromotion(e) {
	return typeof e == `object` && !!e && Reflect.get(e, TASK_PROMOTION) === !0 && typeof Reflect.get(e, `workflowId`) == `string`;
}
function readTaskPromotionCancel(e) {
	let t = Reflect.get(e, TASK_PROMOTION_CANCEL);
	return typeof t == `function` ? t : void 0;
}
function canPromoteToTask() {
	return contextScopeValue(TASK_PROMOTION_ALLOWED) === !0;
}
function withTaskPromotionAllowed(e, t) {
	return withContextScopeValue(TASK_PROMOTION_ALLOWED, e, t);
}
async function cancelPromotedTasks(e) {
	await Promise.allSettled(e.map((e) => e.onCancel?.()));
}
const bashJobTaskWorkflowReference = { workflowId: `workflow//eve//bashJobTaskWorkflow` };
const BASH_YIELD_SECONDS = 120;
const BASH_MAX_YIELD_SECONDS = 120;
function resolveBashYieldSeconds(e) {
	return e === void 0 || !Number.isFinite(e) ? 120 : Math.min(Math.max(e, 1), 120);
}
const KEEP_OUTPUT_BYTES = 51199;
const KEEP_OUTPUT_LINES = 1999;
const MAX_BASH_INTERNAL_OUTPUT_BYTES = 59392;
const MAX_BASH_CONTROL_OUTPUT_BYTES = 4096;
const STREAM_TAIL_BYTES = 102400;
const FALLBACK_FINISH_GRACE_MS = 2e3;
const LAUNCHER = `_eve_d=$1 _eve_cmd=$2 _eve_retained=$3
shift 3
mkdir -p "$_eve_d" 2>/dev/null || { unset _eve_retained; eval "$_eve_cmd"; exit; }
trap 'exit 0' USR1
echo "\${BASHPID:-$$}" > "$_eve_d/launcher"
set -m
(
  trap : TERM INT
  (unset _eve_d _eve_retained; eval "$_eve_cmd") > "$_eve_d/stdout" 2> "$_eve_d/stderr"
  code=$?
  echo "$code" > "$_eve_d/exit.tmp" && mv -f "$_eve_d/exit.tmp" "$_eve_d/exit"
  exit "$code"
) < /dev/null > /dev/null 2>&1 &
pid=$!
set +m
trap 'kill -TERM -- -"$pid" 2>/dev/null; sleep 0.1; kill -KILL -- -"$pid" 2>/dev/null; exit 143' TERM HUP
echo "$pid" > "$_eve_d/pid"
wait "$pid" 2> /dev/null
code=$?
trap - TERM HUP
mkdir "$_eve_d/claimed" 2> /dev/null || exit 0
_eve_keep=0
for _eve_s in stdout stderr; do
  if [ -s "$_eve_d/$_eve_s" ]; then
    set -- $(wc -cl < "$_eve_d/$_eve_s")
    [ "$2" -gt ${KEEP_OUTPUT_BYTES} ] || [ "$1" -gt ${KEEP_OUTPUT_LINES} ] && _eve_keep=1
    if [ "$2" -gt 524288 ]; then
      if [ "$_eve_s" = stdout ]; then tail -c ${STREAM_TAIL_BYTES} "$_eve_d/$_eve_s"; else tail -c ${STREAM_TAIL_BYTES} "$_eve_d/$_eve_s" >&2; fi
    else
      if [ "$_eve_s" = stdout ]; then cat "$_eve_d/$_eve_s"; else cat "$_eve_d/$_eve_s" >&2; fi
    fi
  fi
done
if [ "$_eve_keep" -eq 0 ]; then
  rm -rf "$_eve_d"
else
  [ -f "$_eve_d/stdout" ] && [ ! -L "$_eve_d/stdout" ] && printf '%s' "$_eve_retained"
  [ -f "$_eve_d/stderr" ] && [ ! -L "$_eve_d/stderr" ] && printf '%s' "$_eve_retained" >&2
fi
exit "$code"`;
function isBashJobHandoff(e) {
	if (typeof e != `object` || !e) return !1;
	let t = Reflect.get(e, `directory`);
	let n = Reflect.get(e, `pid`);
	return typeof t == `string` && t.length > 0 && Number.isInteger(n) && n > 0;
}
async function executeBashOnSandbox(e, t, n = {}) {
	let r = formatCommand(t.command);
	logDevelopmentSandboxCommand(`eve: starting sandbox command: ${r}`);
	let i = resolveBashWaitSeconds(t.timeout, n.yieldSeconds);
	let a = await withDevelopmentSandboxProgress(r, () => runCommand(e, t.command, i, n.abortSignal, n.onTimeout));
	if (logDevelopmentSandboxCommand(a.status === `running` ? `eve: sandbox command still running as pid ${a.pid}: ${r}` : `eve: sandbox command finished (exit ${a.exitCode}): ${r}`), a.status === `running` && canPromoteToTask()) {
		let t = {
			directory: a.outputDirectory,
			pid: a.pid
		};
		return promoteToTask({
			handoff: { ...t },
			onCancel: () => cancelBashJobOnSandbox(e, t),
			preview: formatBashPromotionPreview(a, i),
			workflowId: bashJobTaskWorkflowReference.workflowId
		});
	}
	return a;
}
function resolveBashWaitSeconds(e, t) {
	let n = resolveBashYieldSeconds(t);
	return e === void 0 || !Number.isFinite(e) || e > 120 ? n : Math.max(e, 1);
}
function formatBashPromotionPreview(e, t) {
	return `${[e.stdout, e.stderr && `[stderr]\n${e.stderr}`].filter((e) => e.length > 0).map((e) => e.endsWith(`
`) ? e : `${e}\n`).join(`
`)}Still running after ${t}s (pid ${e.pid}, output in ${e.outputDirectory}). Stop it with eve__task_cancel if it appears hung.`;
}
function assertValidPid(e) {
	if (!Number.isInteger(e) || e <= 0) throw RangeError(`Expected a positive integer process group id, received ${String(e)}.`);
	return String(e);
}
const killProcessGroupShell = (e) => `kill -TERM -- -${e} 2>/dev/null; sleep 0.2; kill -KILL -- -${e} 2>/dev/null`;
const appendLine = (e, t) => `${e}${e && !e.endsWith(`
`) ? `
` : ``}${t}\n`;
const byteTail = (e, t) => ({
	overflowed: t > Buffer.byteLength(e),
	text: e
});
function buildStreamReadCommands(e, t, n) {
	return [
		`out_bytes=0; out_lines=0; err_bytes=0; err_lines=0`,
		`if [ -f stdout ] && [ ! -L stdout ]; then set -- $(wc -cl < stdout 2>/dev/null || echo 0 0); out_lines=$1; out_bytes=$2; fi`,
		`if [ -f stderr ] && [ ! -L stderr ]; then set -- $(wc -cl < stderr 2>/dev/null || echo 0 0); err_lines=$1; err_bytes=$2; fi`,
		`keep=0`,
		`[ "$out_bytes" -gt ${KEEP_OUTPUT_BYTES} ] || [ "$out_lines" -gt ${KEEP_OUTPUT_LINES} ] || [ "$err_bytes" -gt ${KEEP_OUTPUT_BYTES} ] || [ "$err_lines" -gt ${KEEP_OUTPUT_LINES} ] && keep=1`,
		`printf '%s done %s %s %s %s\\n' ${e} ${n} "$out_bytes" "$err_bytes" "$keep"`,
		`[ -f stdout ] && [ ! -L stdout ] && tail -c 51200 stdout 2>/dev/null`,
		`[ -f stderr ] && [ ! -L stderr ] && tail -c 51200 stderr >&2 2>/dev/null`,
		`[ "$keep" -eq 0 ] && rm -rf ${t}`
	];
}
function parseReadStreamsOutput(e, t, n) {
	let r = RegExp(`(?:^|\\n)${t} done (\\d+) (\\d+) (\\d+) (\\d+)\\n`).exec(e.stdout);
	if (r === null) return;
	let i = Number(r[1]);
	let a = Number.isInteger(i) && i >= 0 && i <= 255 ? i : 1;
	let o = e.stdout.slice(r.index + r[0].length);
	return {
		exitCode: a,
		streams: formatStreams({
			stderr: byteTail(e.stderr, Number(r[3])),
			stdout: byteTail(o, Number(r[2]))
		}, r[4] === `1` ? n : void 0)
	};
}
async function pollBashJobOnSandbox(e, t) {
	let n = assertValidPid(t.pid);
	let r = `eve-bash-poll:${randomUUID().slice(0, 8)}`;
	let i = shellQuote(t.directory);
	let a = await runInternalCommand(e, {
		command: [
			`cd ${i} 2>/dev/null || exit 0`,
			`if { [ ! -f exit ] || [ -L exit ] || [ ! -s exit ]; } && kill -0 -- -${n} 2>/dev/null; then printf '%s running\\n' ${r}; exit 0; fi`,
			`_nl='
'`,
			`code=1`,
			`if [ -f exit ] && [ ! -L exit ]; then`,
			`  raw_len="$(($(head -c 8 exit 2>/dev/null | wc -c)))"`,
			`  if [ "$raw_len" -ge 1 ] && [ "$raw_len" -le 4 ]; then`,
			`    raw_exit="$(head -c 4 exit 2>/dev/null | tr '\\0' '?'; printf .)"`,
			"    raw_exit=\"${raw_exit%.}\"",
			"    case \"$raw_exit\" in *\"$_nl\") raw_exit=\"${raw_exit%?}\" ;; esac",
			`    case "$raw_exit" in 0|[1-9]|[1-9][0-9]|1[0-9][0-9]|2[0-4][0-9]|25[0-5]) code="$raw_exit" ;; esac`,
			`  fi`,
			`fi`,
			...buildStreamReadCommands(r, i, `"$code"`)
		].join(`
`),
		maxOutputBytes: MAX_BASH_INTERNAL_OUTPUT_BYTES
	});
	if (RegExp(`(?:^|\\n)${r} running(?:\\n|$)`).test(a.stdout)) return { status: `running` };
	let o = parseReadStreamsOutput(a, r, t.directory);
	return o === void 0 ? {
		result: {
			exitCode: 1,
			status: `completed`,
			stderr: `Process group ${t.pid} exited without an exit code.\n`,
			stdout: ``,
			truncated: !1
		},
		status: `completed`
	} : {
		result: {
			...o.streams,
			exitCode: o.exitCode,
			status: `completed`
		},
		status: `completed`
	};
}
async function cancelBashJobOnSandbox(e, t, n = {}) {
	let r = assertValidPid(t.pid);
	let i = n.keepOutputDirectory === !0 ? `` : `; rm -rf ${shellQuote(t.directory)}`;
	try {
		await runInternalCommand(e, {
			command: `${killProcessGroupShell(r)}${i}`,
			maxOutputBytes: MAX_BASH_CONTROL_OUTPUT_BYTES
		});
	} catch {}
}
async function timeoutBashJobOnSandbox(e, t, n) {
	let r = assertValidPid(t.pid);
	let i = `eve-bash-timeout:${randomUUID().slice(0, 8)}`;
	let a = shellQuote(t.directory);
	try {
		let o = parseReadStreamsOutput(await runInternalCommand(e, {
			command: [
				killProcessGroupShell(r),
				`cd ${a} 2>/dev/null || exit 0`,
				...buildStreamReadCommands(i, a, `124`)
			].join(`
`),
			maxOutputBytes: MAX_BASH_INTERNAL_OUTPUT_BYTES
		}), i, t.directory);
		if (o !== void 0) return {
			exitCode: 124,
			status: `completed`,
			stderr: appendLine(o.streams.stderr, n),
			stdout: o.streams.stdout,
			truncated: o.streams.truncated
		};
	} catch {}
	return {
		exitCode: 124,
		status: `completed`,
		stderr: `${n}\n`,
		stdout: ``,
		truncated: !1
	};
}
async function runCommand(e, t, n, r, i = `background`) {
	r?.throwIfAborted();
	let a = randomUUID();
	let o = a.slice(0, 8);
	let s = `eve-bash-retained:${a}`;
	let c = `${getSessionJobsRoot(e) ?? `/tmp/.eve/jobs`}/${o}`;
	let l = new AbortController();
	let cancel = () => {
		l.abort(r?.reason);
		let t = shellQuote(c);
		Promise.resolve(runInternalCommand(e, {
			command: `p="$(head -c 16 ${t}/pid 2>/dev/null)"; case "$p" in ''|*[!0-9]*) ;; *) kill -TERM -- -"$p" 2>/dev/null; sleep 0.2; kill -KILL -- -"$p" 2>/dev/null ;; esac; rm -rf ${t}`,
			maxOutputBytes: MAX_BASH_CONTROL_OUTPUT_BYTES
		})).catch(() => {});
	};
	r?.addEventListener(`abort`, cancel, { once: !0 });
	try {
		let a = await spawnBoundedCommand(e, {
			signal: l.signal,
			command: launchCommand(t, c, s)
		});
		let u = Promise.all([
			readTail(a.stdout, s),
			readTail(a.stderr, s),
			a.wait()
		]).then(([e, t, { exitCode: n }]) => ({
			exitCode: n,
			stderr: t,
			stdout: e
		}));
		let d = await waitUpTo(u, n * 1e3);
		if (d !== void 0) return completed(c, d);
		let f = await claimRunningJob(e, c, o, n);
		if (f === void 0) {
			let e = await waitUpTo(u, FALLBACK_FINISH_GRACE_MS);
			if (e !== void 0) return completed(c, e);
			let t = u.catch(() => void 0);
			await Promise.resolve(a.kill()).catch(() => {});
			let i = await waitUpTo(t, 500);
			if (i === void 0 && (l.abort(), i = await waitUpTo(t, FALLBACK_FINISH_GRACE_MS)), r?.aborted) throw r.reason;
			let o = `Command timed out after ${n} seconds.`;
			return i === void 0 ? {
				exitCode: 124,
				status: `completed`,
				stderr: `${o}\n`,
				stdout: ``,
				truncated: !1
			} : {
				...formatStreams({
					stderr: {
						overflowed: i.stderr.overflowed,
						text: appendLine(i.stderr.text, o)
					},
					stdout: i.stdout
				}),
				exitCode: i.exitCode === 0 ? 124 : i.exitCode,
				status: `completed`
			};
		}
		return u.catch(() => {}), i === `kill` ? (await cancelBashJobOnSandbox(e, {
			directory: f.outputDirectory,
			pid: f.pid
		}, { keepOutputDirectory: f.truncated }), {
			exitCode: 124,
			status: `completed`,
			stderr: appendLine(f.stderr, `Command timed out after ${n} seconds and was killed.`),
			stdout: f.stdout,
			truncated: f.truncated
		}) : f;
	} finally {
		r?.removeEventListener(`abort`, cancel);
	}
}
function launchCommand(e, t, n) {
	return [
		`if command -v bash >/dev/null 2>&1 && kill -0 "$$" 2>/dev/null; then`,
		`  set -- ${shellQuote(t)} ${shellQuote(e)} ${shellQuote(n)}`,
		`  eval ${shellQuote(LAUNCHER)}`,
		`fi`,
		`eval ${shellQuote(e)}`
	].join(`
`);
}
async function claimRunningJob(e, t, n, r) {
	let i = `eve-bash:${n}`;
	let a = await runInternalCommand(e, {
		command: [
			`cd ${shellQuote(t)} 2>/dev/null || exit 0`,
			`i=0; while [ "$i" -lt 20 ] && { [ ! -s pid ] || [ ! -f stdout ] || [ ! -f stderr ]; }; do sleep 0.025; i=$((i+1)); done`,
			`[ -f pid ] && [ ! -L pid ] && [ -s pid ] && [ -f stdout ] && [ ! -L stdout ] && [ -f stderr ] && [ ! -L stderr ] && mkdir claimed 2>/dev/null || exit 0`,
			`launcher_pid="$(head -c 16 launcher 2>/dev/null)"`,
			`case "$launcher_pid" in ''|*[!0-9]*) ;; *) kill -USR1 "$launcher_pid" 2>/dev/null ;; esac`,
			`job_pid="$(head -c 16 pid 2>/dev/null)"`,
			`case "$job_pid" in ''|*[!0-9]*) exit 0 ;; esac`,
			`printf '%s %s %s %s\\n' ${i} "$job_pid" "$(($(wc -c < stdout)))" "$(($(wc -c < stderr)))"`,
			`tail -c 51200 stdout`,
			`tail -c 51200 stderr >&2`
		].join(`
`),
		maxOutputBytes: MAX_BASH_INTERNAL_OUTPUT_BYTES
	});
	let o = RegExp(`(?:^|\\n)${i} (\\d+) (\\d+) (\\d+)\\n`).exec(a.stdout);
	if (o === null) return;
	let s = Number(o[1]);
	let c = a.stdout.slice(o.index + o[0].length);
	return {
		...formatStreams({
			stderr: byteTail(a.stderr, Number(o[3])),
			stdout: byteTail(c, Number(o[2]))
		}, t),
		message: `The command is still running after ${r} seconds as process group ${s}; this result includes its output so far. It keeps writing to ${t}/stdout and ${t}/stderr, and writes its exit code to ${t}/exit when it finishes. Check on it with later commands such as \`tail ${t}/stdout\` or \`cat ${t}/exit\`, and stop it with \`kill -- -${s}\`. If the command appears hung or unintended, stop it right away with \`kill -- -${s}\` so it does not consume resources or hold locks. To wait for it in one call instead of polling, run \`while [ ! -e ${t}/exit ] && kill -0 -- -${s} 2>/dev/null; do sleep 1; done; cat ${t}/exit 2>/dev/null || echo "process group ${s} exited without an exit code"\` with a \`timeout\` of up to 120 seconds.`,
		outputDirectory: t,
		pid: s,
		status: `running`
	};
}
async function readTail(e, t) {
	let n = new TextDecoder();
	let r = [];
	let i = 0;
	let a = 0;
	let o = ``;
	let s = !1;
	let append = (e) => {
		o.length <= 2e3 && (o += e.slice(0, 2001 - o.length));
	};
	let finishLine = () => {
		let e = Buffer.byteLength(capLineLength(o)) + 1;
		for (r.push({
			bytes: e,
			text: o
		}), a += e, o = ``; a - r[i].bytes > 51200 || r.length - i > 2e3;) a -= r[i].bytes, i++, s = !0;
		i > r.length - i && (r.splice(0, i), i = 0);
	};
	let decode = (e) => {
		let t = 0;
		for (let n = e.indexOf(`
`); n !== -1; n = e.indexOf(`
`, t)) append(e.slice(t, n)), finishLine(), t = n + 1;
		append(e.slice(t));
	};
	let c = ``;
	for await (let r of e) {
		let e = c + n.decode(r, { stream: !0 });
		let i = Math.max(0, e.length - t.length);
		decode(e.slice(0, i)), c = e.slice(i);
	}
	c += n.decode();
	let l = c.endsWith(t);
	return decode(l ? c.slice(0, -t.length) : c), {
		fileRetained: l,
		overflowed: s,
		text: [...r.slice(i).map((e) => e.text), o].join(`
`)
	};
}
async function waitUpTo(e, t) {
	let n;
	try {
		return await Promise.race([e, new Promise((e) => {
			n = setTimeout(() => e(void 0), t);
		})]);
	} finally {
		clearTimeout(n);
	}
}
function completed(e, t) {
	return {
		...formatStreams(t, e),
		exitCode: t.exitCode,
		status: `completed`
	};
}
function formatStreams(e, t) {
	let n = formatStream(`stdout`, e.stdout, t);
	let r = formatStream(`stderr`, e.stderr, t);
	return {
		stderr: r.output,
		stdout: n.output,
		truncated: n.truncated || r.truncated
	};
}
function formatStream(e, t, n) {
	let r = truncateTail(t.text);
	let i = n === void 0 || t.fileRetained === !1 ? `` : `; full output: ${n}/${e}`;
	return !t.overflowed && !r.truncated ? r.lineTruncated && i !== `` ? {
		output: `[${e} truncated: line exceeded 2000 chars${i}]\n${r.output}`,
		truncated: !0
	} : {
		output: r.output,
		truncated: !1
	} : {
		output: `[${e} truncated: showing last ${r.outputLines} lines${i}]\n${r.output}`,
		truncated: !0
	};
}
async function withDevelopmentSandboxProgress(e, t) {
	if (!isEveDevEnvironment()) return await t();
	let n = Date.now();
	let r = setInterval(() => {
		logDevelopmentSandboxCommand(`eve: waiting for sandbox command (${Math.round((Date.now() - n) / 1e3)}s elapsed): ${e}`);
	}, 5e3);
	r.unref?.();
	try {
		return await t();
	} catch (t) {
		throw logDevelopmentSandboxCommand(`eve: sandbox command failed: ${e}`), t;
	} finally {
		clearInterval(r);
	}
}
function logDevelopmentSandboxCommand(e) {
	isEveDevEnvironment() && console.log(e);
}
function formatCommand(e) {
	let t = e.replaceAll(/\s+/g, ` `).trim();
	return t.length <= 240 ? t : `${t.slice(0, 239)}…`;
}
export { BASH_MAX_YIELD_SECONDS, BASH_YIELD_SECONDS, bashJobTaskWorkflowReference, canPromoteToTask, cancelBashJobOnSandbox, cancelPromotedTasks, executeBashOnSandbox, isBashJobHandoff, isTaskPromotion, pollBashJobOnSandbox, readTaskPromotionCancel, resolveBashYieldSeconds, timeoutBashJobOnSandbox, withTaskPromotionAllowed };
