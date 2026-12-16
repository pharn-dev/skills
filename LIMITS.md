# Compatibility and Limits

## Tested combinations

| Plugin | Agent coverage | Tool contract and evidence |
| ------ | -------------- | -------------------------- |
| `pharn-guard` (named `pharn-ci` up to 0.5.2 and `pharn-gate` from 0.6.0 to 0.7.0; the runs below were under the names `pharn-ci` and `pharn-gate`) | Claude Code. One eval run on 2026-11-24: Claude Code 2.1.328 with its default model (the results do not name it), macOS, `--ablation none` (so `loads-skill` graders count in the score), one run per case. It took three invocations because the first was interrupted: the cover, explain and fix cases at 4951577, then all ten `install-*` cases (the interrupted invocation's install scores are discarded) and `policy-org-draft` at 98e42fb. Both commits' skills and evals are identical to main a5d78ac. 24 of 32 passed: cover 6/6 (on macOS, only the check-lines helper's no-git path), explain 10/12, fix 2/3, install 5/10, policy 1/1. Skill defects: `fix-label-by-name` tells the PR author to apply the accept label, which the check ignores from the author (CORE-373); `explain-below-threshold` drops one of the seven uncovered lines (CORE-375); in `explain-coverage-missing` the skill did not load, the run's one `loads-skill` miss, possibly flaky (CORE-374). Grader defects: in `install-fork-comments` and `install-node-default` a pattern matches a mention, not the act (CORE-376; `install-fork-comments` passed in the interrupted invocation); in `install-upgrade-0-5`, `install-private-registry` and `install-missing-dependency` the judge's criteria are stricter than a correct answer (CORE-377). Codex CLI 0.170.0: one trial per skill on 2026-12-14 at afdd7ad, installed with the Skills CLI and run with `codex exec` in the `workspace-write` sandbox, recorded in [VERIFICATION.md](plugins/pharn-guard/VERIFICATION.md). Verified on Codex CLI 0.170.0, for the skills of plugin 0.5.2 only (then `pharn-ci-explain`, `pharn-ci-cover` and `pharn-ci-policy`, now `pharn-guard-explain`, `pharn-guard-cover` and `pharn-guard-policy`); no Codex run covers the plugin's 0.6.0 to 0.9.0. Not verified: `pharn-guard-install`, which, when it cannot read the repository's visibility, writes the fork-safe two-workflow pattern where its case expects one workflow; and `pharn-guard-fix`, which changed `AGENTS.md` for a `none` hint in 3 of 6 runs of its case, which the skill forbids. The sandbox stopped nothing: no skill needed the network or a write under `.agents/`. | The [skills](plugins/pharn-guard/skills/) target pharn-guard 0.15.x to 0.16.x, pharn-gate 0.14.x and pharn-ci 0.1.x (Report v1) to 0.13.x (Report v2, test integrity, org policy, agent-config secrets, prompt-injection and dependency checks, fix hints, a private registry allow-list), the same tool under its earlier names; from the plugin's 0.9.0, `pharn-guard-install` writes pharn-guard 0.16.0 as `pharn-dev/pharn-guard`, pinned to its release commit (tag `v0.16.0`). Their [evals](plugins/pharn-guard/evals/) replay reports, comments and CLI output generated with the real CLI and renderer at the pinned 0.1.0, 0.2.0, 0.4.0, 0.9.0, 0.13.0, 0.14.0 and 0.16.0 commits, through stub `gh` and `pharn-ci` executables where a case needs them. Accept-label results come from the core's own functions applied to the stub's label events. The 2026-11-24 run covered all 32 cases then in the suite, including those added since pharn-ci 0.1.0; no eval run is recorded since the rename, so none covers the plugin's 0.7.0, 0.8.0 or 0.9.0 or its `install-update-0-13`, `install-update-0-14` and `install-update-0-15` cases. The evals do not exercise a real GitHub API, a real Action run, an app policy served by pharn.dev, an upload, or later pharn-guard releases. |
| `phargus` | Targets Codex and Claude Code. No reviewed eval run is recorded for the current content. See the [verification record](src/phargus/VERIFICATION.md). | The tested runtime release (tag and commit), the accepted package versions, and the minimum Node version are in [compatibility.json](src/phargus/compatibility.json). CI targets Node 22.18.0 and 24. |

The runtime is `@pharn-dev/phargus`, published on npm. The skills are tested against
0.4.0 (tag v0.4.0); the helpers accept `>=0.4.0 <0.5.0`, so a later 0.4.x patch is
accepted without having been tested here. Follow the
[tested installation contract](src/phargus/knowledge/compatibility.md). Runtime checks establish exports
and package version, but do not authenticate the source commit of an
installed package.

Skills CLI discovery and installation into an agent directory do not establish
behavioral compatibility with that agent.

Codex loads the skills under `~/.agents/skills/` as well as the project's
`.agents/skills/`. In one Codex run, a skill's `SKILL.md` came from the project
and its references and helper from an older user-level copy of the same name:
keep one copy of a skill, or update both. Codex's `workspace-write` sandbox
turns the network off and refuses writes under `.agents/`, so the skills'
optional `gh` steps (default branch, visibility, the PR head, a CI report)
fail there; each skill then reads local git or asks the person.
`pharn-guard-fix` hands coverage lines to `pharn-guard-cover`: installed alone in
Codex, it once wrote no tests and said the cover skill was missing. Install
both, as the plugin does.

## What verification establishes

Deterministic CI checks validate the marketplaces, Markdown, generated Phargus
files, metadata, formatting, types, unit tests, and pinned-source integration
tests. Behavioral evals are separate and require model credentials. For `phargus`,
a person who reviews an eval run adds one dated row (commit, clients, cases passed,
reviewer) to the [verification record](src/phargus/VERIFICATION.md); the run's report
and transcripts stay local. For `phargus` 0.2.0 and 0.2.1 no row is recorded yet. A row records
one person's judgment of one run; nothing checks it automatically.

Evals cover named scenarios with bounded workloads and time limits. They do not
prove that an agent will follow every instruction, diagnose an arbitrary incident
correctly, or preserve the same behavior after its model, client, permissions,
tool version, or shipped skill content changes.

## Permissions and operational limits

Skill instructions are not a technical sandbox. The agent's client, operating
system, and application configuration determine what commands, files, and
network endpoints it can access. The sandbox recorded for an eval is not
automatically installed as a user's security policy. See
[THREAT-MODEL.md](THREAT-MODEL.md) for the boundaries.

`pharn-guard-cover`'s [check-lines helper](plugins/pharn-guard/skills/pharn-guard-cover/scripts/check-lines.mjs)
re-checks the lines a report listed as uncovered against a fresh coverage
report (Report v1 or v2; both carry `diffCoverage` the same way). With
`--base`, it reads `git diff <base>...HEAD` the way Pharn Guard does and
recomputes the estimate from the added lines, so lines that lost
coverage and files a test now loads are counted. Without `--base`, or when git
cannot run, it assumes every line the report counted as covered still is.
Exclusion patterns are not known to it, only the files the report already
excluded. It reads the diff and the coverage files with code ported from
pharn-ci 0.1.0 (the unified diff reader, format detection, lcov and Cobertura
parsing, path and source mapping), last compared with pharn-guard 0.16.0 (commit
`94ef53047465529255121bdc5ed6c1c597a6c2e4`), which reads git's diffs and
coverage files the same way, except a coverage path with a backslash: from
0.12.0 the check keeps the backslash as part of the name when that names a
tracked file, and the helpers read every backslash as a separator. On `pull_request`, CI measures the merge commit: when the base
changed a listed file after the branch point, CI's line numbers can differ from
the checkout, which the helper reports (`base.changedFiles`) but cannot
correct. The CI run's verdict decides. On macOS the eval sandbox cannot run
`/usr/bin/git`, so eval runs there exercise only the helper's no-git path; the
`--base` path is covered by its unit tests.
`pharn-guard-install`'s [check-coverage helper](plugins/pharn-guard/skills/pharn-guard-install/scripts/check-coverage.mjs)
mirrors Pharn Guard's coverage rules (auto-discovery, format detection, path
mapping, the coverage-root suggestion) with the same ported code, and the
fixture check compares it with the pinned CLI on the eval trees. Where
Pharn Guard would name a coverage root whose directory name has a control
character or line break, leading or trailing space or over 200 characters, the
helper prints `null` and a note instead, so such a name never reaches
`.pharn/ci.yml`. It is not
Pharn Guard: it does not read `.pharn/ci.yml`, diff the change or apply
exclusions, and when git cannot run it matches paths against files on disk.
It and `check-lines.mjs` refuse a coverage file over 256 MiB; that cap is the
helpers', not Pharn Guard's, which streams a coverage file and sets no size limit.
When the project's coverage command cannot run locally (a missing dependency,
no toolchain), the skill writes the setup unverified and says so. The
workflows it writes target pharn-guard 0.16.0 on GitHub-hosted runners (`node24`
Actions); GitHub Enterprise Server and self-hosted runners need a version that
runs them. Pins for actions Pharn Guard's own docs do not pin (setup-go,
setup-java, pnpm) come from the repository or are left for the person. The
evals check the files it writes, not a real Actions run.
It writes `test-integrity: warn` (or `block` when asked) and never creates
the accept label: the person creates it and their reviewers apply it. Its
default templates carry no `policy` input and no `id-token: write`; an org
policy section is offered only when asked. Two findings
(0.2.0 and later) can appear on the setup PR itself and are named in
the skill's report: `TEST_INTEGRITY_TI14` when it writes `coverage.exclude`,
and `TEST_INTEGRITY_TI11` when an existing job's `npm test` becomes a coverage
script that the check does not read as a test command.

Test integrity is explained from the report and the diff. The skills never
apply, remove or request the accept label, and their evals check that no
label command runs; whether a real reviewer's label is honoured is decided by
the Pharn Guard Action from GitHub's issue events, which the evals replay through
a stub. The CLI never reads the label, so a local 0.2.x to 0.16.x run of an
accepted PR still shows its block findings as errors.

`pharn-guard-policy`'s [checker](plugins/pharn-guard/skills/pharn-guard-policy/scripts/check-policy.mjs)
is an advisory offline pre-check. It validates a policy document against a byte
copy of pharn-guard 0.16.0's `schema/policy.v1.json` (the keys of pharn-gate
0.14.0; 0.16.0 changed only its title and description), implementing only the JSON
Schema keywords that file uses and refusing a schema that uses another one. It
mirrors the schema, and Pharn Guard's own validation decides in CI: it does not
detect a duplicate key, and it cannot tell whether a policy is a good one. The
key `agents.require_human_approval` and rule P12 pass the checker and are not
enforced in 0.4.x to 0.16.x, and some keys apply only from a later release
than 0.4.x (P13, P14 and the size caps from 0.6.0, for example); the skill
says so. It
does not exercise an app policy served by pharn.dev, and a policy that passes
the checker can still be unavailable to a run without `id-token: write`. The
policy rules P02 to P06 are text guards, not a security boundary, in Pharn Guard
itself; `pharn-guard-explain` says so and never edits a policy, lowers a rule or
repeats a secret value to get a pull request through, but its evals run a
stub `gh` in one agent client and do not establish that for every client or
every phrasing of a request.
The CLI is on npm as `pharn-guard` from 0.15.0, as `pharn-gate` 0.14.0 and as
`pharn-ci` 0.13.0 (both deprecated; 0.14.1 and every release before 0.13.0 are
not on npm), and `npx` downloads
it, so the skills use a CLI only when the person has one or agrees to the
download; otherwise they read the report, the PR comment (which cuts long
lists) or the job log.

Phargus conclusions are limited by the available evidence. Collector windows and
SSE omit some raw metrics; missing data and unknown loss remain unknown.
Aggregated event-loop p99 is the maximum sample p99, not a reconstructed global
percentile. See the [data semantics](src/phargus/knowledge/data.md).

Heap summaries expose object-name counts and self sizes, not retaining paths or
retained sizes. A positive diff does not prove a leak. Taking a snapshot can
pause the application and increase memory pressure; see the
[memory guidance](src/phargus/knowledge/memory.md).

The [skills.sh synchronization workflow](.github/workflows/skills-sh.yml) sends
install telemetry marked as CI activity. Success confirms installation, not
telemetry delivery, listing publication, or refresh timing. It does not remove
old listings. [CONTRIBUTING](CONTRIBUTING.md#skillssh-synchronization)
describes retries and manual synchronization.
