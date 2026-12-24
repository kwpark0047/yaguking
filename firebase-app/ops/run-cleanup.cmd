@echo off
rem YaguKing cleanup - run daily by Windows Task Scheduler ("YaguKing cleanup", docs/deploy.md section 6).
rem Deletes rooms older than 24h, orphan seats, guests inactive for 30 days, admin logs older than 2 years (ops/cleanup.mjs),
rem then runs queued admin tasks and the account copy sync for the admin site (ops/admin-cli.mjs).
rem Credentials: gcloud Application Default Credentials of the operator. Log has counts only, no user IDs.
cd /d "%~dp0.."
if not exist ops\logs mkdir ops\logs
rem Redirection goes first: "echo ... 0>> file" would redirect handle 0 and drop the exit code.
>> ops\logs\cleanup.log echo [%date% %time%] start
rem Backup: copy the git-ignored official pool and its scripts to a private folder outside the repo (ops/backup-official.mjs).
rem Skipped quietly until YAGUKING_BACKUP_DIR or ops\official\backup.local.json names a folder (docs/deploy.md section 14).
node ops\backup-official.mjs --if-configured >> ops\logs\cleanup.log 2>&1
node ops\cleanup-cli.mjs --project=yaguking-bc25c --apply >> ops\logs\cleanup.log 2>&1
>> ops\logs\cleanup.log echo [%date% %time%] cleanup exit %errorlevel%
rem Admin: process queued admin tasks, then refresh the account copy (accountMirror) for the admin site.
node ops\admin-cli.mjs tasks --project=yaguking-bc25c >> ops\logs\cleanup.log 2>&1
node ops\admin-cli.mjs sync --project=yaguking-bc25c >> ops\logs\cleanup.log 2>&1
rem Nightly stats: yesterday's games summarized into adminDaily/YYYYMMDD (the admin dashboard reads only this).
node ops\admin-cli.mjs daily --project=yaguking-bc25c >> ops\logs\cleanup.log 2>&1
rem Official round: grade yesterday, publish today/tomorrow from the local pool (answers stay on this PC), delete rounds older than 40 days.
node ops\admin-cli.mjs official --project=yaguking-bc25c --pool=ops\official\pool.csv >> ops\logs\cleanup.log 2>&1
rem News: re-check every post's source link and date, publish only the ones that pass to public/news (no automatic collection).
node ops\admin-cli.mjs news --project=yaguking-bc25c >> ops\logs\cleanup.log 2>&1
rem Monthly ranking: attendance points through yesterday into leaderboards/YYYYMM; on the 1st, finalize last month and give titles.
node ops\admin-cli.mjs monthly --project=yaguking-bc25c >> ops\logs\cleanup.log 2>&1
rem Friend invites: link -> ledger, activity check (2 days within 7), bonus points per member in users/{uid}/meta/invites (before the wallet).
node ops\admin-cli.mjs invites --project=yaguking-bc25c >> ops\logs\cleanup.log 2>&1
rem Teams: tidy members and sizes, weekly team league from graded official rounds, finalize last week (bonus 30/20/10P, logo badge) - before the wallet.
node ops\admin-cli.mjs squads --project=yaguking-bc25c >> ops\logs\cleanup.log 2>&1
rem Guardian consent: delete under-14 accounts whose guardian did not consent within 7 days.
node ops\admin-cli.mjs guardians-expire --project=yaguking-bc25c >> ops\logs\cleanup.log 2>&1
rem Hint wallet: total attendance points through yesterday into users/{uid}/wallet/main (nothing before the hint start date).
node ops\admin-cli.mjs wallet --project=yaguking-bc25c >> ops\logs\cleanup.log 2>&1
rem News feed: read the press RSS feeds the admin registered and marked terms-checked (titles, links, short summaries only; robots.txt respected).
node ops\admin-cli.mjs news-feed --project=yaguking-bc25c >> ops\logs\cleanup.log 2>&1
rem Yesterday's KBO quiz: count the closed set into kboSets/{day}/stats, delete answers past 30 days (no game data is collected here).
node ops\admin-cli.mjs kbo-stats --project=yaguking-bc25c >> ops\logs\cleanup.log 2>&1
>> ops\logs\cleanup.log echo [%date% %time%] admin exit %errorlevel%
