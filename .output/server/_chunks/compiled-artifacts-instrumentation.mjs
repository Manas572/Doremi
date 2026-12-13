import { defineInstrumentation, finalizeInstrumentationProviders, registerInstrumentationProvider, seedInstrumentationProviders, shutdownInstrumentationProviders } from "../_libs/eve.mjs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";
const __filename = fileURLToPath(import.meta.url);
dirname(__filename);
createRequire(import.meta.url);
const MAX_LOG_LENGTH = 12e3;
const SECRET_KEY = /token|secret|password|authorization|api[-_]?key|credential/i;
function redact(value, seen = /* @__PURE__ */ new WeakSet()) {
	if (typeof value === "bigint") return value.toString();
	if (value instanceof Error) return {
		name: value.name,
		message: value.message,
		stack: value.stack
	};
	if (Array.isArray(value)) return value.map((item) => redact(item, seen));
	if (typeof value !== "object" || value === null) return value;
	if (seen.has(value)) return "[Circular]";
	seen.add(value);
	return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, SECRET_KEY.test(key) ? "[REDACTED]" : redact(item, seen)]));
}
function debugLog(label, value, always = false) {
	if (!always && process.env.NODE_ENV === "production" && process.env.EVE_DEBUG !== "true") return;
	let detail = "";
	if (value !== void 0) {
		try {
			detail = JSON.stringify(redact(value));
		} catch {
			detail = String(value);
		}
		if (detail.length > MAX_LOG_LENGTH) detail = `${detail.slice(0, MAX_LOG_LENGTH)}… [truncated]`;
	}
	console.log(`[eve-debug] ${(/* @__PURE__ */ new Date()).toISOString()} ${label}${detail ? ` ${detail}` : ""}`);
}
function logEvent(event) {
	debugLog("runtime-event", event, true);
}
var debug_default = defineInstrumentation({
	tracePolicy: ({ environment }) => ({
		emit: true,
		recordInputs: environment === "development" || process.env.EVE_DEBUG === "true",
		recordOutputs: environment === "development" || process.env.EVE_DEBUG === "true"
	}),
	events: {
		"session.started": logEvent,
		"session.ended": logEvent,
		"delivery.consumed": logEvent,
		"delivery.settled": logEvent,
		"turn.started": logEvent,
		"turn.settled": logEvent,
		"model.started": logEvent,
		"model.retried": logEvent,
		"model.settled": logEvent,
		"model.call.started": logEvent,
		"model.call.settled": logEvent,
		"call.requested": logEvent,
		"call.settled": logEvent,
		"interaction.opened": logEvent,
		"interaction.settled": logEvent,
		"memory.operation.started": logEvent,
		"memory.operation.settled": logEvent
	}
});
seedInstrumentationProviders();
await registerInstrumentationProvider({
	agentName: "my-agent",
	slot: "debug",
	value: debug_default
});
finalizeInstrumentationProviders({ serviceName: "my-agent" });
function installInstrumentationPlugin(nitroApp) {
	nitroApp?.hooks?.hook("close", async () => {
		await shutdownInstrumentationProviders();
	});
}
export { installInstrumentationPlugin };
