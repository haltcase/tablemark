import { createOxfmtConfig } from "@haltcase/style/oxfmt";
import { createOxlintConfig } from "@haltcase/style/oxlint";
import { defineConfig } from "vite-plus";

export default defineConfig({
	fmt: createOxfmtConfig((defaults) => ({
		...defaults,
		ignorePatterns: [
			...(defaults.ignorePatterns ?? []),
			"tests/__snapshots__/**",
			"tests/fixtures/**",
			"CHANGELOG.md"
		]
	})),
	lint: createOxlintConfig({
		node: true,
		rules: {
			// The change-case namespace doubles as the runtime conversion lookup.
			"import/namespace": "off",
			"import/no-namespace": "off"
		},
		overrides: [
			{
				files: [".github/**/*"],
				rules: {
					"no-console": "off"
				}
			}
		]
	}),
	pack: {
		entry: "src/index.ts",
		format: "esm",
		fixedExtension: false,
		dts: true,
		attw: { profile: "esm-only", level: "error" }
	},
	staged: {
		"*.{js,jsx,ts,tsx,css,yml,yaml,json,md}": "vp fmt --no-error-on-unmatched-pattern"
	}
});
