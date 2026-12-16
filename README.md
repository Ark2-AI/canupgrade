# canupgrade

Before you bump that image tag: which versions you have to stop at on the way, and what you have to change by hand. For self-hosted apps, every line linked to the release note it comes from.

```
$ npx @ark2ai/canupgrade immich 1.100.0 3.0.0
Immich 1.100.0 -> 3.0.0: manual steps needed.

Stop at these versions on the way:
  1. 1.107.2    1.133.0 only upgrades from 1.107.2 or later
     https://github.com/immich-app/immich/discussions/18429
  2. 1.132.0    1.137.0 only upgrades from 1.132.0 or later
     https://github.com/immich-app/immich/discussions/20481

Breaking changes on the way:
  1.105.0
    - External library import paths no longer accept wildcards. ...
```

Update notifiers tell you that a new version exists. Some of them read the release notes for you. None of them can know that Immich 1.133 refuses to start from anything older than 1.107.2, or that Nextcloud will not let you skip a major version, unless someone wrote it down. This repository is where it gets written down, once, in a format any tool can read.

## Use it

**In the browser.** Pick the app and the two versions. Links are shareable: `?app=immich&from=1.118.0&to=3.0.0`.

**Against your compose file.** It reads the image tags, including the ones set in `.env`:

```
npx @ark2ai/canupgrade scan docker-compose.yml
```

Exit code is 0 when nothing known breaks, 2 when there are manual steps, 1 on error, so it fits in a script or a CI job. Add `--json` for machine output.

**From an AI assistant.** The MCP server exposes two tools, `list_apps` and `plan_upgrade`. In any MCP client (desktop assistants, Cursor, VS Code):

```json
{
  "mcpServers": {
    "canupgrade": { "command": "npx", "args": ["-y", "-p", "@ark2ai/canupgrade", "canupgrade-mcp"] }
  }
}
```

Then ask "can I go straight from Immich 1.120 to 3.0?" and the answer comes with its sources.

**As data.** The site serves `api/apps.json`, one `api/<app>.json` per app, and `llms.txt` / `llms-full.txt` for language models. Everything is static, so you can also read `data/*.yaml` straight from this repository.

## What is covered

31 apps so far: Audiobookshelf, Authelia, authentik, BookStack, Firefly III, Forgejo, Gitea, GitLab, Grafana, Home Assistant, Immich, Jellyfin, Keycloak, Linkwarden, MariaDB, Mastodon, Mattermost, Mealie, Matrix Synapse, n8n, Nextcloud, Nginx Proxy Manager, Paperless-ngx, PhotoPrism, Pi-hole, Plausible, PostgreSQL, Seafile, Traefik, Uptime Kuma and Vaultwarden. The useful part is what people add.

## Add an app or a release

One YAML file per app in `data/`. A release entry looks like this:

```yaml
  - version: "1.133.0"        # quoted, always
    breaking: true
    requires: "1.107.2"       # optional: must have run this version or later first
    actions:
      - "Back up the database first."
      - "Replace the database image with `ghcr.io/immich-app/postgres:14-vectorchord0.3.0-pgvectors0.2.0`."
    source: https://github.com/immich-app/immich/discussions/18429
```

Apps can also have a `majors` block (can major versions be skipped, does every major need a migration) and `notes` for general rules. Look at `data/nextcloud.yaml` and `data/postgres.yaml` for those.

The rules:

- Every line has a `source` pointing to the upstream release note, changelog or docs page. No source, no merge. Forum posts and blog articles are not sources.
- Write what the admin has to do, not a summary of the release. "Change the port mapping from 2283:3001 to 2283:2283" beats "networking changes".
- Only record releases that need someone to do something. Bug fixes and new features do not belong here.

`npm test` validates every file. CI runs it on every pull request.

## Run it locally

```
npm install
npm test
npm run build      # writes the site to public/
```

Node 20 or later. The only dependency is `yaml`.

## License

MIT, code and data. Not affiliated with any of the projects listed.
