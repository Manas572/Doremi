async function waitWithSignal(e, t) {
	if (t === void 0) return await e;
	let n = Promise.withResolvers();
	let onAbort = () => n.reject(t.reason);
	t.addEventListener(`abort`, onAbort, { once: !0 }), t.aborted && onAbort();
	try {
		return await Promise.race([n.promise, e]);
	} finally {
		t.removeEventListener(`abort`, onAbort);
	}
}
async function sleep(e, t) {
	let n = Promise.withResolvers();
	let r = setTimeout(n.resolve, e);
	try {
		await waitWithSignal(n.promise, t);
	} finally {
		clearTimeout(r);
	}
}
export { sleep, waitWithSignal };
