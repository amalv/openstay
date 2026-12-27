const conventional = { preset: "conventionalcommits" };

export default /** @type {const} */ ({
  branches: ["main"],
  plugins: [
    ["@semantic-release/commit-analyzer", conventional],
    ["@semantic-release/release-notes-generator", conventional],
    ["@semantic-release/changelog", { changelogTitle: "# Changelog" }],
    [
      "@semantic-release/git",
      {
        assets: ["CHANGELOG.md"],
        message: "chore(release): v<%= nextRelease.version %> [skip ci]",
      },
    ],
    [
      "@semantic-release/github",
      { successCommentCondition: false, failCommentCondition: false },
    ],
  ],
});
