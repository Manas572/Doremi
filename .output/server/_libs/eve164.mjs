import { eveChannel, localDev, placeholderAuth, vercelOidc } from "./eve162.mjs";
function createDefaultEveChannel() {
	return eveChannel({ auth: [
		vercelOidc(),
		localDev(),
		placeholderAuth()
	] });
}
export { createDefaultEveChannel };
