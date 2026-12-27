const conventional = { preset: "conventionalcommits" };

export default /** @type {const} */ ({
  branches: ["main"],
  plugins: [
    ["@semantic-release/commit-analyzer", conventional],
    ["@semantic-release/release-notes-generator", conventional],
    [
      "@semantic-release/github",
      { successCommentCondition: false, failCommentCondition: false },
    ],
  ],
});
