# Budini Alumni Mobile Showcase

Budini Alumni is a mobile app for verified members of the Budini Secondary School alumni community. This Expo demo shows how its community feed brings announcements, campaigns, events, and opportunities together. It uses sample posts and stores RSVP choices in memory.

[See the full app screens and project overview](https://mutaka-rodney-portfolio.mutakarodney2.workers.dev/work/budini/)

## Code to explore

| File | What it shows |
| --- | --- |
| [Feed model](src/feedModel.ts) | An adapted version of the app’s feed merger. It keeps the order within each source and gives items distinct keys across sources. |
| [Mobile UI](App.tsx) | Text search, category filters, an empty state, and an RSVP interaction. |
| [UI primitives](src/ui/Primitives.tsx) | Shared React Native buttons, fields, and screen layout adapted from the full app. |
| [Feed tests](tests/feed.test.mjs) | Ordering with uneven inputs, attachment selection, and filtering. |

## In the full app

The Django REST API uses PostgreSQL for member and community records and JWTs for session authentication. I test permissions at three levels in Budini.

- **Role.** Member actions and staff workflows have separate permissions.
- **Record.** The API checks which profiles, requests, and records each account may access.
- **Field.** Serializers control which fields members can submit or update.

The showcase runs locally with sample data and needs no backend, account, or API key.

## Run it

Use Node.js 22.18 or newer.

```sh
npm ci
npm run web
```

Use `npm start` for a compatible Expo device or emulator. Run `npm test` for the feed tests, `npm run typecheck` to check types, or `npm run build:web` to generate a static web build in `dist/`.
