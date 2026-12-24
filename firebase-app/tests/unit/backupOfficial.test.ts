import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { BACKUP_PREFIX, backupOfficial, isBackupFile, isInside, REPO_ROOT, resolveDestination } from '../../ops/backup-official.mjs';

/**
 * git 밖 운영 파일 백업(ops/backup-official.mjs) — 정답이 든 공식전 풀을 저장소 밖 개인 폴더에만 복사하는지.
 */
let root = '';
let source = '';
let dest = '';
const repo = () => join(root, 'repo');

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), 'yk-backup-'));
  source = join(repo(), 'firebase-app', 'ops', 'official');
  dest = join(root, 'private-backup');
  mkdirSync(source, { recursive: true });
  writeFileSync(join(source, 'pool.csv'), 'header\nq1\n');
  writeFileSync(join(source, 'make-pool.local.mjs'), 'export {};\n');
  writeFileSync(join(source, 'pool.example.csv'), 'example\n');
  writeFileSync(join(source, 'notes.txt'), 'not backed up\n');
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

const run = (now: number, keep = 30) => backupOfficial({ sourceDir: source, destDir: dest, repoRoot: repo(), keep, now });

describe('백업할 파일', () => {
  it('풀 CSV·local 스크립트·local 설정만, 예시는 뺀다', () => {
    expect(isBackupFile('pool.csv')).toBe(true);
    expect(isBackupFile('pool.backup-20261117.csv')).toBe(true);
    expect(isBackupFile('make-pool.local.mjs')).toBe(true);
    expect(isBackupFile('backup.local.json')).toBe(true);
    expect(isBackupFile('pool.example.csv')).toBe(false);
    expect(isBackupFile('readme.txt')).toBe(false);
  });
});

describe('backupOfficial', () => {
  it('저장소 밖 폴더에 복사하고 SHA-256 목록을 쓴다', () => {
    const report = run(Date.parse('2026-12-24T00:00:00+09:00'));
    expect(report).toMatchObject({ written: true, files: 2, folder: `${BACKUP_PREFIX}20261224-000000` });
    const folder = join(dest, report.folder);
    expect(readdirSync(folder).sort()).toEqual(['make-pool.local.mjs', 'manifest.json', 'pool.csv']);
    expect(readFileSync(join(folder, 'pool.csv'), 'utf8')).toBe('header\nq1\n');
    const manifest = JSON.parse(readFileSync(join(folder, 'manifest.json'), 'utf8'));
    expect(manifest.files.map((file: { name: string }) => file.name)).toEqual(['make-pool.local.mjs', 'pool.csv']);
    expect(manifest.files[1].sha256).toMatch(/^[0-9a-f]{64}$/);
  });

  it('내용이 그대로면 새 백업을 만들지 않고, 바뀌면 만든다', () => {
    run(Date.parse('2026-12-24T00:00:00+09:00'));
    expect(run(Date.parse('2026-12-25T00:00:00+09:00'))).toMatchObject({ written: false, skipped: '바로 앞 백업과 같음' });
    writeFileSync(join(source, 'pool.csv'), 'header\nq1\nq2\n');
    expect(run(Date.parse('2026-12-26T00:00:00+09:00'))).toMatchObject({ written: true });
    expect(readdirSync(dest)).toHaveLength(2);
  });

  it('최근 keep개만 남기고, 이름이 다른 폴더는 건드리지 않는다', () => {
    mkdirSync(join(dest, 'my-other-files'), { recursive: true });
    for (let day = 1; day <= 4; day += 1) {
      writeFileSync(join(source, 'pool.csv'), `v${day}\n`);
      run(Date.parse(`2026-12-0${day}T00:00:00+09:00`), 2);
    }
    expect(readdirSync(dest).sort()).toEqual([`${BACKUP_PREFIX}20261203-000000`, `${BACKUP_PREFIX}20261204-000000`, 'my-other-files']);
  });

  it('저장소 안이나 저장소를 품은 폴더는 거절한다', () => {
    expect(() => backupOfficial({ sourceDir: source, destDir: join(repo(), 'backup'), repoRoot: repo() })).toThrow(/저장소/);
    expect(() => backupOfficial({ sourceDir: source, destDir: root, repoRoot: repo() })).toThrow(/저장소/);
    expect(existsSync(join(repo(), 'backup'))).toBe(false);
  });

  it('폴더를 정하지 않으면 실패한다', () => {
    expect(() => backupOfficial({ sourceDir: source, destDir: null, repoRoot: repo() })).toThrow(/백업 폴더가 없습니다/);
  });

  it('미리 보기는 아무것도 쓰지 않는다', () => {
    expect(backupOfficial({ sourceDir: source, destDir: dest, repoRoot: repo(), dryRun: true })).toMatchObject({ written: false, files: 2 });
    expect(existsSync(dest)).toBe(false);
  });
});

describe('isInside · resolveDestination', () => {
  it('대소문자를 무시하고 안쪽을 가린다', () => {
    expect(isInside(join(REPO_ROOT, 'firebase-app'), REPO_ROOT)).toBe(true);
    expect(isInside(join(REPO_ROOT, '..', 'elsewhere'), REPO_ROOT)).toBe(false);
  });

  it('--to → 환경변수 → backup.local.json 순서', () => {
    writeFileSync(join(source, 'backup.local.json'), JSON.stringify({ to: 'D:/from-file', keep: 10 }));
    expect(resolveDestination({ arg: 'E:/arg', env: { YAGUKING_BACKUP_DIR: 'F:/env' }, sourceDir: source })).toMatchObject({ to: 'E:/arg' });
    expect(resolveDestination({ env: { YAGUKING_BACKUP_DIR: 'F:/env' }, sourceDir: source })).toMatchObject({ to: 'F:/env' });
    expect(resolveDestination({ env: {}, sourceDir: source })).toMatchObject({ to: 'D:/from-file', keep: 10 });
    rmSync(join(source, 'backup.local.json'));
    expect(resolveDestination({ env: {}, sourceDir: source })).toMatchObject({ to: null });
  });
});
