import assert from "node:assert/strict";
import { test } from "node:test";
import { unpinnedActions } from "./check-action-pins.mjs";

const SHA = "3d3c42e5aac5ba805825da76410c181273ba90b1";

test("SHA-pinned and local actions pass; tags, branches and bare refs fail", () => {
  const workflow = [
    "steps:",
    `  - uses: actions/checkout@${SHA} # v7.0.1`,
    "  - uses: ./.github/actions/local",
    "  - uses: actions/setup-node@v4",
    "  - name: quoted",
    "    uses: 'org/action@main'",
    "  - uses: org/no-ref",
  ].join("\n");
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), [
    "ci.yml:4  actions/setup-node@v4",
    "ci.yml:6  org/action@main",
    "ci.yml:7  org/no-ref",
  ]);
});

test("uses: lines inside a block scalar are text, not steps", () => {
  const workflow = [
    "steps:",
    "  - run: |",
    "      cat > .github/workflows/x.yml <<'EOF'",
    "      - uses: actions/checkout@v4",
    "",
    "        uses: org/action@main",
    "      EOF",
    "  - uses: actions/setup-node@v4",
    "  - name: folded",
    "    run: >-",
    "      uses: org/other@v1",
  ].join("\n");
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), ["ci.yml:8  actions/setup-node@v4"]);
});

test("a tag in a flow mapping fails", () => {
  const workflow = [
    "jobs:",
    "  build:",
    "    runs-on: ubuntu-latest",
    "    steps:",
    "      - { uses: actions/checkout@v4 }",
    "      - { name: setup, uses: actions/setup-node@v4 }",
  ].join("\n");
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), ["ci.yml:5  actions/checkout@v4", "ci.yml:6  actions/setup-node@v4"]);
});

test("a tag behind a quoted uses key fails", () => {
  const workflow = [
    "jobs:",
    "  build:",
    "    runs-on: ubuntu-latest",
    "    steps:",
    '      - "uses": actions/checkout@v4',
    "      - 'uses': actions/setup-node@v4",
  ].join("\n");
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), ["ci.yml:5  actions/checkout@v4", "ci.yml:6  actions/setup-node@v4"]);
});

test("a tag in a folded uses value fails", () => {
  const workflow = ["jobs:", "  build:", "    steps:", "      - uses: >-", "          actions/checkout@v4"].join("\n");
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), ["ci.yml:4  actions/checkout@v4"]);
});

test("a value on the line after uses: fails at the uses line", () => {
  const workflow = ["jobs:", "  build:", "    steps:", "      - name: checkout", "        uses:", "          actions/checkout@v4"].join(
    "\n"
  );
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), ["ci.yml:5  actions/checkout@v4"]);
});

test("a reusable workflow called by a tag fails", () => {
  const workflow = ["jobs:", "  call:", "    uses: org/repo/.github/workflows/build.yml@main"].join("\n");
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), ["ci.yml:3  org/repo/.github/workflows/build.yml@main"]);
});

test("a tag in a composite action's steps fails", () => {
  const action = [
    "name: Setup",
    "runs:",
    "  using: composite",
    "  steps:",
    "    - uses: actions/setup-node@v4",
    "    - run: npm ci",
    "      shell: bash",
  ].join("\n");
  assert.deepEqual(unpinnedActions(action, ".github/actions/setup/action.yml"), [
    ".github/actions/setup/action.yml:5  actions/setup-node@v4",
  ]);
});

test("full SHA pins and local references pass in every form", () => {
  const workflow = [
    "jobs:",
    "  build:",
    "    steps:",
    `      - { uses: actions/checkout@${SHA} } # v7.0.1`,
    `      - "uses": actions/setup-node@${SHA}`,
    "      - uses: >-",
    `          actions/cache@${SHA}`,
    "      - uses: ./.github/actions/local",
    "  call:",
    `    uses: org/repo/.github/workflows/build.yml@${SHA}`,
    "  local:",
    "    uses: ./.github/workflows/build.yml",
  ].join("\n");
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), []);
});

test("uses: in comments, scripts, inputs and env is not a reference", () => {
  const workflow = [
    "jobs:",
    "  build:",
    "    env:",
    "      uses: org/env@v1",
    "    steps:",
    "      # - uses: actions/checkout@v4",
    '      - run: "echo uses: org/run@v1"',
    `      - uses: actions/checkout@${SHA} # uses: org/comment@v1`,
    "        with:",
    "          uses: org/input@v1",
    "        env: { uses: org/step-env@v1 }",
  ].join("\n");
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), []);
});

test("a uses value given by an alias is checked by its value", () => {
  const workflow = [
    "x-pins:",
    `  checkout: &checkout actions/checkout@${SHA}`,
    "  node: &node actions/setup-node@v4",
    "jobs:",
    "  build:",
    "    steps:",
    "      - uses: *checkout",
    "      - uses: *node",
  ].join("\n");
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), ["ci.yml:8  actions/setup-node@v4"]);
});

test("a file that is not valid YAML fails with its line", () => {
  const workflow = ["jobs:", "  build:", "    steps:", "      - uses: actions/checkout@v4", "     name: misindented"].join("\n");
  const findings = unpinnedActions(workflow, "ci.yml");
  assert.equal(findings.length, 1);
  assert.match(findings[0], /^ci\.yml:5 {2}invalid YAML: \S/);
});

test("a step, steps list or job given by an alias is checked where the alias puts it, at its anchor", () => {
  const workflow = [
    "x-step: &step",
    "  uses: actions/checkout@v4",
    "x-steps: &steps",
    "  - uses: actions/setup-node@v4",
    "x-job: &job",
    "  uses: org/repo/.github/workflows/build.yml@main",
    "x-uses: &uses uses",
    "jobs:",
    "  build:",
    "    strategy:",
    "      matrix:",
    "        step: [&cache { uses: actions/cache@v4 }]",
    "    steps:",
    "      - *step",
    "      - *cache",
    "      - *uses : org/key@v1",
    "      - &upload",
    "        uses: actions/upload-artifact@v4",
    "  test:",
    "    steps: *steps",
    "  again:",
    "    steps:",
    "      - *upload",
    "  call: *job",
  ].join("\n");
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), [
    "ci.yml:2  actions/checkout@v4",
    "ci.yml:12  actions/cache@v4",
    "ci.yml:16  org/key@v1",
    "ci.yml:18  actions/upload-artifact@v4",
    "ci.yml:4  actions/setup-node@v4",
    "ci.yml:6  org/repo/.github/workflows/build.yml@main",
  ]);
});

test("a jobs mapping given by an alias is checked, and a self-referencing anchor does not loop", () => {
  const workflow = [
    "x-jobs: &jobs",
    "  call:",
    "    uses: org/repo/.github/workflows/build.yml@main",
    "  build:",
    "    steps: &steps",
    "      - *steps",
    "      - uses: actions/checkout@v4",
    "  again: *jobs",
    "jobs: *jobs",
  ].join("\n");
  assert.deepEqual(unpinnedActions(workflow, "ci.yml"), [
    "ci.yml:3  org/repo/.github/workflows/build.yml@main",
    "ci.yml:7  actions/checkout@v4",
  ]);
});
