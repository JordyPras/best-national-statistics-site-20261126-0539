// NusaData hand-in (Node 22, standard library only). The site lives in app/ as
// plain static files and the screenshots in screenshots/; this program copies
// both into the output directory and writes dossier.json with the vendored
// make.fun library, which is the summary the judge reads. The output folder
// comes from MAKEFUN_OUTPUT_DIR outside the grader, and defaults to /output.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function mustExist(path, what) {
  if (!existsSync(path)) throw new Error(`missing ${what}: ${path}`);
}

function countEntries(dir) {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const child = join(dir, name);
    total += 1;
    if (statSync(child).isDirectory()) total += countEntries(child);
  }
  return total;
}

const appDir = join(repoRoot, 'app');
const shotsDir = join(repoRoot, 'screenshots');
mustExist(appDir, 'site folder');
mustExist(join(appDir, 'index.html'), 'site entry page');
mustExist(shotsDir, 'screenshots folder');

const shotFiles = readdirSync(shotsDir).filter((name) => !name.startsWith('.'));
if (shotFiles.length < 3 || shotFiles.length > 4) {
  throw new Error(`expected 3 or 4 screenshots, found ${shotFiles.length}`);
}
// The scorer refuses any screenshot over 256 KiB, so check the cap here too.
for (const name of shotFiles) {
  const bytes = statSync(join(shotsDir, name)).size;
  if (bytes > 262144) throw new Error(`screenshot ${name} is ${bytes} bytes, over the 256 KiB cap`);
  if (!/\.(png|jpe?g)$/i.test(name)) throw new Error(`screenshot ${name} is not a PNG or JPEG`);
}
if (countEntries(appDir) > 993) throw new Error('app/ holds more than 993 entries');

mkdirSync(outputDir, { recursive: true });
cpSync(appDir, join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`handed in ${shotFiles.length} screenshots and app/ (${countEntries(appDir)} entries) to ${outputDir}`);
