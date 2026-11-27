# Releasing

This package is published to npm from GitHub Actions with a provenance statement (`.github/workflows/publish.yml`), which n8n requires for verified community nodes. Never publish it from a laptop.

One-time setup:

1. The public repository is `veeringindia/n8n-nodes-youtubetranscriptapi`; its contents mirror `sdks/n8n` in the main project, minus `.agents/`, `AGENTS.md` and `CLAUDE.md`. Push to it over SSH with the repo's own deploy key (host alias `github-n8nnode`): clone `git@github-n8nnode:veeringindia/n8n-nodes-youtubetranscriptapi.git`, copy the changed files in, commit as "YouTubeTranscriptAPI" and push.
2. First release: npm only lets you add a trusted publisher to a package that already exists, so the first version goes out with a token. On npmjs.com create a granular access token with publish rights, and save it in the GitHub repository as the Actions secret `NPM_TOKEN`. The workflow still adds provenance.
3. After the first release: under the package's **Settings → Trusted Publishers** on npmjs.com, add GitHub Actions (owner `veeringindia`, repository `n8n-nodes-youtubetranscriptapi`, workflow `publish.yml`), then delete the `NPM_TOKEN` secret and the token.

Each release:

1. Bump `version` in `package.json` and add a `CHANGELOG.md` entry.
2. Run `npm run lint` and `npm run build`.
3. Commit, tag the commit with the bare version (for example `0.1.1`) and push the tag. The Publish workflow lints, builds and publishes.
4. Check the published package: `npx @n8n/scan-community-package n8n-nodes-youtubetranscriptapi`.
