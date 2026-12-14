# Releasing

How to publish `hotosm-permissions` (PyPI) and `@hotosm/permissions` (npm).

## Versions

The version lives in three places. Keep them in step:

- `python/pyproject.toml`: `version` (PEP 440, e.g. `0.1.0a1`).
- `python/src/hotosm_permissions/__init__.py`: `__version__` (same value).
- `web-component/package.json`: `version` (semver, e.g. `0.1.0-alpha.1`).

## Before publishing

- Publish from a clean checkout of the commit you are releasing, already
  merged, so the packages match the code in the repo.
- Run `pre-commit run --all-files` (or the equivalent checks) and fix anything
  it reports.

## PyPI

You need a PyPI account with upload rights. The first upload creates the
`hotosm-permissions` project.

```bash
cd permissions-libs/python
rm -rf dist        # don't upload old builds
uv build           # sdist + wheel in dist/
uv publish         # reads the token from UV_PUBLISH_TOKEN
```

Check it in a clean virtualenv:

```bash
pip install hotosm-permissions==<version>
```

## npm

You need publish access to the `@hotosm` scope.

```bash
cd permissions-libs/web-component
pnpm install --frozen-lockfile
pnpm publish --access public --tag alpha
```

- `prepublishOnly` runs the build, so `dist/` is fresh.
- `--access public`: scoped packages are private by default.
- `--tag alpha`: a pre-release must not move `latest`.
- pnpm only publishes from `main`/`master`. From another branch, add
  `--publish-branch <branch>`.

Check it:

```bash
npm view @hotosm/permissions dist-tags
```

## Stable release

For `0.1.0`, follow the same steps with `--tag latest` (or without `--tag`).
