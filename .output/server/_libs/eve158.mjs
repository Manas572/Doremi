import { isSessionCommandHookToken, logicalSessionInboxToken } from "./eve15.mjs";
const REMOTE_REPLY_PREFIX = `eve:reply:v1:`;
const SIGN_IN_PREFIX = `eve:sign-in:v1:`;
function remoteReplyHookToken(e) {
	return `${REMOTE_REPLY_PREFIX}${e}`;
}
function isRemoteReplyHookToken(e) {
	return e.startsWith(REMOTE_REPLY_PREFIX);
}
function isSignInCallbackToken(e) {
	let t = logicalSessionInboxToken(e);
	return t === void 0 ? e.startsWith(SIGN_IN_PREFIX) : isSessionCommandHookToken(t);
}
export { isRemoteReplyHookToken, isSignInCallbackToken, remoteReplyHookToken };
