import { cause, conforming, envelopeOf, id, jsonValue, known } from "./eve32.mjs";
import { Fc } from "./eve31.mjs";
const subject = conforming()(Fc.union([
	Fc.object({ callId: id }),
	Fc.object({ turnId: id }),
	Fc.object({ taskId: id }),
	Fc.object({ responseId: id })
]));
const interactionRequestSchema = conforming()(Fc.object({
	allowFreeform: Fc.boolean().optional(),
	display: known().optional(),
	initialOptionId: Fc.string().optional(),
	kind: known(),
	link: Fc.object({
		label: Fc.string().optional(),
		url: Fc.string()
	}).optional(),
	options: Fc.array(Fc.object({
		description: Fc.string().optional(),
		id: Fc.string(),
		label: Fc.string(),
		style: known().optional()
	})).optional(),
	prompt: Fc.string(),
	signIn: Fc.object({
		callbackUrl: Fc.string().optional(),
		displayName: Fc.string().optional(),
		expiresAt: Fc.string().optional(),
		grant: Fc.string().optional(),
		instructions: Fc.string().optional(),
		name: Fc.string(),
		principal: Fc.object({
			id: Fc.string().optional(),
			issuer: Fc.string().optional(),
			type: Fc.string()
		}).optional(),
		url: Fc.string().optional(),
		userCode: Fc.string().optional(),
		waitsOn: Fc.string().optional()
	}).optional(),
	title: Fc.string().optional()
}));
const interactionSchemas = {
	"interaction.opened": envelopeOf(`interaction.opened`, conforming()(Fc.object({
		audience: Fc.object({ principalIds: Fc.array(Fc.string()) }).optional(),
		interactionId: id,
		origin: Fc.object({
			call: Fc.object({
				callId: id,
				input: jsonValue.optional(),
				name: Fc.string()
			}).optional(),
			interactionId: id,
			sessionId: id
		}).optional(),
		request: interactionRequestSchema,
		subject
	}))),
	"interaction.settled": envelopeOf(`interaction.settled`, conforming()(Fc.object({
		cause: cause.optional(),
		interactionId: id,
		outcome: known(),
		reason: Fc.string().optional(),
		response: Fc.record(Fc.string(), jsonValue).optional()
	})))
};
export { interactionSchemas };
