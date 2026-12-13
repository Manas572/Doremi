function attachInputText(e, t) {
	return t !== void 0 && (e["__eveInputText"] = t), e;
}
function readInputText(e) {
	return e?.["__eveInputText"];
}
function readAnswerText(e) {
	if (typeof e?.message == `string`) return readInputText(e) ?? e.message;
}
export { attachInputText, readAnswerText, readInputText };
