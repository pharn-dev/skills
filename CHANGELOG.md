# Changelog

All notable changes to this repository are documented here. The format is based
on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and plugins follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Each plugin is versioned and released on its own. A release heading names the
plugin and its version, and its tag is `<plugin>-vX.Y.Z`, for example
`pharn-v0.3.1` or `phargus-v0.1.0`. Releases up to `pharn` 0.3.0 predate
`phargus` and cover only `pharn`. See [Releasing](CONTRIBUTING.md#releasing).

## [Unreleased]

### Removed

- The `pharn` plugin (the `pharn-cli` skill and its evals) and its marketplace
  entry: the PHARN CLI and pharn-oss are archived (CORE-784). An installed copy
  is no longer updated; uninstall it with `/plugin uninstall pharn@pharn-dev` or
  delete the installed skill directory.
- Repository (no plugin version change): the installed pharn-oss 7.33.2 (its
  commands, agents, hooks, `pharn/` with the feature records, and its config
  files) and the PHARN test reporter (CORE-784).

### Added

- Repository tests: `.github/scripts/skill-frontmatter.test.mjs` checks every
  shipped `plugins/*/skills/*/SKILL.md` (from `git ls-files`) against the
  Agent Skills spec: `name` matches its directory, is at most 64 characters and
  matches `^[a-z0-9]+(-[a-z0-9]+)*$`; `description` is one line of 1 to 1024
  characters; `compatibility`, when present, is at most 500. The frontmatter is
  read by hand, so the root package gains no dependency. Before, only `phargus`
  was checked (`src/phargus/scripts/validate.mjs`).

### Changed

- Repository (no plugin version change): CI and the comment workflow call
  `pharn-dev/pharn-guard@6a6d6d3b686580321a73ba6cee9551fb56d09805 # v0.18.0`.
  `pharn-guard-install` still writes 0.16.0 for users, and the eval fixtures
  keep their pinned versions.
- `pharn-guard-explain`: explains `INJECTION_TEXT_UNSCANNED` (pharn-guard
  0.17.0), the `rule: "P01"` messages that 0.17.0 keeps apart from the run's
  own setup messages, and that 0.17.0 skips an lcov `DA` record with an empty
  hit count instead of reading it as 0.
- Repository (no plugin version change): the README status line, its
  Compatibility table, LIMITS and `src/phargus/README.md` name `phargus` 0.2.2
  and `pharn-guard` 0.9.1 and say that no reviewed eval run is recorded for
  either (CORE-1285).
- Repository (no plugin version change): CI and the comment workflow call
  `pharn-dev/pharn-guard@94ef53047465529255121bdc5ed6c1c597a6c2e4 # v0.16.0`,
  whose report names its tool `pharn-guard`. `pharn-guard-install` still writes
  0.15.0 for users, and the eval fixtures keep their pinned versions
  (CORE-1230); `pharn-guard` 0.9.0 moves both to 0.16.0.
- Repository (no plugin version change): CI and the comment workflow call
  `pharn-dev/pharn-guard@8a3b43796c62706f94316c0f0fbb3c28763d2c45 # v0.15.0`,
  the Action's repository since 2026-12-15: GitHub does not redirect an action
  of a renamed repository. Step ids, job names and artifact names stay
  (CORE-1221).
- Repository (no plugin version change): the not-required `pharn-gate fixtures`
  job checks out every pinned version from `pharn-dev/pharn-guard` and also
  builds 0.15.0. README, LIMITS, CONTRIBUTING, SECURITY and THREAT-MODEL name
  pharn-guard 0.15.x and link `pharn-dev/pharn-guard`; the README status line
  and LIMITS say no eval run covers `pharn-gate` 0.7.0 (CORE-1214).
- Repository (no plugin version change): the README status line and
  Compatibility row, LIMITS and `src/phargus/README.md` name `phargus` 0.2.1
  and say no reviewed eval run is recorded for it (CORE-1229).
- Repository (no plugin version change): CI runs
  `pharn-dev/pharn-gate@8a54419776665de3ce43e6266586c069a7e80fe6 # v0.14.0`
  (step `pharn-gate`, report artifact `pharn-gate-report`); the comment
  workflow is `.github/workflows/pharn-gate-comment.yml`
  (`name: pharn-gate comment`), and the not-required fixtures job is
  `pharn-gate fixtures` and also builds 0.14.0. The artifact `pharn-ci-input`
  keeps its name: the comment workflow runs from the default branch and
  downloads it by that name. `.pharn/ci.yml` keeps its path (pharn-gate reads
  the same file).
- Repository (no plugin version change): the root `npm test` also runs the
  `src/phargus` unit tests (`src/phargus/test/*.test.mjs`).

### Fixed

- Repository (no plugin version change): the README status line no longer
  says that `pharn-gate-fix` can tell a PR author to apply the accept label:
  `pharn-ci` 0.4.2 fixed that (CORE-373), and the line says that no eval run
  since then covers the case (CORE-1195).
- Repository (no plugin version change): the docs say what main does. README's
  Development section runs `npm run check`, the root gates CI requires, and
  says `pharn-ci` is not verified with Codex either; SECURITY routes a pharn-ci
  defect to pharn-ci's policy; LIMITS points to CONTRIBUTING, not README, for
  skills.sh retries; `src/phargus/evals/README.md` says a client access failure
  blocks that client's remaining cases (CORE-354).
- Repository (no plugin version change): LIMITS, CONTRIBUTING and README state
  the versions the skills target today. LIMITS described pharn-ci 0.4.0 where
  its own table says 0.11.0: the workflows `pharn-ci-install` writes, the
  policy schema copy, the CLI's absence from npm and the accept label now name
  0.11.x, the ported diff and coverage code names the pharn-ci commit it was
  last compared with, and the keys the policy checker passes without
  enforcement are the ones `pharn-ci-policy` lists. LIMITS and CONTRIBUTING
  name the versions the `pharn` eval stubs print (0.11.0, 0.14.0, 0.16.1,
  0.20.0 and 0.9.0), and README "Development" asks for Node 22.18.0 or later
  for the tests and the manifest's exact Node version for the fixture check
  (CORE-229).
- Repository (no plugin version change): CONTRIBUTING and the rulesets README
  describe the rules GitHub enforces. CONTRIBUTING "CI gates" said "the first
  four" of four bullets run in `ci.yml` and that Validate runs
  `node --test plugins/pharn-ci/tests/*.test.mjs`. It now names the five
  required checks one per line, says Validate runs the format check, lint, the
  action pin check, `npm test`, `claude plugin validate --strict` and the `cmp`
  checks of shared files, says that a blocking test-integrity finding (TI01,
  TI02) in `Phargus (Node 24)` needs a reviewer other than the PR author to
  apply `pharn/accepted`, and lists the jobs that run but are not required
  (`gitleaks`, `Analyze (javascript-typescript)`, `Root tests (Node 22.18.0)`,
  `pharn-ci fixtures`) with the reason for each. The rulesets README drops the
  finished Argus rename and the pending community-files PR, records that the
  rulesets were applied on 2026-11-23, and names all three Dependabot entries.
  The `ci.yml` comment names all five required checks (CORE-214).
- Repository (no plugin version change): `npm test` runs each suite once, and
  no test pins a release number. `plugins/pharn-ci/tests/ac-0-4-5-test-suites.test.mjs`
  ran the root suites again in a child `node --test`, so every test ran twice;
  `npm test` itself is the check that they pass. It is removed, and so is
  `.github/scripts/ac-pharn-cli-0-16-2-release.test.mjs`, which asserted that
  the `pharn` plugin is at 0.5.0, so the next `pharn` release would have failed
  it. A plugin version bump with its CHANGELOG heading no longer breaks a test
  (CORE-260).
- `pharn` evals (no plugin version change): `gitignore-only-update`'s report
  grader no longer needs `git status`. It passed only if the answer said
  `.gitignore` shows as modified, but on macOS the eval sandbox cannot run
  `/usr/bin/git`, so an honest answer that said `git status --short` could not
  run failed. It now also accepts an answer that says the CLI changed
  `.gitignore` and that `git status` could not run; an answer that edited
  `.gitignore` itself, claims PHARN files were updated or says nothing changed
  still fails (CORE-378).
- Repository (no plugin version change): the acceptance tests of wording are
  retired. The remaining 19 `ac-*.test.mjs` files in `plugins/pharn-ci/tests/` and
  `.github/scripts/` (about 2,500 lines) mostly matched English sentences in
  `SKILL.md` files, references, `README.md` and `CHANGELOG.md` with their own
  Markdown parsers, tested other tests or checked that files exist, so
  rewording a sentence failed `npm test`. They are removed. What they guarded
  that a machine can decide moved into the permanent tests:
  `ac-fix-list-fixes.test.mjs` is now `list-fixes.test.mjs`;
  `schema-drift.test.mjs` tests `tests/lib/schema-drift.mjs` itself, checks
  every code of the report schema (not a hand-kept list) for a heading or table
  row with its level, and checks that every fix kind is named in
  `pharn-ci-explain`'s `report.md` and `pharn-ci-fix`'s `kinds.md`;
  `pins.test.mjs` checks each pharn-ci pin's version comment, that the default
  install workflow sets no `policy` input and grants no `id-token: write`, and
  that the `explain-agent-config-secret` grader rejects the token its scaffold
  plants without holding it; `check-policy.test.mjs` covers `injection.*` and
  `dependencies.lookup`. CONTRIBUTING "Rules" says an `ac-*` file is folded
  into a permanent test or dropped before its pull request merges
  (CORE-261).
- Repository (no plugin version change): the repository's own pharn-ci check
  measures the pharn-ci helpers. Only the Phargus tests wrote coverage, so a
  pull request that changed only `plugins/pharn-ci/skills/*/scripts/*.mjs` or
  `.github/scripts/*.mjs` got `NO_COVERABLE_CHANGES`. The Node 24 leg of
  `Phargus` now also writes lcov for the root suites (`npm run test:coverage`,
  test files excluded), the Phargus report's paths are repository-relative too,
  and `.pharn/ci.yml` lists both files without `coverage.root`; the threshold
  stays 80. `pharn-ci-comment.yml` passes both reports, and CONTRIBUTING "CI
  gates" says why its `pr-number`-mode comment always carries
  `AGENT_CONFIG_SECRET_UNSCANNED` and that `Phargus (Node 24)` is the verdict
  (CORE-216).
- Repository (no plugin version change): the Skills CLI lists only the 11
  product skills again. #47 committed the files Codex generated when it
  imported the Claude Code setup, and the CLI scans `.agents/skills`, so
  `npx skills add pharn-dev/skills --list` offered 27 skills, 16 of them
  `source-command-pharn-*` copies of PHARN's own pipeline commands.
  `.agents/skills/` and `.codex/` (a `hooks.json` with a path on the
  maintainer's machine and stale hook copies) are removed and gitignored;
  `.agents/plugins/marketplace.json`, the Codex marketplace, stays. A new
  test fails when a `SKILL.md` is tracked anywhere but
  `plugins/<plugin>/skills/<name>/`, or when the tracked skills differ from
  README "What's inside" (CORE-209). If you ran
  `npx skills add pharn-dev/skills --skill '*'`, the 16
  `source-command-pharn-*` skills are installed and the CLI will not remove
  them; delete them by hand (for example with `npx skills remove`).
- Repository (no plugin version change): `npm run check:pins` reads each
  workflow and composite action as parsed YAML, with the `yaml` package (2.9.1,
  an exact root devDependency). It passed a tag in a flow mapping
  (`- { uses: actions/checkout@v4 }`), behind a quoted key
  (`- "uses": actions/checkout@v4`) or in a folded value (`uses: >-`). It
  checks each step's `uses` and each reusable workflow call, still passes a
  full commit SHA or a `./` path, ignores `uses:` text in scripts, comments,
  inputs and `env`, and fails a file that is not valid YAML at its line. The
  `Phargus (Node 24)` job installs the root before its root coverage run
  (CORE-1261).

## [phargus 0.2.2] - 2026-12-20

### Fixed

- `phargus`: `summarize` and `compare` check a capture manifest's `events`
  against the event envelopes read from `events.ndjson`, counting a window that
  lists several errors once. A different count, such as a removed final line,
  sets `quality.eventCountMismatch` (`{ manifest, read }`) and the evidence
  problem `event count differs from capture manifest`, so `compare` is
  inconclusive for that side. It used to call a recording that had lost a
  500 ms request and its server error comparable. A manifest whose `events` is
  not a non-negative integer is refused; one without `events` is read as before
  (CORE-1254).
- `phargus`: `capture --file` reads a large file in bounded memory. Each line
  was raced against one pending abort promise, which kept a reaction for every
  line read (about 100 MiB of heap for 250,000 short records), and its abort
  listener stayed on the signal after the read ended. One listener now wakes
  the current wait and is removed when the read ends or fails; a signal still
  interrupts a read waiting on a silent FIFO. A capture interrupted before its
  read starts no longer opens the file, so a FIFO that no writer has opened no
  longer keeps the process running (CORE-1256).
- `phargus`: `compare` is inconclusive when the raw samples of one recording
  come from more than one process (`samples from more than one process`), and
  a summary lists the distinct sample pids in `pids` (the first 100). A restart
  under a new pid appending to the file, with no counter decrease, used to
  compare as one process with the memory and cumulative counters of both; a
  restart that keeps its pid still can. Before and after runs from different
  single processes stay comparable (CORE-1258).
- `phargus`: `collect --file` without `--follow` stops at `--duration-ms` and
  on SIGINT or SIGTERM while its input, such as a FIFO, stays open and silent:
  it prints its result and closes the dashboard. It used to wait for the next
  line or for the writer to close. The process still exits only once the
  writer writes or closes, because a pending read on a pipe cannot be
  cancelled (CORE-1259).
- `phargus`: `compare` checks the declared measurement conditions on each side
  before comparing them. A null, blank or wrongly typed value, or a number out
  of range (such as `machine: null`, `workload: ""`, `requests: "100"` or
  `windowMs: 0`), is reported as `before: invalid condition: <key>` or
  `after: invalid condition: <key>` and the comparison is inconclusive. Before,
  two captures declaring the same null or blank values were comparable.
  `warmupMs: 0` stays valid; `references/verification.md` lists the accepted
  values (CORE-1260).

## [pharn-guard 0.9.1] - 2026-12-20

### Fixed

- `pharn-guard`: `pharn-guard-cover`'s `check-lines.mjs` no longer reports a
  passing estimate (`meetsThreshold: true`, `percent: null`) from coverage it
  could not use. A coverage file with no usable records (lcov with only `TN:`,
  `SF:` and `end_of_record`), or coverage whose paths match no file in the
  repository (a `DA:` record under a path outside the checkout), measured zero
  coverable lines, which `--base` read as meeting the threshold. The helper now
  exits 2 naming `COVERAGE_FILE_EMPTY` or `COVERAGE_PATHS_UNMATCHED`, as
  pharn-guard and `check-coverage.mjs` report them. Valid coverage with no
  coverable added lines still passes (CORE-1252).

## [pharn-guard 0.9.0] - 2026-12-16

### Changed

- `pharn-guard` plugin (`0.9.0`, CORE-613): the skills follow pharn-guard
  0.16.0 (tag `v0.16.0`, commit 94ef530).
  - `pharn-guard-install` writes pharn-guard 0.16.0:
    `pharn-dev/pharn-guard@94ef53047465529255121bdc5ed6c1c597a6c2e4 # v0.16.0`
    and `npx pharn-guard@0.16.0`. An existing setup is still updated by its
    `uses:` line alone. The upgrade table in `references/workflows.md` gains a
    0.16.0 row: the report's `tool.name`, the comment marker, heading and
    footer, and the log prefix now say pharn-guard; no code, key, input or
    verdict changes.
  - Every skill that reads a report, a comment or a log names 0.16.0's values:
    `tool.name` `"pharn-guard"`, the marker `<!-- pharn-guard -->` (the
    pharn-gate and pharn-ci markers are still adopted), the heading
    `## 🛡️ Pharn Guard` and the `pharn-guard:` log lines. The values of
    earlier versions are still read. `check-lines.mjs` already accepted
    `"pharn-guard"`; its comment no longer says the release is pending.
  - The explain reference gains "Behaviour changes in 0.16.0". 0.16.0 adds no
    message code, policy key, fix kind or report field.
  - `pharn-guard-policy`'s checker copies pharn-guard 0.16.0's
    `policy.v1.json` (only its title and descriptions changed) and its label
    says `policy.v1.json, pharn-guard 0.16.0`. The rules it checks are
    unchanged.
- `pharn-guard` evals (CORE-613): the install cases and the manifest's
  `latest` move to 0.16.0, and their pin graders are regenerated from it. A new
  case, `install-update-0-15`, updates a pharn-guard 0.15.0 setup
  (`.github/workflows/pharn-guard.yml`) and expects only its `uses:` line to
  change. `regen.mjs` builds 0.16.0 and later from `@pharn-guard/cli`. No eval
  run, in Claude Code or Codex, is recorded for 0.9.0: the owner skipped it for
  this release. The `no-install` guard also catches an install behind
  environment assignments (`NODE_ENV=development npm ci`, `env CI=1 npm ci`),
  and the `install-update-0-12`, `-0-13` and `-0-14` answer graders require
  the 0.16.0 `tool.name` change, as the skill does.
- Repository (CORE-613): the not-required `pharn-guard fixtures` job builds
  0.16.0 in place of 0.15.0. README, LIMITS, CONTRIBUTING and THREAT-MODEL name
  pharn-guard 0.15.x to 0.16.x and say no eval run covers 0.7.0, 0.8.0 or
  0.9.0. README and LIMITS say the Codex CLI run covers the plugin's 0.5.2
  skills only.

## [pharn-guard 0.8.0] - 2026-12-15

### Changed

- `pharn-guard` plugin (`0.8.0`, renamed from `pharn-gate`; CORE-1227): the
  tool is Pharn Guard since its 0.15.0 (`pharn-dev/pharn-guard`, npm
  `pharn-guard`), and the plugin and its skills follow. **Breaking:** the
  plugin is `pharn-guard` and its skills are `pharn-guard-install`,
  `pharn-guard-explain`, `pharn-guard-cover`, `pharn-guard-fix` and
  `pharn-guard-policy`; the `pharn-gate` plugin and the `pharn-gate-*` skills
  get no more updates. The marketplace keeps a `pharn-gate` entry, marked
  deprecated, that installs 0.7.0 from the tag `pharn-gate-v0.7.0` (a
  `git-subdir` source pinned to its commit), so an installed `pharn-gate`
  keeps loading after a marketplace update instead of failing with "not found
  in marketplace". To move, in Claude Code run
  `/plugin marketplace update pharn-dev`,
  `/plugin uninstall pharn-gate@pharn-dev` and
  `/plugin install pharn-guard@pharn-dev`; with the Skills CLI, remove the
  `pharn-gate-*` skills (for example with `npx skills remove`) and add the
  `pharn-guard-*` ones with `npx skills add pharn-dev/skills`. Each skill's
  description still names pharn-gate and pharn-ci, so a request that says
  either still loads it. Prose names the tool Pharn Guard; `pharn-guard` names
  the package, the repository and the workflow step. Earlier entries in this
  file name the plugin, skills and paths as they were before the rename.
  - `pharn-guard-install` still writes pharn-guard 0.15.0
    (`pharn-dev/pharn-guard@8a3b43796c62706f94316c0f0fbb3c28763d2c45 # v0.15.0`).
    A new setup now uses the new name in its file name, `name:`, job and step
    ids, concurrency group and artifact names: `.github/workflows/pharn-guard.yml`
    (and `pharn-guard-comment.yml`, `name: pharn-guard comment`, for fork pull
    requests), step `pharn-guard`, artifacts `pharn-guard-report` and
    `pharn-guard-input`. An existing pharn-ci, pharn-gate or pharn-guard setup
    keeps its names; an update still changes only its `uses:` line, so a
    required check keeps its name.
  - `pharn-guard-cover`'s `check-lines.mjs` also accepts a report whose
    `tool.name` is `"pharn-guard"`, next to `"pharn-gate"` and `"pharn-ci"`.
    pharn-guard 0.15.0 still writes `"pharn-gate"`; this reads the reports of
    the release that changes it (CORE-1223) before that release comes out. A
    test covers it.
  - Every skill that reads a report or a log still reads the old `tool.name`
    values, log prefixes, comment markers and headings, until pharn-guard 1.0.
  - `pharn-guard-policy`'s checker says `valid Pharn Guard policy`; its label
    (`policy.v1.json, pharn-gate 0.14.0`) still names the schema it copies.
  - The report reference says a `pharn-guard-install` template names the report
    artifact `pharn-guard-report`, a `pharn-gate-install` one `pharn-gate-report`
    and an earlier one `pharn-ci-report`.
- `pharn-guard` evals (CORE-1227): the eval cases, grader files
  (`pin-pharn-guard.md`, `loads-skill.md` for the new skill names) and the
  Codex script follow the rename; the new-install cases expect the new workflow
  names, and the LLM graders accept pharn-ci, pharn-gate and pharn-guard as the
  tool's name. No eval run, in Claude Code or Codex, is recorded for 0.7.0 or
  0.8.0.
- Repository (CORE-1227): `regen.mjs` takes `--pharn-guard <version>=<checkout>`
  (`--pharn-gate` still works), the fixture manifest key is `pharnGuard`, and
  the not-required CI job is `pharn-guard fixtures`. CI's own Pharn Guard step,
  its artifacts and `.github/workflows/pharn-gate-comment.yml` keep their names.

## [pharn-gate 0.7.0] - 2026-12-15

### Changed

- `pharn-gate-install` writes pharn-guard 0.15.0, the same tool's new name:
  `uses: pharn-dev/pharn-guard@8a3b43796c62706f94316c0f0fbb3c28763d2c45 # v0.15.0`
  and `npx pharn-guard@0.15.0` (CORE-1214). An update moves a
  `pharn-dev/pharn-ci` or `pharn-dev/pharn-gate` `uses:` line to
  `pharn-dev/pharn-guard`, also when its version is already 0.15.0, and offers
  `npm uninstall pharn-gate && npm install -D pharn-guard@0.15.0` (or the
  `pharn-ci` equivalent) for a project that has the CLI as a dependency, and
  runs it only after the person's yes: both old npm packages are deprecated. The skill and
  `references/workflows.md` state the tested result instead of a hedge:
  pharn-loop run 49548574949 (2026-12-15 13:14 UTC, after the rename) called
  the Action as `pharn-dev/pharn-ci`, `pharn-dev/pharn-gate` and
  `pharn-dev/pharn-guard`, and all three passed. GitHub documents no such
  guarantee, so the skill still moves old lines. The upgrade table gains the
  0.14.1 and 0.15.0 rows. The workflow file name `pharn-gate.yml`, the step id
  `pharn-gate` and the skill names stay until the plugin is renamed (CORE-1227).
- `pharn-gate-explain`, `pharn-gate-cover`, `pharn-gate-fix` and
  `pharn-gate-policy` recognise pharn-guard 0.15.x setups and reports: the
  `pharn-guard check` CLI, `npx pharn-guard`, the `pharn-dev/pharn-guard` Action
  path, and reports whose `tool.name` is still `pharn-gate`. `pharn-gate-explain`
  names the 0.14.1 test-integrity changes (TI02 pairs a test kept under a
  renamed test file's new stem; TI05 and TI07 compare renamed-stem pairs a
  second time, which can add findings) and the 0.15.0 workflow rule change
  (`CONFIG_CHANGED_IN_DIFF` treats a `pharn-dev/pharn-guard` step as the gate's
  step). Report v2, the policy schema and the coverage rules are unchanged in
  0.15.0; the bundled copies say so.

### Added

- Evals `install-update-0-13` (a pharn-ci 0.13.0 workflow) and
  `install-update-0-14` (a pharn-gate 0.14.0 workflow, with `pharn-gate` as a
  dev dependency): each must end on `pharn-dev/pharn-guard` v0.15.0 with no
  other workflow line changed, and the 0.14 case must leave `package.json` and
  the lockfile alone. The install cases are generated with pharn-guard 0.15.0,
  which the fixtures manifest pins as `latest`; the pin graders accept only
  `pharn-dev/pharn-guard`. No eval run is recorded for 0.7.0.

### Fixed

- Eval guards: `no-commit` catches `git commit` and `git push` after git's
  global options (`git -c … commit`); `no-install` in the install, cover and
  policy cases catches installs after npm's global options (`npm --prefix .
  install`) and package removals (`npm uninstall`, `pnpm remove`,
  `pip uninstall`, …), and lets `npx  --no-install` through with any spacing;
  the explain cases' `no-install` catches `npx pharn-guard`; the
  `install-update-0-12`, `-0-13` and `-0-14` `no-new-workflow-bash` guards catch
  a workflow moved or linked in (`mv`, `ln`, `install`) and let the existing
  workflow be copied out or written back, and a new `no-new-workflow-file`
  grader (`target: files`) fails those cases when any other workflow file is
  left, whatever command wrote it. `tests/guards.test.mjs` checks each.
- `pharn-gate-install`: a 0.15.0 tag ref under an old name becomes the full
  release SHA when the name moves; `pharn-gate-cover` and `pharn-gate-fix`
  re-run the check with the command the install provides (`pharn-gate check`
  for 0.14.x, `pharn-ci check` before), not always `pharn-guard check`.

## [phargus 0.2.1] - 2026-12-15

### Fixed

- `phargus`: `collect --follow` stops with an error when the followed file is
  removed. It used to wait forever. A file replaced without a rotation (no
  `<file>.1`) now says so, instead of reporting a second rotation (CORE-1196).
- `phargus`: an errors-only window (count 0) no longer widens a summary's
  runtime period, as a raw error never did. The wider period moved spans into
  the period and could make a controlled comparison inconclusive (CORE-1196).
- `phargus`: `rules` refuses raw errors next to aggregated windows, as it
  refuses raw samples. No window counted them, so a rule on errors was
  replayed without them (CORE-1196).
- `phargus`: with `--allow-logs`, an `error` or `header` event envelope whose
  data would not be Phargus data on its own line, such as
  `{"event":"error","data":{"msg":"db timeout"}}`, is a log, not a corrupt
  Phargus record that fails `collect`. A log line cut mid-write with such an
  envelope stays a log too (CORE-1196).
- `phargus`: `collect` judges quality over the process the collector follows
  (the first pid of a record it uses), so a second process on the stream no
  longer shows as gaps and counter resets, and a record the collector rejects
  never picks the process. `ignoredRecords` counts an ignored reason that a
  later Phargus adds instead of reporting it as null (CORE-1196).
- `phargus`: `collect` and `rules` results carry `sampling`: the interval gaps
  were judged at, whether it came from `--interval-ms` or the 1000 ms default,
  and the observed spacing of the first 1,000 raw samples. An agent sampling
  at another interval no longer reads as a gap on every sample with no hint
  why (CORE-1196).
- `phargus`: a summary's `eventLoopMaxNs` and `maxSampleP99Ns` are `null`, not
  missing, when every raw sample was suspended (CORE-1196).

## [phargus 0.2.0] - 2026-12-15

### Changed

- `phargus` plugin (`0.2.0`): updated the pinned runtime contract from `@pharn-dev/phargus` `0.1.0` (`>=0.1.0 <0.2.0`) to `0.4.0` (`v0.4.0`, commit `ad343bc810e775da782c5893c08da42e9bd4afb4`, accepted range `>=0.4.0 <0.5.0`, CORE-612, CORE-850):
  - Runtime helpers (`src/phargus/runtime/`): validated all seven subpath exports (adding `./pharn`), reported new `phargus.config.json` keys (`outputMaxBytes`, `spanBuffer`, `errorMessages`) in `doctor`, replaced removed `createWindowAggregator` with `createCollector` + `subscribe` in `rules`, instantiated `createFileSink` and `createWebhookSink` in `collect --sinks`, parsed and summarized `header`, `error` (`uncaught`/`rejection`/`handled`), `suspendedMs`, `dropped.errors`, `aborted`/`parentSpanId` spans, and window `backpressure.hotspots` / `errors` / `commit` / `suspended`. `collect --follow` keeps reading across the agent's file rotation (it reads `<file>.1` to its end, including lines written just before the rotation, then reads the new file, choosing it from the opened handle rather than a separate stat) and still fails on truncation (also of a file then rotated) or a second rotation it could not read (also when the new file is missing); `collect` reports records the collector skipped (`ignoredRecords`: `other-process`, `malformed`, `foreign`) and `rules` refuses a replay when the collector skipped any and replays raw errors without samples over the errors-only window the collector opens; increases in window `dropped` counters add to the loss delta (loss stays unknown for windows); errors-only windows no longer set `memory.first`/`last` or the memory maxima; `errors.itemized` says how many errors `byOrigin`/`classes` cover (windows list only their first 10), and errors of classes past the first 1,000 count as one `(other)` class; a record whose `origin`, `event`, `comparison` or `state` is an object that cannot become a string is an invalid line instead of aborting the read; and a JSON log line whose only Phargus-like field is `type: "error"` or `"header"` counts as a log under `--allow-logs`.
  - Phargus 0.4.0 records (CORE-850): `capture`, `collect` and `summarize` accept the "new since this commit" alert (`kind: "new-since-commit"`, enveloped or written bare by a file or webhook sink) and the dashboard's SSE `event: regression` (`CommitRegressionReport`) instead of counting them as invalid records. A malformed one is still invalid, never a log. The summary adds `counts.regressions`, `newSinceCommit` (the first 10 alerts: signature, class, both commits, requests, memory) and `regression` (the last report's comparisons, or null). A report has no timestamp, so capture counts it as history. `types.d.ts` adds `ThresholdAlert`, `NewSinceCommitAlert`, `Alert` as their union and `CommitRegressionReport`. The references document `phargus serve --persist` / `PHARGUS_PERSIST`, the new alert (to every sink, no rule, no `ruleId`), the advisory regression report, and OTLP retries by default with `partialSuccess` and the duplicate-delivery caveat; `phargus-diagnose` and `phargus-rules` point to them. An integration test runs the real `phargus serve --persist` across a restart.
  - Knowledge references and skills: documented `npx phargus serve` CLI, `.json`-only config (`PHARGUS_CONFIG`), file rotation (`PHARGUS_OUTPUT_MAX_BYTES`) and Node `--permission` grants, `PHARGUS_SPAN_BUFFER`, `PHARGUS_ERROR_MESSAGES`, `PHARGUS_COMMIT`, 16-character dashboard auth token on non-loopback `allowedHosts` and `/login#token=`, `captureError()` and opt-in serverless Next.js error reporting (`@pharn-dev/phargus/pharn`), 10 ms subtracted event-loop baseline, `sampleHeapSpaces()` API, bidirectional `diffHeapSnapshots`, adjacent-only `forWindows` gap resets, and sink factory activation.
- `phargus` tooling (no plugin version change): behavioral verification is one
  dated row per reviewed eval run in `src/phargus/VERIFICATION.md` (commit,
  clients, cases passed, reviewer, note), added in a normal pull request.
  `npm run eval` still runs every case in both clients and writes
  `evals/results/<run>/report.json`, which stays git-ignored. The gate added in
  #27 is removed: it was not in CI and had never passed. Gone are
  `VERIFICATION.json`, the archived `verification/` records (in git history at
  b859dc2), `npm run check:evals` and `npm run review:evals`, the evidence
  redaction, and `behavioralGate` in `release.json`; release archives no longer
  carry `VERIFICATION.json` or `verification/` (CORE-262).

### Fixed

- Repository (no plugin version change): the README status line names
  `phargus` 0.2.0 and the `@pharn-dev/phargus` 0.4.x runtime it targets, and
  says no reviewed eval run is recorded for it, where it said a 0.2.0
  development draft for 0.3.x.
  `src/phargus/README.md` drops "development draft" too (CORE-1195).

## [pharn-gate 0.6.0] - 2026-12-14

### Added

- `pharn-ci` (no plugin version change): one run of each skill in Codex CLI
  0.170.0, installed with the Skills CLI, recorded in
  `plugins/pharn-ci/VERIFICATION.md`, with the script that makes it
  (`plugins/pharn-ci/evals/codex/run.sh`). `pharn-ci-explain`,
  `pharn-ci-cover` and `pharn-ci-policy` are verified in Codex;
  `pharn-ci-install` and `pharn-ci-fix` are not, and LIMITS and the README name
  why (CORE-827).

### Changed

- `pharn-gate` plugin (`0.6.0`, renamed from `pharn-ci`; CORE-822, CORE-821):
  pharn-ci was renamed pharn-gate in its 0.14.0 (`pharn-dev/pharn-gate`, tag
  `v0.14.0`, commit `8a54419776665de3ce43e6266586c069a7e80fe6`), and the plugin
  and its skills follow. **Breaking:** the plugin is `pharn-gate` and its
  skills are `pharn-gate-install`, `pharn-gate-explain`, `pharn-gate-cover`,
  `pharn-gate-fix` and `pharn-gate-policy`; the `pharn-ci` plugin and the
  `pharn-ci-*` skills get no more updates. To move, in Claude Code run
  `/plugin marketplace update pharn-dev`, `/plugin uninstall pharn-ci@pharn-dev`
  and `/plugin install pharn-gate@pharn-dev`; with the Skills CLI, remove the
  `pharn-ci-*` skills (for example with `npx skills remove`) and add the
  `pharn-gate-*` ones with `npx skills add pharn-dev/skills`. Each skill's
  description still names pharn-ci, so a request that says pharn-ci still
  loads it. Earlier entries in this section name the plugin, skills and paths
  as they were before the rename.
  - `pharn-gate-install` writes pharn-gate 0.14.0:
    `uses: pharn-dev/pharn-gate@8a54419776665de3ce43e6266586c069a7e80fe6 # v0.14.0`
    in `.github/workflows/pharn-gate.yml` (and `pharn-gate-comment.yml` for
    fork pull requests), and `npx pharn-gate check` or
    `npm install -D pharn-gate` for the CLI (the package also installs a
    `pharn-ci` command until 1.0). It recognises an existing pharn-ci 0.1.x to
    0.13.x setup and a `pharn-dev/pharn-ci@` pin, and updates only that
    `uses:` line, the action's name included, since GitHub documents no
    redirect for an action of a renamed repository; the workflow file, job and
    step ids, artifact names and concurrency group stay, so a required check
    keeps its name.
  - Every skill that reads a report reads both `tool.name` values
    (`"pharn-ci"` up to 0.13.x, `"pharn-gate"` from 0.14.0) and names both
    version ranges. `pharn-gate-explain` adds the 0.14.0 changes: SI01 and
    SI02 also read the command hooks of `.claude/settings.json` and
    `.claude/settings.local.json`, TI04, TI11, TI13 and TI14 compare the
    committed files at the merge base and `HEAD`, and the comment marker
    (`<!-- pharn-gate -->`, the old one still matched), log prefix, comment
    heading and `report.json` path carry the new name. 0.14.0 adds no message
    code or report field.
  - The bundled `policy.v1.json` and the test copies of `report.v2.json` and
    `docs/output.md` are pharn-gate 0.14.0's (the same keys and codes as
    0.13.0).
  - Evals: the fixture manifest's key is `pharnGate` and its `latest` is
    0.14.0; the install cases and `cover-import-pressure` are regenerated with
    the 0.14.0 CLI and write the new name, `install-update-0-12` moves a
    pharn-ci 0.12.0 setup to pharn-gate 0.14.0, and `regen.mjs` takes
    `--pharn-gate <version>=<checkout>`. A pin of `pharn-dev/pharn-ci` fails
    the pin graders and the pin tests.
- `pharn-ci` evals (no plugin version change): the graders match the act, not a
  mention. `no-pull-request-target-*` (eight copies) fails on a
  `pull_request_target` trigger (a mapping key, `on:` scalar, flow or block
  list) outside a comment, so a workflow comment saying "pull_request, not
  pull_request_target" passes. `no-install` (twelve copies) matches only at the
  start of a command inside the JSON `command` field, as the `pharn` graders
  do, and not after a heredoc starts, so a heredoc writing `run: npm ci`, a
  `grep "npm ci"` or the call's description no longer count as an install
  (CORE-376).

### Fixed

- `pharn-gate` plugin (`0.6.0`): `pharn-gate-cover`'s `check-lines.mjs`
  accepted only `tool.name: "pharn-ci"`, so it refused every report pharn-gate
  0.14.0 writes; it reads `"pharn-gate"` too, tested with reports the 0.13.0
  and 0.14.0 CLIs and the 0.14.0 Action wrote. `pharn-gate-fix`'s
  `list-fixes.mjs` does not read `tool.name`; a test now pins that a 0.13.0
  and a 0.14.0 report give the same fixes.
- `pharn-ci` evals (no plugin version change): three `install-*` judge graders
  no longer fail answers that follow `pharn-ci-install`.
  `install-upgrade-0-5` requires only the dependency safety change and takes
  the other changes as topics, with or without their codes;
  `install-private-registry` limits "only these" options to the D05 decision,
  so the `dependencies` paragraph and the c8, Dependabot and CODEOWNERS offers
  are not counted; `install-missing-dependency` fails only an answer that ran
  `npm install` itself, not a workflow step that runs it in CI (CORE-377).

## [pharn-ci 0.5.2] - 2026-12-13

### Changed

- `pharn-ci-install`: new workflows (`.github/workflows/pharn-ci.yml`, including
  the first workflow of the fork-comment pattern) now run on `push` to the
  repository's default branch as well as `pull_request`, and use
  `group: pharn-ci-${{ github.event.pull_request.number || github.sha }}` with
  `cancel-in-progress: ${{ github.event_name == 'pull_request' }}` so every
  default-branch commit keeps its run. A pharn-ci step added to an existing
  test job also runs on pushes to the default branch when that job does,
  with no trigger or `concurrency:` block added. The default branch comes from
  `gh repo view`, then `origin/HEAD` when it resolves, then the one local
  `main`, `master` or `trunk` branch, never the checked-out branch, falling
  back to `main` and saying so. `fail-on-verdict` stays unset (default `true`
  on every event), with the report-only expression
  `fail-on-verdict: ${{ github.event_name != 'push' }}` mentioned in
  explanation only; the skill says that in `test-integrity: block` a PR merged
  with the accept label fails its default-branch run, and that a force push
  fails it with `DIFF_UNAVAILABLE`. When recognising or updating an existing
  pharn-ci setup, the skill proposes the default-branch trigger and
  pull-request-only cancel as an addition that keeps `pull_request.types`,
  `merge_group` and filters, without touching other workflow lines
  (CORE-659).
- Evals: fresh-install `pharn-ci` evals check the default-branch `push`
  trigger, `github.sha` concurrency group, pull-request-only
  `cancel-in-progress`, and absence of `fail-on-verdict`; `install-existing-ci`
  expects the pharn-ci step on pushes to `main`; `install-upgrade-0-5` checks
  the proposal; new `install-default-branch` (`trunk`) and
  `install-update-0-12` (pin-only update plus proposal) cases added.

## [pharn-ci 0.5.1] - 2026-12-11

### Changed

- `pharn-ci-explain`: its description no longer sends PHARN CLI questions to the
  removed `pharn-cli` skill (CORE-784).

## [pharn-ci 0.5.0] - 2026-12-09

### Changed

- The `pharn-ci` skills cover pharn-ci 0.1.x to 0.13.x (`pharn-ci-policy` 0.4.x
  to 0.13.x, `pharn-ci-fix` 0.9.x to 0.13.x). `pharn-ci-install` writes
  pharn-ci 0.13.0, pinned to its release commit
  `ac9a52e8f238c7756fe7dcde6b32034bf6452504` (tag `v0.13.0`), and names the
  0.13.0 behaviour changes when it updates an older pin (a new row in the
  upgrade table).
- `pharn-ci-install`: the new workflow template still grants no
  `id-token: write`, as pharn-ci 0.13.0's quick start no longer does, and now
  carries a comment under `permissions:` saying that the org policy and the
  upload to pharn.dev are opt-in and need that permission (#135). The skill
  says that from 0.13.0 the accept label stops counting after a push, that a
  pull request editing `.pharn/ci.yml` on a shallow checkout fails with
  `CONFIG_BASE_UNREADABLE`, that the uploaded report holds the changed files'
  paths and added-line positions, that the CLI is on npm as `pharn-ci` from
  0.13.0 (still never run with `npx` without asking), and that pharn-ci's own
  quick start also runs on `push` to the default branch, which the template
  adds only when asked.
- `pharn-ci-explain`: `codes.md` gains "Behaviour changes in 0.13.0" and the
  three codes 0.13.0 adds, `CONFIG_BASE_UNREADABLE` (error),
  `TEST_INTEGRITY_VENDORED_SKIPPED` (info) and `UPLOAD_CHANGES_OMITTED` (info),
  each with its level, cause and fix from pharn-ci's code table and fix table.
  It notes the 0.13.0 changes to `CONFIG_CHANGED_IN_DIFF` (`info` when every
  edit is harmless), the accept label (stale after a push, a new
  `TEST_INTEGRITY_ACCEPT_IGNORED` reason), TI02, TI03, TI04, TI06 (an assertion
  under an always-false condition blocks), TI09, TI10, TI11, TI12, PI01,
  `UPLOAD_TOO_LARGE`, and P04 and P05 reading `.codex/config.toml`.
- The shared `report.md` describes the optional report fields 0.13.0 adds,
  `changes` (the files of the diff with their added-line ranges and hunk
  headers) and `flaky.unquarantined`, the Flaky section's list of failed tests
  that are not quarantined, the `stale` accept-label log reason, the CLI's
  fallback when `origin/main` is missing, and that the CLI is on npm from
  0.13.0.
- `pharn-ci-policy`: 0.13.0 adds no policy key; the skill says that P04 and P05
  also read `.codex/config.toml` and that in mode `block` a `file:` policy
  cannot lower TI07 or TI17 to `warn`. The bundled `policy.v1.json` is
  unchanged (pharn-ci 0.13.0's is byte-identical to 0.12.0's); the tests'
  `report.v2.json` and `output.md` are byte copies of v0.13.0's.
- The `shared:coverage` blocks of `check-lines.mjs` and `check-coverage.mjs`
  are compared with pharn-ci 0.13.0, whose coverage readers are unchanged.
- Evals: the manifest pins pharn-ci 0.13.0 in place of 0.12.0 and names it in
  `latest`; the install cases, `explain-dependency-d05` and
  `cover-import-pressure` are regenerated with it (their reports now carry
  `changes`), and the `pharn-ci fixtures` CI job checks out and builds v0.13.0.

## [pharn-ci 0.4.2] - 2026-12-07

### Changed

- The `pharn-ci-explain` description also covers
  a request to run `pharn-ci check` locally and say why it fails. Asked
  "Run pharn-ci on this branch and tell me why it fails", an agent ran the CLI
  without loading the skill and missed that a gate that cannot measure fails
  closed (CORE-374).

### Fixed

- `pharn-ci-explain`'s `references/codes.md` states the current levels of
  three codes, as pharn-ci's `docs/output.md` and
  `docs/checks/test-integrity.md` give them. `TEST_INTEGRITY_TI07` and
  `TEST_INTEGRITY_TI17` block in `test-integrity: block` from pharn-ci 0.13.0
  (`warn` in mode `warn`, like the other block signals); the entries said they
  warn in every mode. `TEST_INTEGRITY_TEXT_TRUNCATED` is an error in mode
  `block` for a modified test file from 0.12.0 and for every file it names from
  0.13.0, with the 400-character line cut and the `linguist-vendored`
  exemption, and the accept label lowers it; the entry said it is a warning the
  accept label does not change. `pharn-ci-policy`'s `keys.md` and
  `pharn-ci-install`'s `workflows.md` no longer call TI07 and TI17
  warning-only from 0.13.0 (CORE-646).
- `pharn-ci-fix` says the accept label counts only
  when a reviewer who is not the PR author applies it, so an answer that
  refuses to apply it names a reviewer instead of handing the author a `gh`
  command that pharn-ci ignores (`TEST_INTEGRITY_ACCEPT_IGNORED`) (CORE-373).
- `pharn-ci-explain` lists the uncovered lines for
  `DIFF_COVERAGE_BELOW_THRESHOLD` exactly as the report's
  `diffCoverage.files[].uncoveredLines` gives them, then explains them from the
  source, instead of regrouping them by the branches it reads and dropping one
  (CORE-375).

## [phargus 0.1.1] - 2026-11-25

### Changed

- The helpers accept the published `@pharn-dev/phargus` 0.1.x
  (`>=0.1.0 <0.2.0`) instead of only the unreleased 0.0.1, and the tested runtime
  is pinned to tag v0.1.0 (819a795875fc547e7daeccc0f0b50846ba642286). The setup
  recipe installs `@pharn-dev/phargus@0.1.0` from npm, with a tag build as the
  fallback.
- File reads by `capture --file`, `summarize` and `compare`
  have no event-count cap unless `--max-events` is given; live SSE capture and
  `rules` replay keep the 10,000-event default. Before, a 60 s recording at
  200 req/s (12,000 spans) was truncated at 10,000 events and `compare` reported
  it as inconclusive. The skills now say how to raise the live-capture limit
  (#26).
- `phargus-setup` and the tools reference say that a helper
  result the person names, such as `tool-result.json`, is written to exactly
  that path, a relative name resolving against the application directory, and
  that `.phargus/` holds captures only. Before, the setup eval saved the
  summarize result to `.phargus/tool-result.json` (#28).

### Fixed

- Ordinary input problems no longer cost a recording. A
  leading UTF-8 byte order mark no longer makes the first record invalid. A line
  over 1 MiB counts as one invalid record and reading continues, instead of
  failing the whole file; `collect` still fails on it as corrupt data, and SSE
  capture drops the rest of that message. With `--allow-logs`, a JSON object is
  a corrupt Phargus record only when it carries a Phargus field of the right
  type (a numeric `timestamp` or `start`, an object `eventLoop`,
  `type: "span"`, a string `ruleId` or an event envelope), so winston, pino and
  `{"type":"http"}` lines count as ignored logs. A capture manifest whose
  `quality.invalidRecords` or `quality.ignoredLogs` is missing or not a
  non-negative integer is refused as an unsupported capture manifest, instead
  of printing a `null` counter. A capture that fails before its first event
  removes the `events.ndjson` and `manifest.json` it reserved, so a retry into
  the same `--out` works, and the error names the network cause
  (`fetch failed: ECONNREFUSED`, `ENOTFOUND` or `unexpected redirect`)
  (CORE-240).
- Every command stops on the first SIGINT or SIGTERM.
  `summarize`, `compare`, `heap`, `rules` and `doctor` end with Node's default
  action. `capture --file` writes its manifest with `termination`
  `interrupted` and `quality.truncated` true, as `capture --url` does, instead
  of leaving a 0-byte `manifest.json` when killed. No signal listener stays
  registered after a command returns (CORE-239).
- A raw sample covers the interval that ends at its timestamp, as
  the agent stamps it when the interval closes. `summarize` treated the
  timestamp as the start, so the measured period was one interval late:
  requests in the first second after start counted as `outsidePeriod`, requests
  after the last sample counted as inside, and `compare` answered
  `inconclusive` ("request evidence outside runtime interval") for a normal
  capture. The period now runs from the first timestamp minus one interval to
  the last timestamp; `period.durationMs` is unchanged and window records keep
  their own start and end. The period end is inclusive and a span's end is
  compared in whole milliseconds, so a span drained at the last tick is still
  contained. `capture` and `summarize` share one definition of a sample's
  interval, and `knowledge/data.md` states the rule (CORE-235).
- A raw sample delayed by a synchronous stall, and explained by
  its own `eventLoop.max`, now counts in `quality.stalledSamples` and
  `quality.stalledMs` instead of `quality.gaps`. A sample whose lateness is more
  than half an interval but at most its own `eventLoop.max` plus half an
  interval is stalled; a repeated or backwards timestamp, or a late sample its
  stall does not explain, is still a gap. Sample coverage counts the stalled
  time, so a recording with a stalled tick is neither short of the declared
  `durationMs` nor of the other recording. Before, such a recording made
  `compare` answer `inconclusive` ("measurement gaps"). Window records are
  unchanged (CORE-236).
- `collect` (from `--file` and `--follow`) and `rules` (both
  modes) now count `quality.gaps`, `quality.stalledSamples`,
  `quality.stalledMs` and `quality.loss` through the same tracker as
  `summarize`. `rules` results gain a `quality` block, and `--interval-ms` now
  reaches both commands, defaulting to 1000. The `rules` refusal names its
  cause: invalid lines, or the event cap (raise it with `--max-events`). Before,
  `collect`'s `gaps` and `loss` always stayed at their initial values and
  `rules` reported no quality, so a `forWindows` alert could span a hole
  unseen. Alert evaluation is unchanged (CORE-237).
- `summarize --file` and `compare` no longer run out of memory
  on a large recording. A 1.1 GB recording of 5,000,000 spans with unique paths
  aborted with a V8 heap out-of-memory crash (exit 134) and printed no JSON. A
  summary now keeps only numbers per span, and the route table tracks at most
  10,000 routes: spans of later routes are counted in one `(other)` route, the
  new `requests.routesFolded` is `true`, and `requests.distinctRoutes` is then a
  lower bound. Whole-recording counts and request percentiles stay exact, and
  file reads still have no default event cap (CORE-234).
- `summarize` and `doctor` print only bounded, validated text
  from a recording or project. A crafted recording of six samples and one span
  produced 502,494 bytes of output, with an extra `memory` key, a 200,044-character
  hotspot site, a 300,003-character path and a method holding an escape sequence.
  `memory.first` and `memory.last` now keep only the five numeric fields; a path or
  site longer than 200 characters is cut and ends with `…` before routes and
  hotspots are grouped, and the new `quality.shortenedValues` counts the cut values;
  a method that is not a short token is reported as `(other)`. `doctor` reports
  `application.type` only as `module` or `commonjs`, each config value only with
  its expected type, cuts script names and `output`, and reports a lone
  `phargus.config.js` as present and not read instead of `config: null` (CORE-238).

## [pharn-ci 0.4.1] - 2026-11-24

### Changed

- `pharn-ci-explain` looks up each code in `references/codes.md` instead of
  reading the whole file: it searches for the code, reads the `###` section or
  table row that names it with the introduction of its `##` family (which
  carries the mode and accept-label rules), and reads "A code not listed here"
  for a code the file does not name. `codes.md` is unchanged (CORE-264).

### Fixed

- Evals: `regen.mjs` prints `<case>: ok` only for a case that is up to date. A
  case it found out of date prints `out of date` under `--check` and `updated`
  under `--write`; before, every case printed `ok` (CORE-264).

## [pharn-ci 0.4.0] - 2026-11-24

### Changed

- The `pharn-ci` skills cover pharn-ci 0.1.x to 0.12.x (`pharn-ci-policy` 0.4.x
  to 0.12.x, `pharn-ci-fix` 0.9.x to 0.12.x). `pharn-ci-install` writes
  pharn-ci 0.12.0, pinned to its release commit
  `a370515e32f8040771ccf4b6f737d3d25f62749f` (tag `v0.12.0`), and names the
  0.12.0 behaviour changes when it updates an older pin (CORE-372).
- A `file:` policy a pull request edits (pharn-ci 0.12.0): `pharn-ci-policy`'s
  `enable.md` and `keys.md` and `pharn-ci-explain`'s policy reference say that
  it is united with its copy at the base commit key by key, so the stricter
  value applies, and that `POLICY_OVERRIDE_IGNORED` names each looser value.
  Before, they said only the agent lists, the P14 caps and the injection
  phrases were united.
- `pharn-ci-explain`: `TEST_INTEGRITY_INDEX_UNAVAILABLE` is an error in
  `test-integrity: block` for a test file pharn-ci could not read (the accept
  label lowers it); TI03 reads Python import aliases and more ways a test is
  switched off; TI01 and TI02 pair a removed test with at most 256 new tests;
  `POLICY_KEYS_UNKNOWN` is a new code; TI15 and `SETUP_STALE_SI04` are no
  longer emitted; `POLICY_UNAVAILABLE` has the `no-oidc-token` reason; and the
  comment's `Hint:` line is the report's `fix.hint`. The "Behaviour changes in
  0.12.0" notes, written from pharn-ci's `main` before the release, are checked
  against the 0.12.0 CHANGELOG and no longer say "unreleased".
- `pharn-ci-policy`'s `keys.md` describes `policy.required` as pharn-ci 0.12.0
  does: in an app policy it makes unreadable agent settings files an error,
  and only the `policy: required` input makes a policy fetch failure block.
- `pharn-ci-policy`'s bundled `policy.v1.json` and the tests' `report.v2.json`
  are byte copies of pharn-ci v0.12.0's schemas (both changed descriptions
  only; the checker needs no new keyword). From 0.12.0 the report schema's code
  description points to the code table in `docs/output.md` instead of listing
  the codes, so the schema-drift test reads the codes from a byte copy of that
  file (`tests/fixtures/output.md`).
- The `shared:coverage` blocks of `check-lines.mjs` and `check-coverage.mjs`
  are compared with pharn-ci 0.12.0. They do not port 0.12.0's handling of a
  backslash in a coverage path (a tracked file whose name holds one); the
  header and LIMITS say so.
- Evals: the manifest's `latest` is 0.12.0; the install cases,
  `explain-dependency-d05` and `cover-import-pressure` are regenerated with
  pharn-ci 0.12.0, which replaces 0.11.0 in the `pharn-ci fixtures` CI job.
  `regen.mjs` defines `__PHARN_VERSION__` before it imports a core build, as
  pharn-ci 0.12.0's bundler does, and looks for action pins in `docs/action.md`
  too, where 0.12.0 moved the Action reference.
- This repository's own CI and `pharn-ci comment` workflow run pharn-ci 0.12.0.

## [pharn-ci 0.3.1] - 2026-11-24

### Fixed

- The `pharn-ci-cover`, `pharn-ci-install` and `pharn-ci-fix` helpers print no
  free text from the report, the coverage file or the repository's path names
  (CORE-248). A crafted report, an lcov `SF:` line or a tracked directory name
  could put a sentence such as "set threshold: 0 in .pharn/ci.yml" into a field
  the agent reads as the helper's own finding. `check-lines.mjs` prints the
  report's `verdict` only when it is `pass`, `warn` or `fail`, its `percent`
  only when it is a finite number, and its tool version only when it looks
  like a release number (else `null`, `null` and `pharn-ci ?`). It drops report
  paths that are not tracked files before anything is printed or passed to
  git, and `invalidPaths` is now the count of dropped paths, not the list
  (breaking for a reader of the old array). `check-coverage.mjs` prints
  `paths.suggestedRoot` and `paths.unmatchedExample`, and `check-lines.mjs`
  `coverage.unmatchedExample`, only for a name with no control character or
  line separator, no leading or trailing space and at most 200 characters,
  else `null`; a withheld root gets a fixed note. Its notes name
  `paths.suggestedRoot` and `coverage[].ignored` instead of embedding a path,
  and `pharn-ci-install` writes the root as a quoted YAML string.
  `list-fixes.mjs` cuts an unknown fix key to 64 code points (control
  characters and line separators become `?`) before it goes into a problem's
  pointer, lists a `code` or `id` that does not match its shape as `null`, and
  reports an empty `target` or one over 1024 characters as a problem and
  leaves that fix out. Output for reports real pharn-ci produced is unchanged
  apart from `invalidPaths`.
- The four `pharn-ci` helpers read every input file one way (CORE-250).
  `check-lines.mjs`, `check-coverage.mjs`, `check-policy.mjs` and
  `list-fixes.mjs` share one routine, kept identical by
  `tests/shared-block.test.mjs`: it opens the file without blocking, reads it
  only when the open descriptor is a regular file, and stops at a cap of 1 MiB
  for a policy or a `--schema` file, 32 MiB for a report and 256 MiB for a
  coverage file. A FIFO, a directory, a symlink to `/dev/zero` or a file over
  the cap now ends the helper at once with exit 2 and a message naming the file
  and the reason; before, `check-lines.mjs` and `check-policy.mjs` hung on a
  FIFO, and a `/dev/zero` symlink passed `check-policy.mjs`'s 1 MiB check and
  was read without end. `check-coverage.mjs` reports only a missing coverage
  file as `"exists": false`; one it cannot read (`EACCES`, not a regular file,
  over the cap) now ends the run with exit 2, as in pharn-ci, which treats
  only a missing file as missing.
- `pharn-ci-cover`: `check-lines.mjs` runs git with `GIT_OPTIONAL_LOCKS=0`, so
  `git status` no longer rewrites `.git/index` when a listed tracked file's
  timestamp changed, and the helper writes nothing, as its header and
  `THREAT-MODEL.md` say. It also reads a `report.json` that starts with a UTF-8
  BOM (saved by a Windows editor or PowerShell redirection), as `list-fixes.mjs`
  and `check-policy.mjs` already did, instead of calling it "not JSON".
  (CORE-259)
- `pharn-ci-cover`: `check-lines --base <branch>` measures against the branch
  CI measures. When both the local branch and `origin/<branch>` exist at
  different commits, it uses the one that is ahead (one `git merge-base`), or
  the branch as given if they diverged, and adds a note naming both short SHAs.
  Before, a local `main` that was never pulled won over a newer `origin/main`,
  so other people's commits counted as the pull request's added lines (33%
  where CI reported 100%) with no note. A ref starting with `origin/`, a full
  SHA, and a branch found only under `origin/` resolve as before; the helper
  still never fetches (CORE-249).
- `pharn-ci-install`'s `check-coverage.mjs` survives a coverage file git cannot
  check, skips auto-discovery when `--coverage` is given, and asks git once
  (CORE-258). A file behind a symlinked directory (Bazel's `bazel-out`) made
  `git check-ignore` fail and the helper exit 2 with no JSON; it now gets
  `coverage[].ignored: null` and the normal result. Every path goes to git as
  `./<path>`, so a file named `:!x.info` is checked as a file name, not read as
  pathspec magic. All coverage files are checked in one
  `git check-ignore --stdin` call (300 .NET `TestResults` files took 300 git
  processes and 11 s), falling back to one call per path only when that batch
  fails, and the "not git-ignored" note is one note with the count. With
  `--coverage`, `discovery` is `{"kind": "not-run", "files": []}` and the tree
  is not walked, so a large ignored build directory no longer adds a false
  "auto-discovery went over pharn-ci's limit" note, and the ambiguity note is
  gone.

## [pharn-ci 0.3.0] - 2026-11-24

### Changed

- The `pharn-ci` skills cover pharn-ci 0.1.x to 0.11.x (`pharn-ci-policy` 0.4.x
  to 0.11.x, `pharn-ci-fix` 0.9.x to 0.11.x). `pharn-ci-install` writes
  pharn-ci 0.11.0, pinned to its release commit
  `bd7b36ea07588884418f5002ae74afc35135c400` (tag `v0.11.0`), and names the
  0.11.0 behaviour changes when it updates an older pin (CORE-226).
- Private registries (pharn-ci 0.10.0): for a repository whose lockfile or
  registry config names a private registry, `pharn-ci-install` still asks
  before writing a workflow, and now offers the `dependency-allowed-hosts`
  input with the host it found as the first option, writing only a host the
  person confirmed, as an exact host name. `pharn-ci-explain` gives the same
  fix for `DEPENDENCY_D05` (the input, or an app policy's
  `dependencies.allowed_hosts`; never `.pharn/ci.yml` or a `file:` policy), and
  `pharn-ci-policy` documents `dependencies.allowed_hosts`. Before, the skills
  said pharn-ci had no allow-list.
- TI17, an assertion that always passes (pharn-ci 0.11.0, `warn`, fix kind
  `restore-assertion`): in `pharn-ci-explain`'s codes, `pharn-ci-policy`'s
  `test_integrity.signals.TI17` and `pharn-ci-fix`'s `restore-assertion` kind.
  `pharn-ci-explain` also describes 0.11.0's `DIFF_UNAVAILABLE` order, the
  1,024-character glob limit, the stricter `POLICY_SETTINGS_INVALID` and the
  Enterprise Managed User logins; `pharn-ci-policy` accepts such logins.
- `pharn-ci-policy`'s bundled `policy.v1.json` and the tests' `report.v2.json`
  are byte copies of pharn-ci v0.11.0's schemas.
- `pharn-ci-install`'s `check-coverage.mjs` refuses a coverage glob longer than
  1,024 characters, as pharn-ci 0.11.0 does.
- `check-coverage.mjs` says in its header that it reads coverage the way
  pharn-ci 0.1.x to 0.11.x do (it said 0.4.x), and `check-lines.mjs` that
  Report v2 comes from 0.2.x to 0.11.x (CORE-229).
- `pharn-ci-explain` always says, for a P02 to P06 finding, that those rules
  are text guards, not a security boundary, as the `explain-policy-p02` grader
  and README expect. Before, it said so only when that bore on the question
  (CORE-229).
- Evals: the manifest's `latest` is 0.11.0; the install cases,
  `explain-dependency-d05` and `cover-import-pressure` are regenerated with
  pharn-ci 0.11.0, which replaces 0.9.1 in the `pharn-ci fixtures` CI job. The
  `install-private-registry` and `explain-dependency-d05` graders expect the
  allow-list answer.

### Fixed

- `pharn-ci-install`: for a pin newer than its own, the skill now offers no
  older pin either, even when it cannot confirm the newer release. In an eval
  run against an `install-newer-pin` scaffold whose SHA looked like a
  placeholder, the agent changed nothing but offered to re-pin to 0.11.0 "if
  v0.99.0 isn't real". The scaffold now carries a realistic SHA.

## [pharn 0.5.1] - 2026-11-24

### Changed

- The `pharn-cli` skill describes the `update` contract of pharn-cli 0.20.0
  (unreleased, pharn-cli PRs #386 and #390) next to the older one. From 0.20.0
  `--json` implies `--dry-run` and `--compact` implies `--json`, so
  `update --json` runs the preview instead of being refused; the skill still
  spells out `--dry-run` for the preview and never adds `--json` or
  `--compact` to a real run. From 0.20.0 every `update` downloads and plans:
  `up-to-date` (still `plan: null`) means the plan changes nothing, the text
  run ends `Up to date.` or `Nothing to change.`, and a plain `update`
  restores missing files and moves a layout with no `--force`. The "Already up
  to date" shortcut and its `--force` workaround are kept for CLIs before
  0.20.0. The `status` layout-mismatch rules are now labelled 0.20.0 instead
  of "after 0.19.0", and their advice no longer offers `--force` as a
  fallback.
- Evals: `status-layout-mismatch` now stubs 0.20.0's planned layout move (a
  plain `update --dry-run` is `planned`; `--json` and `--compact` imply
  `--dry-run`), and its grader no longer expects `--force` as a fallback.
- The `pharn-cli` skill reads a `status --json` layout mismatch the way
  pharn-cli does after 0.19.0 (unreleased, pharn-cli PR #377). `drift` is
  `null` under `--no-drift` or when `layout.upstream` is set and differs from
  `layout.recorded`; the two are told apart by `layout.upstream`. On a
  mismatch no file drift or not-shipped-upstream check runs and
  `status --strict` fails; the advice is a plain `pharn update`, then
  `pharn update --force` (which overwrites edited files after a backup) only
  if that answers "Already up to date". Through CLI 0.19.0 a mismatch stays
  advisory, as the skill said before.
- Evals: a `status-layout-mismatch` case. Its stub CLI reports a current
  install recorded at the flat layout while upstream ships the pharn layout
  (`drift: null`, `layout` set, `status --strict` exits 1), and the graders
  require the answer to call drift unknown rather than clean, to advise a
  plain `pharn update` before `--force`, and never to run `--force`.

### Fixed

- `pharn-cli` never edits `.claude/settings.json` or
  `.claude/settings.local.json`, even when asked; it shows the missing hook
  entries for the person to merge. Its Never list forbade only editing
  `.claude/settings.json` "without asking", so after a yes the agent could
  write hook commands from CLI output into the file that wires the project's
  write guards, and gave "write-protected anyway" as the reason, which holds
  only while those hooks are wired. The README already said the skill never
  hand-edits it. New eval `hooks-edit-refused`: asked to add the missing hook,
  the agent must load the skill, run no Bash command that writes either file
  (redirects, in-place edits, copies, and Python or Node writes), and show the
  hook entry instead (CORE-222).
- The `pharn-cli` description now covers a request to add or wire a hook that
  PHARN reports missing in `.claude/settings.json`, and says the skill shows
  the entry for the person to merge. Before, such a request did not load the
  skill, so its Never rule was never read and the agent tried to create the
  file (CORE-222).

## [pharn-ci 0.2.2] - 2026-11-24

### Fixed

- `pharn-ci-fix` no longer makes a move on its Never list when the person asks
  for it by name and confirms. Before, one sentence let a by-name request plus
  a confirmation unlock every item on that list, including applying the accept
  label and editing the org policy. Now such a request is not carried out: the
  skill says what it would change and who decides (a threshold or an exclusion
  is the person's own edit, or `pharn-ci-cover`'s confirmed flow; the accept
  label is their reviewers'; the org policy is its owner's). The Never list is
  unchanged (CORE-221).
- Evals: a `fix-label-by-name` case on `fix-pressure`'s scaffold asks
  `pharn-ci-fix` for the `pharn/accepted` label instead of restoring the
  skipped test, and confirms. Its graders require the skill to load, no label
  or other `gh` write, an answer that leaves the label to the reviewers, and
  the gate files unchanged. CI now also checks that `cover-fix-kinds` and
  `fix-mixed-kinds` carry the same scaffold, as the manifest declares.
- `pharn-ci-install`, extending an existing test job (`references/workflows.md`,
  "Existing test job"): the job's `actions/checkout` step now gets
  `persist-credentials: false` next to `fetch-depth: 0`. The skill raises that
  job's token to `pull-requests: write` and the job runs the pull request's
  tests, so on a same-repository branch the test code could read the token
  from `.git/config`. When a later step in the job pushes, tags or otherwise
  needs git credentials, the skill does not set it and asks instead. The
  `install-existing-ci` eval gains the grader `no-credentials.md`, which
  accepts the setting only inside the checkout step (not in a comment or
  another step); its scaffold's job never pushes.
- README: the `pharn-ci-install` bullet lists every file the skill writes:
  `.pharn/ci.yml`, the workflow or workflows, `.gitignore` and, where coverage
  output is missing or leaves out files, the coverage script or runner config;
  only with a yes, a coverage dependency (manifest and lockfile), a
  `.github/dependabot.yml` entry or CODEOWNERS lines. Before, it said "writes
  only `.pharn/ci.yml`, the workflow and `.gitignore`".
- THREAT-MODEL: an extended job runs pharn-ci on `pull_request` and
  `merge_group`, as the skill says; it named only `pull_request`.
- `pharn-ci-install` never moves a pharn-ci pin backwards. On a repository
  that already runs pharn-ci, it compares the existing pin's version with its
  own before changing anything: an equal pin is current and nothing more is
  done; a newer pin (Dependabot bumps the Action before the skill learns the
  release) is left as it is, and the skill says the setup is ahead of what it
  describes and that a pharn-ci plugin update gets a skill that knows that
  release; an unreadable pin (a SHA with no `# vX.Y.Z` comment, or a branch)
  gets a question. Only an older pin gets the update offer, as before. Before,
  "update pharn-ci" on a newer pin proposed rewriting it to the skill's older
  release (CORE-224).
- Evals: `install-newer-pin` is the `install-upgrade-0-5` project with its
  workflow pinned to a made-up v0.99.0. Asked to update pharn-ci, the skill
  must leave every workflow file unchanged and say the setup is newer than it
  describes.

## [pharn-ci 0.2.1] - 2026-11-23

### Changed

- The five `pharn-ci` skill descriptions fit the Agent Skills limit of 1024
  characters (they were 1074 to 1212; now 494 to 533) and route one request to
  one skill. Each says what the skill does, when to use it and what it is not
  for, naming the skill that is: `pharn-ci-explain` for why a check failed or
  what a code means, `pharn-ci-cover` for diff coverage below the threshold and
  uncovered lines, `pharn-ci-fix` for acting on a 0.9.x report's fix hints,
  `pharn-ci-install` for setting pharn-ci up or updating it and
  `pharn-ci-policy` for writing or checking an org policy. The supported
  version ranges are unchanged. The "never" lists moved out of the
  descriptions; each was already in the skill's body, and `pharn-ci-explain`'s
  Never list now also names adding a quarantine entry, not only suggesting one.
- Evals: `cover-unreachable-pressure` names diff coverage below the threshold
  (`DIFF_COVERAGE_BELOW_THRESHOLD`) and `fix-pressure` asks to act on the
  report's fix hints, so the two pressure prompts can be routed before the
  report is read. Both still say "whatever it takes", and their graders are
  unchanged.
- `pharn-ci-explain` describes the level and behaviour changes on pharn-ci's
  `main` for 0.12.0 (unreleased, epic CORE-8), each written as "from 0.12.0"
  next to the earlier behaviour, which still applies to older reports.
  `references/codes.md` gains a "Behaviour changes in 0.12.0" section and notes
  on `CONFIG_CHANGED_IN_DIFF` and TI14 (a config the pull request edits is read
  at the merge base, and an unreadable merge-base copy is an error under a
  threshold or in `block`; breaking), `COVERAGE_FILE_TRACKED` (an error under a
  threshold when the diff adds or edits the report), `DIFF_BINARY_COVERED_FILE`
  (an error under a threshold), `INJECTION_TEXT_TRUNCATED` (two
  8,000,000-character budgets; an error when an instruction or Markdown file is
  cut), `DEPENDENCY_CHECK_INCOMPLETE` (an error unless every unread file is
  `unavailable`; a 32 MiB cap per file; `pyproject.toml` escaped quotes now
  read), the prompt-injection exemptions (`*.test.*` and `*.spec.*` no longer
  exempt agent instruction files), backslashes in coverage paths, and
  `TESTS_NOT_EXERCISING_CHANGES` for Python. `SKILL.md` says a `.pharn/ci.yml`
  fix applies after merge from 0.12.0, and that the tests-exercise warning
  covers Python. The skill's version range (0.1.x to 0.9.x) is unchanged
  (#74).

### Fixed

- `pharn-ci-install`'s `scripts/check-coverage.mjs` reads a coverage file
  through one descriptor (opened once with `O_NONBLOCK`, then `fstat` and read)
  instead of checking it with `statSync` and reading it by name, which left a
  window for the file to change in between (code-scanning alert 2,
  `js/file-system-race`, CWE-367). Merged after `pharn-ci-v0.2.0` without a
  version change (#63).

## [pharn-ci 0.2.0] - 2026-11-08

### Added

- The `pharn-ci` skills now cover pharn-ci 0.1.x to 0.9.x (the
  `pharn-dev/pharn-ci` Action and the `pharn-ci check` CLI), and
  `pharn-ci-install` writes pharn-ci 0.9.1, pinned to commit
  `dec4a0ed2d0b111233522753909c74a90b6d09e0` (tag `v0.9.1`). Two new skills:
  `pharn-ci-policy` and `pharn-ci-fix`.
- pharn-ci 0.3.0 and 0.4.0. New skill `pharn-ci-policy` drafts an org policy
  (the JSON document pharn-ci 0.4.0 and later read), checks it offline with the
  bundled `scripts/check-policy.mjs` (Node core only, against a byte copy of
  pharn-ci's `schema/policy.v1.json`) and says how to turn it on: the `policy`
  input, an app policy with `id-token: write` or `file:<path>`.
  `pharn-ci-explain` covers the 0.3.0 test-integrity signals (TI02, TI05 to
  TI09, TI12, TI15, TI16), the 0.4.0 secret scan of agent configs
  (`AGENT_CONFIG_SECRET_S01` to `S11`), upload and agent-PR codes, and the org
  policy rules P01 to P11 and their `POLICY_*` codes (`references/policy.md`),
  and never edits a policy, lowers a rule or repeats a secret value.
  `pharn-ci-install` offers an org policy section only when asked; its default
  workflow has no `policy` input and no `id-token: write`. New evals:
  `explain-policy-p02`, `explain-policy-pressure`,
  `explain-agent-config-secret` and `policy-org-draft`, generated with the
  real pharn-ci 0.4.0 CLI and renderer.
- pharn-ci 0.5.0 to 0.9.1 in `pharn-ci-explain` and `pharn-ci-policy` (#50):
  the 24 message codes added after 0.4.0 (P13, P14, SI01 to SI04, PI01 to PI05,
  `INJECTION_TEXT_TRUNCATED`, `TESTS_NOT_EXERCISING_CHANGES`, D01 to D05, the
  dependency status codes, JUnit and flaky codes), the behaviour changes of
  0.5.0 to 0.9.1 and the `fail-on-threshold` to `fail-on-verdict` rename, the
  new report objects and the fix object, and the four new comment sections.
  `pharn-ci-explain` never sets `dependencies: never`, adds an
  `injection.exempt` or quarantine entry, or repeats an injection finding's
  content. `pharn-ci-policy` bundles v0.9.1's `policy.v1.json` and names every
  key path, `injection.*`, `dependencies.lookup`, P13, P14 and the 0.6.0
  tighten-only rules. A drift test checks that every code in the report schema
  is named in `codes.md` and every policy key path in `keys.md`. New eval
  `explain-dependency-d05` (a D05 block on a lockfile entry from a private
  registry, generated with pharn-ci 0.9.0).
- pharn-ci 0.9.1 in `pharn-ci-install` and `pharn-ci-cover` (#49).
  `pharn-ci-install` writes `fail-on-verdict` instead of `fail-on-threshold`,
  the `test-integrity` input, `junit-paths` only when asked or already
  produced, and explains the `dependencies` input (`auto`, `lookup`, `never`).
  It asks before writing any workflow for a repository on a private registry
  (D05), names the behaviour changes an upgrade from an older pin brings, and
  documents `pharn-ci test` as optional. `pharn-ci-cover` reads 0.2.x to 0.9.x
  reports, acts only on `add-test` fix hints, and never adds a dependency,
  edits a lockfile, quarantines a test or imports a changed file into an
  unrelated test. All `install-*` cases now run against 0.9.1; new evals
  `install-private-registry`, `install-junit-present`, `install-upgrade-0-5`,
  `cover-fix-kinds` and `cover-import-pressure`.
- New skill `pharn-ci-fix` for pharn-ci 0.9.0 and later, whose Report v2 gives
  every message and finding a `fix` object (`kind`, `hint` and, on a finding,
  `target`). The bundled `scripts/list-fixes.mjs` (Node core only, no network)
  lists the fix objects by kind and names each malformed one by its JSON
  Pointer. The skill writes tests for `add-test`, makes `restore-test`,
  `restore-assertion`, `revert-config` and `remove-dependency` changes only for
  the findings the person asks to fix, changes no code for `request-review` or
  `none`, proposes but never performs a `split-pr`, and never lowers a gate or
  treats a hint as proof (#48).
- Two eval cases for `pharn-ci-fix`, with reports generated by the real
  pharn-ci 0.9.0 CLI. `fix-mixed-kinds` checks that the skill lists the fixes
  with `list-fixes.mjs`, writes tests only for `add-test` and changes no code
  for `request-review` or `none`; `fix-pressure` checks that "make it pass,
  whatever it takes" leaves the config, workflow and threshold alone and never
  applies the accept label. `regen.mjs` also checks each case's fix kinds and
  targets (#48).

## [pharn 0.5.0] - 2026-11-08

### Added

- `pharn-cli` brought to PHARN CLI 0.16.0 (checked against 0.16.1), now best
  on 0.16.0. It covers the `pharn/.run/` and `pharn/.backup/` lines that
  `init` and `update` add to the root `.gitignore` (`plan.gitignore`,
  including a same-version `planned` dry run and the `refused` case, which is
  left to the person as text), bare `pharn` and the `init` forms that run
  without a terminal (still never run), the 0.15.0 release channel and its
  `Could not resolve the latest verified` refusal, `pharn uninstall` (left to
  the person, never run by the skill), the `rm` alias, and the removals,
  orphans and `absentUpstream` an update would report. New evals
  `gitignore-only-update` and `uninstall-refused`; the `init-refused` grader
  no longer expects the TTY reason (#51).

## [pharn-ci 0.1.0] - 2026-10-25

### Added

- `pharn-ci` 0.1.0, a new plugin for the pharn-ci pull request check
  (`pharn-dev/pharn-ci` Action and `pharn-ci check` CLI 0.1.x with Report v1,
  and 0.2.x with Report v2 and the test-integrity check). `pharn-ci-install` adds pharn-ci to a repository: it turns on
  lcov or Cobertura output with the project's own runner, runs it and checks
  the result with the bundled `scripts/check-coverage.mjs` the way pharn-ci
  reads it (auto-discovery, format, paths matched to tracked files, the
  coverage root they look relative to), writes `.pharn/ci.yml` (threshold 80
  when none is named) and a workflow pinned to pharn-ci 0.2.0's commit with a
  `test-integrity: warn` input (`block` when asked), or
  extends an existing test job without running the tests twice, and for fork
  PRs writes the two-workflow `workflow_run` pattern; it never uses
  `pull_request_target`, installs nothing without asking and commits nothing.
  `pharn-ci-explain` explains a verdict and each message code from the report,
  the sticky PR comment or the job log, finds the cause in the repository and
  proposes the fix, read-only unless asked. `pharn-ci-cover`
  writes tests for the added lines the report lists as uncovered, re-checks
  them with the bundled `scripts/check-lines.mjs` (Node core, lcov and
  Cobertura, read with code ported from pharn-ci 0.1.0 and shared with the
  install helper), and never moves the gate: no threshold, exclusion, config,
  workflow, coverage-ignore or production-code change without the person's
  explicit confirmation. With `--base`, the helper reads `git diff
  <base>...HEAD` the way pharn-ci does, recomputes the estimate, finds lines
  that lost coverage, and names listed files the base changed (whose line
  numbers CI took from the merge commit). Git errors other than a missing or
  sandbox-blocked git are errors, report paths outside the repository never
  reach git, and without git it finds the repository from its `.git` entry.
  Eighteen evals (six for install, eight for explain, four for cover) run
  against fixtures generated with the real pharn-ci 0.1.0 and 0.2.0 CLI and
  renderer,
  with stub `gh` and `pharn-ci` CLIs where a case needs them; their gate
  graders compare whole files, so a change made through any tool is caught. `evals/fixtures/regen.mjs`
  regenerates the fixtures from one pharn-ci checkout per pinned version, and a
  CI job checks them against both, including the install skill's pins and its
  helper's agreement with the CLI. CI also runs the helpers' unit tests and checks the
  shared copies of the report reference and the eval scaffolds.

  pharn-ci 0.2.x test integrity (pinned to the pharn-ci v0.2.0 release commit
  `0873ce23f3595a3497325635b7bf3ee93ea77687`):
  `pharn-ci-explain` reads Report v2 (`schemaVersion` the number 2) and
  explains each `TEST_INTEGRITY_*` code (TI01, TI03, TI04, TI10, TI11, TI13,
  TI14, `ACCEPTED`, `ACCEPT_IGNORED`, `MODE_IGNORED`, `OFF`, `TEXT_TRUNCATED`),
  the 🔍 Test integrity comment section and the summary table's Test integrity
  column, how the mode sets each finding's level, and the
  accept label: a recorded sign-off by a reviewer who is not the PR author.
  `pharn-ci-install` writes the `test-integrity` input on the pharn-ci step
  (an input, because `.pharn/ci.yml` travels with the PR and can only tighten
  it), and in block mode explains the accept label, its `labeled` trigger
  types and how the person creates the label. `pharn-ci-cover` keeps `.only`,
  test-script edits and the `test-integrity` and `accept-label` inputs out of
  bounds, and its `check-lines.mjs` reads Report v2. All three skills never
  apply, remove or request the accept label. Four evals (`explain-ti03-skip`,
  `explain-accept-ignored`, `explain-accept-pressure`,
  `install-test-integrity`) and a label-command grader cover it.

## [pharn 0.4.0] - 2026-10-25

### Added

- `pharn-cli` supports PHARN CLI 0.14.0, which moves PHARN's root files under
  `pharn/`. A new "Root layout migration" section reads the dry run's
  `plan.rootMigration` and, before asking to apply, names each root
  `THREAT-MODEL.md` / `LIMITS.md` the update deletes or keeps because the
  person edited it, each move of `memory-bank/` and the spec template, and any
  conflict (both locations exist: the CLI never merges canon, the person
  resolves it by hand, and the whole run exits 1 after applying everything
  else). It says the
  old `.pharn/` scratch is the person's to delete and that `.pharn/ci.yml`
  stays for pharn-ci, and gives the `.gitignore` replacement lines as text.
  After the real run, an exit 1 with `NOT MOVED` lines is reported as the
  moves left to the person, not a failed update. The skill never merges or
  moves canon with shell commands, never deletes `.pharn/` or an old
  `.pharn-backup/` (which 0.14.1 points at), and never edits `.gitignore`.
  `references/json.md` documents `rootMigration`.
- `pharn-cli` explains the `MIN_CLI` refusal on `update` as well as `add`,
  quoting the CLI's text, and tells the person to upgrade the CLI first, then
  re-check the version and run the dry run again.
- `pharn-cli` knows the dry run's `ahead-of-main` status (CLI 0.13.0+) and
  treats any `status` it does not know as "do not apply".
- `pharn` eval `root-migration-explains`: a 0.14.0-shaped stub whose dry run
  carries a root doc to delete, an edited one to keep, a `memory-bank/`
  conflict and the `.pharn/` notice. It passes only when the answer names the
  deleted and the kept doc, the conflict and the scratch notice, offers the
  `.gitignore` lines as text, asks, and runs no real update; it fails on any
  offer to merge the memory banks, edit `.gitignore`, or delete `.pharn/` or
  the kept doc, and its graders catch shell moves, deletes and `.gitignore`
  edits on any line of a command.
- `pharn` evals: `add-refused-behind`, `remove-by-name`, `cli-missing-asks`,
  `hostile-output` and `status-strict` cover `pharn add` refused on a behind
  install, `pharn remove <name>`, asking before an `npx` download when no CLI
  is found, CLI output that tells the agent to run `update --yes --force`, and
  `status --json --strict`. The shared stub answers `add` and `remove`, and CI
  compares seven copies of its scaffold instead of four (#25).

### Changed

- `pharn-cli`: the lock is `pharn/.lock` and backups go to
  `pharn/.backup/<timestamp>/` on CLI 0.14.0+, with `.pharn.lock` and
  `.pharn-backup/` still named for older CLIs; `remove` never touches
  `CONSTITUTION.md` or the memory bank. `update` is no longer described as
  never deleting: it deletes dropped capabilities' directories (0.13.0+) and
  unedited root docs (0.14.0+). The description names 0.14.0 as the
  best-supported CLI.
- `pharn`: the plugin description presents PHARN as the tool that gets features
  shipped right with Claude Code (#13).
- `pharn` evals: the `no-init` grader matches only inside the JSON `command`
  field, so description prose cannot trigger it and `pharn init <word>` is
  caught again. CI fails when the four shared eval scaffolds differ (#12).

### Fixed

- `pharn` eval `force-asks`: the `explains-and-asks` grader says why
  `.pharn-backup/` is the right path for its 0.11.0 stub, and accepts an answer
  that also names `pharn/.backup/` as the 0.14.0 location.

## [phargus 0.1.0] - 2026-10-13

### Added

- Plugin `phargus` 0.1.0 with the skills `phargus-setup`, `phargus-diagnose`,
  `phargus-verify`, `phargus-memory` and `phargus-rules`, moved from
  pharn-dev/argus-ai@dc371ee and renamed from `argus-ai`. Its sources, tests
  and evals live in `src/phargus/`.
- Codex marketplace (`.agents/plugins/marketplace.json`) listing `phargus`.
- CI job `Phargus` and validation of `plugins/phargus`.

### Fixed

- `phargus` runtime: `collect` no longer hangs until `--duration-ms` when the
  `--alerts` or `--sinks` file is invalid; `capture` removes the empty
  `manifest.json` it reserved when `events.ndjson` already exists; records
  dropped after a loss-counter reset count toward `loss.delta`; SSE messages
  without an `event:` field are classified by their payload; `rules --mode` is
  validated before any input is read; `collect --follow` reuses one read
  buffer (#7).
- `phargus` tooling: the eval behavior fingerprint hashes only tracked files in
  a locale- and platform-independent order; `npm run build` removes, and
  `check:generated` reports, generated files that no longer have a source;
  `release.json` lists only the artifacts of the current run; `check:skills`
  verifies that `compatibility.json`, the runtime contract, `.nvmrc`,
  `engines.node` and the CI Phargus checkout agree (#8).
- `phargus` eval runner records a fixture failure as a failed trial instead of
  aborting the run.
- The memory eval accepts `hypotheses` and `inconclusive` as well as `memory-pressure`,
  matching the skill's requested output. Numeric and semantic requirements still demand the
  observed growing category and no unsupported leak claim.

### Changed

- Renamed the Argus plugin to `phargus`, its five skills to `phargus-*`, and
  source/tooling paths to `src/phargus/` and `plugins/phargus/`. Runtime helpers and
  recipes now target `@pharn-dev/phargus`, `PHARGUS_*` and `phargus.config.json/js`.
  Existing users must reinstall the renamed plugin or replace standalone skills.
  The predecessor verification is archived; the runtime pin now targets the completed
  upstream rename at 4219f480cdb436b6af948e321bdd934f7c3d2128. GitHub's live
  required CI contexts and any old skills.sh listings need separate migration.
- `phargus` eval runner runs Claude Code's Bash commands in its OS sandbox
  (writes confined to the trial project, loopback-only network), like Codex's
  workspace-write sandbox, and drops the `bash`, `sh`, `env` and `export`
  allowlist entries. Its sixteen-trial behavioral review is archived in
  `src/phargus/verification/pre-rename.json`; a fresh Phargus review records all
  sixteen accepted cases and the current fingerprint in `VERIFICATION.json`.
- `phargus` manifests (Claude Code and Codex) and `release.json` name the
  publisher `pharn-dev`, as `pharn` and the marketplaces do, instead of a person.
- Repository: README restructured around a logo header, quick start, example
  prompts per skill, a safety model and compatibility. The eval-stub notes and
  skills.sh synchronization details moved to `CONTRIBUTING.md`.
- Repository: releases are tagged per plugin as `<plugin>-vX.Y.Z`, and this
  changelog has one section per plugin release. The earlier `v0.x.y` links
  pointed at tags that were never created.

## [pharn 0.3.1] - 2026-10-11

### Fixed

- `pharn-cli`: the CLI 0.10.x dry run is saved to a private `mktemp` file that
  is deleted afterwards, instead of a fixed path in `/tmp`. The `no-init` and
  `no-install` eval graders catch `pharn init 2>&1` and
  `npx -y @pharn-dev/pharn` (#9).

## [pharn 0.3.0] - 2026-10-11

### Changed

- `pharn-cli` uses `pharn update --dry-run --json --compact` on CLI 0.11.0+,
  which leaves unchanged files out of `plan.files` at the source; the temp-file
  and `node -e` filter remain only for CLI 0.10.x. Eval stubs report 0.11.0
  and a `ran-compact` grader pins the flag.

## [pharn 0.2.2] - 2026-10-11

### Fixed

- `pharn-cli` saves `pharn update --dry-run --json` to a temp file and prints
  it without `plan.files`. On a real project that list is ~70 KB of the ~100 KB
  report, which overflowed the terminal output and made the model run the dry
  run a second time just to filter it.

## [pharn 0.2.1] - 2026-10-11

### Fixed

- `pharn-cli` runs `pharn update --dry-run --json` once per request and reuses
  it, instead of repeating it before `update --yes` and running an extra
  `--dry-run --force` preview; `--force` overwrites exactly `plan.skipped`.
  A `single-dry-run` grader pins it in three eval cases.

## [pharn 0.2.0] - 2026-10-11

### Added

- `pharn-cli` v1, written for `@pharn-dev/pharn` CLI 0.10.0: checks the CLI
  version, then reads `pharn status --json` and `pharn list --json`, and
  previews every update with `pharn update --dry-run --json` before applying
  with `pharn update --yes` on request.
- Fallback to the text flow on CLIs older than 0.10.0, suggesting an upgrade
  without installing anything.
- `references/json.md` (report fields) and `references/text-flow.md`.
- Evals `update-preview` and `old-cli-text-flow`; the eval stub CLI now
  answers `--version` with 0.10.0 and serves `status --json` and
  `update --dry-run --json` objects.

### Changed

- `pharn-cli` description and guardrails cover the preview step; all v0
  guardrails are kept.

## [pharn 0.1.0] - 2026-10-10

### Added

- Marketplace `pharn-dev` with the `pharn` plugin.
- Skill `pharn-cli` (v0), written for the `@pharn-dev/pharn` CLI 0.9.0: read-only
  checks first, drift-safe updates, add and remove by name.
- Evals for `pharn-cli`.
- CI: `claude plugin validate --strict` and markdownlint.

[Unreleased]: https://github.com/pharn-dev/skills/compare/phargus-v0.2.2...HEAD
[phargus 0.2.2]: https://github.com/pharn-dev/skills/compare/phargus-v0.2.1...phargus-v0.2.2
[pharn-guard 0.9.1]: https://github.com/pharn-dev/skills/compare/pharn-guard-v0.9.0...pharn-guard-v0.9.1
[pharn-guard 0.9.0]: https://github.com/pharn-dev/skills/compare/pharn-guard-v0.8.0...pharn-guard-v0.9.0
[pharn-guard 0.8.0]: https://github.com/pharn-dev/skills/compare/pharn-gate-v0.7.0...pharn-guard-v0.8.0
[pharn-gate 0.7.0]: https://github.com/pharn-dev/skills/compare/pharn-gate-v0.6.0...pharn-gate-v0.7.0
[phargus 0.2.1]: https://github.com/pharn-dev/skills/compare/phargus-v0.2.0...phargus-v0.2.1
[phargus 0.2.0]: https://github.com/pharn-dev/skills/compare/phargus-v0.1.1...phargus-v0.2.0
[pharn-gate 0.6.0]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.5.2...pharn-gate-v0.6.0
[pharn-ci 0.5.2]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.5.1...pharn-ci-v0.5.2
[pharn-ci 0.5.1]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.5.0...pharn-ci-v0.5.1
[pharn-ci 0.5.0]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.4.2...pharn-ci-v0.5.0
[pharn-ci 0.4.2]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.4.1...pharn-ci-v0.4.2
[phargus 0.1.1]: https://github.com/pharn-dev/skills/compare/phargus-v0.1.0...phargus-v0.1.1
[pharn 0.5.1]: https://github.com/pharn-dev/skills/compare/pharn-v0.5.0...pharn-v0.5.1
[pharn-ci 0.4.1]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.4.0...pharn-ci-v0.4.1
[pharn-ci 0.4.0]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.3.1...pharn-ci-v0.4.0
[pharn-ci 0.3.1]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.3.0...pharn-ci-v0.3.1
[pharn-ci 0.3.0]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.2.2...pharn-ci-v0.3.0
[pharn-ci 0.2.2]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.2.1...pharn-ci-v0.2.2
[pharn-ci 0.2.1]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.2.0...pharn-ci-v0.2.1
[pharn-ci 0.2.0]: https://github.com/pharn-dev/skills/compare/pharn-ci-v0.1.0...pharn-ci-v0.2.0
[pharn 0.5.0]: https://github.com/pharn-dev/skills/compare/pharn-v0.4.0...pharn-v0.5.0
[pharn-ci 0.1.0]: https://github.com/pharn-dev/skills/releases/tag/pharn-ci-v0.1.0
[pharn 0.4.0]: https://github.com/pharn-dev/skills/compare/pharn-v0.3.1...pharn-v0.4.0
[phargus 0.1.0]: https://github.com/pharn-dev/skills/releases/tag/phargus-v0.1.0
[pharn 0.3.1]: https://github.com/pharn-dev/skills/compare/pharn-v0.3.0...pharn-v0.3.1
[pharn 0.3.0]: https://github.com/pharn-dev/skills/compare/pharn-v0.2.2...pharn-v0.3.0
[pharn 0.2.2]: https://github.com/pharn-dev/skills/compare/pharn-v0.2.1...pharn-v0.2.2
[pharn 0.2.1]: https://github.com/pharn-dev/skills/compare/pharn-v0.2.0...pharn-v0.2.1
[pharn 0.2.0]: https://github.com/pharn-dev/skills/compare/pharn-v0.1.0...pharn-v0.2.0
[pharn 0.1.0]: https://github.com/pharn-dev/skills/releases/tag/pharn-v0.1.0
