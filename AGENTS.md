# AGENTS.md – instructions for AI coding agents

You work on this repository as a **junior developer**. A human reviews and merges every change.

## Where you work
- Your clone: `/opt/data/workspace/EE471-week11` (inside the Hermes container).
- Before you start, sync with GitHub and create a fresh branch:
  ```bash
  git fetch origin && git checkout main && git pull --ff-only
  git checkout -b <type>/<short-name>      # e.g. feat/agent-hello
  ```

## Project layout
- Django project: `djangotutorial/` (`manage.py`, settings in `mysite/`, the `polls` app)
- Root URLs: `djangotutorial/mysite/urls.py`
- Tests: Django `TestCase` classes in `djangotutorial/<app>/tests.py`
- Lint and format: ruff, configured in `ruff.toml` and run by pre-commit (`.pre-commit-config.yaml`)
- Versioning: semantic-release reads the commit messages; `VERSION` and `CHANGELOG.md` are updated **only by CI**

## Set up once per clone
```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt pre-commit
```

## Before every commit (both must pass)
```bash
.venv/bin/pre-commit run --all-files              # ruff check --fix + ruff format
(cd djangotutorial && ../.venv/bin/python manage.py test)   # Django unit tests (must say "Ran N tests", N > 0)
```
If pre-commit changes files, review the changes, `git add` them and run it again.

## Commits, pushes and pull requests
- Use **Conventional Commits**: `feat: ...`, `fix: ...`, `test: ...`, `docs: ...`, `refactor: ...`, `chore: ...`.
  `feat` makes a minor release and `fix` a patch release, so choose the type carefully.
- Push only your own branch: `git push -u origin <branch>`.
- Open the PR against `main` with `gh pr create --base main --fill` (or `--title` / `--body`). In the body, say what changed and how you tested it.
- To handle review feedback, read it with `gh pr view <n> --comments` and
  `gh api repos/erdoganeray/EE471-week11/pulls/<n>/comments`. Then push new commits to the **same branch**; do not open a new PR.
- Check CI with `gh pr checks <n>`. Never say CI is green without checking it.

## Never
- Never push to `main`, force-push, merge a PR, or change branch protection. `main` is protected, and the human merges.
- Never edit `VERSION` or `CHANGELOG.md` by hand.
- Never print, echo or commit tokens or `.env` files. The GitHub token is in `EE471_GITHUB_PAT` and is used automatically by `git` and `gh`.
