# Graph Report - yaguking  (2026-12-09)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3873 nodes · 10961 edges · 197 communities (129 shown, 68 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.84)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c77bfa2a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- next
- src/admin/views.ts
- install.ts
- types/api.ts
- RoomPage.tsx
- getDb
- KboQuizPage.tsx
- ref_vitest
- DailyPage.tsx
- getState.ts
- squad.ts
- ref_node_fs
- src/lib/engine/index.ts
- ref_react
- countReads
- firebase-app/src/lib/engine/index.ts
- src/lib/theme/tiers.ts
- sound.ts
- firestore
- submitAtBat.ts
- AdsPage.tsx
- members.ts
- with
- kbo.mjs
- make-history-questions.mjs
- firebase-app/src/lib/game/labels.ts
- firebase-app/tests/unit/theme/styles.test.ts
- seed-questions.mjs
- PlayPage.tsx
- persist.ts
- chance.ts
- SettingsPage.tsx
- with
- tests/unit/theme/palette.test.ts
- monthly.mjs
- firebase-app/package.json
- AgeCheckPage.tsx
- helpers.ts
- tests/unit/theme/styles.test.ts
- package.json
- with
- YesterdayPage.tsx
- display/preference.ts
- firebase-app/src/content/privacy.ts
- official.mjs
- react-router
- playSound
- official.spec.ts
- data.ts
- RankingPage.tsx
- make-toss-shots.mjs
- app/page.tsx
- AppShell
- attendance.ts
- home.ts
- firebase-app/src/lib/theme/color.ts
- callback/route.ts
- SettingsClient.tsx
- firebase-admin
- invite.ts
- App.tsx
- TossApp.tsx
- LevelTestPage.tsx
- firebase-app/tests/unit/theme/palette.test.ts
- scripts
- compilerOptions
- admin.mjs
- ref_playwright_test
- Results
- InvitePage.tsx
- layout.tsx
- news.mjs
- scripts
- invite.mjs
- token.ts
- src/content/privacy.ts
- HomePage.tsx
- compilerOptions
- toss/share.ts
- squad.mjs
- DashboardPage.tsx
- acquisition.ts
- session.tsx
- src/lib/theme/style.ts
- public.questions
- make-stadium.mjs
- security-check.mjs
- ops/squad.test.ts
- dependencies
- heroSky.test.ts
- engine.ts
- ref_axe_core_playwright
- AuthForm.tsx
- calendar.ts
- admin-cli.mjs
- public.profiles
- app
- environment
- cleanup.mjs
- vite
- firebase-app/src/lib/theme/material.ts
- firebase-app/src/lib/theme/style.ts
- firebase-cleanup.yml
- supabase-api
- supabase-db
- LegalPage.tsx
- firebase-app/src/lib/game/nickname.ts
- terms/page.tsx
- public.user_batting_stats
- public.purge_expired_personal_data
- supabase-auth
- supabase-kong
- public.play_sessions
- 0007_xp_leaderboard.sql
- supabase-meta
- admin.spec.ts
- supabase-studio
- environment
- cleanup-cli.mjs
- make-toss-video.mjs
- load-smoke.mjs
- 0001_init_reference.sql
- services
- home-motion.spec.ts
- apply
- cleanup
- hints.spec.ts
- kbo-quiz.spec.ts
- with
- subject.ts
- public.guest_sessions
- vercel.json
- toss/features.ts
- postcss.config.mjs
- start-local.sh
- 0017_age_confirmation_and_maintenance.sql
- ACQUISITION_SOURCES
- ACQUISITION_START
- DELETE_REASONS
- GUEST_BURST_PER_HOUR
- ADMIN_LOG_RETENTION_DAYS
- DEFAULT_MAX_DELETES
- GUEST_RETENTION_DAYS
- ROOM_RETENTION_HOURS
- GUARDIAN_VERSION
- GUARDIAN_WAIT_DAYS
- INVITE_ACTIVE_DAYS
- INVITE_ACTIVE_WINDOW_DAYS
- INVITE_EVENTS
- INVITE_MILESTONES
- INVITE_MONTHLY_CAP
- INVITE_POINTS
- INVITE_START
- KBO_ATTEMPT_RETENTION_DAYS
- KBO_DEFAULT_TOTAL
- KBO_TEAMS
- DOUBLE_FACTOR
- ENGAGEMENT_START
- HIDDEN_NAME
- HINT_START
- LEADERBOARD_MONTHS_KEPT
- POINTS
- RANKING_TOP
- REMOVED_NAME
- STREAK_WEEK
- TEAM_MIN_FANS
- WELCOME_BONUS_POINTS
- WELCOME_BONUS_START
- NEWS_ARCHIVE_DAYS
- NEWS_CATEGORIES
- NEWS_LIMITS
- NEWS_PUBLIC_MAX
- BLOCKED_HOSTS
- FEED_LIMITS
- FEED_USER_AGENT
- OFFICIAL_GRACE_MS
- OFFICIAL_POINTS
- OFFICIAL_QUESTION_MS
- OFFICIAL_RETENTION_DAYS
- OFFICIAL_TOTAL
- LEAGUE_REWARDS
- LEAGUE_TABLE_MAX
- LEAGUE_TOP
- SQUAD_MAX
- SQUAD_START
- FORBIDDEN
- FORBIDDEN_IN_APP
- REQUIRED_ENV
- FORBIDDEN_IN_TOSS

## God Nodes (most connected - your core abstractions)
1. `firestore()` - 124 edges
2. `getDb()` - 85 edges
3. `next` - 55 edges
4. `countReads()` - 54 edges
5. `ApiError` - 52 edges
6. `useAuth()` - 49 edges
7. `countWrites()` - 47 edges
8. `react-router` - 45 edges
9. `PlayPage()` - 44 edges
10. `firebase` - 43 edges

## Surprising Connections (you probably didn't know these)
- `render()` --indirect_call--> `PlayerCard()`  [INFERRED]
  tests/unit/share/playerCard.test.ts → src/components/share/PlayerCard.tsx
- `ratio()` --calls--> `contrastRatio()`  [EXTRACTED]
  tests/unit/theme/styles.test.ts → src/lib/design/contrast.ts
- `render()` --indirect_call--> `NewAchievements()`  [INFERRED]
  tests/unit/achievements/newAchievements.test.ts → src/components/result/NewAchievements.tsx
- `QuestionFixture` --references--> `Difficulty`  [EXTRACTED]
  tests/integration/helpers/fixtures.ts → src/lib/engine/types.ts
- `playOfficialGame()` --calls--> `submitAtBat()`  [EXTRACTED]
  tests/integration/account.test.ts → src/server/play/submitAtBat.ts

## Import Cycles
- None detected.

## Communities (197 total, 68 thin omitted)

### Community 0 - "next"
Cohesion: 0.05
Nodes (84): nextConfig, next, AdminQuestionsPage(), dynamic, dynamic, POST(), runtime, createSchema (+76 more)

### Community 1 - "src/admin/views.ts"
Cohesion: 0.05
Nodes (85): EmailReveal(), MemberDetailPage(), MemberLine(), MembersPage(), Period, providerName(), Sort, teamName() (+77 more)

### Community 2 - "install.ts"
Cohesion: 0.06
Nodes (63): uid(), SiteHeader(), BookmarkButton(), Dialog(), InstallActions(), install(), InstallSteps(), primary (+55 more)

### Community 3 - "types/api.ts"
Cohesion: 0.07
Nodes (55): dynamic, PlayStartPage(), dynamic, generateMetadata(), SharePage(), STATUS_TABS, AnswerGrid(), AtBatLog() (+47 more)

### Community 4 - "RoomPage.tsx"
Cohesion: 0.08
Nodes (57): AuthContext, AuthContextValue, useAuth(), useGuestFallback(), loadQuestions(), ProfileState, nicknameKey(), ROOM_CODE_ALPHABET (+49 more)

### Community 5 - "getDb"
Cohesion: 0.12
Nodes (45): @supabase/supabase-js@2.118.0, @supabase/supabase-js, closeDb(), getDb(), Sql, ResolvedOwner, consumeGuestInning(), GUEST_DAILY_INNING_LIMIT (+37 more)

### Community 6 - "KboQuizPage.tsx"
Cohesion: 0.08
Nodes (59): KboGameRow, KboRun, KboStats, listSets(), loadGames(), loadKeys(), loadQuestionCount(), loadRuns() (+51 more)

### Community 7 - "ref_vitest"
Cohesion: 0.10
Nodes (38): BLOCKED_HOSTS, cleanItems(), decodeEntities(), ENTITIES, FEED_LIMITS, FEED_USER_AGENT, feedUrlProblem(), itemId() (+30 more)

### Community 8 - "DailyPage.tsx"
Cohesion: 0.08
Nodes (54): line, NONE, QuestionWithHints(), openPanel(), spend(), DailyLink(), chosung(), Question (+46 more)

### Community 9 - "getState.ts"
Cohesion: 0.08
Nodes (44): dynamic, ResultPage(), Unavailable(), BoxScore(), ClaimedBanner(), NewAchievements(), ShareButton(), SignupGate() (+36 more)

### Community 10 - "squad.ts"
Cohesion: 0.07
Nodes (51): LogoEditor(), set(), BADGE_COLORS, FRAMES, SquadLogo(), BAD_WORDS, CLUB_WORDS, colorHex() (+43 more)

### Community 11 - "ref_node_fs"
Cohesion: 0.05
Nodes (34): apiKey, env, EMBLEM, ICONS, OUT, dist, root, server (+26 more)

### Community 12 - "src/lib/engine/index.ts"
Cohesion: 0.07
Nodes (41): BaseDiamond(), ScoreBoard(), AchievementDefinition, AchievementId, ACHIEVEMENTS, BIG_INNING_RUNS, EarnedAchievement, HITS (+33 more)

### Community 13 - "ref_react"
Cohesion: 0.10
Nodes (43): AdminApp(), Gate(), loadFeedRuns(), loadFeeds(), saveFeeds(), DashboardPage(), HourBars(), EventsPage() (+35 more)

### Community 14 - "countReads"
Cohesion: 0.09
Nodes (44): confirmAge(), loadGuardianRequest(), loadProfile(), requestGuardianConsent(), RoomDoc, bucket(), countReads(), countWrites() (+36 more)

### Community 15 - "firebase-app/src/lib/engine/index.ts"
Cohesion: 0.09
Nodes (32): BaseDiamond(), BoxScore(), ScoreBoard(), ScoreboardDto, AchievementDefinition, AchievementId, ACHIEVEMENTS, BIG_INNING_RUNS (+24 more)

### Community 16 - "src/lib/theme/tiers.ts"
Cohesion: 0.09
Nodes (40): DashboardPage(), dynamic, alt, contentType, Image(), loadKoreanFont(), runtime, size (+32 more)

### Community 17 - "sound.ts"
Cohesion: 0.08
Nodes (37): EffectsSetting(), SoundSetting(), update(), SoundToggle(), useCountUp(), StartButton(), applyEffectsMode(), currentMode() (+29 more)

### Community 18 - "firestore"
Cohesion: 0.12
Nodes (47): firestore(), isSquadCode(), makeSquadCode(), normalizeSquadCode(), SQUAD_KINDS, SQUAD_REJOIN_DAYS, SquadKind, SquadLogo (+39 more)

### Community 19 - "submitAtBat.ts"
Cohesion: 0.11
Nodes (40): asDateString(), checkOption(), loadPublicQuestion(), loadReveal(), OptionRow, pickQuestionId(), PublicQuestion, PublicQuestionOption (+32 more)

### Community 20 - "AdsPage.tsx"
Cohesion: 0.09
Nodes (38): AD_IMAGE_MAX_FILE, QUALITIES, shrinkAdImage(), ShrunkImage, loadAds(), AdsPage(), edit(), persist() (+30 more)

### Community 21 - "members.ts"
Cohesion: 0.10
Nodes (39): approveGuardianRequest(), DELETE_REASONS, DeleteReason, GuardianApproveError, guardianApproveProblem(), GuardianRequest, loadGuardianRequests(), loadMemberExtras() (+31 more)

### Community 22 - "with"
Cohesion: 0.05
Nodes (44): concurrency, cancel-in-progress, group, defaults, run, if, needs, runs-on (+36 more)

### Community 23 - "kbo.mjs"
Cohesion: 0.10
Nodes (38): addDays(), candidatesOf(), CATEGORY, checkGame(), clean(), dedupeGames(), DIFFICULTIES, difficultyPlan() (+30 more)

### Community 24 - "make-history-questions.mjs"
Cohesion: 0.05
Nodes (38): addQuestion(), age(), appearancesOf(), before, CITIES, current, currentName(), DATA_DIR (+30 more)

### Community 25 - "firebase-app/src/lib/game/labels.ts"
Cohesion: 0.08
Nodes (37): BIG_GAME_RUNS, BIG_PER_GAME, EffectEvent, EffectPlan, Palette, particleCap(), planFor(), step() (+29 more)

### Community 26 - "firebase-app/tests/unit/theme/styles.test.ts"
Cohesion: 0.09
Nodes (33): BaseSurface, HC_INK_CANDIDATES, INK_CANDIDATES, Scheme, Style, STYLES, SURFACES, AAA_TEXT (+25 more)

### Community 27 - "seed-questions.mjs"
Cohesion: 0.07
Nodes (30): postgres, by, errors, sql, warnings, compareIndex, TABLES, days (+22 more)

### Community 28 - "PlayPage.tsx"
Cohesion: 0.11
Nodes (34): applyChanceBonus(), bonusOf(), chanceFor(), TIME_BONUS_MS, answerAtBat(), boxScoreOf(), FIRST_AT_BAT_EXTRA_MS, FRESH_DAYS (+26 more)

### Community 29 - "persist.ts"
Cohesion: 0.07
Nodes (35): AtBatRecord, DailyDoc, GameDoc, NicknameDoc, RoomPlayerDoc, SummaryDoc, UserDoc, WrongNoteDoc (+27 more)

### Community 30 - "chance.ts"
Cohesion: 0.10
Nodes (33): ChanceEvent(), finish(), ChosungGame(), OnResult, TimingGame(), onKey(), start(), swing() (+25 more)

### Community 31 - "SettingsPage.tsx"
Cohesion: 0.14
Nodes (30): PlayerInputs(), TeamRankPicker(), saveRankingHidden(), deleteAccountAndData(), isNicknameTaken(), NicknameTakenError, RecentLoginRequiredError, saveProfile() (+22 more)

### Community 32 - "with"
Cohesion: 0.05
Nodes (39): concurrency, cancel-in-progress, group, defaults, run, environment, if, runs-on (+31 more)

### Community 33 - "tests/unit/theme/palette.test.ts"
Cohesion: 0.09
Nodes (33): AA_LARGE, AA_TEXT, contrastRatio(), parseHex(), relativeLuminance(), Rgb, toLinear(), BASE (+25 more)

### Community 34 - "monthly.mjs"
Cohesion: 0.09
Nodes (30): attendancePoints(), computeMonth(), daysInMonth(), DOUBLE_FACTOR, doubleDaysOf(), firstCountedDay(), HIDDEN_NAME, HINT_START (+22 more)

### Community 35 - "firebase-app/package.json"
Cohesion: 0.07
Nodes (34): description, devDependencies, cross-env@10.1.0, eslint-plugin-react-hooks@5.2.0, firebase-admin@14.5.0, @firebase/rules-unit-testing@6.0.0, firebase-tools@15.34.1, @fontsource/jua@5.3.0 (+26 more)

### Community 36 - "AgeCheckPage.tsx"
Cohesion: 0.11
Nodes (28): MemberGate(), GuardianState, needsAgeCheck(), needsProfileSetup(), ProfileData, waitsForGuardian(), Who, GUARDIAN_CODE_PATTERN (+20 more)

### Community 37 - "helpers.ts"
Cohesion: 0.15
Nodes (22): uidOf(), categoryByStem, db, nightly(), tomorrowDawn(), strikeOutInning(), accounts(), answerQuestion() (+14 more)

### Community 38 - "tests/unit/theme/styles.test.ts"
Cohesion: 0.10
Nodes (28): BaseSurface, HC_INK_CANDIDATES, INK_CANDIDATES, Scheme, Style, STYLES, SURFACES, AAA_TEXT (+20 more)

### Community 39 - "package.json"
Cohesion: 0.08
Nodes (34): @axe-core/playwright@4.14.0, eslint@9.39.5, @playwright/test@1.64.1, tailwindcss@4.3.3, @types/node@26.6.5, description, devDependencies, @axe-core/playwright@^4.14.0 (+26 more)

### Community 40 - "with"
Cohesion: 0.07
Nodes (34): concurrency, cancel-in-progress, group, runs-on, steps, needs, runs-on, steps (+26 more)

### Community 41 - "YesterdayPage.tsx"
Cohesion: 0.12
Nodes (28): answersReady(), KboQuizCard(), createAttempt(), KboCard, loadAttempt(), loadCard(), loadKey(), loadLatestSet() (+20 more)

### Community 42 - "display/preference.ts"
Cohesion: 0.14
Nodes (31): label(), selectStyle, TextSizeSetting(), TextSizeToggle(), ThemeSetting(), useTextSize(), useTheme(), applyDisplay() (+23 more)

### Community 43 - "firebase-app/src/content/privacy.ts"
Cohesion: 0.10
Nodes (22): ADMIN_LOG_RETENTION_YEARS, ADMIN_PRIVACY_EFFECTIVE, DEVICE_STORAGE_KEYS, HINT_PRIVACY_EFFECTIVE, kstDateKey(), PolicyTable, PRIVACY_OFFICER, PRIVACY_OPERATOR (+14 more)

### Community 44 - "official.mjs"
Cohesion: 0.11
Nodes (28): ENGAGEMENT_START, answerWindowMs(), bankIds(), gradeAttempt(), gradeRound(), millis(), OFFICIAL_GRACE_MS, OFFICIAL_POINTS (+20 more)

### Community 45 - "react-router"
Cohesion: 0.13
Nodes (23): NewsConfig, emptyDraft(), newId(), NewsPage(), remove(), save(), submit(), Post (+15 more)

### Community 46 - "playSound"
Cohesion: 0.15
Nodes (27): AttemptAnswer, gradeAttempt(), GradedQuestion, OFFICIAL_GRACE_MS, OFFICIAL_POINTS, OFFICIAL_QUESTION_MS, OFFICIAL_TOTAL, officialSum() (+19 more)

### Community 47 - "official.spec.ts"
Cohesion: 0.11
Nodes (18): finishOnboarding(), signUp(), uniqueEmail(), uniqueNickname(), newMember(), db, newMember(), db (+10 more)

### Community 48 - "data.ts"
Cohesion: 0.12
Nodes (29): EventsConfig, loadEvents(), loadNewsConfig(), loadNotices(), loadRecentGames(), logAdmin(), logEntry(), ms() (+21 more)

### Community 49 - "RankingPage.tsx"
Cohesion: 0.12
Nodes (28): TeamInfo, TEAMS, Leaderboard, LeaderboardEntry, MONTH_GAMES_GOAL, monthGoals(), monthLabel(), rankFromHistogram() (+20 more)

### Community 50 - "make-toss-shots.mjs"
Cohesion: 0.08
Nodes (22): require, seen, sharp, [src, out], stack, isWhite(), push(), require (+14 more)

### Community 51 - "app/page.tsx"
Cohesion: 0.11
Nodes (21): BattingPage(), dynamic, CollectionPage(), dynamic, metadata, NewsPage(), dynamic, HomePage() (+13 more)

### Community 52 - "AppShell"
Cohesion: 0.11
Nodes (20): dynamic, ModesPage(), dynamicParams, generateMetadata(), NewsPostPage(), dynamic, RankingsPage(), TABS (+12 more)

### Community 53 - "attendance.ts"
Cohesion: 0.17
Nodes (23): AttendanceCalendar(), WEEKDAYS, AttendanceCard(), stamp(), primary, AttendancePoints, attendancePoints(), daysInMonth() (+15 more)

### Community 54 - "home.ts"
Cohesion: 0.14
Nodes (23): NoticeBanner(), buildPublicNotices(), byPinnedThenRecent(), NOTICE_BODY_MAX, NOTICE_TITLE_MAX, PUBLIC_NOTICES_MAX, PublicNotice, visibleNotices() (+15 more)

### Community 55 - "firebase-app/src/lib/theme/color.ts"
Cohesion: 0.13
Nodes (24): AA_LARGE, AA_TEXT, contrastRatio(), parseHex(), relativeLuminance(), Rgb, toLinear(), fitLightness() (+16 more)

### Community 56 - "callback/route.ts"
Cohesion: 0.14
Nodes (20): @supabase/ssr, dynamic, OnboardingPage(), dynamic, GET(), runtime, dynamic, runtime (+12 more)

### Community 57 - "SettingsClient.tsx"
Cohesion: 0.14
Nodes (19): OnboardingClient(), save(), SettingsClient(), chooseTeam(), save(), TeamOption, TeamPicker(), ADJECTIVES (+11 more)

### Community 58 - "firebase-admin"
Cohesion: 0.07
Nodes (17): AccountMirror, DayGame, DaySummary, FunnelCohort, ReturnCohort, ReturnRates, SyncReport, WeeklyFunnel (+9 more)

### Community 59 - "invite.ts"
Cohesion: 0.15
Nodes (23): INVITE_PRIVACY_EFFECTIVE, captureInvite(), clearPendingInvite(), INVITE_CODE_CHARS, INVITE_CODE_LENGTH, INVITE_CODE_PATTERN, INVITE_EVENTS, INVITE_KEY (+15 more)

### Community 60 - "App.tsx"
Cohesion: 0.15
Nodes (25): AgeCheckPage, AnimatedRoutes(), App(), DailyPage, GuardianPage, InvitePage, Lazy(), LegalPage (+17 more)

### Community 61 - "TossApp.tsx"
Cohesion: 0.14
Nodes (21): AuthProvider(), LoadingBall(), HowToPlay(), STEPS, ReviewDue(), countDueNotes(), DailyPage, Lazy() (+13 more)

### Community 62 - "LevelTestPage.tsx"
Cohesion: 0.13
Nodes (21): KEY_TO_LABEL, NONE, QuestionView(), submit(), CATEGORY_TITLE, resetGameEffects(), buildLevelTest(), take() (+13 more)

### Community 63 - "firebase-app/tests/unit/theme/palette.test.ts"
Cohesion: 0.12
Nodes (23): BASE, backgroundsOf(), deriveAccent(), deriveOrnament(), profileSpec(), Material, cache, clampLevel() (+15 more)

### Community 64 - "scripts"
Cohesion: 0.08
Nodes (26): scripts, build, check:sql, content:check, content:rebalance, db:fingerprint, db:lint, db:new (+18 more)

### Community 65 - "compilerOptions"
Cohesion: 0.08
Nodes (25): compilerOptions, allowJs, esModuleInterop, exactOptionalPropertyTypes, incremental, isolatedModules, jsx, lib (+17 more)

### Community 66 - "admin.mjs"
Cohesion: 0.17
Nodes (22): ACQUISITION_SOURCES, ACQUISITION_START, buildDailyStats(), dashed(), DELETE_REASONS, fromFirestore(), FUNNEL_STEPS, GUEST_BURST_PER_HOUR (+14 more)

### Community 67 - "ref_playwright_test"
Cohesion: 0.17
Nodes (10): problems, PAGES, hasDatabase(), measureOverflow(), measureTouchTargets(), waitForPlayable(), WCAG_TAGS, finishedSharePath() (+2 more)

### Community 68 - "Results"
Cohesion: 0.17
Nodes (17): SignupNudge(), ResultCardButton(), run(), WELCOME_BONUS_POINTS, WELCOME_BONUS_START, welcomeBonusOpen(), worthKeeping(), KBO_QUIZ_START (+9 more)

### Community 69 - "InvitePage.tsx"
Cohesion: 0.12
Nodes (23): currentOrNextEvent(), INVITE_ACTIVE_DAYS, INVITE_ACTIVE_WINDOW_DAYS, INVITE_LINK_WITHIN_DAYS, INVITE_STATUS_LABEL, inviteLink(), inviteShareText(), InviteStatus (+15 more)

### Community 70 - "layout.tsx"
Cohesion: 0.16
Nodes (17): generateViewport(), color(), metadata, RootLayout(), dynamic, robots(), cuteFont, indexingAllowed() (+9 more)

### Community 71 - "news.mjs"
Cohesion: 0.13
Nodes (18): dateStatus(), isCalendarDate(), kstToday(), NEWS_ARCHIVE_DAYS, NEWS_CATEGORIES, NEWS_LIMITS, NEWS_PUBLIC_MAX, newsProblem() (+10 more)

### Community 72 - "scripts"
Cohesion: 0.09
Nodes (23): scripts, admin:build, admin:dev, build, content:build, deploy:check, dev, emulators (+15 more)

### Community 73 - "invite.mjs"
Cohesion: 0.13
Nodes (17): activeDayOf(), daySerialOf(), eventFor(), INVITE_ACTIVE_DAYS, INVITE_ACTIVE_WINDOW_DAYS, INVITE_EVENTS, INVITE_MILESTONES, INVITE_MONTHLY_CAP (+9 more)

### Community 74 - "token.ts"
Cohesion: 0.17
Nodes (19): dynamic, PlayPage(), SideNav(), Unavailable(), createGuestCookieValue(), encoder, fromBase64Url(), GUEST_COOKIE_MAX_AGE (+11 more)

### Community 75 - "src/content/privacy.ts"
Cohesion: 0.17
Nodes (17): metadata, PolicySection, PolicyTable, PRIVACY_DRAFT, PRIVACY_EFFECTIVE_DATE, PRIVACY_INTRO, PRIVACY_OFFICER, PRIVACY_OPERATOR (+9 more)

### Community 76 - "HomePage.tsx"
Cohesion: 0.20
Nodes (18): AdSlot(), badge, HeroSky(), MemberPerks(), adsShown(), linkKind(), engagementOpen(), engagementStart() (+10 more)

### Community 77 - "compilerOptions"
Cohesion: 0.10
Nodes (20): compilerOptions, isolatedModules, jsx, lib, module, moduleResolution, noEmit, noFallthroughCasesInSwitch (+12 more)

### Community 78 - "toss/share.ts"
Cohesion: 0.13
Nodes (14): dependencies, @apps-in-toss/web-framework@3.9.0, firebase@13.1.0, react@19.3.1, react-router@8.5.0, zod@4.6.7, react, zod (+6 more)

### Community 79 - "squad.mjs"
Cohesion: 0.17
Nodes (18): bonusOf(), computeWeek(), deleteTree(), hideSquad(), kstDateOf(), LEAGUE_REWARDS, LEAGUE_TABLE_MAX, LEAGUE_TOP (+10 more)

### Community 80 - "DashboardPage.tsx"
Cohesion: 0.13
Nodes (13): FUNNEL_STEPS, Period, PeriodSummary(), ReturnRates(), WeeklyFunnelPanel(), FUNNEL_STEP_LABEL, FunnelCohort, GUEST_BURST_PER_HOUR (+5 more)

### Community 81 - "acquisition.ts"
Cohesion: 0.17
Nodes (16): ACQUISITION_PRIVACY_EFFECTIVE, KBO_PRIVACY_EFFECTIVE, upcomingVersion(), Acquisition, ACQUISITION_KEY, ACQUISITION_SOURCES, ACQUISITION_START, AcquisitionSource (+8 more)

### Community 82 - "session.tsx"
Cohesion: 0.16
Nodes (15): act(), AdminSession, evaluate(), SessionContext, SessionValue, NoticesView, ADMIN_IDLE_MS, ADMIN_SITE_URL (+7 more)

### Community 83 - "src/lib/theme/style.ts"
Cohesion: 0.26
Nodes (11): SiteHeader(), StyleMenu(), StylePicker(), choose(), applyDocumentStyle(), AUTO_STYLE_SCRIPT, parseStylePreference(), readStylePreference() (+3 more)

### Community 84 - "public.questions"
Cohesion: 0.20
Nodes (12): idx_options_question, idx_questions_pool, idx_sources_question, private.assert_question_publishable(), private.question_options, private.questions_publish_guard(), public.question_reports, public.question_sources (+4 more)

### Community 85 - "make-stadium.mjs"
Cohesion: 0.16
Nodes (14): arch(), banks, curve(), first, foulLeft, foulRight, HOME, lower() (+6 more)

### Community 86 - "security-check.mjs"
Cohesion: 0.12
Nodes (12): bundles, CLIENT_DIR, errors, findings, FORBIDDEN_NAMES, ROOT, secrets, SENSITIVE (+4 more)

### Community 87 - "ops/squad.test.ts"
Cohesion: 0.20
Nodes (9): approveGuardian(), expireGuardians(), GUARDIAN_VERSION, GUARDIAN_WAIT_DAYS, listGuardians(), ms(), normalize(), emulated (+1 more)

### Community 88 - "dependencies"
Cohesion: 0.13
Nodes (15): react-dom@19.3.1, dependencies, lightningcss-linux-x64-gnu@^1.32.0, next@16.4.2, postgres@3.4.9, react@19.3.1, react-dom@19.3.1, @rolldown/binding-wasm32-wasi@^1.2.16 (+7 more)

### Community 89 - "heroSky.test.ts"
Cohesion: 0.25
Nodes (10): FLOODLIGHT_CORE, FLOODLIGHTS, HAZE, SKY_ASPECT, SKY_VIEWBOX, Star, TWINKLE_GROUPS, component (+2 more)

### Community 90 - "engine.ts"
Cohesion: 0.24
Nodes (14): EffectStep, add(), Area, burst(), ensureCanvas(), Particle, particles, play() (+6 more)

### Community 91 - "ref_axe_core_playwright"
Cohesion: 0.13
Nodes (3): UA, pageErrors, playAll()

### Community 92 - "AuthForm.tsx"
Cohesion: 0.26
Nodes (12): AuthPage(), dynamic, AuthForm(), redirectTo(), signInWithEmail(), signInWithProvider(), AuthMode, copyFor() (+4 more)

### Community 93 - "calendar.ts"
Cohesion: 0.29
Nodes (12): RFC-5545, ReminderCard(), download(), ENGAGEMENT_START, buildIcs(), fold(), googleCalendarUrl(), Reminder (+4 more)

### Community 94 - "admin-cli.mjs"
Cohesion: 0.17
Nodes (10): app, auth, [command], db, onEmulator, projectId, deleteAccount(), processAdminTasks() (+2 more)

### Community 95 - "public.profiles"
Cohesion: 0.26
Nodes (9): idx_audit_created, idx_growth_events, public.audit_logs, public.growth_events, public.profiles, public.user_favorite_players, public.user_favorite_teams, idx_zone_user (+1 more)

### Community 96 - "app"
Cohesion: 0.17
Nodes (12): build, container_name, depends_on, env_file, environment, networks, ports, supabase-api (+4 more)

### Community 97 - "environment"
Cohesion: 0.17
Nodes (12): GOTRUE_API_HOST, GOTRUE_DB_DATABASE_URL, GOTRUE_DB_DRIVER, GOTRUE_DISABLE_SIGNUP, GOTRUE_EXTERNAL_EMAIL_ENABLED, GOTRUE_JWT_EXPIRY, GOTRUE_JWT_SECRET, GOTRUE_MAILER_AUTOCONFIRM (+4 more)

### Community 98 - "cleanup.mjs"
Cohesion: 0.29
Nodes (9): ADMIN_LOG_RETENTION_DAYS, cleanup(), remove(), countTree(), GUEST_RETENTION_DAYS, isAnonymous(), lastActiveMs(), ROOM_RETENTION_HOURS (+1 more)

### Community 99 - "vite"
Cohesion: 0.24
Nodes (9): @tailwindcss/vite@4.3.3, vite@8.3.5, @vitejs/plugin-react@6.1.2, root, src(), swap(), @tailwindcss/vite, vite (+1 more)

### Community 100 - "firebase-app/src/lib/theme/material.ts"
Cohesion: 0.20
Nodes (9): HOLO_STOPS, Inlay, MATERIAL_INLAY, MATERIAL_NAME, MaterialFill, materialFill(), MATERIALS, mixHex() (+1 more)

### Community 101 - "firebase-app/src/lib/theme/style.ts"
Cohesion: 0.29
Nodes (9): applyDocumentStyle(), AUTO_STYLE_SCRIPT, explicitStyle(), parseStylePreference(), readStylePreference(), STYLE_COOKIE, STYLE_COOKIE_MAX_AGE, STYLE_OPTIONS (+1 more)

### Community 102 - "firebase-cleanup.yml"
Cohesion: 0.17
Nodes (11): concurrency, cancel-in-progress, group, defaults, run, jobs, name, permissions (+3 more)

### Community 103 - "supabase-api"
Cohesion: 0.18
Nodes (11): PGRST_DB_ANON_ROLE, PGRST_DB_EXTRA_SEARCH_PATH, PGRST_DB_SCHEMAS, PGRST_DB_URI, PGRST_JWT_SECRET, supabase-api, container_name, environment (+3 more)

### Community 104 - "supabase-db"
Cohesion: 0.18
Nodes (11): interval, retries, test, timeout, supabase-db, container_name, healthcheck, image (+3 more)

### Community 105 - "LegalPage.tsx"
Cohesion: 0.25
Nodes (10): PolicySection, PRIVACY_DRAFT, PRIVACY_EFFECTIVE_DATE, PRIVACY_INTRO, upcomingVersions(), versionInForce(), badge, LegalPage() (+2 more)

### Community 106 - "firebase-app/src/lib/game/nickname.ts"
Cohesion: 0.27
Nodes (9): ADJECTIVES, NICKNAME_MAX, NICKNAME_MESSAGE, NICKNAME_MIN, NicknameProblem, NOUNS, RandomSource, suggestNickname() (+1 more)

### Community 107 - "terms/page.tsx"
Cohesion: 0.29
Nodes (8): metadata, PolicySection, TERMS_DRAFT, TERMS_EFFECTIVE_DATE, TERMS_INTRO, TERMS_SECTIONS, TERMS_SUPPLEMENTARY, TERMS_VERSION

### Community 108 - "public.user_batting_stats"
Cohesion: 0.27
Nodes (9): public.seasons, public.user_batting_stats, public.v_user_batting_rates, seasons_single_active, user_batting_career_uniq, idx_batting_season_rate, idx_batting_season_runs, idx_play_user_ended (+1 more)

### Community 109 - "public.purge_expired_personal_data"
Cohesion: 0.22
Nodes (3): idx_rate_limit_window, public.rate_limit_counters, public.purge_expired_personal_data()

### Community 110 - "supabase-auth"
Cohesion: 0.20
Nodes (10): supabase-db, supabase-auth, depends_on, container_name, depends_on, image, networks, ports (+2 more)

### Community 111 - "supabase-kong"
Cohesion: 0.20
Nodes (10): KONG_DATABASE, KONG_DECLARATIVE_CONFIG, KONG_PLUGINS, supabase-kong, container_name, environment, image, networks (+2 more)

### Community 112 - "public.play_sessions"
Cohesion: 0.38
Nodes (9): at_bats_submission_uniq, idx_at_bats_pending, idx_at_bats_question, idx_at_bats_session_seq, idx_play_guest, idx_play_status, idx_play_user_day, public.at_bats (+1 more)

### Community 113 - "0007_xp_leaderboard.sql"
Cohesion: 0.27
Nodes (8): idx_leaderboard_rank, idx_reviews_due, idx_xp_user_created, public.leaderboard_entries, public.review_attempts, public.user_private_stats, public.wrong_answer_reviews, public.xp_transactions

### Community 114 - "supabase-meta"
Cohesion: 0.22
Nodes (9): PG_META_DB_URL, PG_META_PORT, supabase-meta, container_name, depends_on, environment, image, networks (+1 more)

### Community 115 - "admin.spec.ts"
Cohesion: 0.22
Nodes (4): adminApp, adminAuth, adminDb, seedProfile()

### Community 116 - "supabase-studio"
Cohesion: 0.25
Nodes (8): supabase-meta, supabase-studio, condition, container_name, depends_on, image, networks, ports

### Community 117 - "environment"
Cohesion: 0.25
Nodes (8): POSTGRES_DB, POSTGRES_PASSWORD, STUDIO_PG_META_URL, SUPABASE_DB_PASSWORD, SUPABASE_PUBLIC_URL, SUPABASE_SECRET_KEY, environment, environment

### Community 118 - "cleanup-cli.mjs"
Cohesion: 0.25
Nodes (6): app, apply, maxDeletes, onEmulator, projectId, DEFAULT_MAX_DELETES

### Community 119 - "make-toss-video.mjs"
Cohesion: 0.29
Nodes (6): answer(), bank, correctByStem, dir, pause(), SIZE

### Community 120 - "load-smoke.mjs"
Cohesion: 0.36
Nodes (6): BASE, main(), percentile(), runUser(), summarize(), USERS

### Community 121 - "0001_init_reference.sql"
Cohesion: 0.43
Nodes (7): idx_player_team_player, idx_players_name, public.player_team_history, public.players, public.question_categories, public.team_name_history, public.teams

### Community 122 - "services"
Cohesion: 0.29
Nodes (6): networks, yaguking, services, volumes, supabase_db_data, driver

### Community 124 - "apply"
Cohesion: 0.29
Nodes (7): default, description, type, apply, on, workflow_dispatch, inputs

### Community 125 - "cleanup"
Cohesion: 0.29
Nodes (7): if, runs-on, steps, timeout-minutes, cleanup, run, uses

### Community 127 - "kbo-quiz.spec.ts"
Cohesion: 0.67
Nodes (4): options(), question(), seedSet(), string()

### Community 128 - "with"
Cohesion: 0.33
Nodes (6): with, cache, cache-dependency-path, node-version, service_account, workload_identity_provider

### Community 129 - "subject.ts"
Cohesion: 0.60
Nodes (4): encoder, hashSubject(), requireSecret(), toHex()

### Community 130 - "public.guest_sessions"
Cohesion: 0.60
Nodes (3): idx_guest_claimed, idx_guest_day, public.guest_sessions

## Knowledge Gaps
- **54 isolated node(s):** `ACQUISITION_SOURCES`, `ACQUISITION_START`, `DELETE_REASONS`, `GUEST_BURST_PER_HOUR`, `ADMIN_LOG_RETENTION_DAYS` (+49 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 1198 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **68 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `types/api.ts`, `getDb`, `layout.tsx`, `package.json`, `ref_vitest`, `getState.ts`, `token.ts`, `src/content/privacy.ts`, `terms/page.tsx`, `src/lib/theme/tiers.ts`, `app/page.tsx`, `AppShell`, `src/lib/theme/style.ts`, `dependencies`, `SettingsClient.tsx`, `callback/route.ts`, `AuthForm.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `ACQUISITION_SOURCES`, `ACQUISITION_START`, `DELETE_REASONS` to the rest of the system?**
  _54 weakly-connected nodes found - possible missing edges._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.05049580472921434 - nodes in this community are weakly interconnected._
- **Why does `firebase-admin` connect `firebase-admin` to `admin.mjs`, `monthly.mjs`, `firebase-app/package.json`, `helpers.ts`, `cleanup.mjs`, `news.mjs`, `ref_vitest`, `invite.mjs`, `official.mjs`, `squad.mjs`, `official.spec.ts`, `admin.spec.ts`, `kbo.mjs`, `cleanup-cli.mjs`, `ops/squad.test.ts`, `hints.spec.ts`, `admin-cli.mjs`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **Should `src/admin/views.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05482456140350877 - nodes in this community are weakly interconnected._
- **Why does `react-router` connect `react-router` to `src/admin/views.ts`, `install.ts`, `RoomPage.tsx`, `DailyPage.tsx`, `squad.ts`, `ref_react`, `sound.ts`, `firestore`, `members.ts`, `PlayPage.tsx`, `SettingsPage.tsx`, `firebase-app/package.json`, `AgeCheckPage.tsx`, `YesterdayPage.tsx`, `playSound`, `RankingPage.tsx`, `attendance.ts`, `home.ts`, `App.tsx`, `TossApp.tsx`, `LevelTestPage.tsx`, `Results`, `InvitePage.tsx`, `HomePage.tsx`, `toss/share.ts`, `DashboardPage.tsx`, `LegalPage.tsx`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `install.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05583308845136644 - nodes in this community are weakly interconnected._