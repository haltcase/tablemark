import type { Options } from "semantic-release";

const isDryRun = process.env.DRY_RUN === "true";
// oxlint-disable-next-line no-template-curly-in-string -- semantic-release renders this template.
const distTag = "${nextRelease.channel || 'latest'}";

export default {
	branches: [
		"+([0-9])?(.{+([0-9]),x}).x",
		"master",
		"main",
		"next",
		"next-major",
		{ name: "beta", prerelease: true },
		{ name: "alpha", prerelease: true },
		{ name: "canary", prerelease: true }
	],
	plugins: [
		[
			"@semantic-release/commit-analyzer",
			{
				preset: "conventionalcommits"
			}
		],
		[
			"@semantic-release/release-notes-generator",
			{
				preset: "conventionalcommits"
			}
		],
		[
			"@semantic-release/exec",
			{
				// oxlint-disable-next-line no-template-curly-in-string -- semantic-release renders this template.
				prepareCmd: "pnpm version ${nextRelease.version} --no-git-tag-version --no-git-checks",
				publishCmd: `pnpm publish --no-git-checks --tag "${distTag}"${isDryRun ? " --dry-run" : ""}`,
				addChannelCmd: isDryRun
					? undefined
					: // oxlint-disable-next-line no-template-curly-in-string -- semantic-release renders this template.
						`pnpm dist-tag add "tablemark@\${nextRelease.version}" "${distTag}"`
			}
		],
		"@semantic-release/github"
	]
} satisfies Options;
