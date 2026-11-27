# Releasing

This package is published to npm from GitHub Actions with a provenance statement (`.github/workflows/publish.yml`), which n8n requires for verified community nodes. Never publish it from a laptop.

One-time setup:

1. The public repository is `veeringindia/n8n-nodes-youtubetranscriptapi`; its contents mirror `sdks/n8n` in the main project, minus `.agents/`, `AGENTS.md` and `CLAUDE.md`. Push to it over SSH with the repo's own deploy key (host alias `github-n8nnode`): clone `git@github-n8nnode:veeringindia/n8n-nodes-youtubetranscriptapi.git`, copy the changed files in, commit as "YouTubeTranscriptAPI" and push.
2. npm publishing is tokenless: the package trusts GitHub Actions (owner `veeringindia`, repository `n8n-nodes-youtubetranscriptapi`, workflow `publish.yml`) under **Settings → Trusted Publishers** on npmjs.com. 0.1.0 was published once from a laptop to create the package; every later version goes through the workflow.
3. npm refused the unscoped name `n8n-nodes-youtubetranscriptapi` as too similar to an existing package, so the package is scoped: `@veeringindia/n8n-nodes-youtubetranscriptapi`.

Each release:

1. Bump `version` in `package.json` and add a `CHANGELOG.md` entry.
2. Run `npm run lint` and `npm run build`.
3. Commit, tag the commit with the bare version (for example `0.1.1`) and push the tag. The Publish workflow lints, builds and publishes.
4. Check the published package: `npx @n8n/scan-community-package @veeringindia/n8n-nodes-youtubetranscriptapi`.
