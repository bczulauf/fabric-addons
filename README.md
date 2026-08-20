# Fabric Add-ons

Add-ons for [Fabric Apps](https://learn.microsoft.com/fabric/) — design packets, layout conventions, and agent context you can drop into an app.

Browse them in the **Fabric Add-ons** app, hit **Copy prompt for your agent**, and paste the result into Copilot, Claude Code, or whatever agent you use. The agent fetches the files from this repo and writes them into your project.

## What's here

| Add-on | What it gives you |
|---|---|
| `design-system-starter` | Design tokens + a `design.md` your agent follows when building screens |
| `fabric-look-and-feel` | App shell and layout conventions for Fabric-embedded apps |
| `agent-context-pack` | `AGENTS.md` + a conventions skill for the next agent to touch your app |

## Repo layout

```
catalog.json                  index the web app reads
addons/
  <slug>/
    preview.svg               hero image shown in the gallery
    files/                    exactly what gets copied into a project
      <destination path>
```

A file's path under `files/` **is** its destination path in the target project. `files/design/design.md` lands at `design/design.md`.

## Adding an add-on

1. Create `addons/<slug>/` with a `preview.svg` and a `files/` folder.
2. Put the payload under `files/`, pathed the way it should land in a project.
3. Add an entry to `catalog.json`.

Catalog fields:

| Field | Required | Notes |
|---|---|---|
| `slug` | yes | Must match the folder name |
| `name` | yes | Display name |
| `summary` | yes | One line, shown on the card |
| `description` | no | Longer copy on the detail page |
| `category` | yes | Drives the filter chips |
| `tags` | yes | Array of strings, searchable |
| `version` | no | Semver string |
| `author` | no | GitHub handle |
| `preview` | yes | Path relative to the add-on folder |
| `files` | yes | `{ path, description? }`, `path` relative to `files/` |
| `promptNotes` | no | Extra instructions appended to the generated prompt |

Nothing is generated or built — the web app reads `catalog.json` straight off the default branch. Allow up to about five minutes for a merge to show up: `raw.githubusercontent.com` serves with `max-age=300` and lags the push. Adding a query string does not bust it.

## Why files, not a package

An add-on is meant to be read and edited after it lands. Copying files gives you something you own, rather than a dependency you upgrade.
