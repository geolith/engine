<!--
Title: a conventional commit, `type(scope): summary` (lowercase subject).
Branch: `<type>/<kebab-case>`. lint-pr and lint-branch check both.
-->

## What and why

<!-- What changes, and the problem it solves. Two to five plain sentences. -->

Closes #

## How to test it

<!-- Exact commands a reviewer can repeat. -->

1.

## Evidence

<!-- Paste the local gate output. GitHub Actions does not run for this org,
     so the local gates are the gate. -->

```text

```

## Checklist

- [ ] Local gates pass (if the repository has any) and the output is pasted above
- [ ] New behaviour has a test that failed before the change (or N/A)
- [ ] New JS dependencies are `catalog:` references in `pnpm-workspace.yaml` (or N/A)
- [ ] Docs (README, INSTALL.md, docs.geolith.app) updated if behaviour changed (or N/A)
- [ ] No secrets, tokens or `.env` values in the diff
