import { defineConfig } from "tsdown";

export default defineConfig({
	fixedExtension: false,
	attw: {
		profile: "esm-only",
		level: "error"
	}
});
