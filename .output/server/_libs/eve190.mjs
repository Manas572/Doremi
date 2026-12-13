import { stampToolDefinition } from "./eve133.mjs";
import { SUBAGENT_TOOL_INPUT_SCHEMA } from "./eve42.mjs";
import { frameworkTool } from "./eve62.mjs";
import { attachToolBehavior } from "./eve142.mjs";
const agent = attachToolBehavior(frameworkTool(stampToolDefinition({
	description: "Delegate an independent, self-contained subtask to a fresh copy of yourself sharing your tools and sandbox. Prefer doing routine file reads, targeted edits, and test runs directly; delegate only when isolated exploration or genuinely independent work saves effort. Specify the goal, expected output, and whether it may edit files (if so, give it a non-overlapping scope).",
	inputSchema: SUBAGENT_TOOL_INPUT_SCHEMA,
	execute() {
		throw Error(`The framework "agent" tool was executed directly. It must be resolved through the runtime tool registry, which dispatches it to the shared subagent workflow.`);
	}
}, `defineTool`)), {
	availability: [`root-session`],
	handling: {
		action: `self-agent`,
		kind: `dispatch`
	}
});
export { agent };
