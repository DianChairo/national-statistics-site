// NusaData hand-in program (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file; this program's only job is to hand
// it in exactly as the grader expects: copy app/ and screenshots/ into the output directory and
// write dossier.json there with the vendored make.fun library. The grader runs this file as an
// unprivileged user on a read-only copy of the repository, with MAKEFUN_OUTPUT_DIR set to an
// absolute, writable directory and a 10-second budget — so paths are resolved, never assumed,
// and nothing outside the output directory is touched.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-frontend.ts';

const repoRoot = resolve(fileURLToPath(new URL('.', import.meta.url)));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// The output directory is emptied, never deleted: the grader may hand us a mount point whose
// identity must survive. Anything copied in by an earlier run could be read-only, so write
// permission is restored on the way through before each removal.
function clearContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  try {
    chmodSync(dir, 0o755);
  } catch {
    // The directory is ours or the grader's mount; a failed chmod must not stop the hand-in.
  }
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const target = join(dir, entry.name);
    makeWritable(target);
    rmSync(target, { recursive: true, force: true });
  }
}

function makeWritable(path: string): void {
  try {
    const st = statSync(path);
    chmodSync(path, st.isDirectory() ? 0o755 : 0o644);
    if (st.isDirectory()) for (const child of readdirSync(path)) makeWritable(join(path, child));
  } catch {
    // A path that vanished mid-walk needs no permission fix.
  }
}

// Copies land with predictable modes — directories 755, files 644 — so two runs of this program
// produce byte-identical output trees regardless of the checkout's umask.
function normalizeModes(dir: string): void {
  chmodSync(dir, 0o755);
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const target = join(dir, entry.name);
    if (entry.isDirectory()) normalizeModes(target);
    else chmodSync(target, 0o644);
  }
}

clearContents(outputDir);
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}
normalizeModes(join(outputDir, 'app'));
if (existsSync(join(outputDir, 'screenshots'))) normalizeModes(join(outputDir, 'screenshots'));

// The gate's own caps: at most 4 screenshots of 256 KiB, 993 app entries, 16 MiB of app files,
// and the judge's text view capped at 160 KiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
