# Kandake Café

An independent website concept for the social café in the courtyard of Teleki House in Târgu Mureș, Romania. Built with React, TypeScript, Vite and Tailwind CSS.

![Two guests at a gingham table in front of the Târgu Mureș skyline](docs/preview.webp)

## Explore the courtyard

- Tap the sun for evening light. Choose **Bună!** or **Szia!** to change the language. The header also offers English, Romanian and Hungarian.
- Follow the gingham cloth to a café receipt and open the story behind the name.
- Browse the illustrated menu. Each item opens two ways to order in three languages.
- Swipe the hanging posters or use their arrows. Turn the middle poster over to read about a past event.
- Scroll through the guest reviews, swipe a quote, or choose an illustrated guest. The quote links lead to the sources.
- In **Visit us**, choose **Invite a friend**. Add a personal note and save a 1600 × 1050 PNG made in the browser.

On a phone, scroll up to bring back the navigation. Swipe a phrase card to switch between the two phrases. The site uses native scrolling. Visitors who prefer reduced motion can use the same controls without the scroll choreography. To link to a particular language, use `?lang=ro` or `?lang=hu` before a section link such as `#menu`.

## Run locally

Use Node.js 24.16.0 and npm. No account, API keys, or backend are required.

```sh
npm ci
npm run dev
```

| Command | Result |
| --- | --- |
| `npm run build` | Type-check the frontend and produce the static `dist/` site |
| `npm run preview` | Preview the production build locally |
| `npm run demo` | Generate the self-contained `demo/Kandake-Cafe.html` for offline viewing |
| `npm test` | Build, exercise the three languages in Chrome, and run accessibility checks |
| `npm run test:journey` | Check scroll effects, touch gestures, keyboard focus, reduced motion, and 46 viewport sizes per language |
| `npm run test:demo` | Rebuild and test the portable HTML with networking disabled |
| `npm run format` | Format the frontend and tests |

Browser tests use the installed Chrome through Playwright Core. Set `BROWSER_CHANNEL=msedge` to use Edge instead. The external map, Instagram and review sources need a live connection.

## Cloudflare Pages

Connect the `main` branch, leave the root at the repository root, build with `npm run build`, and serve `dist`. The Node version and Pages output directory are checked in.

[Cloudflare Pages setup and verification](docs/Cloudflare.md)

## Edit the content

| Content | Source |
| --- | --- |
| Navigation, greetings and contact | [content.ts](src/content.ts), [Greetings.tsx](src/Greetings.tsx) |
| Café story | [Story.tsx](src/Story.tsx) |
| Menu and ordering phrases | [counter.ts](src/counter.ts) |
| Past events | [programme.ts](src/programme.ts) |
| Reviews and source URLs | [guestbook.ts](src/guestbook.ts) |
| Visit information and invitation | [visitCopy.ts](src/visitCopy.ts), [Invitation.tsx](src/Invitation.tsx) |
| Lettering and visual assets | [Wordmark.tsx](src/Wordmark.tsx), [Art.tsx](src/Art.tsx), [artwork](src/artwork/) |
| Typography, palette and motion | [style.css](src/style.css), [useJourney.ts](src/useJourney.ts) |

This is a design concept. The illustrated visitors, city collage, food imagery and posters are original concept artwork. Confirm current offerings, contact details, wording, and creative assets with the café before an official launch.

[Research and references](docs/Research.md) · [Third-party notices](public/THIRD_PARTY_NOTICES.txt)
