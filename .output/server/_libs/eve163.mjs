const agentInfoRouteResponseKey = `__eveAgentInfoRouteResponse`;
const homeRouteMetadataKey = `__eveHomeRouteMetadata`;
const routeChannelNameKey = `__eveRouteChannelName`;
const remoteAgentStreamHeadersResolverKey = `__eveRemoteAgentStreamHeadersResolver`;
const routeSessionCreatorKey = `__eveRouteSessionCreator`;
const skillFileSourceKey = `__eveSkillFileSource`;
function attachRouteChannelName(e, t) {
	let n = e;
	return n[routeChannelNameKey] = t, e;
}
function attachAgentInfoRouteResponse(e, t) {
	let n = e;
	return n[agentInfoRouteResponseKey] = t, e;
}
function readAgentInfoRouteResponse(e) {
	return e[agentInfoRouteResponseKey];
}
function attachHomeRouteMetadata(e, t) {
	let n = e;
	return n[homeRouteMetadataKey] = t, e;
}
function readHomeRouteMetadata(e) {
	return e[homeRouteMetadataKey];
}
function attachRouteSessionCreator(e, t) {
	let n = e;
	return n[routeSessionCreatorKey] = t, e;
}
function readRouteSessionCreator(e) {
	return e[routeSessionCreatorKey];
}
function attachRemoteAgentStreamHeadersResolver(e, t) {
	let n = e;
	return n[remoteAgentStreamHeadersResolverKey] = t, e;
}
function readRemoteAgentStreamHeadersResolver(e) {
	return e[remoteAgentStreamHeadersResolverKey];
}
function attachSkillFileSource(e, t) {
	let n = e;
	return n[skillFileSourceKey] = t, e;
}
export { attachAgentInfoRouteResponse, attachHomeRouteMetadata, attachRemoteAgentStreamHeadersResolver, attachRouteChannelName, attachRouteSessionCreator, attachSkillFileSource, readAgentInfoRouteResponse, readHomeRouteMetadata, readRemoteAgentStreamHeadersResolver, readRouteSessionCreator };
