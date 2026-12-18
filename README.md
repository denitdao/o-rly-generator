# O-RLY-Book-Generator
Tools for generating O RLY? Book Covers


> The animal images are from the [USF ClipArt ETC](https://etc.usf.edu/clipart/animals/) collection.

> This is a [T3 Stack](https://create.t3.gg/) project bootstrapped with `create-t3-app`.

## Local development

```sh
bun install --frozen-lockfile
bun run env:pull
bun run dev
```

The command creates `.env` with a local analytics placeholder and leaves existing files alone. No cloud login is needed.

## Dependency updates

Dependabot checks Bun, Python and GitHub Actions weekly. CI installs the frozen Bun lockfile,
audits dependencies, lints, type-checks and builds the site. It also audits the
Python requirements and renders a JPEG through Flask.

After CI passes, a separate workflow verifies the signed Dependabot commit
and squash-merges patch and minor updates limited to the Bun files or
`python/requirements.txt`. Major updates, workflow edits and updates with missing
version metadata need review. The workflow explicitly dispatches the Pages
deployment on `master` because token-authored merges skip push workflows.
