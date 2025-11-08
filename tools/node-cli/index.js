#!/usr/bin/env node
import fs from "fs";
import path from "path";
import process from "process";
import yaml from "yaml";
import Ajv from "ajv";

const cmd = process.argv[2] || "help";
const root = process.cwd();

function ensure() {
  for (const p of ["recipes", "menus", "dist"]) fs.mkdirSync(path.join(root, p), { recursive: true });
  console.log("Initialized kitchen: recipes/, menus/, dist/");
}

function validate(file) {
  if (!file) { console.error("Usage: nfork validate <file>"); process.exit(1); }
  const schema = yaml.parse(fs.readFileSync(path.join(root, "nfork.schema.yaml"), "utf8"));
  const doc = yaml.parse(fs.readFileSync(path.join(root, file), "utf8"));
  const ajv = new Ajv({ allErrors: true });
  const ok = ajv.validate(schema, doc);
  if (!ok) { console.error("Invalid:", ajv.errors); process.exit(1); }
  console.log("✓ Valid recipe:", doc.name, doc.version);
}

function forkRecipe(src, dest, bump = "patch") {
  if (!src) { console.error("Usage: nfork fork <src> --to <dest> [--major|--minor]"); process.exit(1); }
  const raw = fs.readFileSync(src, "utf8");
  const doc = yaml.parse(raw);
  const v = (doc.version || "0.1.0").split(".").map(Number);
  let [maj, min, pat] = v;
  let next = "";
  if (bump === "major") next = `${maj + 1}.0.0`;
  else if (bump === "minor") next = `${maj}.${min + 1}.0`;
  else next = `${maj}.${min}.${pat + 1}`;
  const prev = doc.version;
  doc.version = next;
  doc.origin = { ...(doc.origin || {}), fork_of: `${doc.id}@${prev}` };
  const out = dest || "recipes/fork.recipe.yaml";
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, yaml.stringify(doc));
  console.log(`Forked → ${out} @ ${next}`);
}

function buildMenu(file, outdir = "dist") {
  if (!file) { console.error("Usage: nfork build <menu.yaml> [--out dist/]"); process.exit(1); }
  const menu = yaml.parse(fs.readFileSync(file, "utf8"));
  const list = {};
  // naive merge from examples located relative to repo
  for (const entry of menu.recipes || []) {
    const id = (typeof entry === "string" ? entry : entry.id).split("@")[0];
    // look up by filename convention
    const guess = `examples/${id}.recipe.yaml`;
    if (!fs.existsSync(guess)) continue;
    const rec = yaml.parse(fs.readFileSync(guess, "utf8"));
    for (const ing of rec.ingredients || []) {
      const key = `${ing.item}::${ing.unit}`;
      list[key] = (list[key] || 0) + Number(ing.qty || 0);
    }
  }
  // write shopping list md
  const lines = ["# Shopping List"];
  Object.entries(list).forEach(([key, qty]) => {
    const [item, unit] = key.split("::");
    lines.push(`- ${qty} ${unit} **${item}**`);
  });
  fs.mkdirSync(outdir, { recursive: true });
  const outfile = path.join(outdir, "shopping-list.md");
  fs.writeFileSync(outfile, lines.join("\n") + "\n");
  console.log("Built", outfile);
}

switch (cmd) {
  case "init": ensure(); break;
  case "validate": validate(process.argv[3]); break;
  case "fork": {
    const src = process.argv[3];
    const toIdx = process.argv.indexOf("--to");
    const dest = toIdx >= 0 ? process.argv[toIdx + 1] : "recipes/fork.recipe.yaml";
    const bump = process.argv.includes("--major") ? "major" : process.argv.includes("--minor") ? "minor" : "patch";
    forkRecipe(src, dest, bump);
    break;
  }
  case "build": {
    const file = process.argv[3];
    const outIdx = process.argv.indexOf("--out");
    const out = outIdx >= 0 ? process.argv[outIdx + 1] : "dist";
    buildMenu(file, out);
    break;
  }
  default:
    console.log(`NFork commands:
  init
  validate <file>
  fork <src> --to <dest> [--major|--minor]
  build <menu.yaml> [--out dist]
`);
}
