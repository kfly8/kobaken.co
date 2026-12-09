import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	// Not a secret: pinning it lets CI run with only CLOUDFLARE_API_TOKEN.
	accountId: "e680616185a3b617a32987a6571991b7",
	worker: {
		name: "kobaken-co",
		// Workers Cache requires a recent compatibility date.
		compatibilityDate: "2026-08-28",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "server.tsx",
		// Caches Worker responses (the OGP images, the HTML pages) by their
		// Cache-Control, without caches.default boilerplate.
		cache: {
			enabled: true,
		},
		observability: {
			enabled: true,
			headSamplingRate: 1,
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
