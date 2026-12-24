---
name: open-stay
description: Turn the sample forest cabin site into the owner's own booking site. Fits the name, logo, colors, copy, cabins, prices, walking trails, the place used for the sunrise, extras, contact details, tab titles and share image to the stay, connects database and storage, copies the cabins, prices, booking questions, stay details and photos into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their stay details, asks to fit the site to their stay, connect a database or storage ("DB 연동해줘"), receive real bookings, edit cabins, prices, trails or photos in the admin, or asks why the admin does not open, why a sunrise time looks wrong or a booking was not received.
---

# Open the stay

The tables, migrations and admin already exist; only the database and storage are
not connected. What visitors see now is a sample from `src/lib/sample-stay`, and
booking requests stay in their own browser. This skill makes that sample the owner's
stay, then moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with business details, or "우리 숙소에 맞게 바꿔 줘": fit the site first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:stay` succeeds and reports 0 new items (safe to rerun) |
| Admin account | The owner can sign in |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/sample-stay/items.ts`. Note what is filled in, what is blank and what still
   says Dew Point, 듀포인트 or a placeholder. If the site is already live, change it in the admin
   instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank
   lines, each cabin's window direction, size, people and extra-person price, weekday and
   weekend prices, the walking trails with the minutes measured on foot, the exact place
   (latitude and longitude, or a map link you can read them from), when a trail is closed,
   where and when fire is allowed, extras, bank account, map link, owner, business number and lodging number, a logo and
   photos if they have any, and the admin email and password (step 9). Do not ask again
   for what was given. If the owner says to decide or leaves something open, keep the
   sample there and list it at the end. Keep working on what is already known.
3. **Fit the site to the stay.** Change every place in the table below, then open the
   home, `/rooms`, one cabin, `/morning`, `/reserve`, `/guide` and `/location` at 1440px and 390px.
   `grep -rni "dew point\|dewpoint\|듀포인트" src docs/brand` must find nothing except the browser storage key in `src/lib/sample-stay/kept.ts`; rename that too.
4. **Say what will happen.** A database and a public file storage will be created, the
   site copied in, and switched to the real one at the end. The setup message or a request
   to connect is the approval for the remaining steps, migration included: go on without
   asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Call `setup_database`, then `setup_storage` with `"public": true`, and run
   every returned `nextSteps`. Keep the existing schema, `src/server/db/index.ts`,
   `src/server/storage/index.ts` and `src/lib/image.ts`; do not install a generic
   scaffold over them.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the stay.** Run `pnpm seed:stay`. It uploads the photos and registers the cabins,
   weekday prices, booking questions and stay details. The sample bookings are made up, so
   they are not copied: every night starts open. It never overwrites what the owner edited.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing, and
   `APP_URL` (the deployed address in `upsert_envs`, `http://localhost:<PORT>` in `.env`).
   Put `SITE_URL` (the deployed address) in `upsert_envs` only. Set the admin path with
   `pnpm admin:path` and register `NEXT_PUBLIC_ADMIN_BASE_PATH` too. Keep an existing
   secret, since changing it signs everyone out.
9. **Admin account.** The owner chooses the email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD`, run `pnpm admin:create`, which
   removes both lines on success. Never invent or show them.
   See `src/services/admin/.ai.md`.
10. **Block taken dates.** Block every date already sold elsewhere and every closed day in
   관리자 → 가격과 막기. **Do not switch to live while a date already sold elsewhere is still
   open on the calendar**: ask about it by name.
11. **Check, then publish.** Locally compare the home, a cabin and the calendar with what you
   checked in step 3 (or the sample), send one booking request with an extra, confirm it in 관리자 → 예약,
   cancel it and delete it. Run `pnpm run validate` and `pnpm test`, commit, push, publish
   and open the live site.

## What to change for the business

Use only what the owner gave. Never invent years in business, reviews, awards,
certifications, facilities or walking distances; leave out what is unknown and list it at
the end.

| What | Where |
| --- | --- |
| Name, intro, contact, address, check-in and check-out, house guide, refund, bank account, business numbers | `stay` in `src/lib/sample-stay/items.ts`. Header, footer and the guide screens follow it. The refund rows and times are placeholders: use the owner's. |
| Name, tab titles and search descriptions | `src/lib/seo/site-config.ts` (also the app name) and `buildMetadata` in `src/app/(app)/*/page.tsx` |
| Cabins, window direction, people, minimum nights, weekday prices | `rooms` in `items.ts`. `week(weekdays, friday, saturday)` sets the prices. Replace the sample cabins; do not mix them with real ones. |
| Sunrise and trails | `morning` in the same file. `latitude` and `longitude` are the stay's own place in Korea. `walks[].minutes` is the one-way walk to the spot where the guest watches the sun: use times the owner measured, never a guess from a map. `wait` is how early to arrive. Then compare one date on `/morning` with a published sunrise time for the nearest city. |
| Closed trails and fire | `morning.closed` and the 난로와 불 row in `house`. These are safety rules, so use only the owner's words. Leave the sample sentence when they have not decided and list it at the end. |
| Firewood, breakfast basket, late check-out and other extras | `extras` in `items.ts`. `per` is `stay`, `night` or `person` (each person, each night). `checkOut` changes the leaving time. |
| What guests are asked | `questions` in the same file |
| Getting there | `location` in the same file, with a map link in `mapUrl` |
| Words about this place | `grep -rn "오두막\|숲\|전나무\|개울\|능선\|난로" src/services src/app src/lib/sample-stay src/lib/seo` |
| Colors | The `:root` block under "새벽의 오두막" in `src/app/globals.css`, the same background in `src/app/manifest.ts` and `themeColor` in `src/app/layout.tsx`. Keep text contrast at 4.5:1 or more. |
| Heading font | The `@fontsource` packages imported in `src/app/layout.tsx` and `.storybook/preview.tsx`, `--display-font` in `src/app/globals.css`, and the width setting in `Wordmark` |
| First photo | `hero.windows`, four seasons, each with `image` (16:9) and `mobileImage` (4:5). The left half (the lower third on phones) must be dark and empty for the name and the date. The owner may use one photo for all four. If the window sits elsewhere, set the numbers in `.window-wall` in `globals.css`. |
| Forest through the seasons | `forest.images`, four photos of one view. With only one photo, take `Forest` out of `src/services/app/page/home/index.tsx`. |
| Photos | `public/stay/`, with a 640px copy named `-s`. Use the owner's photos and set their sizes. Without photos, keep the sample ones that still fit and give the owner the list of what to replace. |
| Logo lettering and mark | `Wordmark` and `BrandMark` in `src/lib/components/brand-mark.tsx` |
| Favicon, app icon | `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:stay` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded files. |
| Photos point to an old storage | Remove `.agents/state/seed-files.json` and run it again before anything is registered. |
| "숙소 정보가 아직 없어요" after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SITE_MODE` out, publish, finish step 7, then switch again. |
| Something did not change on a rerun | Intended: cabins, questions and details the owner edited or deleted are never overwritten. Edit them in the admin. |
| A sunrise time looks wrong | Latitude and longitude are swapped or belong to another place. A hill in the east also delays the sun beyond the computed time; keep `morning.note`. |
| Admin sign-in fails only on the live site | `APP_URL` must be the exact address the owner opens. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live site looks like the one just checked, except that every night not blocked is open. Give the full admin address and
  say where things are: 예약 to confirm requests, 가격과 막기 for prices and closed days,
  오두막과 사진, 숙소 정보 for the first screen, trails and every guide text.
- Nobody is notified automatically. The owner opens 예약, confirms, and calls or texts the
  guest. Payment is a bank transfer after confirming; there is no online payment.
- Bookings taken by phone or on another service are not synced. Block those dates in
  가격과 막기 right away.
- Whatever is still a sample (cabins, trails, AI-made photos) must be replaced with the
  real place before taking bookings.
- Names and phone numbers are kept until the owner deletes them. The consent text promises
  one year, so delete old bookings with 개인정보까지 완전히 지우기.

## Do not

- Do not switch to live before step 7 succeeds.
- Do not edit `src/lib/sample-stay` to change a live site. Use the admin.
- Do not delete `src/lib/sample-stay` or `public/stay`: stories and tests use them.
- Do not remove the primary key of `resource_slots` or write a booking without its slots:
  that table is what stops two guests from getting the same night.
