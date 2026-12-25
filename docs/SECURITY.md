# Security

## Design

- **Static site only**: no server, no database, no secrets in the build.
- **No accounts**: learner data stays in the browser.
- **No third-party scripts or trackers**.
- **Optional AI keys** are stored only in this browser's settings and excluded from export files. Requests go directly from the browser to the provider the learner selected.
- **Content Studio**: protected by a local passphrase. Only a hash of the passphrase is stored: SHA-256 where the Web Crypto API is available, with a non-cryptographic FNV-1a checksum fallback on insecure origins. The Studio is kept out of the learner navigation; editor links sit on the Profile and About pages.

## Known limitation: Studio protection is local

The deployed site is static, so the Studio gate cannot be a real security boundary. The FNV-1a fallback is not a cryptographic hash; it is only a convenience check for a local workflow gate, never for secrets. Anyone who can run JavaScript on the page can inspect the bundled content and local overrides. The gate is a workflow guard, not server-side authentication. Do not put private or sensitive material into content files or Studio overrides.

## Input handling

- Imported backups are validated and parsed as JSON with size limits; they are not executed. Import asks for confirmation before replacing data.
- Notes and answers are rendered as text (React escapes them). Markdown-style formatting in lesson content is limited to a small internal renderer; raw HTML is not inserted.
- AI provider URLs and keys are user-supplied and kept local. The offline tutor is the default and always available.
- Explanations displayed with AI replies carry the label "AI-generated · not verified by Atlas".

## Dependencies

Runtime dependencies are limited to React, React DOM, React Router DOM and Fontsource fonts. Keep them updated and review `npm audit` after changes.

## Reporting

If you find a security problem, open an issue on the GitHub repository without including personal data or API keys.
