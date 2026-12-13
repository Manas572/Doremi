import { P } from "./eve34.mjs";
import { getInProcessWorkflowShim } from "./eve155.mjs";
import { walkCauseChain } from "./eve40.mjs";
import { be } from "./eve90.mjs";
import "./eve48.mjs";
async function handleWorkflowWebhookRequest(e, t) {
	let n = t.params.token;
	if (typeof n != `string` || n.length === 0) return Response.json({
		error: `Missing webhook token.`,
		ok: !1
	}, { status: 400 });
	try {
		let t = new Request(e.url, {
			method: e.method,
			headers: new Headers(e.headers),
			body: e.body,
			signal: e.signal,
			duplex: `half`
		});
		let r = await getInProcessWorkflowShim()?.resumeWebhook(n, t);
		return r === void 0 ? await be(n, t) : r;
	} catch (e) {
		for (let t of walkCauseChain(e)) if (P.is(t)) return Response.json({
			error: `Webhook not pending.`,
			ok: !1
		}, { status: 404 });
		throw e;
	}
}
export { handleWorkflowWebhookRequest };
