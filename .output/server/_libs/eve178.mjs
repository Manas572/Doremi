import { cause, conforming, envelopeOf, errorInfo, id, jsonObject, jsonValue, known, principal, usage, userPart, valueReference } from "./eve32.mjs";
import { Fc } from "./eve31.mjs";
import { dataSchemas } from "./eve33.mjs";
import { interactionSchemas } from "./eve171.mjs";
import { sessionSchemas, traceContext } from "./eve149.mjs";
const owner$1 = conforming()(Fc.union([
	Fc.object({ runId: id }),
	Fc.object({ callId: id }),
	Fc.object({ turnId: id })
]));
const clearedBySchema = conforming()(Fc.union([Fc.object({ policy: Fc.string() }), Fc.object({ interactionId: id })]));
const callSchemas = {
	"call.requested": envelopeOf(`call.requested`, conforming()(Fc.object({
		callId: id,
		capability: Fc.object({
			kind: known(),
			name: Fc.string(),
			remote: Fc.literal(!0).optional(),
			label: Fc.string().optional(),
			hidden: Fc.literal(!0).optional()
		}),
		input: jsonValue.optional(),
		inputError: errorInfo.optional(),
		inputRef: valueReference.optional(),
		owner: owner$1
	}))),
	"call.settled": envelopeOf(`call.settled`, conforming()(Fc.object({
		callId: id,
		cause: cause.optional(),
		error: errorInfo.optional(),
		outcome: known(),
		output: jsonValue.optional(),
		outputOf: Fc.object({ callId: id }).optional(),
		outputRef: valueReference.optional(),
		reason: Fc.string().optional(),
		label: Fc.string().optional()
	}))),
	"call.started": envelopeOf(`call.started`, conforming()(Fc.object({
		callId: id,
		clearedBy: clearedBySchema.optional(),
		taskId: id.optional()
	})))
};
const callProgressSchemas = {
	"call.input": envelopeOf(`call.input`, conforming()(Fc.object({
		callId: id,
		delta: Fc.string(),
		kind: known().optional(),
		name: Fc.string().optional()
	}))),
	"call.progress": envelopeOf(`call.progress`, conforming()(Fc.object({
		callId: id,
		output: jsonValue,
		label: Fc.string().optional()
	})))
};
const childSchemas = {
	"child.opened": envelopeOf(`child.opened`, conforming()(Fc.object({
		name: Fc.string(),
		owner: Fc.union([Fc.object({ callId: id }), Fc.object({ taskId: id })]),
		sessionId: id,
		stream: Fc.string()
	}))),
	"child.sent": envelopeOf(`child.sent`, conforming()(Fc.object({
		callId: id,
		childDeliveryId: id,
		sessionId: id
	})))
};
const contentSchemas = { "content.completed": envelopeOf(`content.completed`, conforming()(Fc.object({
	fallbackText: Fc.string().optional(),
	interrupted: Fc.literal(!0).optional(),
	kind: Fc.string(),
	mediaType: Fc.string().optional(),
	partId: id,
	phase: Fc.string(),
	runId: id.optional(),
	value: jsonValue.optional(),
	valueRef: valueReference.optional()
}))) };
const contentProgressSchemas = { "content.delta": envelopeOf(`content.delta`, conforming()(Fc.object({
	delta: Fc.string(),
	kind: Fc.string().optional(),
	partId: id
}))) };
const contextSchemas = {
	"context.settled": envelopeOf(`context.settled`, conforming()(Fc.object({
		changeId: id,
		error: errorInfo.optional(),
		kind: Fc.string(),
		outcome: known(),
		selects: Fc.object({ turnId: id }).nullable().optional()
	}))),
	"context.started": envelopeOf(`context.started`, conforming()(Fc.object({
		cause: cause.optional(),
		changeId: id,
		kind: Fc.string(),
		trigger: Fc.object({ inputTokens: Fc.number().int().nonnegative() }).optional(),
		turnId: id.optional()
	})))
};
const deliverySource = conforming()(Fc.union([
	Fc.object({
		channel: Fc.string(),
		scheduleId: Fc.string().optional(),
		hook: Fc.string().optional()
	}),
	Fc.object({ control: Fc.string() }),
	Fc.object({ callback: Fc.string() })
]));
const importedTextPart = conforming()(Fc.object({
	text: Fc.string(),
	type: Fc.literal(`text`)
}));
const importedFilePart = conforming()(Fc.object({
	filename: Fc.string().optional(),
	mediaType: Fc.string(),
	size: Fc.number().optional(),
	type: Fc.literal(`file`),
	unavailable: Fc.literal(!0).optional(),
	url: Fc.string().optional()
}));
const importedToolPart = conforming()(Fc.union([Fc.object({
	error: Fc.never().optional(),
	input: jsonObject.optional(),
	name: Fc.string(),
	output: jsonValue,
	type: Fc.literal(`tool`)
}), Fc.object({
	error: Fc.string(),
	input: jsonObject.optional(),
	name: Fc.string(),
	output: Fc.never().optional(),
	type: Fc.literal(`tool`)
})]));
const importedPart = conforming()(Fc.union([
	importedTextPart,
	importedFilePart,
	importedToolPart
]));
const importedMessage = conforming()(Fc.object({
	id: Fc.string().optional(),
	parts: Fc.array(importedPart).optional(),
	role: Fc.enum([`user`, `assistant`]),
	text: Fc.string()
}));
const deliverySchemas = {
	"delivery.admitted": envelopeOf(`delivery.admitted`, conforming()(Fc.object({
		deliveryId: id,
		principal: principal.optional(),
		reply: Fc.literal(!0).optional(),
		source: deliverySource.optional()
	}))),
	"delivery.consumed": envelopeOf(`delivery.consumed`, conforming()(Fc.object({
		deliveryId: id,
		history: Fc.array(importedMessage).optional(),
		parts: Fc.array(userPart),
		turnId: id
	}))),
	"delivery.settled": envelopeOf(`delivery.settled`, conforming()(Fc.object({
		deliveryId: id,
		outcome: known(),
		reason: Fc.string().optional(),
		turnId: id.optional()
	})))
};
const attempt = Fc.number().int().nonnegative();
const owner = conforming()(Fc.union([Fc.object({ turnId: id }), Fc.object({ changeId: id })]));
const modelSchemas = {
	"model.requested": envelopeOf(`model.requested`, conforming()(Fc.object({
		owner,
		runId: id
	}))),
	"model.retried": envelopeOf(`model.retried`, conforming()(Fc.object({
		attempt,
		error: errorInfo,
		runId: id
	}))),
	"model.settled": envelopeOf(`model.settled`, conforming()(Fc.object({
		error: errorInfo.optional(),
		finishReason: Fc.string().optional(),
		generationId: Fc.string().optional(),
		outcome: known(),
		runId: id
	}))),
	"model.started": envelopeOf(`model.started`, conforming()(Fc.object({
		attempt,
		modelId: Fc.string(),
		runId: id
	})))
};
const responseSchemas = {
	"response.admitted": envelopeOf(`response.admitted`, conforming()(Fc.object({ responseId: id }))),
	"response.settled": envelopeOf(`response.settled`, conforming()(Fc.object({
		outcome: known(),
		reason: Fc.string().optional(),
		responseId: id
	}))),
	"response.submitted": envelopeOf(`response.submitted`, conforming()(Fc.object({
		deliveryId: id,
		interactionId: id,
		responseId: id,
		value: Fc.object({
			optionId: Fc.string().optional(),
			text: Fc.string().optional()
		}).optional()
	})))
};
const taskSchemas = {
	"task.ended": envelopeOf(`task.ended`, conforming()(Fc.object({
		error: errorInfo.optional(),
		outcome: known(),
		reason: Fc.string().optional(),
		taskId: id
	}))),
	"task.started": envelopeOf(`task.started`, conforming()(Fc.object({
		kind: Fc.string(),
		name: Fc.string(),
		startedBy: Fc.object({ callId: id }),
		taskId: id
	})))
};
const turnSchemas = {
	"turn.paused": envelopeOf(`turn.paused`, conforming()(Fc.object({
		awaiting: Fc.array(Fc.object({ interactionId: id })),
		turnId: id
	}))),
	"turn.settled": envelopeOf(`turn.settled`, conforming()(Fc.object({
		cause: cause.optional(),
		error: errorInfo.optional(),
		outcome: known(),
		reply: Fc.array(id).optional(),
		turnId: id
	}))),
	"turn.started": envelopeOf(`turn.started`, conforming()(Fc.object({
		cause,
		follows: id.nullable(),
		trace: traceContext.optional(),
		turnId: id
	})))
};
const usageSchemas = { "usage.recorded": envelopeOf(`usage.recorded`, conforming()(Fc.object({
	kind: Fc.string(),
	owner: Fc.union([
		Fc.object({ runId: id }),
		Fc.object({ callId: id }),
		Fc.object({ changeId: id })
	]).optional(),
	usage
}))) };
const FACT_SCHEMAS = {
	...sessionSchemas,
	...deliverySchemas,
	...turnSchemas,
	...modelSchemas,
	...contentSchemas,
	...callSchemas,
	...taskSchemas,
	...interactionSchemas,
	...responseSchemas,
	...childSchemas,
	...contextSchemas,
	...dataSchemas,
	...usageSchemas
};
const PROGRESS_SCHEMAS = {
	...contentProgressSchemas,
	...callProgressSchemas
};
function schemaViolation(e, t) {
	let n = typeof e == `object` && e ? e.type : void 0;
	if (typeof n != `string`) return `A ${t} has no type.`;
	let r = (t === `fact` ? FACT_SCHEMAS : PROGRESS_SCHEMAS)[n];
	if (r === void 0) return;
	let i = r.safeParse(e);
	return i.success ? void 0 : `${n}: ${Fc.prettifyError(i.error)}`;
}
export { FACT_SCHEMAS, PROGRESS_SCHEMAS, schemaViolation };
