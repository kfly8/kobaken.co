import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig({
	assetsDirectory: "./public",
	// Posts are imported as raw text and rendered at request time.
	rules: [{ type: "Text", globs: ["**/*.md"], fallthrough: true }],
	// Worker types come from @cloudflare/workers-types (see tsconfig.json).
	types: {
		generate: false,
	},
});
