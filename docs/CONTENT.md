# Updating content

1. Edit the typed files in `src/content` and `src/config/site.ts`.
2. Keep English and Brazilian Portuguese in the same object.
3. Do not add a job, metric, client or availability claim unless it is confirmed.
4. After changing resume facts, run `node scripts/generate-resume.mjs`.
5. Update `docs/UNCONFIRMED.md` when a pending item is confirmed.

Availability is hidden while `siteConfig.availabilityConfirmed` is `false`.
