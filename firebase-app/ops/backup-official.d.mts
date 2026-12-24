/** backup-official.mjs의 형(테스트가 TypeScript에서 불러온다) */
export const BACKUP_PREFIX: string;
export const DEFAULT_SOURCE: string;
export const REPO_ROOT: string;

export function isBackupFile(name: string): boolean;
export function isInside(child: string, parent: string): boolean;

export interface BackupReport {
  written: boolean;
  folder: string;
  files: number;
  skipped?: string;
  removed: string[];
}

export function backupOfficial(options: {
  sourceDir?: string;
  destDir: string | null | undefined;
  repoRoot?: string;
  keep?: number;
  now?: number;
  dryRun?: boolean;
}): BackupReport;

export function resolveDestination(options: {
  arg?: string | undefined;
  env?: Record<string, string | undefined>;
  sourceDir?: string;
}): { to: string | null; keep?: number; from: string | null };
