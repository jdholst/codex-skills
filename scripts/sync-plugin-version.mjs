#!/usr/bin/env node
// Copies package.json's version into both plugin manifests.
// Runs as part of `npm run version`, immediately after `changeset version`.
// With --check it changes nothing and exits 1 if either manifest differs.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..");
const pluginPaths = [
  join(repo, ".claude-plugin", "plugin.json"),
  join(repo, ".codex-plugin", "plugin.json"),
];

const { version } = JSON.parse(readFileSync(join(repo, "package.json"), "utf8"));
const mismatches = [];

for (const pluginPath of pluginPaths) {
  const source = readFileSync(pluginPath, "utf8");
  const plugin = JSON.parse(source);

  if (plugin.version === version) {
    console.log(`${pluginPath} version is ${version} — already in sync`);
    continue;
  }

  mismatches.push({ pluginPath, plugin, source });
}

if (process.argv.includes("--check")) {
  if (mismatches.length === 0) process.exit(0);
  for (const { pluginPath, plugin } of mismatches) {
    console.error(
      `${pluginPath} version is ${plugin.version}, package.json is ${version}. Run \`node scripts/sync-plugin-version.mjs\`.`,
    );
  }
  process.exit(1);
}

// Rewrite only each version line, to keep key order and formatting.
for (const { pluginPath, plugin, source } of mismatches) {
  const updated = source.replace(
    /(\"version\"\s*:\s*\")[^\"]*(\")/,
    `$1${version}$2`,
  );

  if (JSON.parse(updated).version !== version) {
    console.error(`Could not find a version field to replace in ${pluginPath}.`);
    process.exit(1);
  }

  writeFileSync(pluginPath, updated);
  console.log(`${pluginPath} version ${plugin.version} -> ${version}`);
}
