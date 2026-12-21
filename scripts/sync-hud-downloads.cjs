const { execFileSync } = require("node:child_process");
const { writeFileSync } = require("node:fs");

const PROJECT = "tao-hud";
const BRANCH = "hud-download-data";
const FILE = "hud-downloads.json";
const REPOSITORY = "hutao888/tao-addons";
const isHudTag = tag => /^tao-hud-v[\w.-]+$/i.test(tag);
const isHudZip = name => /^Tao-HUD-PMDG777-[\w.-]+\.zip$/i.test(name);
const isCount = n => Number.isSafeInteger(n) && n >= 0;

function github(args, input) {
  return JSON.parse(execFileSync("gh", ["api", ...args], {
    encoding: "utf8", input, maxBuffer: 32 * 1024 * 1024,
    stdio: ["pipe", "pipe", "inherit"]
  }));
}

function list(endpoint) {
  const pages = github([endpoint + "?per_page=100", "--paginate", "--slurp"]);
  if (!Array.isArray(pages) || !pages.every(Array.isArray)) throw Error("Invalid GitHub response");
  return pages.flat();
}

function accumulate(saved, assets) {
  if (saved.project !== PROJECT || !Array.isArray(saved.assets)) throw Error("Invalid HUD ledger");
  const counts = new Map();
  for (const asset of [...saved.assets, ...assets]) {
    if (!Number.isSafeInteger(asset.id) || asset.id <= 0 || !isHudZip(asset.name) ||
        !isHudTag(asset.tag) || !isCount(asset.download_count)) throw Error("Invalid HUD asset");
    const prior = counts.get(asset.id);
    counts.set(asset.id, {
      id: asset.id, tag: asset.tag, name: asset.name,
      download_count: Math.max(prior?.download_count ?? 0, asset.download_count)
    });
  }
  const merged = [...counts.values()].sort((a, b) => a.id - b.id);
  const total = merged.reduce((sum, asset) => sum + asset.download_count, 0);
  if (!isCount(total)) throw Error("Invalid cumulative total");
  return { project: PROJECT, total, assets: merged };
}

function run([mode, output]) {
  const endpoint = "repos/" + REPOSITORY + "/contents/" + FILE;
  const initialize = mode === "--initialize";
  if ((mode && !initialize) || (initialize && !output)) throw Error("Use --initialize <local snapshot path>, or no arguments");
  const existing = initialize ? null : github([endpoint + "?ref=" + BRANCH]);
  const saved = existing ? JSON.parse(Buffer.from(existing.content, "base64")) : {
    project: PROJECT, assets: []
  };
  const found = list("repos/" + REPOSITORY + "/releases")
    .filter(release => !release.draft && isHudTag(release.tag_name))
    .flatMap(release => list("repos/" + REPOSITORY + "/releases/" + release.id + "/assets")
      .filter(asset => asset.state === "uploaded" && isHudZip(asset.name))
      .map(asset => ({ ...asset, tag: release.tag_name })));
  if (initialize && !found.length) throw Error("No HUD assets found; refusing to initialize");
  const next = accumulate(saved, found);
  const body = JSON.stringify(next, null, 2) + "\n";
  if (!existing || body !== Buffer.from(existing.content, "base64").toString("utf8")) {
    github(["--method", "PUT", endpoint, "--input", "-"], JSON.stringify({
      message: "Record Tao HUD cumulative downloads",
      branch: BRANCH, content: Buffer.from(body).toString("base64"),
      ...(existing ? { sha: existing.sha } : {})
    }));
  }
  if (initialize) writeFileSync(output, body, { flag: "wx" });
  console.log("Tao HUD: " + next.total + " cumulative downloads across " + next.assets.length + " assets");
}

module.exports = { accumulate };
if (require.main === module) run(process.argv.slice(2));
