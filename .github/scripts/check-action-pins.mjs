// Fails if any GitHub Actions workflow uses a third-party action that is not pinned to a full
// 40-character commit SHA. A tag such as @v4 can be moved to point at different code; a SHA cannot.
// Local actions (./...) are fine. Run from the repo root: node .github/scripts/check-action-pins.mjs
// Adapted from pharn-dev/phargus scripts/check-action-pins.mjs; this copy reads the parsed YAML, so flow mappings,
// quoted keys, block scalars and comments count as GitHub reads them, and a file that is not valid YAML fails.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { isAlias, isCollection, isPair, isScalar, LineCounter, parseDocument } from "yaml";

const SHA = /^[0-9a-f]{40}$/;

// A `uses` counts in a step, a mapping in a `steps` sequence (jobs.<id>.steps, runs.steps in a composite action, or a
// top-level `steps`), and in a job (jobs.<id>.uses, a reusable workflow); one under `with:` or `env:` is an input or a
// variable. Each level is read through YAML aliases, so an anchored step, `steps` list or job counts where its alias puts
// it, at the line of the `uses` key under its anchor; a finding repeated by an alias is reported once.
export function unpinnedActions(text, file) {
  const lineCounter = new LineCounter();
  const doc = parseDocument(text, { lineCounter, prettyErrors: false });
  const where = (offset) => `${file}:${lineCounter.linePos(offset).line}`;
  if (doc.errors.length > 0) return doc.errors.map((error) => `${where(error.pos[0])}  invalid YAML: ${error.message}`);
  const resolve = (node) => (isAlias(node) ? node.resolve(doc) : node);
  const items = (node) => (isCollection(resolve(node)) ? resolve(node).items : []);
  const pairs = (node, key) => items(node).filter((pair) => isPair(pair) && resolve(pair.key)?.value === key);
  const bad = [];
  const checkUses = (node) => {
    for (const pair of pairs(node, "uses")) {
      const value = resolve(pair.value);
      const ref = String(isScalar(value) ? value.value : value);
      if (ref.startsWith("./")) continue;
      const at = ref.lastIndexOf("@");
      if (at === -1 || !SHA.test(ref.slice(at + 1))) bad.push(`${where(pair.key.range[0])}  ${ref}`);
    }
  };
  const checkSteps = (node) => pairs(node, "steps").forEach((pair) => items(pair.value).forEach(checkUses));
  checkSteps(doc.contents);
  pairs(doc.contents, "runs").forEach((pair) => checkSteps(pair.value));
  for (const job of pairs(doc.contents, "jobs").flatMap((pair) => items(pair.value))) {
    checkUses(job.value);
    checkSteps(job.value);
  }
  return [...new Set(bad)];
}

function walk(dir) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch (error) {
    if (error && error.code === "ENOENT") return [];
    throw error;
  }
  return entries.flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return walk(path);
    return /\.ya?ml$/.test(entry.name) ? [path] : [];
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const bad = [".github/workflows", ".github/actions"].flatMap(walk).flatMap((file) => unpinnedActions(readFileSync(file, "utf8"), file));
  if (bad.length > 0) {
    console.error("Actions must be pinned to a full commit SHA (add the version as a trailing comment):");
    for (const entry of bad) console.error(`  ${entry}`);
    process.exit(1);
  }
  console.log("ok   every workflow action is pinned to a commit SHA");
}
