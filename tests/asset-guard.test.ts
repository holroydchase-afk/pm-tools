// ASSET-GUARD: raw Fab/Quixel Megascans files never go in this public repo (Fab EULA 5a bans
// standalone redistribution). Written first; scripts/asset-guard.ts does not exist yet.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

type Hit = { file: string; reason: string };
const guard = async (files: string[]): Promise<Hit[]> => {
  const mod = await import("../scripts/asset-guard.ts");
  return mod.findLicensedAssets(files);
};
const flagged = async (files: string[]) => (await guard(files)).map((h) => h.file).sort();

test("ASSET-GUARD-1 flags any path with a quixel/megascans/megaplants directory, any case", async () => {
  const files = [
    "public/props/quixel/pine.glb",
    "assets-private/Megascans/x/y.png",
    "a/MEGAPLANTS/fern.txt",
    "a/QuiXeL-pack/readme.md",
    "deep/Megascans_Library/sub/tex.jpg",
  ];
  assert.deepEqual(await flagged(files), [...files].sort());
});

test("ASSET-GUARD-2 flags fab/quixel/megascans manifests by file name anywhere", async () => {
  const files = ["fab-manifest.json", "x/quixel_export.csv", "y/Megascans.assets.txt", "z/FAB_library.JSON", "fab.manifest.json"];
  assert.deepEqual(await flagged(files), [...files].sort());
});

test("ASSET-GUARD-3 manifest rule needs the separator and a json/csv/txt extension", async () => {
  assert.deepEqual(await flagged(["fabric.json", "fab-notes.md", "fabulous-list.txt", "quixel-notes.pdf", "myfab-x.json"]), []);
});

test("ASSET-GUARD-4 binary 3D/texture files are flagged inside a licensed directory", async () => {
  const files = ["p/quixel/a.glb", "p/megascans/b.gltf", "p/megaplants/c.fbx", "p/Quixel/d.ktx2", "p/megascans/e.exr"];
  const hits = await guard(files);
  assert.deepEqual(hits.map((h) => h.file).sort(), [...files].sort());
});

test("ASSET-GUARD-5 plain CC0 binaries elsewhere are NOT flagged", async () => {
  assert.deepEqual(
    await flagged(["assets/kenney/tree.glb", "assets/a.gltf", "m/b.fbx", "t/c.ktx2", "t/d.exr", "quixelish-no.glb"]),
    [],
  );
});

test("ASSET-GUARD-6 ordinary files and a .md by filename are NOT flagged", async () => {
  assert.deepEqual(
    await flagged(["README.md", "scripts/asset-guard.ts", "docs/megascans-license-notes.md", "docs/quixel-eula.md", "package.json"]),
    [],
  );
});

test("ASSET-GUARD-7 .md inside a quixel/megascans directory IS flagged", async () => {
  assert.deepEqual(await flagged(["docs/megascans/notes.md", "quixel/README.md"]), ["docs/megascans/notes.md", "quixel/README.md"]);
});

test("ASSET-GUARD-8 every reason mentions Fab EULA and is a non-empty string", async () => {
  const hits = await guard(["a/quixel/x.glb", "fab-manifest.json", "m/megaplants/y.png"]);
  assert.equal(hits.length, 3);
  for (const h of hits) assert.match(h.reason, /Fab EULA/);
});

test("ASSET-GUARD-9 edges: empty list, one hit per file, input order not required, no mutation", async () => {
  assert.deepEqual(await guard([]), []);
  const input = ["quixel/megascans/fab-x.json", "ok.md"];
  const copy = [...input];
  const hits = await guard(input);
  assert.equal(hits.length, 1);
  assert.equal(hits[0]!.file, "quixel/megascans/fab-x.json");
  assert.deepEqual(input, copy);
});

test("ASSET-GUARD-10 windows-style separators are still caught", async () => {
  assert.deepEqual(await flagged(["public\\props\\Quixel\\pine.glb"]), ["public\\props\\Quixel\\pine.glb"]);
});

test("ASSET-GUARD-11 scripts/check-private.ts imports and calls the guard so CI fails on a tracked licensed path", () => {
  const src = readFileSync(new URL("../scripts/check-private.ts", import.meta.url), "utf8");
  assert.match(src, /import\s*\{[^}]*findLicensedAssets[^}]*\}\s*from\s*"\.\/asset-guard\.ts"/);
  assert.match(src, /findLicensedAssets\(/);
  assert.match(src, /process\.exit\(1\)/);
});
