// The pharn-guard skills against the tool's own schemas: every message code of pharn-gate's code table is named in
// pharn-guard-explain's codes.md, on a heading or table row with its level, every fix kind is named in the references
// that explain the fix object, and every key path of the policy schema is named in pharn-guard-policy's keys.md. When
// pharn-gate adds a code, a kind or a key, update the pinned schema copy and the reference together, or this test fails.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import { missingCodes, missingKeys, policyKeyPaths, reportCodes } from "./lib/schema-drift.mjs";

const PLUGIN = fileURLToPath(new URL("../", import.meta.url));
const read = (rel) => readFileSync(PLUGIN + rel, "utf8");

// Byte copies of pharn-guard v0.15.0's schema/report.v2.json, schema/policy.v1.json and docs/output.md (the code table
// the report schema's code description points to). The two schemas are unchanged since pharn-gate v0.14.0.
const REPORT_SCHEMA = "tests/fixtures/report.v2.json";
const POLICY_SCHEMA = "skills/pharn-guard-policy/scripts/policy.v1.json";
const CODE_TABLE = "tests/fixtures/output.md";
const PINS = {
  [REPORT_SCHEMA]: "cc6d8941233e2ec5e39d3645e4d343b202b236825f5d0751fbeba564cba78547",
  [POLICY_SCHEMA]: "72dad4648c8bc56f9cf0486c48f81ac71b0c1d28acf66ccf33c903bfcb555fb7",
  [CODE_TABLE]: "df2e475ab169e8aee62462b9055d27d201c71d7b31cb8973a877f973016aace8",
};

describe("pharn-guard skills against pharn-gate v0.14.0's schemas", () => {
  test("the schema and code table copies are pharn-gate v0.14.0's", () => {
    for (const [rel, sha] of Object.entries(PINS)) {
      const digest = createHash("sha256")
        .update(readFileSync(PLUGIN + rel))
        .digest("hex");
      assert.equal(digest, sha, rel);
    }
  });

  test("pharn-guard-explain's codes.md names every message code of the code table", () => {
    const codes = reportCodes(read(CODE_TABLE));
    assert.ok(codes.length >= 89, `only ${codes.length} codes read`);
    assert.deepEqual(missingCodes(read("skills/pharn-guard-explain/references/codes.md"), codes), []);
  });

  test("pharn-guard-explain names every code of the code table with its level, on a heading or a table row", () => {
    const lines = ["codes.md", "policy.md"].flatMap((f) => read(`skills/pharn-guard-explain/references/${f}`).split("\n"));
    for (const code of reportCodes(read(CODE_TABLE))) {
      const token = new RegExp(`(?<![A-Za-z0-9_])${code}(?![A-Za-z0-9_])`, "g");
      const row = lines.find((l) => /^\s*(?:#{1,6}\s|\|)/.test(l) && token.test(l));
      assert.ok(row, `${code} has no heading or table row`);
      assert.match(row.replace(token, " "), /\b(?:block|error|warn|info)\b/i, `${code}: ${row}`);
    }
  });

  test("pharn-guard-explain's report.md and pharn-guard-fix's kinds.md name every fix kind of the report schema", () => {
    const kinds = JSON.parse(read(REPORT_SCHEMA)).$defs.fix.properties.kind.enum;
    assert.ok(kinds.length >= 8, `only ${kinds.length} kinds read`);
    for (const rel of ["skills/pharn-guard-explain/references/report.md", "skills/pharn-guard-fix/references/kinds.md"]) {
      assert.deepEqual(missingKeys(read(rel), kinds), [], rel);
    }
  });

  test("pharn-guard-policy's keys.md names every key path of the policy schema", () => {
    const keys = policyKeyPaths(JSON.parse(read(POLICY_SCHEMA)));
    assert.deepEqual(missingKeys(read("skills/pharn-guard-policy/references/keys.md"), keys), []);
  });
});

describe("lib/schema-drift.mjs", () => {
  const codeTable = [
    "Branch on `NOT_A_ROW` codes.",
    "",
    "| Code | Meaning |",
    "| ---- | ------- |",
    "| `BETA_TWO` | A thing (`warn`); `IN_TEXT` is not a row |",
    "| `ALPHA_ONE`   | Another |",
    "| `GAMMA_THREE` | TI01 and SI02 are signal ids |",
    "| `ALPHA_ONE` | Named twice |",
    "| TI01 | Not in backticks |",
  ].join("\n");
  const policySchema = {
    properties: {
      version: { const: 1 },
      injection: {
        type: "object",
        properties: { exempt: { type: "array" }, signals: { type: "object", properties: { PI01: { type: "string" } } } },
      },
    },
  };

  test("returns exactly the missing code and key path, and [] when nothing is missing", () => {
    assert.deepEqual(reportCodes(codeTable), ["ALPHA_ONE", "BETA_TWO", "GAMMA_THREE"]);
    assert.deepEqual(policyKeyPaths(policySchema), [
      "version",
      "injection",
      "injection.exempt",
      "injection.signals",
      "injection.signals.PI01",
    ]);

    const codes = reportCodes(codeTable);
    assert.deepEqual(missingCodes("### `ALPHA_ONE` (warn)\n\nGAMMA_THREE and BETA_TWO_X", codes), ["BETA_TWO"]);
    assert.deepEqual(missingCodes("ALPHA_ONE, BETA_TWO and `GAMMA_THREE`.", codes), []);

    const keys = policyKeyPaths(policySchema);
    assert.deepEqual(missingKeys("`version` `injection` `injection.exempt` `injection.signals` and injection.signals.PI01", keys), [
      "injection.signals.PI01",
    ]);
    assert.deepEqual(missingKeys("`version`, `injection`, `injection.exempt`, `injection.signals`, `injection.signals.PI01`", keys), []);
  });
});
