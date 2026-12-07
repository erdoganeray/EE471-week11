module.exports = {
  // Only the main branch makes releases
  branches: ["main"],

  plugins: [
    // 1) Read commit messages and decide the next version (fix -> patch, feat -> minor)
    [
      "@semantic-release/commit-analyzer",
      {
        // Also accept "BREAKING CHANGE: ..." as the first line of a commit
        parserOpts: {
          headerPattern: /^(\w*|BREAKING CHANGE)(?:\((.*)\))?: (.*)$/,
        },
        releaseRules: [{ type: "BREAKING CHANGE", release: "major" }],
      },
    ],

    // 2) Write the release notes
    "@semantic-release/release-notes-generator",

    // 3) Add the release notes to CHANGELOG.md
    ["@semantic-release/changelog", { changelogFile: "CHANGELOG.md" }],

    // 4) Prepare step: run our Python script to update the VERSION file
    [
      "@semantic-release/exec",
      {
        prepareCmd: "python publish/bump_version.py ${nextRelease.version}",
      },
    ],

    // 5) Commit the changed files back to the repository
    //    [skip ci] stops this commit from starting the workflow again
    [
      "@semantic-release/git",
      {
        assets: ["CHANGELOG.md", "VERSION"],
        message: "chore(release): ${nextRelease.version} [skip ci]",
      },
    ],

    // 6) Create a release on the GitHub Releases page
    "@semantic-release/github",
  ],
};
