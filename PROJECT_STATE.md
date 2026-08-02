# Orderly Network Korea Dashboard State

Last updated: 2026-08-03 KST

## Live Site

- Production domain: https://orderlykorea.com
- Dashboard URL: https://orderlykorea.com/dashboard?v=orderly-brand-v2#dashboard
- Hidden owner admin route: https://orderlykorea.com/owneradmin
- Sites project: Orderly Network Korea Dashboard
- Current public deployment is live and accessible without ChatGPT sign-in.

## Current Product Direction

The site is for Orderly Network Korea marketing and community growth.

Main goals:

- Help Korean users discover and use Orderly Network and Orderly-powered DEXs.
- Promote active partner DEX campaigns.
- Provide a Korea-hosted event submission page for SNS participation.
- Support builder interest in launching their own perps DEX on Orderly.

## Current Dashboard Requirements Implemented

- Main dashboard top section shows only active partner DEX campaign cards.
- Removed TVL, 24h total volume, total users, active campaign KPI, leaderboard top, notices, and duplicate campaign notice cards.
- Price spread comparison table appears under partner DEX campaign cards.
- Price spread table includes token names and visible ticker badges.
- Pairs displayed: BTC, ETH, SOL, ORDER, SKHY, SMSN / Samsung Electronics tokenized stock.
- Base/reference price column is removed.
- Community links are horizontally placed: Discord, Official X, Orderly Korea X, Telegram Channel, Telegram Group.
- SNS cards include visible Discord, X, and Telegram logo-style SVG icons.
- Orderly Korea hosted event submission is separated into its own navigation tab/page.
- Owner admin page is hidden from public navigation and accessible only by direct `/owneradmin` path.

## Latest Brand Patch

- User-provided Orderly logo image was added as `public/orderly-logo.png` in the deployed source.
- Header logo now points to `/orderly-logo.png`.
- Overall palette was changed from mint/teal accents to Orderly-inspired purple, blue, and magenta gradients.
- Main dashboard, partner campaign cards, price spread table, buttons, SNS cards, and owner admin colors were aligned to the Orderly palette.
- Cache-busting iframe route added: `/dashboard.html?v=orderly-brand-v2`.
- Public headers added so key static files do not remain stale in browser/CDN cache.

## Latest Local Commits In Deploy Source

- `1c25bdebb9befc9915e1afee51bb25cfc12e0d11` - Apply Orderly brand logo and colors
- `87fd727de4a66331481da8a741dac682fd32b263` - Bust dashboard cache for brand refresh

## Validation Performed

- Production build passed after the brand patch.
- Production deployment succeeded.
- Public URL returned the new purple CSS token `#b33cff`.
- Public logo URL `/orderly-logo.png` returned HTTP 200.

## Important Note

The current deployed source lives locally in the Codex workspace under the deployment project. A direct `git push` to GitHub was attempted, but GitHub HTTPS login prompt was cancelled, so full source sync requires GitHub CLI/authentication or a completed browser credential prompt. This state document preserves the exact current product and deployment memory in the GitHub repository.
