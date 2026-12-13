function scheduleCollectionToolPrefix(e) {
	return `schedule__${e.replaceAll(`/`, `-`)}`;
}
function scheduleCollectionToolSlot(e) {
	return scheduleCollectionToolPrefix(e.namedScope?.definition ?? e.name);
}
export { scheduleCollectionToolPrefix, scheduleCollectionToolSlot };
