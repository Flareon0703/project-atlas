# Privacy

Atlas is local-first and account-free by design. This page explains what is stored and where.

## What Atlas stores

All learner data is stored in the browser on the device:
- Profile settings: nation, year or stage, subjects, goals, display name (optional), profile frame.
- Progress: lesson steps, completed lessons, scores, XP, levels, streak days, badges.
- Revision data: flashcards, spaced-repetition dates, mistakes list, study plan history.
- Notes and writing-workshop drafts.
- Settings: voice mode, speech speed and volume, voice overrides, text size, easy-read font, high contrast, reduce motion.
- Optional AI settings: provider choice, base URL, model name and API key.
- Content Studio: passphrase hash (not the passphrase) and local content overrides.

Storage uses IndexedDB when available, with localStorage or in-memory fallback.

## What leaves the device

- **Nothing** during normal use. There are no analytics, advertising, tracking pixels, third-party scripts or Atlas servers.
- **Optional online AI**: if you enter your own provider key and send a message in the tutor panel, that message and a summary of the current lesson are sent directly from your browser to the provider you chose. The provider's own privacy policy then applies. Keys are never sent to Atlas and are excluded from exports.
- **Speech**: voices come from your browser or operating system. Atlas does not send text to a speech server.

## Export and import

Export My Data downloads a JSON file with your profile, progress, notes, settings and badges. It never includes your AI API key or the Studio passphrase. Import validates the file and asks before replacing local data.

## Children's privacy

Atlas is designed for school-age learners. Because there are no accounts, no email addresses and no personal data sent to Atlas, no learner personal data is collected by the operator. A display name is optional and stays on the device.

## Deleting data

Profile → Reset learner data removes progress, badges, notes and the profile from this browser. Clearing this browser's site data also removes everything. Export a backup first if you want to keep it.

## Changes

This document is part of the source code. Update it in the same change as any feature that changes what is stored or sent.
