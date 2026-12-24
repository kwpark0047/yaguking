/**
 * git 밖 운영 파일 백업 — 운영자 PC에만 있는 공식전 문항 풀(정답 포함)과 그 스크립트를 **저장소 밖** 폴더에 복사한다.
 *
 * 왜: ops/official/*.csv·*.local.mjs는 정답이 들어 있어 공개 저장소에 올리지 않는다(.gitignore).
 *     그래서 운영 PC가 고장 나면 문항 풀과 만드는 스크립트가 함께 사라진다(2026-12-17 점검).
 *
 * 무엇을: ops/official/ 안의 *.csv(예시 pool.example.csv 빼고)·*.local.mjs·*.local.json
 * 어디로(앞의 것이 먼저): --to=<폴더> → 환경변수 YAGUKING_BACKUP_DIR → ops/official/backup.local.json의 {"to": "..."}
 *   - 저장소 안의 폴더는 거절한다(실수로 커밋되면 공식전이 무너진다)
 *   - 개인 폴더(USB·외장 디스크·본인만 쓰는 OneDrive/Google Drive 동기화 폴더)에 둔다. 공유 폴더 금지
 * 어떻게: <폴더>/yaguking-official-YYYYMMDD-HHMMSS/ 에 파일과 manifest.json(이름·크기·SHA-256)을 쓴다.
 *   바로 앞 백업과 내용이 같으면 새로 만들지 않는다. 가장 최근 --keep개(기본 30)만 남기고 이 이름의 오래된 백업만 지운다.
 * 출력은 개수와 폴더 이름만(문항 내용은 찍지 않는다).
 *
 *   node ops/backup-official.mjs [--to=<폴더>] [--keep=30] [--dry-run]
 *
 * 0시 작업(ops/run-cleanup.cmd)이 백업 폴더가 설정돼 있을 때 매일 돌린다. 문항을 더한 직후에도 손으로 한 번 돌린다.
 */
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const BACKUP_PREFIX = 'yaguking-official-';
const OPS_DIR = dirname(fileURLToPath(import.meta.url));
export const DEFAULT_SOURCE = join(OPS_DIR, 'official');
export const REPO_ROOT = resolve(OPS_DIR, '..', '..');

/** 백업할 파일인가 — 정답이 든 풀·스크립트·설정. 저장소에 올라 있는 예시는 뺀다 */
export function isBackupFile(name) {
  if (name === 'pool.example.csv') return false;
  return /\.csv$/i.test(name) || /\.local\.(mjs|json)$/i.test(name);
}

/** child가 parent 안(같은 폴더 포함)인가. 대소문자는 Windows처럼 무시한다 */
export function isInside(child, parent) {
  const rel = relative(resolve(parent).toLowerCase(), resolve(child).toLowerCase());
  return rel === '' || (!rel.startsWith('..') && !isAbsolute(rel));
}

const sha256 = (path) => createHash('sha256').update(readFileSync(path)).digest('hex');
const stamp = (ms) => new Date(ms + 9 * 3_600_000).toISOString().slice(0, 19).replace(/[-:]/g, '').replace('T', '-');

/** 백업 폴더 이름들(오래된 것부터) */
function listBackups(destDir) {
  if (!existsSync(destDir)) return [];
  return readdirSync(destDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.startsWith(BACKUP_PREFIX))
    .map((entry) => entry.name)
    .sort();
}

function readManifest(dir) {
  try {
    return JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8'));
  } catch {
    return null;
  }
}

const sameFiles = (a, b) =>
  Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((file, index) => file.name === b[index].name && file.sha256 === b[index].sha256);

/**
 * 백업 한 번. 테스트에서 폴더·시각을 넘길 수 있다.
 * 결과: { written, folder, files, skipped?, removed }
 */
export function backupOfficial({ sourceDir = DEFAULT_SOURCE, destDir, repoRoot = REPO_ROOT, keep = 30, now = Date.now(), dryRun = false }) {
  if (!destDir) throw new Error('백업 폴더가 없습니다: --to=<폴더>, 환경변수 YAGUKING_BACKUP_DIR, 또는 ops/official/backup.local.json');
  if (isInside(destDir, repoRoot) || isInside(repoRoot, destDir)) throw new Error('저장소 안(또는 저장소를 품은) 폴더에는 백업하지 않습니다 — 저장소 밖 개인 폴더를 고르세요');
  if (!Number.isInteger(keep) || keep < 1) throw new Error('--keep은 1 이상의 정수');
  if (!existsSync(sourceDir)) throw new Error(`원본 폴더가 없습니다: ${sourceDir}`);

  const files = readdirSync(sourceDir)
    .filter((name) => isBackupFile(name) && statSync(join(sourceDir, name)).isFile())
    .sort()
    .map((name) => ({ name, size: statSync(join(sourceDir, name)).size, sha256: sha256(join(sourceDir, name)) }));
  if (files.length === 0) throw new Error('백업할 파일이 없습니다(ops/official/*.csv·*.local.mjs) — 원본 폴더를 확인하세요');

  const existing = listBackups(destDir);
  const latest = existing.at(-1);
  if (latest && sameFiles(readManifest(join(destDir, latest))?.files, files)) {
    return { written: false, folder: latest, files: files.length, skipped: '바로 앞 백업과 같음', removed: [] };
  }

  const folder = `${BACKUP_PREFIX}${stamp(now)}`;
  const removed = existing.filter((name) => name !== folder).slice(0, Math.max(0, existing.length + 1 - keep));
  if (dryRun) return { written: false, folder, files: files.length, skipped: '미리 보기', removed };

  const target = join(destDir, folder);
  mkdirSync(target, { recursive: true });
  for (const file of files) {
    copyFileSync(join(sourceDir, file.name), join(target, file.name));
    if (sha256(join(target, file.name)) !== file.sha256) throw new Error(`복사 확인 실패: ${file.name}`);
  }
  writeFileSync(join(target, 'manifest.json'), `${JSON.stringify({ createdAt: new Date(now).toISOString(), source: basename(sourceDir), files }, null, 2)}\n`);
  // 새 백업을 다 쓴 뒤에만 오래된 것을 지운다. 우리 이름(yaguking-official-…)의 폴더만
  for (const name of removed) rmSync(join(destDir, name), { recursive: true, force: true });
  return { written: true, folder, files: files.length, removed };
}

/** 백업 폴더 찾기: --to → 환경변수 → backup.local.json */
export function resolveDestination({ arg, env = process.env, sourceDir = DEFAULT_SOURCE }) {
  if (arg) return { to: arg, from: '--to' };
  if (env.YAGUKING_BACKUP_DIR) return { to: env.YAGUKING_BACKUP_DIR, from: 'YAGUKING_BACKUP_DIR' };
  const config = join(sourceDir, 'backup.local.json');
  if (existsSync(config)) {
    const parsed = JSON.parse(readFileSync(config, 'utf8'));
    if (parsed?.to) return { to: String(parsed.to), keep: parsed.keep, from: 'backup.local.json' };
  }
  return { to: null, from: null };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const arg = (name) => process.argv.find((item) => item.startsWith(`--${name}=`))?.slice(name.length + 3);
  const dest = resolveDestination({ arg: arg('to') });
  // 0시 작업에서 --if-configured로 부르면, 백업 폴더를 정하지 않은 PC에서는 조용히 넘어간다
  if (!dest.to && process.argv.includes('--if-configured')) {
    console.log(JSON.stringify({ written: false, skipped: '백업 폴더 미설정' }));
    process.exit(0);
  }
  try {
    const keep = Number(arg('keep') ?? dest.keep ?? 30);
    const report = backupOfficial({ destDir: dest.to, keep, dryRun: process.argv.includes('--dry-run') });
    console.log(JSON.stringify({ ...report, from: dest.from }));
  } catch (error) {
    console.error(`백업 실패: ${error.message}`);
    process.exit(1);
  }
}
