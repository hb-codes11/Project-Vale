# Vale contributor guidance

## Product
An offline-first custom new tab. Preserve a fast, calm experience with an original design. Harsh owns the implementation and product decisions. Explain code and trade-offs when helping with new modules.

## Architecture
WXT with Vite, React, strict TypeScript, Tailwind, Lucide. Browser APIs belong in an explicit adapter in lib/ as features need them. Pure logic stays separate from UI. Prefer small modules with clear responsibilities.

## Privacy and security
No analytics or automatic network requests by default. Bundle assets and code locally; never embed credentials. Only request necessary extension permissions. Validate URLs and imported data before using them. Keep production CSP strict. Future optional external services must be explicit and documented.

## Workflow
Use a scoped branch for each feature. Review the diff, run npm run check and perform a manual Chrome test before proposing merge. Update relevant architecture and privacy documentation when behavior changes. Hermes/Nemotron can review changes independently. Report findings with concrete evidence and explain fixes; never claim checks that were not run.
