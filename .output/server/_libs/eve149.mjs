import { cause, conforming, envelopeOf, errorInfo, id, known } from "./eve32.mjs";
import { Fc } from "./eve31.mjs";
const traceContext = Fc.object({
	spanId: Fc.string(),
	traceFlags: Fc.number().int(),
	traceId: Fc.string()
});
const sessionStartedData = conforming()(Fc.object({
	parent: Fc.object({
		callId: id,
		sessionId: id
	}).optional(),
	predecessor: Fc.object({ sessionId: id }).optional(),
	runtime: Fc.object({
		agentId: Fc.string(),
		agentName: Fc.string().optional(),
		build: Fc.object({
			deployedAt: Fc.string().optional(),
			gitBranch: Fc.string().optional(),
			gitSha: Fc.string().optional()
		}).optional(),
		eveVersion: Fc.string()
	}).optional(),
	trace: traceContext.optional()
}));
const sessionEndedData = conforming()(Fc.object({
	cause: cause.optional(),
	error: errorInfo.optional(),
	outcome: known()
}));
const sessionSchemas = {
	"session.ended": envelopeOf(`session.ended`, sessionEndedData),
	"session.started": envelopeOf(`session.started`, sessionStartedData)
};
export { sessionSchemas, traceContext };
