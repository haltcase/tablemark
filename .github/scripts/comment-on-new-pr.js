// @ts-check

/**
 * @typedef {typeof import("@actions/github").context} Context
 * @typedef {ReturnType<typeof import("@actions/github").getOctokit>} Octokit
 * @typedef {import("@octokit/openapi-webhooks-types")
 *   .components["schemas"]["webhook-pull-request-opened"]} PullRequestOpenedEvent
 */

/**
 * @param {object} props -
 * @param {Context & { payload: PullRequestOpenedEvent }} props.context -
 * @param {Octokit} props.github -
 */
export const commentOnNewPr = async ({ context, github }) => {
	const { payload } = context;
	const pr = payload.pull_request;
	const { login } = pr.user;
	const mention = login ? `@${login}` : "there";
	const contributingUrl = `https://github.com/${context.repo.owner}/${context.repo.repo}/blob/-/CONTRIBUTING.md`;

	const isMaintainer =
		login === "dependabot[bot]" ||
		["OWNER", "MEMBER", "COLLABORATOR"].includes(pr.author_association);

	const greeting = isMaintainer
		? `Thanks for your contribution.`
		: `Hey ${mention}, thanks for contributing!`;

	await github.rest.issues.createComment({
		owner: context.repo.owner,
		repo: context.repo.repo,
		issue_number: context.issue.number,
		body: `
${greeting} If you haven't read the contributing \
guide that outlines the process, you can do so [here](${contributingUrl}).

Maintainers: once checks have passed, comment \`!release this\` and I'll begin \
merging this for you.
`.trim()
	});
};
