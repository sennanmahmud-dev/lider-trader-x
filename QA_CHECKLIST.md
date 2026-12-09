# LIDER TRADER X — Final QA Checklist

© Mahmoud Sennan — LIDER TRADER. All Rights Reserved.

## Passed (Actually Executed in Sandbox)
- [x] Backend JWT signing, verification, and `OWNER_ADMIN` vs `STUDENT` role enforcement (`node --test tests/backend.test.mjs`).
- [x] OTCFeed proxy refuses `Quotex Global` without a verified source and returns honest `UNAVAILABLE` with 0 fabricated candles (`node --test tests/backend.test.mjs`).
- [x] OTCFeed payload validation rejects malformed OHLCV objects (`node --test tests/backend.test.mjs`).
- [x] Backend rate limiter enforces request cap (`node --test tests/backend.test.mjs`).

## Failed
- None of the executed tests failed.

## Not Yet Tested (Requires Local/CI Environment with `npm install` & Simulators)
- [ ] `npm install` (disabled in offline sandbox).
- [ ] `npx tsc --noEmit` TypeScript compiler check.
- [ ] `npx expo lint` ESLint check.
- [ ] Unit tests for `src/utils/riskCalculator.ts`, `indicators.ts`, `smcAnalysis.ts`, `journalStats.ts`, and `mindsetScore.ts` via Jest/Vitest after `npm install`.
- [ ] Interactive Expo Router navigation & Arabic RTL layout verification on iOS Simulator and Android Emulator.
- [ ] Live OTCFeed API integration with real `OTCFEED_API_KEY` and `OTCFEED_BASE_URL`.
- [ ] Original PDF book chapter upload & rendering once Mahmoud Sennan's PDF is uploaded via Owner Admin Panel.
- [ ] Official LIDER logo asset placement once provided.
- [ ] Expo EAS Build (`eas build --platform ios` and `eas build --platform android`).
