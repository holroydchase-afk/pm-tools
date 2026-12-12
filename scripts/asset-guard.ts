// Keeps raw Fab / Quixel Megascans assets out of this public repo: the Fab EULA bans
// standalone redistribution. Pure and dependency-free so check-private.ts and tests can share it.
export type LicensedAssetHit = { file: string; reason: string };

const LICENSED_DIR = /quixel|megascans|megaplants/i;
const MANIFEST = /^(fab|quixel|megascans)[-_.].*\.(json|csv|txt)$/i;

export function findLicensedAssets(files: string[]): LicensedAssetHit[] {
  const hits: LicensedAssetHit[] = [];
  for (const file of files) {
    const parts = file.split(/[\\/]/);
    const name = parts[parts.length - 1] ?? "";
    if (parts.slice(0, -1).some((p) => LICENSED_DIR.test(p))) {
      hits.push({ file, reason: "inside a Quixel/Megascans directory; redistribution is banned by the Fab EULA" });
    } else if (MANIFEST.test(name)) {
      hits.push({ file, reason: "Fab/Quixel/Megascans manifest; redistribution is banned by the Fab EULA" });
    }
  }
  return hits;
}
