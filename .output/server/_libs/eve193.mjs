import { defineJsonSchema, markPlainJsonSchema } from "./eve39.mjs";
function prepareJsonSchema(e, t) {
	let n = defineJsonSchema(e);
	let r = { "~standard": {
		...n[`~standard`],
		validate: (e) => n[`~standard`].validate(t(e))
	} };
	return markPlainJsonSchema(r), r;
}
export { prepareJsonSchema };
