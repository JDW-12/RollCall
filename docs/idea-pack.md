# Roll Call: business plan and idea pack

Status: 16 December 2026. This is the single handover document for Roll Call. It brings together the product as built, the vision, the business model, the corrected numbers, the costs, the plan and the open decisions. Where it disagrees with an older doc in this repo, this document wins (see section 22).

---

## 0. Read this first (for an AI picking this up)

**Who you're working with.** A solo, non-technical founder in the UK. Their strengths are finance and data, and they can handle marketing and getting the word out. They need help with product and the technical build. Until now the code has been written by Claude (Claude Code) working in this repository.

**How they want to work:**

- Act as a rigorous, honest mentor. Don't default to agreement. Point out weak assumptions and blind spots, explain why, and suggest a better route. Challenge only where it matters.
- **"There is no such thing as no."** Don't answer an ambitious idea with reasons it can't be done. If something is hard, explain how to make it possible: the workaround, the order to do it in, and what it costs.
- Plain, short British English. Show the working behind every number.
- **Never ask for, or accept, API keys or secrets in chat.** The founder enters them directly into Vercel's environment variables.
- Finish things before starting new ones (see the rule in `docs/todo.md`).

**Where things are:**

| What | Where |
|---|---|
| Code | GitHub `JDW-12/RollCall` (also reachable as `JDW-12/rollcall`), branch `main` |
| Live app | https://rollcall-henna.vercel.app. Vercel auto-deploys every push to `main` |
| Interactive plan page (vision, mind map, revenue calculator, costs) | https://claude.ai/artifact/6Nb1H42gYK89hd2y5sdfcd |
| Work list, in priority order | `docs/todo.md` |
| Older docs | `docs/product-spec.md`, `architecture.md`, `design-system.md`, `business-plan.md`, `roadmap.md`, `go-to-market-london.md`, `legal-and-compliance.md`, `metrics.md`, `marketing-plan.md`, `launch-runbook.md`, `deployment.md` |

**Not to be confused with:** the founder's separate removals business ("JDW Remoovals"). Roll Call is a completely separate project and repo. Never mix the two.

---

## 1. Roll Call in one paragraph

Roll Call is the home of UK amateur sport. It started as the app for your crew, not your sport: the weekly group of 4 to 20 mates who play five-a-side, book a padel court, play a fourball, train together or watch the race. That group currently runs on WhatsApp and bank transfers. Roll Call replaces the chasing (who's in, who dropped, who owes) with a pinned session and a share link. It then makes playing addictive: a FIFA-style player card rated out of 99 that levels up with real games, special cards for big moments, and a season table to argue about. The vision is to widen that into one app for every sport a UK adult plays. You organise your crews, find and book the venue, log the game, level up your card, share it and get coached by an AI that knows your crew and your history. The core app is free. Money comes from bookings, card payments, an optional yearly Pass, club and venue tiers, and later brands.

**The tagline on the plan page:** "Every sport you play. One card. One app."

---

## 2. The problem and the people

**The organiser** (around 27, hybrid office job, London). Runs the Tuesday 7-a-side or the Thursday padel four. Books the pitch, chases numbers, fronts £70 to £120 a week, and is always owed money by at least two people. Dropouts the night before are the worst part: the game goes short and they cover the cost. If setting up a session takes more than a minute, they go back to WhatsApp.

**The member** (around 24). Won't install an app for a kickabout, but will tap a link. Likes the banter, wants to know if they're playing, and wants paying to be one tap. Usually in several other crews, which makes them the growth engine.

**Why existing apps miss them:**

- Spond is for youth clubs and parents.
- Playtomic is a venue booking app, rated about 1.3 stars on Trustpilot over refunds and no-shows.
- Footy Addicts is for strangers at drop-in games.
- Golf apps sell subscriptions most casual golfers don't want.
- Strava has no booking, no crew organising and no card.
- EA FC has the card everyone grew up on, but it's virtual.

Nobody puts these together for adults.

**Why now:**

- UK padel players went from about 400k to 860k in 2025 (LTA).
- England has about 11 million football players.
- 53% of UK 18 to 34s now choose fitness over nightlife.
- Strava clubs grew about four times in 2025.
- Gen Z makes up 27% of F1 fans.
- The padel booking layer is contested: Padel Mates has taken venues from Playtomic, and Playskan launched in January 2026.

---

## 3. What's built today

**Status: not launched.** The app is live on Vercel and has demo data, but there are no pilot crews yet and no real money moving. Code is up to date at commit `396d780` (28 September 2026). Nothing has been built since.

### The core loop (working)

1. **Pin it.** The organiser sets venue, time, cost, spots and a commit-by deadline.
2. **Tap in.** Mates tap in from a share link. No install, just a name. When it's full, people join a reserve list and are promoted automatically when someone drops.
3. **Turn up.** The organiser ticks who played. Late drops (inside 24 hours by default) and no-shows still owe their share.
4. **Rate it.** Three-tap votes after the game: player of the match, ran the hardest, worst miss. The wording changes per sport, and organisers can rename categories.

### Built features

- **Season crew table.** Points: +3 for turning up, +2 per top vote, +1 per second vote, −2 for a late drop, −3 for a no-show. Also form (4.0 to 10.0), streaks and a "Sick Notes" leaderboard.
- **Player cards.** Peer-rated, 0 to 99, with tiers: Elite 85+ (holographic foil), Gold 72 to 84, Silver 60 to 71, Bronze or "Sick note" under 60. Rendered as 1200×630 share images.
- **Ledger.** Exact split to the penny, pence-only maths, mark as paid.
- **Stripe Connect card payments.** Built, but the fee setup loses money (see section 8).
- **Reminders and calendar.** Daily email reminders before the deadline, a WhatsApp nudge for organisers, `.ics` downloads and a subscribable calendar feed per crew.
- **Share cards.** WhatsApp link previews generated as images. Public previews of shared links include a "Start your own crew" action that tracks the referral.
- **Season awards page.**
- **Founder dashboard** (`/founder`) showing pilot metrics.
- **Side games:**
  - football team balancer (by form)
  - padel americano generator and scoreboard
  - golf Stableford card
  - race-weekend podium predictor (free, no prizes)
- **Club hub for football.** Leagues and cups, fixtures, results with goals, assists and manager ratings, and live league tables shared per division (from the league's own feed snippet or a pasted page).
- **Invite-only sessions.** Editing and deleting sessions.
- **Personal dashboard and sport icons.** A "stay logged in" cookie lasts 180 days.
- **Venue address finder** (Google Places or OpenStreetMap).
- **Golf (about half finished; it's the template for every other sport):**
  - shared course library with par and stroke index per tee
  - course-data API
  - scorecard photo scanning using Claude
  - course banner and paper-style scorecard
  - clubhouse leaderboard and scores against par
  - highlights (birdies, longest drive, balls lost)
  - golf-specific card and awards
  - live "Play" mode with GPS yardages on a satellite map (needs a `MAPTILER_KEY` on Vercel Production)
- **Demo mode.** Without a database the app runs with demo data and one-tap sign-in at `/demo`.

### Stack

- Next.js 16 (App Router, server actions; middleware lives in `src/proxy.ts`), React 19, TypeScript and Tailwind 4.
- Drizzle ORM on libsql: a SQLite file locally, Turso in production. Migrations apply automatically.
- Zod for validation, Vitest (about 206 unit tests) and Playwright end-to-end tests.
- Email through Resend, payments through Stripe Connect, and Anthropic's API for scorecard scanning.
- Pure business rules live in `src/domain/`, with tests. Money is integer pence. Times are Europe/London.

### Design ("floodlit")

- **Feel:** a five-a-side pitch under floodlights. Dark ground, one pitch-green accent (`#35d07a`), and big condensed numbers.
- **Fonts:** Barlow Condensed for display, Instrument Sans for body text, IBM Plex Mono for labels.
- **Influences:** EA FC Ultimate Team cards, Strava's dark mode and Sky Sports graphics.
- **The rule:** if a screen could be a CRM with the copy changed, it's wrong. See `docs/design-system.md`.

### Known gaps before launch

These come from the September audit; the full list is in `docs/todo.md`.

- **Bugs:**
  - "Last hole done" does nothing in golf play mode.
  - Padel and race crews get a football League tab.
  - The predictor locks at the wrong time and uses a hard-coded grid.
- **Security:**
  - The sign-in code throttle never triggers.
  - The season page is public and its URLs are guessable.
  - An open redirect has come back.
  - Several settings fail open in production when env vars are missing.
  - Two server functions have no access check.
  - Any crew can overwrite a shared league table.
  - There are no security headers.
  - Invite-only sessions still leak in three places.
- **Reliability:**
  - Migrations run at every cold start.
  - Reminders can send twice.
  - Functions probably aren't running in London.
  - There's no CI, no error pages and no error tracking.
- **Privacy (UK GDPR):** no account deletion, no data export, no privacy or terms pages, no 18+ check, no retention purge, and no email opt-out.
- **Reach:** guests who joined from an invite link usually have no email, so reminders don't reach them. Web push is needed.

---

## 4. The vision: the home of UK amateur sport

Nine branches, taken from the plan page's mind map. Status: **built**, **next**, later, or moonshot.

1. **Player card.** The centre of the app. Built: crew-rated card, tiers, foil. Next: a rating engine using real stats, special cards, reveal animation. Later: compare against friends, age group or the whole UK. Moonshot: printed NFC cards.
2. **Social.** Built: WhatsApp share cards. Next: public profile and trophy cabinet; follows, kudos and a moments feed; share to Instagram and TikTok. Later: Team of the Week by area; "find a fourth", done safely.
3. **Sports hub.** Built: football, padel, gym (sessions only), race weekends. Next: finish golf as the template; one sport engine; tennis, pickleball, squash, karting. Later: netball, hockey, rugby, cricket, running, Hyrox, climbing. Moonshot: darts, bowling, trips.
4. **Booking.** Built: split payments by card. Next: venue search and map; affiliate links. Later: Playtomic and partner APIs; our own booking for small venues; standing slots for reliable crews.
5. **AI coach.** Next: golf caddie (GPS, wind, your bag); gym PT (plans and progress); voice and hands-free scoring; golf competition mode. Later: photo form checks and nutrition; swing and lift tracking.
6. **Video.** Next: weekly crew recap video; card reveal and PB clips. Later: automatic highlight reels; football clip match reports. Moonshot: Seedance walk-out clips; full-match tracking from Veo footage.
7. **Crews (the core).** Built: sessions, RSVPs, reserves, late-drop rules, ledger, leagues and cups, invite-only sessions. Next: push notifications and offline use. Later: tournaments and events.
8. **Money.** Built: card fee (it needs changing). Next: booking commission; the Roll Call Pass. Later: club tier; venue software; brand challenges; merch.
9. **Trust.** Next: security fixes; export and delete my data; verified stats that unlock higher ratings; a reliability score. Later: safe meet-ups and women-only games.

**The growth loop:** Book → Play → Stats → **Card levels up** → Share → Mates join → Book.

The card is the engine. People play FIFA to watch a number go up. If your real-life number goes up after a real game, and your mates can see it, they'll want one too. Every share card is also an advert.

**What each app covers today:**

| App | Organise crews | Book venues | Player card | Social feed | AI coach | Many sports |
|---|---|---|---|---|---|---|
| Playtomic | Matches | Yes | Level 0–7 | Some | No | Racquet only |
| Strava | Clubs | No | No | Yes | Some | Endurance |
| EA FC | No | No | Yes, virtual | No | No | Football |
| Spond | Yes | No | No | No | No | Yes |
| Playfinder / OpenPlay | No | Yes | No | No | No | Yes |
| 18Birdies / Arccos | Groups | Tee times | Handicap | Some | Yes | Golf |
| Veo / Hudl | Teams | No | Stats | No | Analysis | Team sports |
| **Roll Call** | **Built** | Planned | **Built v1** | Planned | Planned | 5 built, 20 planned |

**The moat:**

- The crew brings its own players, so there's no cold start.
- A player identity across sports, which no single-sport app can copy.
- An adult casual brand that lives in the group chat.
- A coach that knows your crew and season, which a standalone AI caddie can't see.

---

## 5. The player card, and how the rating works

**On the personal dashboard, top to bottom:**

1. The card, with a sport switcher.
2. Your biggest stats (best score, PBs, streak, turn-up rate).
3. A trophy cabinet of special cards.
4. Your crews and what's next.
5. Your sports (tap one to open that sport's page).
6. The coach's tip for the week.

**The formula:**

```
Sport rating  = 99 × your percentile among UK players of that sport
Small samples shrink towards the average until you've played enough:
              skill = (n × yours + 5 × average) ÷ (n + 5)     n = games logged
Athlete score = your sport ratings, weighted by how much you play each
              + 1 for each extra sport rated 60 or more (up to +3)
```

| Sport | Skill measure | Rating method | Verified by |
|---|---|---|---|
| Golf | Handicap Index | 99 − 1.1 × (handicap + 5). Scratch = 93, 10 = 83, 18 = 74, 28 = 63, 36 = 54 | Official handicap, crew-signed cards |
| Padel, tennis, pickleball, squash, badminton | Match results | Glicko-2, shown as a percentile. Provisional until 10 matches. Seeded from a Playtomic level or LTA rating if linked | Opponents confirm the score |
| Football, rugby, hockey, netball | Votes + stats + results | 50% quick attribute votes after the game, 30% stats per game against your position, 20% results adjusted for the opposition | Crew votes, organiser-confirmed stats |
| Cricket | Batting and bowling | Average, strike rate and economy against league level, shrunk by innings played | Club scorebook or league site |
| Running | Race and parkrun times | Age-graded % (World Masters tables), as a UK percentile | Strava or parkrun link |
| Gym and Hyrox | Lifts and times | Strength: DOTS score. Engine: Hyrox, 5k and 2k row times | Video of the lift or a gym partner |
| Karting | Best lap | 99 − 6 × % off the fastest lap for that track and kart class | Venue timing sheet |

**Rules:**

- **Anti-cheat caps.** Self-reported stats cap the card at 75. Crew-verified stats unlock up to 90. Linked or official records unlock 99. Unusual jumps get flagged.
- **Form.** If your last five games beat your average, you get an in-form card worth +1 to +3 for a week.
- **Fair comparisons.** You can compare against everyone, your age group, your crew or your area. The rating stays the same; only the comparison changes.
- **Special cards:** new PB, Man of the Match, Team of the Week, milestones (50th game, a year without a late drop), hero moments (hole-in-one, hat-trick, sub-20 5k, 100kg bench), most improved, season awards, and a printed NFC card.
- **IP.** EA owns "FIFA", "Ultimate Team" and its card shapes. Roll Call uses its own card design, names and shapes, and trademarks its own. Same feeling; nothing copied.

---

## 6. Sports and the sport engine

| Wave | Sports | Status |
|---|---|---|
| 1: core five | Football (5, 7, 11-a-side), padel, golf, gym, race weekends | Built; golf about half finished, gym is sessions only |
| 2: courts and tee times | Tennis, pickleball, badminton, squash, karting, cricket nets | Next |
| 3: teams and training | Netball, hockey, rugby, cricket, running, cycling, Hyrox, CrossFit, climbing | Later |
| 4: social | Darts, pool, bowling, crazy golf, Topgolf, basketball, volleyball, trips | Moonshot |

**One sport engine, not twenty apps.** Each sport is a config on shared parts: scoring, positions, stats, card attributes, booking sources, look. Golf is being finished to the full spec and then becomes the template. Once the engine exists, a new sport should take about a week instead of two months.

**Golf's remaining work:**

- the satellite map live on production
- offline score saving
- a "My bag" page with carry distance per club
- hole data where OpenStreetMap has none (a paid provider later, or crowd-sourced pins)
- accessibility on the play screen
- competition mode for the coach

The football redesign is paused until golf is done.

---

## 7. Booking: find and book near you

There are three steps. Each works on its own and earns money.

1. **Search and link out (weeks).** A venue map by sport and area. "Book" opens the venue's own system through an affiliate link (3–8%), and the session is pinned to the crew automatically.
2. **Partner connections (months).** Live availability inside Roll Call:
   - Playtomic has a third-party API that each club switches on itself, so padel clubs are signed up one at a time.
   - Then Playfinder (600+ venues), ClubSpark (LTA tennis), golf tee sheets and leisure operators.
3. **Our own booking for the long tail.** Village tennis clubs, cricket nets, school pitches and halls still take bookings by phone. Give them free booking software, take a fee per booking (5–10%), and sell a paid tier for extras.

| Sport | Where booking lives today | Route in |
|---|---|---|
| Padel | Playtomic, MATCHi, Padel Mates (over 90% of UK clubs) | Playtomic third-party API, club by club; add the crew and card layer they don't have |
| Football | Playfinder, Powerleague, leisure centres | Playfinder partnership, affiliates, our own booking for school and council pitches |
| Tennis, pickleball | ClubSpark, park courts, clubs | ClubSpark partnership, our own booking for small clubs |
| Golf | Club tee sheets, GolfNow | Tee-time affiliate first, club systems later |
| Karting | Each chain's own site | Affiliate and group booking; lap times feed the card |
| Badminton, squash, nets | Leisure centres, OpenPlay, phone | Operator partners, our own booking for the rest |

**Social and networking:**

- Profiles: public, friends-only or private.
- Follow, kudos and comments, like Strava. Group chat stays on WhatsApp.
- **"Find a fourth"** is safety-first: friends of friends first, then verified local players with a good turn-up record. Public venues only, women-only options, and one-tap block and report.

---

## 8. AI coach, analysis and video

**Principle: the right AI for each job, behind one internal AI layer.** Any model can then be swapped without a rewrite. The founder is happy to use several providers.

| Job | Tool | Cost per use | Notes |
|---|---|---|---|
| Coach chat, caddie tips, gym plans, debriefs | Claude (already in the app), with GPT-6 Astra tested alongside | 0.3p–1.5p a tip | A fast model for in-round tips; the top model for debriefs and plans; prompt caching |
| Voice coach | The phone's built-in speech first, premium voices later | Free to a few pence a round | Also hands-free scoring: "put me down for a five" |
| Form photos, body progress | The coach model reading images | 0.5p–2.5p a photo | Analysed then deleted; explicit consent |
| Swing and lift video | On-phone body tracking (MediaPipe), then the coach explains | 1p–3p a video | Joint angles, hip turn and bar path are measured, not guessed |
| Football clip reports | Coach model with clip frames and match stats | 5p–20p a report | A note per player and three things to work on |
| Full-match tracking from Veo footage | Open-source player and ball tracking on rented GPUs | £2–5 a match | Sold per match. Heat maps, distance, shape |
| Card reveals, highlight reels, weekly recap | Template video rendered by code | Under 1p | Free for everyone |
| Cinematic AI clips (walk-outs, celebrations) | Seedance 2.0 API | 8p–£1.30 per 5-second clip | Pass holders only, capped. Your own photo only, labelled as AI |
| Launch marketing videos | Higgsfield ($19–129 a month) | Monthly | Made by hand for ads and socials |

**AI prices assumed** (September 2026, $1 = £0.75):

- Model rates per million tokens, input/output: Haiku 4.5 $1/$5, Sonnet 5 $2/$10, Opus 5 $5/$25.
- Seedance 2.0 costs $0.022–$0.34 a second.
- GPT-6 Astra launched on 3 September 2026.

**Golf caddie:**

- your bag
- GPS, hazards, wind and weather (Open-Meteo, which is free)
- advice that takes your handicap into account
- a round debrief

**Competition mode** switches the caddie to yardages only for any round that counts for handicap or a competition, because device advice breaks the Rules of Golf. Confirm the details with England Golf.

**Gym PT:**

- weekly plan with sets, reps and progression
- PB detection that triggers a new card
- later: form checks from photos and video, nutrition guidance with guard rails, and Apple Health, Strava and Hevy import

**Football analysis ("pro analysis for Sunday league"):** done in steps, and each step waits until people use the one before.

1. **Tagged clips.** Upload 10–30 second clips of key moments. The coach combines them with Roll Call's data (who played, goals, ratings, the manager's system) to produce a match report, a note per player, and three things to work on.
2. **Import Veo event data**, if Veo allows exports.
3. **Full tracking from raw footage.** Only once clubs are paying.

Only your own players are analysed, each one opts in, and it's priced for clubs.

**Safeguards:**

- Body photos and health data are special category data under UK GDPR. They need explicit consent and a DPIA.
- Photos are deleted after analysis, and there's a one-tap delete-everything.
- 18+ only.
- Nutrition guidance is general, never medical, with flags for disordered eating and referral to a GP.

**The coach's edge:** it knows your crew, your season, who you play with and how you played last week.

**First P2 idea to build: the AI season story in WhatsApp.** A weekly recap card posted into the group chat, written from the crew's real data. It's cheap, it spreads, and it strengthens the core loop.

---

## 9. Business model

The core app is free, so organisers bring their crews. There are no ads and no selling of data.

| Stream | Who pays | Price | Starts |
|---|---|---|---|
| Booking commission | Venue | 3–8% affiliate; 5–10% on our own booking; **4% blended** in the model | Booking step 1 |
| Card payment fee | Member, shown up front | **Change to:** Stripe's fee passed on, plus a flat **20p** Roll Call fee | Before any real card payment |
| Roll Call Pass | Players | **£39 a year including VAT**: AI coach, GPS, AI clips, deeper stats, card designs | After the coach ships |
| Club tier | Team managers | **£150 a team a year including VAT**: clip match reports and player reports. Full-match tracking is extra, per match | With football analysis |
| Venue software | Small venues | Free booking; **£59 a month + VAT** for extras | Booking step 3 |
| Brand challenges | Sports brands | Sponsored challenges and cards. Speculative, so only counted above 50,000 players | From about 50k players |
| Printed cards and merch | Players | £9.99 NFC card: £8.33 after VAT, about £4 to make and post, **£4.33 margin** | Any time |
| Tournaments and events | Entrants | A fee for skill competitions | After a solicitor signs off |

### The card fee problem, and the fix

The built setup is Express accounts, destination charges, and 2.5% + 20p. It **loses money**. On a £9 share:

1. Our fee is 42.5p. After VAT that's 35.4p.
2. Stripe's card fee is 1.5% + 20p = 34.1p, and the platform pays it on destination charges.
3. That leaves **1.3p** per payment, or about 31p a month for a crew making 24 payments.
4. Express Connect then costs about **£2.94** per crew a month: £2 per active account, plus 0.25% of payouts and a fee per payout.
5. Net result: about **−£2.63 per crew per month**.

**The fix:**

- Switch organisers to **Standard accounts with direct charges**, so Stripe bills the organiser's account and the platform pays no Connect fee.
- Add Stripe's fee to the member's price so the share still arrives whole. A £9 share becomes £9.54.
- Take a flat 20p Roll Call fee, which is 16.7p after VAT.
- That earns **about £4.00 per crew per month** at 24 payments.

The code to change is in `src/lib/actions/stripe.ts` (account and charge type) and `src/domain/fees.ts`. Confirm both fee rules with Stripe UK first.

### The Pass, per sale

| Step | Amount |
|---|---|
| Price including VAT | £39.00 |
| Remove VAT | £32.50 |
| Bought on the web (minus 1.5% + 20p) | £31.72 |
| Bought in an app store (minus 15%, under the small business programme) | £27.63 |
| Blended at 50/50 | **£29.67 a year, or £2.47 a month** |

| AI cost per Pass holder per month | |
|---|---|
| In-round tips: 4 rounds × 40 tips × 0.3p | 48p |
| Debriefs: 4 × 7p | 28p |
| Chat: 30 × 0.8p | 24p |
| Gym plans: 4 × 3p | 12p |
| Photos: 4 × 1.5p | 6p |
| **Coach total** | **£1.18** |
| AI video (2 Seedance clips × 15p) | 30p |
| **All AI** | **£1.48** |

**Margin per holder:** about **£0.99 a month** at £39. At £49 it would be about £1.63. Free players cost about 2p a month (5 capped messages × 0.4p). Club clip reports cost about 80p per team a month.

### VAT

- Consumer prices include 20% VAT, so we keep 1/1.2 of them.
- Registration is compulsory above £90,000 turnover, which is about 10,000 players.
- **Register voluntarily now**, so VAT on freelancer, agency and solicitor invoices can be reclaimed. Without it, the agency build costs £516k instead of £430k.

---

## 10. The revenue model

The default assumptions are the plan page calculator's, and every figure there shows its working.

**Assumptions:**

- **Players and Pass:** players = active players each month. 4% buy the Pass, at £39 including VAT, with 50% of sales through app stores.
- **Bookings:** 20% of players book through us, twice a month, at £10 a head, on 4% commission.
- **Card payments:** crews = players ÷ 10. 50% of crews pay by card, making 24 payments a month at 20p each (÷ 1.2 VAT), with no Connect fee.
- **Clubs and venues:** 2 club teams per 1,000 players at £150 a year. 1 venue per 1,000 players at £59 a month.
- **Brands and merch:** brands pay £0.10 per player, counted only above 50k players. Merch margin is £0.04 per player.
- **Costs:**
  - Hosting and services: £25 + 2.74p per player. That covers Vercel £20 + 0.6p, Turso £5 + 0.4p, email 0.07p, maps 0.2p, golf data 0.32p, video storage 0.9p, monitoring 0.25p.
  - AI: £1.18 per Pass holder for the coach, 2p per free player, 30p per Pass holder for video, and 80p per club team.

**Monthly results:**

| Monthly (£) | 1k players | 10k | 100k | 1M |
|---|---|---|---|---|
| Bookings | 160 | 1,600 | 16,000 | 160,000 |
| Card payments | 200 | 2,000 | 20,000 | 200,000 |
| Roll Call Pass | 99 | 989 | 9,890 | 98,900 |
| Club tier | 21 | 208 | 2,083 | 20,833 |
| Venue software | 58 | 577 | 5,774 | 57,738 |
| Brand challenges | 0 | 0 | 10,000 | 100,000 |
| Merch and events | 40 | 400 | 4,000 | 40,000 |
| **Revenue** | **577** | **5,775** | **67,747** | **677,471** |
| Running costs (hosting and AI) | 132 | 1,099 | 10,765 | 107,425 |
| **Left for a team** | **445** | **4,676** | **56,982** | **570,046** |

**What this means:**

- At 10,000 players, a full team of 8 (£67,100 a month) would lose about £62,400 a month. That's why the team grows with revenue instead of being hired up front (see section 12).
- **Break-even** is solved over the whole model:
  - about **104,000 active players** for a team of 6 (£58,742 a month)
  - about **118,000** for a team of 8 (£67,100 a month)
- Card payments and bookings are about half of revenue at every size. Getting the Stripe fix and booking step 1 right matters more than the Pass.

---

## 11. Costs

### What's left to build

Estimates are ±30% and assume a senior full-stack engineer using AI coding tools.

| Work package | Engineer weeks |
|---|---|
| Audit fixes: security, reliability, CI, monitoring | 5 |
| Finish golf: offline saving, bag, GPS data, competition mode | 4 |
| Design overhaul, built in (designer extra) | 4 |
| Player card v3: rating engine, special cards, share renders | 6 |
| Social: profiles, follows, feed, kudos, reporting, privacy | 7 |
| Sport engine plus 12 new sports | 14 |
| Sign-in: passkeys and password | 2 |
| Booking steps 1–2: search, map, affiliates, partner APIs | 8 |
| Booking step 3: our own booking, venue dashboard, payouts | 8 |
| AI coach phase 1: golf and gym, voice, caps | 6 |
| AI phase 2: photo form checks, nutrition safeguards | 4 |
| Football clip analysis and uploads | 5 |
| Video: reveals, highlight reels, Seedance clips | 6 |
| App Store and Google Play apps, push, Health data | 6 |
| Pass, club tier and venue billing; Stripe account switch | 3 |
| **Total** | **88 engineer weeks + 16 designer weeks** |

### Four ways to pay for the build

| Route | Working | Cash | Time |
|---|---|---|---|
| Founder + Claude Code | Designer 16 wk × 5 × £450 = £36,000. Specialist freelancers (payments, native apps, security) 16 wk × 5 × £550 = £44,000. Plus about £150 a month for tools | **£80,000** + tools | 12–15 months |
| Two hired engineers | 2 × £85,000 × 1.18 × 44/52 = £169,700. Recruiter fees £30,600. Designer £36,000 | £236,300 | 10–11 months |
| Freelancers | 88 × 5 × £550 = £242,000. Designer £36,000 | £278,000 | About 7 months with 3 engineers |
| Agency | 88 × 5 × £850 = £374,000. Designer 16 × 5 × £700 = £56,000 | £430,000 | 6–8 months |

### One-off and yearly business costs

| Item | Cost | When |
|---|---|---|
| ICO data protection fee | £52–78 a year | Now |
| Company registration; accountant | £50–100 once; £1,500–3,000 a year | Now |
| UK trademark ("Roll Call" and the card design) | £170 + £50 per extra class | Now |
| AI coding tools | £75–150 a month | Now |
| Solicitor: terms, privacy, payments and gambling opinions | £5,000–15,000 | Before booking and tournaments |
| DPIAs (ratings, health, video) | £2,000–5,000 | Before the gym coach and video |
| Penetration test | £4,000–10,000 | Before public launch |
| Accessibility audit (WCAG 2.2 AA) | £3,000–8,000 | Before public launch |
| Targeted code review by a senior engineer | £1,500–3,000 | Just before launch |
| Insurance: cyber, professional indemnity, public liability | £1,000–3,000 a year | Before events |
| App stores | Apple £79 a year; Google $25 once | With native apps |

---

## 12. Team and staffing

**The rule:** hire only when the money left after running costs pays for the next person. Salaries include 18% employer costs, so an £85,000 engineer costs £8,358 a month.

| Active players | Team | Monthly cost | Left over |
|---|---|---|---|
| 1,000 | Founder + Claude (founder unpaid) | £150 | £295 |
| 10,000 | + a contractor 2 days a week | £3,750 | £926 |
| 25,000 | 2 people (founder on £30k, 1 engineer) | £11,608 | £119 |
| 50,000 | 3 people + designer 1 day a week | £23,008 | £471 |
| 75,000 | 5 people | £40,459 | £2,271 |
| 104,000 | **6 people (recommended full team)** | £58,742 | £520 |
| 118,000 | 8 people (first plan) | £67,100 | £143 |

**Does each role need to be a person?**

- **Founder.** Product, decisions, the first 100 crews and investors. Claude builds, drafts and analyses.
- **Engineers.** At least one human who owns the code once real money moves through it. First hire at about 25k players, or when card payments go live. Two or three are enough up to about 100k players.
- **Designer.** A contractor now (about £36k for the card system, brand and each sport's look). Full-time only at about 75k players.
- **Growth and community lead.** At about 50k players. The founder does it until then. Standing at the side of a padel court can't be automated.
- **Support and moderation.** AI handles most of it. The founder, then the community lead, handles serious cases.
- **Finance and legal.** An accountant and a solicitor on call, not staff.

**The founder's situation and advice already given:**

1. **Find a technical co-founder paid in equity:** 15–35%, 4-year vesting with a 1-year cliff, and a shareholders' agreement. Places to look: Entrepreneur First, Antler, YC co-founder matching.
2. Until then, keep building with Claude, plus a **fractional senior engineer** for reviews.
3. Get **SEIS advance assurance**. Investors get 50% income tax relief on up to £250k.
4. **Register for VAT voluntarily.**
5. Keep every account (GitHub, Vercel, Stripe, Turso, domains, Apple and Google) **in the company's name**.

---

## 13. Funding routes

| Route | Total | What it buys |
|---|---|---|
| **Bootstrap**, 12–15 months | **£135,300** | Designer £36,000; specialist freelancers £44,000; legal and compliance £12,000; security and accessibility audits £10,000; tools and hosting £6,000; London pilot and marketing £15,000; contingency 10% £12,300. Founder keeps all the equity; pace depends on their hours |
| **Pre-seed**, 18 months (recommended) | **£725,300** | 2 founders at £40k (£141,600); 2 engineers at £85k (£300,900); growth lead for 1 year (£53,100); recruiter fees £38,700; designer £36,000; legal and audits £25,000; hosting, AI and tools £20,000; marketing £60,000; contingency £50,000. Builds the card, social, coach and booking step 1, and proves London |
| **Seed**, 24 months | **£2,483,800** | 10 people averaging £70k (£1,652,000); recruiter fees £126,000; marketing £300,000; hosting and AI £120,000; legal £60,000; contingency £225,800. The full hub: 20 sports, our own booking, native apps, AI video, two cities |

The older business plan's £400–600k pre-seed was set before the hub vision. The seed round is easiest to raise once pilot retention is proven.

---

## 14. Competition

| Competitor | Built for | Roll Call's angle |
|---|---|---|
| Spond (4M MAU, 1.5M UK) | Youth clubs and parents | An adult casual brand, peer ratings and banter, cards |
| Playtomic (about 80% of UK padel venues; €65M raised) | Venues, booking, finding strangers | The crew is the unit, not the court. Dropout accountability, cards, many sports. We connect through their API rather than fighting it |
| Footy Addicts | Strangers at drop-in games | Your own group, no fee disputes |
| Capo | Football organisers | Many sports, plus the fun layer |
| 18Birdies, Arccos, Golfshot | Golf stats and AI caddies ($40–199 a year) | Golf as one sport in a crew app; a coach that knows your crew |
| Strava | Endurance and social | Booking, crews, cards and team sports |
| Fitbod, Future | AI personal training | A PT inside the app you already use with your mates |
| Veo, Hudl, Trace, Pixellot | Match video and analysis | Sunday-league price, and it's tied to the team's own data |
| **WhatsApp + bank transfer** | Everyone | **The real competitor.** We don't replace the chat; every action sends a card back into it |

---

## 15. The hard parts, and how each is solved

| Hard part | How we do it |
|---|---|
| Playtomic runs most padel bookings | Connect through their third-party API club by club, and win on what they don't do: crews, cards, split payments, the coach. Offer clubs our crews as regular bookings |
| Booking is spread across hundreds of systems | Links and affiliates first, partner APIs next, our own free booking for the long tail. Each step earns money on its own |
| People could fake stats | Verification caps (75 / 90 / 99), opponents confirm results, unusual jumps get flagged |
| 20 sports is a lot to build | One sport engine and one card system with per-sport config. Golf is the template |
| AI costs money every time it's used | A fast model for tips, the top model for depth, caching, daily caps on the free tier. A Pass holder costs £1.48 a month against £2.47 a month of income |
| AI can't watch a full 90-minute match | Tracking software measures the match on rented GPUs for a few pounds, then the AI explains the numbers. Tagged clips deliver most of the value from day one |
| Generated video is expensive | Reveals, reels and recaps are rendered from templates for under 1p. Seedance clips are a capped Pass extra |
| Body, health and diet data are sensitive | Explicit consent, on-phone analysis where possible, delete after analysis, one-tap delete-everything, 18+ only, GP referral |
| Meeting strangers has to be safe | Friends of friends first, verified profiles, turn-up records, public venues only, women-only games, one-tap block and report |
| Golf advice breaks the Rules in counting rounds | Competition mode: yardages only |
| EA owns FIFA and Ultimate Team | Our own design, names and shapes, trademarked |
| Paid predictions and prize pots are gambling | Predictors stay free. Tournaments are run as skill competitions with entry fees, after a solicitor signs off |
| Camera, health data and push work better in an app | Wrap the web app for the App Store and Google Play (Capacitor or Expo): one codebase, native camera, Apple Health and Health Connect, push |
| Doing everything at once | Waves. Each phase has a "done when" line, and the next starts only when it's met |
| Messages don't reach guests | Web push plus an install prompt, and ask guests for an email or push permission after their first session |

---

## 16. Legal and compliance (UK, not legal advice)

- **Gambling Act 2005.** The predictor is free with no prizes. Side pots are recorded as a memo only; Roll Call never holds, collects or pays out stakes. Paid tournaments need a solicitor's opinion first.
- **Payments (PSRs 2017).** Roll Call never holds money. Stripe Connect is the licensed provider, and there's no wallet or stored balance.
- **UK GDPR.**
  - Register with the ICO before the pilot grows.
  - Peer ratings are personal data about other people, so individual votes are never shown.
  - Promised but not yet built: account deletion ("former member"), data export, retention purge, privacy and terms pages, 18+ check, email opt-out, and Anthropic listed as a processor.
  - Health and body data are special category data: DPIA plus explicit consent.
- **18+ only.** No parent and child model.
- **Rules of Golf.** Competition mode, as above.
- **IP.** Trademark "Roll Call" and the card design. Don't copy EA's names or shapes.

See `docs/legal-and-compliance.md` for the detail.

---

## 17. Roadmap

The five phases below were dated in September 2026 for the pre-seed route. **Those dates have slipped.** It's now mid-December and phase 1 isn't done. Reset the dates from today. The "done when" lines still stand. On the bootstrap route, each phase takes roughly half as long again.

1. **Foundation.** Security and reliability fixes, finish golf, card v3 with the rating engine and special cards and share-to-Instagram, designer starts, passkey sign-in, Stripe switch, privacy basics. *Done when: golf is finished, the new card is live, and 15 pilot crews play weekly.*
2. **Social and coach.** Profiles, follows, kudos, moments feed. AI coach phase 1 for golf and gym, with voice. App Store and Google Play apps with push. The sport engine, plus tennis, pickleball and running. *Done when: 1 in 3 players shares a card each month, and half of Pass trialists use the coach weekly.*
3. **Book near you.** Venue search and map, affiliates, Playtomic connection for partner clubs. Football redesign and tagged-clip reports. The rest of wave 2. The Pass goes on sale. *Done when: bookings earn money every week, and 100 London crews are active.*
4. **Venues and clubs.** Our own booking for small venues, venue software, club tier, highlight reels, tournaments, find-a-fourth with safety features. *Done when: 25 venues take bookings through Roll Call, and 300 crews are active.*
5. **The hub.** Waves 3 and 4, full-match tracking, Seedance clips, Team of the Week by area, printed NFC cards, brand challenges, a second city. *Done when: about 104,000 active players (a team of 6 pays for itself).*

### Before launch: the checklist, in order

1. P0 security and reliability fixes (`docs/todo.md`).
2. The Stripe switch: Standard accounts, direct charges, a 20p fee.
3. Privacy basics: delete my account, download my data, privacy and terms pages, 18+ check.
4. Claude's own security review of the changes.
5. **A human code review**, targeted at payments, sign-in and sessions, personal data, and database and backups. It's done by a fractional senior engineer for £1.5–3k, just before launch.
   - **Give them:** read access to GitHub (or a zip snapshot), a 3–4 page briefing doc, a test copy with Stripe in test mode and test logins (organiser, member, guest, non-member), an NDA and a short contract.
   - **Ask for:** a severity-rated report, a debrief call, and a half-day re-check after the fixes.
   - **Never give them:** the live database, real user data, live Stripe keys, Vercel env values, or the founder's own logins.
   - Before the public launch, a full CREST-certified penetration test.
6. Launch to **15 pilot crews** in London: 6 football, 4 padel, 2 golf, 2 gym, 1 race-weekend.

### Pilot success at week 12 (`docs/go-to-market-london.md`)

- At least 11 of 15 crews still pinning sessions without a prompt.
- The median pin takes under 60 seconds.
- 60% of members tap in within 48 hours.
- Turn-up rate above 85%.
- Rating completion above 50%.
- At least 5 new crews started from share cards.
- Zero unresolved money disputes.
- **If fewer than 8 crews are active, stop and rework the core loop before spending on growth.**

---

## 18. Go-to-market (London first)

- **Find organisers in person:**
  - captains at Powerleague and Goals leagues (Shoreditch, Mill Hill, Wembley, Beckenham)
  - regular fours at Rocket Padel, Padium and Padel Social Club
  - Footy Addicts regulars who want their own group
  - alumni groups and workplace teams
  - spin-off crews from run clubs
- **The pitch** (under a minute, pain first): "How often does someone drop the night before and leave you short?" Set up their next session on their phone there and then, and send the share card into their WhatsApp group on the spot.
- **Growth.** The share card is the ad. The target is one new crew started by a member for every three pilot crews.
- **Content.** TikTok and Instagram, made from the product's own output: season award reels, Sick Notes leaderboards, card reveals, organiser stories. No paid ads before retention is proven.
- **Venues.** "We can show you crews that turn up to 90% of their sessions. Give them a standing slot; give them your dead Tuesday 2pm and they'll fill it." No exclusivity deals.
- **Density.** Stay in London until there are 300 active crews.

---

## 19. Metrics

The full definitions are in `docs/metrics.md`. Track these:

- weekly active crews (north star)
- time to first pin
- invite response
- turn-up and no-show rates
- reserve fill
- settlement within 7 days
- rating completion
- week 4, 8 and 12 retention
- share cards sent per session
- crews started from shares

Later add: card shares per player, coach weekly use, Pass conversion, booking revenue per week, and active players (the figure the revenue model runs on).

---

## 20. Decisions

### Made

- Web app first (PWA). Wrap it for the app stores later.
- Members join with zero install. WhatsApp stays the chat.
- The core app stays free.
- Card fee: switch to Standard accounts, direct charges and a 20p fee.
- Sign-in: passkeys plus an optional email-and-password login, built at the **end** of the current block. The email code stays as the fallback.
- Golf is finished first and becomes the template. Football redesign paused until then.
- Paid golf GPS data provider only once it's affordable. OpenStreetMap until then.
- Use the best AI model for each job, behind one internal layer.
- Code review waits until just before launch.
- Predictors stay free, with no prizes.

### Waiting on the founder

1. **Funding route:** bootstrap (about £135k), pre-seed (about £725k) or seed (about £2.5M).
2. **Rewrite three roadmap non-goals** the hub needs: "no booking engine", "no player-finder" and "no subscriptions". The Pass is a yearly price, which fits the older "priced per season" idea.
3. **Contract a card and brand designer** (about £36k).
4. **AI coach phase 1 scope** (golf and gym first?), how it's paid for (free with caps in the pilot, then the Pass), and which models.
5. **Co-founder search**, and company admin: VAT, ICO, SEIS advance assurance, trademark.
6. **Add `MAPTILER_KEY`** to Vercel Production and redeploy.
7. **What to build next:** P0 fixes, finishing golf, or the player card.

---

## 21. A mentor's view: the risks to keep in sight

These aren't reasons to stop. They're the things that decide whether the vision happens.

1. **Breadth versus proof.** The vision covers 20 sports, booking, social, AI and video. None of it matters until 15 crews use the core loop every week. Phase 1's "done when" is the only milestone that counts right now.
2. **Break-even needs scale.** Roughly 104,000 to 118,000 active players before a full team pays for itself. That's the reason to grow the team in step with revenue, and why outside investment is likely needed to get there faster.
3. **Half the revenue depends on two things not yet working:** the Stripe fee fix, and bookings (which aren't built). Prioritise these over the Pass.
4. **Solo and non-technical.** Claude can write the code. Once real money moves through it, a human needs to own it. That's the case for a technical co-founder or a fractional engineer before launch.
5. **Dates have slipped.** Reset the plan from today, and keep each phase's "done when" honest.

---

## 22. Where older docs disagree with this one

| Older doc says | Current position |
|---|---|
| `roadmap.md`: no booking engine, no player-finder, no subscriptions, no native apps in v1 | The hub vision needs all four. Waiting on the founder's decision (section 20) |
| `business-plan.md`: card fee 2.5% + 20p nets about £5 a crew | Wrong. It loses about £2.63. The fix earns about £4 (section 9). A correction note is already in that file |
| `business-plan.md`: pre-seed £400–600k, two founders | Now £725k for the hub, or £135k bootstrapped. Currently a solo founder |
| `README.md`: "No card payments yet", "No push or email reminders yet" | Out of date. Stripe Connect and email reminders are built. Push isn't |
| Plan page phase dates (from September 2026) | Slipped; reset from today |

---

## 23. Glossary

| Term | Meaning |
|---|---|
| Crew | A regular group of 4 to 20 people who play together |
| Session / pin | One occasion: venue, time, cost, spots, deadline |
| Tap in | RSVP "in" from the share link |
| Reserve | Waiting list, auto-promoted when someone drops |
| Late drop | Dropping inside the crew's window (default 24 hours) or after the commit-by deadline: still owes, −2 points |
| No-show | Held a spot but didn't play: still owes, −3 points |
| Sick note | Banter name for late drops and no-shows, and for the bottom card tier |
| Stableford | Golf scoring: points per hole against par, adjusted for handicap (2 for net par, 3 for net birdie, and so on) |
| Americano | Padel format with rotating partners, scored by points |
| Pass | The optional £39-a-year upgrade |
| Express / Standard account | Two kinds of Stripe Connect account. Express charges the platform a monthly fee per account; Standard doesn't |
| Destination / direct charge | Who Stripe bills for the card fee: the platform, or the organiser's account |
| DPIA | Data protection impact assessment, required under UK GDPR for high-risk data |
| SEIS | Seed Enterprise Investment Scheme: tax relief that makes early UK investment easier |

---

## 24. Sources behind the figures

- LTA and UK padel participation reports for 2025 (860k players).
- Sport England, for football participation.
- Playtomic's third-party API documentation (third-party.playtomic.io).
- Market reports on UK padel booking apps for 2026.
- Playfinder's site (600+ venues).
- OpenRouter's and anikuku's Seedance 2.0 pricing guides.
- flowith's guide to Higgsfield pricing.
- OpenAI's GPT-6 Astra announcement (3 September 2026).
- Turso pricing for 2026: Developer $4.99, Scaler $24.92, Pro $416.58.
- Stripe's published UK pricing. Card fee 1.5% + 20p; Express Connect about £2 per active account a month plus payout fees. Some UK payout figures were from search results and are unconfirmed, so confirm them with Stripe.
- AI model prices from Anthropic's pricing as of September 2026.

Figures marked as assumptions in the model are estimates, not measured data. Replace them with pilot data as it comes in.
