# BingeBound

**Portfolio Video:** https://drive.google.com/file/d/1Pd_glA1jpAqxiblmesVmMHKbos2Su5V_/view?usp=sharing 

**Team:** Lilah Leal, Product Owner · Austin Hammond, Architecture Lead · Ben Anderson, Delivery Lead

**Repo:** https://github.com/lilileal-code/Group4Project

**Live demo:** https://lilileal-code.github.io/Group4Project/#/

---

# BingeBound — Business Case

> **When:** Week 1 · **Owner:** Lilah Leal · **Done when:** every item in the SVC Self-Check at the end is true.
>
> **Sponsor decision:** Go / No-go · **By:** James Lyst · **Date:** 22 October 2026
>
> **Filled-in Example:** `docs/examples/business-case-example.md`

The Business Case answers one question: *should we do this at all?* Keep it to about one page — detailed requirements belong in the Spec.

---

## 1. Problem

**Who is affected?** 
College students and young adults who watch shows and movies across several streaming services and countries.

**What's wrong today?** 
Titles they mean to watch next live in notes, screenshots, and half-remembered chats. The list is not searchable, status (want / watching / finished) is missing, and it disappears when the note app changes. Many apps only list popular content, leaving out lesser-known titles, especially from different countries. To keep things organized people tend to use unorganized notes or multiple apps to get what they need.

**How will we know it worked?** 
At least 70% of the team’s test users add five or more titles and mark a status within the first week of the demo.

---

## 2. Proposed Solution

A simple personal watchlist: sign in, add a title by name, set a status, make notes on each title, and search or filter your own list. During and after a series is finished, the user will be able to rate the series out of ten to further their completed status section sorting options. BingeBound will give its users one searchable and organized location that can track titles across multiple services, reducing the need for multiple lists or remembering what they planned to watch. No social feed and no streaming catalog in the first version.

---

## 3. Options Considered

*Always compare against doing nothing — it's the baseline every other option has to beat. Mark the one you recommend.*

| Option | Description | Pros | Cons |
|--------|-------------|------|------|
| Do nothing | Keep using notes and memory | Zero effort | List stays unorganized, hard to read, and unsearchable |
| Option A   | Use Letterboxd or a streaming app’s list | Already built | Requires another account; list is not ours |
| Option B (recommended) | Build BingeBound, a small personal watchlist | Team owns the design; fits the term | Must stay small or it will not be finished in time |

---

## 4. Can We, and Is It Worth It?

*Answer honestly. If any answer is a clear "no," stop and rethink.*

| Question | Answer |
|----------|--------|
| **Will people actually use it?** | Yes, the pain of unorganized lists is real and the action (add a title) makes it easy with one step. |
| **Can we build it with what we have?** | Yes. Three students, free hosting, no paid APIs required. |
| **Can it be done in time to matter?** | Yes if scope stays on one user’s list. Social or catalog features would slip the demo. |
| **What does it cost?** One-time and per year — include ongoing costs such as hosting. | One-time: team time this term. Ongoing: $0 if we stay on GitHub Pages / free tier. |
| **What do we gain?** Say which benefits are measurable, and how much. Don't invent precise numbers. | A finishable course project and an organized list test users can actually search and manage easily. Success measure is in Section 1. |
---

## 5. Recommendation

Approve Option B (BingeBound). Waiting means the team starts implementation without a locked scope, and the demo date does not move.

---

## SVC Self-Check

- [x] **Simple** — fits on about one page; no tech stack or screen details.
- [x] **Valuable** — the problem names a specific group and a specific pain, not a solution; success is a measurable outcome, not a feature list.
- [x] **Complete** — "Do nothing" is compared; ongoing costs are included; the recommendation is one clear choice with a reason to act now; the sponsor has decided.

---

# BingeBound — Specification

> **When:** Week 1 (Section 0), Week 2 (the rest), refined in Week 3 · **Owner:** Lilah Leal · **Done when:** every item in the SVC Self-Check at the end is true.
>
> **Version:** 1.0
>
> **Approved on:** 12/09/2026 **by:** Product Owner: Lilah Leal · Architecture Lead: Austin Hammond · Delivery Lead: Ben Anderson
>
> **Filled-in Example:** `docs/examples/specification-example.md`

The Spec is the source of truth for *what* you're building. Write it so a teammate — or an AI agent — could build from it without asking you a question.

---

## 0. Constitution

*2–3 rules this product must never break, no matter what feature is added. If a rule wouldn't stop any feature, it isn't doing its job.*

| # | Principle | Why it exists |
|---|-----------|---------------|
| 1 | Every title, status, and note stays private to the signed-in user. No public profiles, follower graphs, or activity feeds. | A social layer would turn a one-term personal list into a product we cannot finish or moderate. |
| 2 | The user types the title. No streaming-catalog APIs, scrapers, or auto-import from Netflix/IMDB in the first release. | An external catalog adds keys, rate limits, and scope we do not control and do not need for the demo. |
| 3 | The public demo must load for the instructor on a free GitHub Pages (or equivalent free) URL with no paid account and no secret the team cannot commit. | If the demo only runs on one laptop or a paid host, the sponsor cannot review it and the project fails the course bar. |
---

## 1. Problem & Evidence

**Problem and success:** Movie and TV fans in one household keep a plan-to-watch list, but no simple app holds American and international titles in one place. They jump between apps and paper. Success is one private list they can add to, mark as watching or done, and find again without a second app.

**Evidence:** *(3–5 short conversations or observations with people like your user, outside your team, plus the Week 3 prototype test. Real quotes or what you saw, not opinions.)*

| ID | What we heard or saw | From whom |
|----|----------------------|-----------|
| E1 | “I keep a list on my phone and another on paper. I still forget what I meant to watch.” They opened Notes, then a handwritten list, to find one title. | Close family, in person |
| E2 | “American stuff is in one app. The Korean and Spanish shows are in a different list. I never open both.” | Close friend, text |
| E3 | Updating status (want to watch / watching / finished) is the annoying part. With so many unorganized titles, the list goes stale. | Family who share the same list, in person |
| E4 | "I don’t want followers or a feed. I just want my list.” They had tried a social movie app and stopped. | Same group, when asked about Letterboxd-style/IMDB apps |
| E5 | Viewed the sample entries and the add title screen. She tried adding a title, paused on the word "American," then said "U.S. would be clearer." Used the choices after that and successfully created a new title. | Cousin, in person, 11/05/2026 |
| E6 | On the series screen, they pointed out that the international option should be free text because they wanted to specify where the series was internationally (e.g. seperating Korean series from other countries). | Friend, over the phone via screenshare, 11/05/2026 |
| E7 | Used the Plan to Watch, Watching, and Completed home screen filters. Asked what the Dropped and On Hold filters would be used for. After explaining, they used it to mark one of the shows. Liked the notes option and gave it a 10/10. | Sister, in person, 11/05/2026 |
| E8 | Asked before opening prototype if they'd need to make an account once it's fully finished. Continued when told that their info will be stored on their device. Tapped the X on one of the cards expecting it to delete. Overall, thought it was a solid start. | Uncle, in person, 11/05/2026 |
**Riskiest assumption:** People will type titles by hand instead of searching a catalog. If they refuse to type, the no-API rule sinks the product. We find out by watching a friend add three mixed titles (one American, one international) in the Week 3 prototype.
**Prototype Result:** They did as we hoped. They added a U.S. title and an international title by typing it in. The assumption holds for V1.
---

## 2. Scope

**In scope:** *(What this version will do.)*
- A private list of titles the user typed
- Fields: title, type (movie or series), language or origin (U.S. / international), status (Plan to watch / Watching / Completed / On Hold / Dropped), optional notes, episode tracker and rating bar.
- If type is Series, show episode progress as current / total, any status. If type is Movie, hide those fields.
- Optional note and a rating from 0 to 10 on any title, Movie or Series, any status
- Add a title, open it, change status, delete it
- Filter or search the list by title, type, origin, or status
- Sample data so the instructor can use the demo without signing in, clearly labeled as demo data
- Phone-width layout on a free static host
  
**Out of scope:** *(What it will NOT do. This list stops the AI build from adding extras.)*
- Streaming catalog search, IMDB, Netflix, or auto-import
- Public profiles, follows, ratings feeds, or comments
- Real accounts; device-only flags are acceptable in v1 if login cannot ship on Pages
- Release-date alerts and “what’s new this week”
- Recommendations or AI-generated lists
---

## 3. User Scenarios

*3–5 short stories of someone using the product. Tag each with a priority:*
- ***P1** — must have. Without it, the product doesn't solve the problem. Keep P1 to 1–2 scenarios that make a complete journey.*
- ***P2** — should have. The product still works without it.*
- ***P3** — nice to have. Cut first if time runs short.*

**S1: Add a mixed title to one list** — Priority: P1
- Actor: Adult who watches both U.S. shows and international shows
- Trigger: They finish a conversation and want to remember a title before they forget it
- Steps: Open the list, tap Add, type the title, pick movie or show, pick American or international, save
- Success outcome: The new title is on the list with the right type and origin
- Failure outcome: They cannot tell American from international, or the add form does not save

**S2: Find what to watch tonight** — Priority: P1
- Actor: Same person, or a family member sharing the idea of the list
- Trigger: They have time to watch and do not want to open three apps
- Steps: Open the list, filter to To watch, optionally filter international, open one title, mark it Watching or Finished
- Success outcome: They leave with one title and an updated status
- Failure outcome: Status does not stick, or the filter hides the title they just added

**S3: Clean up a finished title** — Priority: P2
- Actor: Same user
- Trigger: They finished the show and the list is cluttered
- Steps: Find the title, set status to Finished, or delete it
- Success outcome: It no longer appears in To watch
- Failure outcome: Delete or status change is unclear and the title stays in the way

  **S4: Open the demo without an account** — Priority: P1
- Actor: Instructor reviewing the project
- Trigger: They open the free URL
- Steps: Load the page, see sample titles including at least one international title, open one
- Success outcome: The demo works with no paid host
- Failure outcome: Blank page, login wall, or only American titles

---

## 4. Requirements & Acceptance Tests

*Write each requirement as one sentence using one of these [EARS](https://alistairmavin.com/ears/) patterns:*

| Pattern | Use it for | Template |
|---|---|---|
| Always | Rules that are always true | The system shall … |
| When | A user action or event | When [trigger], the system shall … |
| While | Behavior during a state | While [state], the system shall … |
| If … then | Errors and unwanted situations | If [condition], then the system shall … |


| ID | Requirement | Priority | Acceptance test (do → expect) | Evidence |
| --- | --- | --- | --- | --- |
| R1 | The system shall show a private list of titles, newest first. | P1 | Load home → sample cards visible; add “Parasite” → it is the first card. | E1, E7 |
| R2 | When the user adds a title, the system shall save title, country (U.S. or International), status, and type (Movie or Series). | P1 | Add Parasite, International, Watching, Movie → card shows those values. | E2, E5 |
| R3 | When the user sets status, the system shall use the words Plan to Watch, Watching, Completed, Dropped, or On Hold, and keep it after reload. | P1 | Set The Handmaiden's Tale to Completed, reload → status is still Completed. | E3, E7 |
| R4 | When the user taps All, To Watch, Watching, or Completed, the system shall show only titles in that status. All shows every title. | P1 | Tap To Watch → only Plan to Watch cards remain. | E7 |
| R5 | When the user types in Search titles here, the system shall filter cards by title as they type. | P1 | Type “para” → only Parasite stays. | E1 |
| R6 | If Save is tapped with a blank title, then the system shall not save a row and shall say “Type a title to save it.” | P1 | Save with an empty title → no new card; that message shows. | S1 failure |
| R7 | If a filter or search matches nothing, then the system shall say “No titles match. Clear filters.” | P1 | Search “zzzz” → that message and a way to clear. | S3 failure |
| R8 | The system shall label sample data as “Sample titles. Not your personal list.” | P1 | Read home → that sentence is visible. | E4, constitution 1 |
| R9 | The system shall load on a free public URL with no paid account, no secret, and no login wall. | P1 | Open the Pages URL in a fresh browser → list appears. | E8, constitution 3 |
| R10 | Where the screen is phone width, the system shall keep Add Title, filters, and Save usable with no sideways scroll. | P1 | View at 375px → no horizontal scroll; buttons at least 44px. | ASSUMPTION |
| R11 | When the user taps the X on a card, the system shall delete that title and keep it gone after reload. | P2 | Tap X on Squid Game, reload → it is gone. | E8 |
| R12 | The system shall not call a streaming or catalog API to fill titles. | P1 | Inspect the app → titles come from typed or sample data only. | Constitution 2, E5 |
| R13 | When the user saves a note or a rating from 0 to 10, the system shall show them on that title after reload. | P2 | Set rating 8 and a note, reload → both remain. | E7 |
| R14 | While type is Series, the system shall show episode progress as current / total. While type is Movie, the system shall hide episode fields. | P2 | Pick Series → 0 / 0 fields show. Pick Movie → they hide. | Prototype series screen |
| R15 | If the user asks to type a country instead of International, then the system shall still offer only U.S. and International in v1. | P2 | Add form → two country choices, no free-text country field. | E6 |

---

## 5. Open Questions

*The team's one list of unresolved questions — from any document or task. Don't let a builder or an AI guess. If the answer changes a document, update that document before marking the question Resolved.*

| ID | Question | Raised by | Owner | Status |
| --- | --- | --- | --- | --- |
| Q1 | Does v1 use real login, or device-only storage so the free host can demo it? | Spec | Team | Resolved: device-only in v1. No login. |
| Q2 | Is “origin” a two-value flag (American / international) or a free-text country? | Spec | Team | Resolved: not in v1. Two options, labeled U.S. and International. Revisit later. |
| Q3 | Prototype findings? | Team | Product owner | Resolved: E5-E8. Changes are U.S. label, five statuses, notes, rating 0-10, series episode tracker, no login. |

---

## Prototype Screenshots:

<img width="360" height="480" alt="View Parasite" src="https://github.com/user-attachments/assets/a2a0f1a7-0d8a-47d0-a191-42861736392b" />
<img width="360" height="480" alt="Home Page" src="https://github.com/user-attachments/assets/e69aa61c-8039-41f3-94a9-5ca7137b0a03" />
<img width="360" height="480" alt="Add Title" src="https://github.com/user-attachments/assets/c3e10717-cdb3-4b4a-a9ee-90bebe4f2565" />
<img width="360" height="480" alt="Add Title - Watching Series" src="https://github.com/user-attachments/assets/07109773-8b70-45d8-bd70-1c052cc899f0" />
<img width="360" height="480" alt="Add Title – 1" src="https://github.com/user-attachments/assets/e9523cf5-f76e-401e-af3e-54f2b8f40bf8" />


---

## SVC Self-Check

- [X] **Simple** — each requirement is one sentence in one EARS pattern; no jargon a new teammate wouldn't know.
- [X] **Valuable** — the Constitution has 2–3 principles that would actually stop a feature; the Evidence table has 3+ rows from real people outside the team, plus the prototype test; each P1 requirement cites evidence or a standard, or says ASSUMPTION; the riskiest assumption is named.
- [X] **Complete** — 3–5 scenarios, each with actor, trigger, steps, and both outcomes; P1 is 1–2 scenarios that make a complete journey; every requirement has a unique ID, a priority, and an acceptance test; no open question blocks a P1 requirement; the team has approved it.

---

# BingeBound — Style Guide

> **When:** Week 2, alongside the Spec · **Owner:** Delivery Lead (whole team approves) · **Done when:** every item in the SVC Self-Check at the end is true.
>
> **Version:** 1.0
>
> **Approved on:** 12/09/2026 **by:** Delivery Lead: Ben Anderson · Product Owner: Lilah Leal · Architecture Lead: Austin Hammond
>
> **Filled-in Example:** `docs/examples/style-guide-example.md`

The Style Guide tells every screen — and every AI agent — exactly how the product looks and sounds, so nobody has to guess. It targets **WCAG 2.2 AA** accessibility.

---

## 1. Brand & Voice

- **Brand principles:** This is a personal list, not a streaming app. No posters, no play button, no “what’s trending.” American and international titles look the same except for a small origin label. 
- **Tone:** Brief, plain, a little warm. Like a notebook, not a service announcement.
- **Button example:** “Add title,” not “Submit entry.”
- **Error example:** “Please type a title to save it,” not “Error 400.”
- **Logo:** Bookmark mark plus the word Bingebound, dark green on the sage page. `docs/reference/BingeBoundLogo.jpg` Don’t stretch it, recolor it, or add any other icons to it.

---

## 2. Colors

Background is `#e2ebd6`. Ratios are against that background unless noted.

| Name | Hex | Use | Contrast vs. background |
| --- | --- | --- | --- |
| Primary | `#1d441D` | Titles, selected filter, primary button, borders | 9.01:1 |
| Text | `#1d441D` | Body text | 9.01:1 |
| Background | `#e2ebd6` | Page background | — |
| Error | `#481a14` | Error messages and delete | 11.92:1 |
| Border | `#1d441D` | Borders of form fields and buttons | 9.01:1 (passes 3:1) |
| Accent | `#a4eac6` | Chip and bookmark fill only. Never text on the page. | 1.13:1 — fails as text |
| Surface | `#FFFFFF` | Cards and the add form | Dark green on white is higher than on the page |

White text on a primary button is 11.07:1. Dark green on an accent chip is 7.99:1. Do not put `#a4eac6` text on `#e2ebd6`.

---

## 3. Type & Spacing

One font family.

| Role | Font | Size | Weight |
| --- | --- | --- | --- |
| Heading 1 | system-ui, Helvetica, Arial | 24px | 700 |
| Heading 2 | system-ui, Helvetica, Arial | 18px | 700 |
| Body | system-ui, Helvetica, Arial | 16px | 400 |

* Spacing scale: 8 / 16 / 24 / 32 / 48px, from an 8px base. Card gap is 16px. Page padding is 16px. Do not use 12px or 20px.
* Max content width: 420px, centered. This is a phone column, not a 1200px dashboard.
---

## 4. Components

Every button, link, and field is reachable with the keyboard and shows a 2px primary outline on focus.

| Component | Rules |
| --- | --- |
| Button (primary) | Label “Add title” or “Save.” Fill `#1d441D`, white text, 8px radius, min height 44px. Hover: darken fill slightly. Focus: 2px outline `#1d441D` offset 2px. Disabled: 50% opacity, no click. |
| Button (secondary) | Label “Cancel” or “Clear filters.” White fill, `#1d441D` border, text `#1d441D`. Hover: background `#a4eac6`. Focus: same 2px outline. Disabled: 50% opacity. |
| Card | White surface, 1px `#1d441D` border, 8px radius, 16px padding. Title is Heading 2 in `#1d441D`. Origin and status are words, not color alone. Hover: border stays primary, background tints toward `#e2ebd6`. Focus: 2px outline if the card is a link. |
| Form field | Label above the field. White fill, 1px `#1d441D` border, 16px text. Focus: 2px primary outline. Error: border and message in `#481a14`, message under the field (“Type a title to save it”). Disabled: muted fill, no edit. |
| Navigation | One row: Bingebound wordmark in `#1d441D`, then filters (All, To watch, Watching, Finished). Selected filter uses `#1d441D` fill and white text. Unselected uses white and a `#1d441D` border. Focus: 2px outline on the chip. No hamburger in v1. |

Demo label sits under the title: “Sample titles. Not your personal list.”
---

## SVC Self-Check

- [x] **Simple** — 3–7 colors, no more than 2 font families, one spacing scale.
- [x] **Valuable** — every rule would change how a screen gets built; the brand principles actually rule things out.
- [x] **Complete** — every section is filled or marked "N/A because…"; every color meets its contrast target; components include hover, focus, disabled, and error states; the whole team has approved it.

---

# BingeBound — Data & API Design

> **When:** Week 3 (Sections 0–2), Week 4 (Sections 3–4) · **Owner:** Architecture Lead · **Done when:** every item in the SVC Self-Check at the end is true.
>
> **Version:** 1.1
>
> **Approved on:** 12/09/2026 **by:** Architecture Lead: Austin Hammond · Product Owner: Lilah Leal · Delivery Lead: Ben Anderson
>
> **Filled-in Example:** `docs/examples/data-api-design-example.md`

This document turns the Spec's nouns into data and its user actions into endpoints. If the built app and this document disagree, this document wins until it's deliberately changed. Unresolved questions go in the Spec's Open Questions.

Version 1.1 removes the User entity and login. Spec constitution item 1 and R9 forbid a login wall in v1. The course build stores titles on the device.

---

## 0. Database & Storage

**Database:** None in the course test build. Titles live in the browser (local storage), one list per device. A later System Implementation may use PostgreSQL, but v1 does not.

**Build option:** Simulated data layer. One JSON file of sample titles in `data/`, and functions in `data.js` that read and write the device list. No Supabase Auth, no user picker, no passwords.

**We store:** The titles on this device: title text, type, origin, status, optional note, rating, episode progress for a series, and the time it was added (so the list can sort newest first).

**We do NOT store:** Users, passwords, accounts, streaming catalog data, or anything fetched from Netflix, TMDB, or another API.

**Sensitive fields:** Title text, status, notes, and rating are personal. They stay on the device. Sample JSON is synthetic and labeled. Clearing site data clears the list. That matches Spec R9 and R10-style device storage.

---

## 1. Entities

**Key:** `PK` = identifies each row · `FK → Entity` = points to another entity's PK · `Unique` = no two rows can share this value.

There is one entity. There is no User.

**Entity: Title**

One movie or series on this device's list. The same title text may appear more than once.

| Field | Type | Key | Required? | Req ID |
|-------|------|-----|-----------|--------|
| id | text | PK | Yes | R1 |
| title | text | — | Yes; non-blank | R2, R6 |
| type | enum: `Movie`, `Series` | — | Yes | R2, R14 |
| origin | enum: `U.S.`, `International` | — | Yes | R2, R4, R15 |
| status | enum: `Plan to Watch`, `Watching`, `Completed`, `Dropped`, `On Hold` | — | Yes; default `Plan to Watch` | R3, R4 |
| note | text | — | No | R13 |
| rating | integer 0–10 | — | No | R13 |
| episode_current | integer | — | No; only when type is Series | R14 |
| episode_total | integer | — | No; only when type is Series | R14 |
| created_at | text (ISO date-time) | — | Yes | R1 |

**Foreign-key delete rule:** None. There is no parent entity. Deleting a title removes only that title (R11).

---

## 2. Entity Relationship Diagram (ERD)

```mermaid
erDiagram
  TITLE {
    text id PK
  }
```

One entity. No relationship.

---

## 3. Normalization Check

- [x] **1NF** — every field holds one value.
- [x] **2NF** — every field depends on the whole primary key.
- [x] **3NF** — no field depends on another non-key field.

**Intentional exceptions:** None. `episode_current` and `episode_total` are empty when type is Movie. They are not a second table because a title has at most one progress pair.

---

## 4. API Endpoints

These are the shapes `data.js` must return. There is no login. “Anyone” means the person using this browser.

| Req ID | Method | Path | Request | Success response | Errors | Who can call it |
|--------|--------|------|---------|------------------|--------|-----------------|
| R1, R4, R5, R7 | GET | /v1/titles | Optional search text, type, origin, status | 200 `{ items: [Title, ...] }` newest first. No match → 200 `{ items: [] }`. The screen, not this endpoint, shows “No titles match. Clear filters.” | 400 if a filter value is not in the enum | Anyone |
| R1 | GET | /v1/titles/{id} | Title id in path | 200 the Title | 404 `{ "error": "Title not found" }` | Anyone |
| R8 | GET | /v1/demo/titles | — | 200 `{ is_demo: true, label: "Sample titles. Not your personal list.", items: [Title, ...] }` | — | Anyone |
| R2, R6 | POST | /v1/titles | `{ title, type, origin, status, note?, rating?, episode_current?, episode_total? }` | 201 the saved Title, including `id` and `created_at`. Status defaults to `Plan to Watch` if omitted. | 400 `{ "error": "Type a title to save it." }` if title is blank. 400 if type, origin, or status is not in the enum. | Anyone |
| R3, R13, R14 | PATCH | /v1/titles/{id} | Any of status, note, rating, episode_current, episode_total | 200 the updated Title | 400 if a value is out of range. 404 if not found. | Anyone |
| R11 | DELETE | /v1/titles/{id} | Title id in path | 204 | 404 if not found | Anyone |

No `POST /v1/login`, `GET /v1/me`, or `POST /v1/logout`. Those would violate Spec R9.

**Simulated:** R9 is simulated as “no auth check.” Storage is the browser, not PostgreSQL. Mark both in the Week 8 Build Notes.

---

## SVC Self-Check

- [x] **Simple** — one noun, Title. Paths are nouns.
- [x] **Valuable** — every field has a requirement ID. Login fields were cut because no requirement needs them.
- [x] **Complete** — storage matches the device-only decision. Every P1 data requirement has a field and an endpoint. No FK to invent. ERD is one entity. Normalization is done. No endpoint requires a login.

---

# BingeBound — Plan

> **When:** Week 3 (Sections 1–2), Week 4 (Sections 3–4) · **Owner:** Ben Anderson · **Done when:** every item in the SVC Self-Check at the end is true.
>
> **Version:** 1.2
>
> **Approved on:** 12/09/2026 **by:** Product Owner: Lilah Leal · Architecture Lead: Austin Hammond · Delivery Lead: Ben Anderson
>
> **Filled-in Example:** `docs/examples/plan-example.md`

The Spec says *what* to build. The Plan says *how*, in what order, and what might go wrong.

---

## 1. Approach

BingeBound is a private notepad-style list of movies and shows. The user types each title. They can mark origin, type, and status, search, filter, and reopen a title. There is no account and no catalog. The course build stores the list in the browser and hosts the demo on GitHub Pages.

---

## 2. Key Decisions (ADRs)

| ADR | Decision | Req IDs | Alternatives considered | Why this one |
| ----- | ---------- | --------- | ------------------------- | -------------- |
| ADR-00 | Vue without a build step. Scaffold by copying `.claude/skills/collection-template/template-files` into the build folder. Do not run `npm create vue`, Vite, or any command that needs a build. Simulated data layer in `data.js` (browser storage plus sample JSON). GitHub Pages for the Week 8 demo only. No database and no auth in the course build. | R1–R15 | React, `npm create vue`, a real backend now, paid hosting. | Matches the course stack and the free-demo rule. A Vue scaffold needs a build, which T0 forbids. A database would force login or a secret, which R9 forbids. |
| ADR-01 | No user accounts, no login, and no simulated user picker. One list per browser. Replaced the earlier “simulated user picker” idea. | R1, R8, R9 | Real auth, a user picker, shared household login. | A picker is still a login. The prototype tester asked about an account and continued once told there was none. |
| ADR-02 | Persist titles in browser storage. Sample titles live in a separate JSON file and are labeled. | R1, R2, R3, R8, R11, R13, R14 | In-memory only, PostgreSQL in the test build. | Reload must keep status (R3). In-memory fails that. A database is out of scope for v1. |
| ADR-03 | The user types every title. No streaming API, catalog API, or scraper. | R2, R12 | TMDB, Netflix import. | Constitution item 2. Keeps the demo free of keys. |
| ADR-04 | Each title has origin `U.S.` or `International`, type `Movie` or `Series`, and one of five statuses: Plan to Watch, Watching, Completed, Dropped, On Hold. Optional note and rating 0–10. Series may store episode current / total. No free-text country in v1. | R2, R3, R13, R14, R15 | Free-text country, three statuses, American as the label. | Spec R2 and R3. Prototype asked for free text; Q2 deferred it. “American” was changed to “U.S.” after the test. |
| ADR-05 | Search by title. Home filters: All, To Watch, Watching, Completed. Empty result shows “No titles match. Clear filters.” | R4, R5, R7 | Scroll only, one filter. | S3. The message is required by R7 even if the data function only returns an empty list. |
| ADR-06 | Public demo uses labeled sample titles, not a personal list. Free host, no secret, no login wall. | R8, R9 | Account-gated demo, paid host. | Constitution item 3. |

*Changed your mind later? Don't delete the old row — add a new ADR and write "Replaced by ADR-0X" in the old one.*

ADR-01 replaces the Week 3 draft that allowed a simulated user picker.

---

## 3. Screens & Build Order

| # | Screen or part | Route | Shows / does | Req IDs | Priority |
| --- | ---------------- | ------- | -------------- | --------- | ---------- |
| 1 | Data layer (`data.js`) | — | Device list in browser storage. Functions match Data & API Design: list, get, add, update, delete, demo list. Field names and enums match Section 1. No user id. | R1, R2, R3, R8, R11, R12, R13, R14 | P1 |
| 2 | Home / Watchlist | `/` | Cards, newest first. Label “Sample titles. Not your personal list.” when sample data is showing. Filters All, To Watch, Watching, Completed. Add Title button. | R1, R4, R8, R9 | P1 |
| 3 | Add Title form | `/add` | Title, Movie or Series, U.S. or International, five statuses. Blank title shows “Type a title to save it.” | R2, R6, R12, R15 | P1 |
| 4 | Title Details | `/titles/:id` | Shows saved fields. Change status. Persists after reload. | R3 | P1 |
| 5 | Search and filter controls | `/` | Live title search. Empty state “No titles match. Clear filters.” | R4, R5, R7 | P1 |
| 6 | Phone layout and public demo | Application-wide | 375px, no sideways scroll, 44px targets. GitHub Pages, no login wall. | R8, R9, R10 | P1 |
| 7 | Delete title | Title card | X removes the title. Gone after reload. | R11 | P2 |
| 8 | Notes and ratings | `/add`, `/titles/:id` | Optional note and rating 0–10. Persist. | R13 | P2 |
| 9 | Series episode tracker | `/add`, `/titles/:id` | Current / total when Series. Hidden when Movie. | R14 | P2 |

**Why this order:** Data layer first, then the list, then add, then open and change status. That is S1 and S2. Search and the empty message finish S3. Phone and the public URL finish S5. P2 (delete, notes, rating, episodes) waits until every P1 task is done.

---

## 4. Risks & Assumptions

| Risk or assumption | Likelihood | Impact | Mitigation |
| -------------------- | ------------ | -------- | ------------ |
| Clearing site data or switching devices loses the list. | Medium | High | Say on the list that v1 is this device only. Test reload. Do not promise sync. |
| Data & API Design could drift back to a User table. | Medium | High | Version 1.1 of that doc has no User. Review it before the validation build. |
| Sample data could be read as a personal list. | Low | Medium | Exact label from R8 whenever sample titles show. |
| Status or origin strings could disagree across docs. | Medium | Medium | Use the five statuses and `U.S.` / `International` everywhere. |
| 375px layout could clip filters or Save. | Medium | Medium | Style Guide spacing. Test R10 before calling T13 done. |
| Users may want a catalog search. | Low | Medium | Out of scope. R12. Do not add a key. |

---

## SVC Self-Check

- [x] **Simple** — approach is one paragraph. Each ADR is one decision.
- [x] **Valuable** — every ADR and screen has requirement IDs. “Why this one” names the trade-off.
- [X] **Complete** — ADR-00 names the stack and says no database in the course build. P1 screens cover R1–R10 and R12. Approval line is still blank until the team signs 1.1.

---

# BingeBound — Tasks

> **When:** Week 5, then updated through Weeks 6–8 · **Owner:** Delivery Lead · **Done when:** every item in the SVC Self-Check at the end is true.
>
> **Approved on:** 12/09/2026 **by:** Delivery Lead **Ben Anderson** · Architecture Lead **Austin Hammond** · Product Owner **Lilah Leal**
>
> **Version:** 1.1
>
> **Filled-in Example:** `docs/examples/tasks-example.md`

Tasks break the Plan into small steps you can build and check one at a time.

---

## 1. Task List

*One row per task, P1 first, in the Plan's build order. A good task starts with a verb, can be finished in under a day, and has a one-sentence "Done when" check that says where to look (a file, the browser console, or a screen). When a task completes a requirement, its Done when is that requirement's acceptance test; groundwork tasks get their own concrete check. T0 is filled in, because every build starts by scaffolding the app.*

| ID | Task | Priority | Traces to (R# / ADR) | Depends on | Done when | Status |
|----|------|----------|----------------------|------------|-----------|--------|
| T0 | Scaffold the Vue application without a build step for the GitHub Pages test build. | P1 | ADR-00 | — | The application starts locally and the starter template's sample page opens in the browser without build errors. | Complete |
| T1 | Create the device-only data layer (`data.js`) for retrieving and saving watchlist titles through browser storage. | P1 | R1, R2, R3, ADR-01, ADR-02 | T0 | The data layer can save a title and retrieve the same title after the browser page is reloaded, using the approved device-only approach. | Complete |
| T2 | Prepare synthetic sample titles for the public demo and keep them separate from personal watchlist data. | P1 | R8, R9, ADR-06 | T1 | The demo data contains sample titles, including an International title, and the home screen displays the exact label "Sample titles. Not your personal list." | Complete |
| T3 | Build the Home / Watchlist screen to display saved titles as cards, newest first. | P1 | R1, R8, ADR-05, ADR-06 | T1, T2 | The home screen displays saved titles as cards, places the newest title first, and displays the sample-data label when sample titles are shown. | Complete |
| T4 | Build the Add Title form with title, type, origin, and status inputs. | P1 | R2, R12, ADR-03, ADR-04 | T3 | The form allows a user to enter a title, select Movie or Series, select U.S. or International, and choose Plan to Watch, Watching, Completed, Dropped, or On Hold. | Complete |
| T5 | Validate title submissions and display the required blank-title message. | P1 | R6 | T4 | Submitting the Add Title form with a blank title does not save a title and displays "Type a title to save it." | Complete |
| T6 | Connect the Add Title form to the device-only data layer so new titles are saved. | P1 | R1, R2, ADR-02, ADR-03 | T1, T4, T5 | Adding a title displays it in the watchlist, and the title and its selected type, origin, and status remain present after reloading the page. | Complete |
| T7 | Build the Title Details view so users can open a saved title and view its information. | P1 | R1, R3 | T3, T6 | Selecting a title from the watchlist opens its details view and displays the saved title, type, origin, and status. | Complete |
| T8 | Add status editing to the Title Details view and save status changes. | P1 | R3 | T1, T7 | Changing a title's status to any of the five approved values updates the displayed status and preserves the change after reloading the page. | Complete |
| T9 | Add the All, To Watch, Watching, and Completed filters to the Home / Watchlist screen. | P1 | R4, ADR-05 | T3, T8 | Selecting All displays every title, while To Watch, Watching, and Completed display only titles with the corresponding status. | Complete |
| T10 | Add live title search to the Home / Watchlist screen. | P1 | R5, ADR-05 | T3, T6 | Typing part of a title into the search field immediately filters the displayed cards to titles containing the entered text. | Complete |
| T11 | Add the no-results message and clear-filters action for unsuccessful searches and filters. | P1 | R7 | T9, T10 | Searching for a title with no matches displays "No titles match. Clear filters." and provides a working action to clear the search and filters. | Complete |
| T12 | Verify that the application does not use streaming or catalog APIs to populate titles. | P1 | R12, ADR-03 | T4, T6 | Reviewing the application code confirms that titles come only from manual user entry or the synthetic sample data, with no streaming or catalog API calls. | Complete |
| T13 | Apply the phone-width layout and accessibility rules from the Style Guide across the application. | P1 | R10 | T3, T4, T7, T9, T10 | At a 375px viewport, Add Title, filters, and Save remain usable without horizontal scrolling, and buttons meet the 44px minimum height. | Complete |
| T14 | Publish the public demo using the approved free hosting approach. | P1 | R8, R9, ADR-00, ADR-06 | T2, T3, T4, T13 | The public GitHub Pages URL opens in a fresh browser without a login wall, paid account, or exposed secret, and displays the labeled sample titles. | Complete |
| T15 | Test the P1 user scenarios and requirement acceptance tests in the browser. | P1 | R1–R10, R12, ADR-00–ADR-06 | T5–T14 | The browser tests confirm the P1 acceptance tests for adding a mixed title, finding and updating a title, opening the public demo, storage persistence, search, filters, validation, and the 375px layout. | Complete |
| T16 | Add title deletion using the X control on a title card. | P2 | R11 | T1, T3, T6 | Selecting the X removes the chosen title from the watchlist, and the title remains deleted after reloading the page. | Complete |
| T17 | Add optional notes and ratings from 0 to 10 to title records. | P2 | R13, ADR-04 | T1, T4, T7 | A user can save an optional note and a rating from 0 to 10, and both values appear on the title after reloading the page. | Complete |
| T18 | Add episode progress fields for Series titles and hide them for Movie titles. | P2 | R14, ADR-04 | T1, T4, T7 | Selecting Series displays current and total episode progress fields, while selecting Movie hides those fields. | Complete |
| T19 | Verify that the origin field does not allow free-text country entry in v1. | P2 | R15, ADR-04 | T4 | The Add Title form offers only U.S. and International as origin choices and does not display a free-text country field. | Complete |
| T20 | Test the P2 title management features and their persistence. | P2 | R11, R13, R14, R15 | T16–T19 | Browser tests confirm that deletion, notes, ratings, episode progress, and the two-option origin restriction behave as specified and persist where required. | Complete |

*Status: Not started · In progress · Done · Blocked (Q#) — when a task is blocked, add the question to the Spec's Open Questions and put its ID here.*

---

## 2. Cross-Check (Week 5)

*Before the Week 6 build, follow every P1 requirement through the documents. An empty cell is a gap — fix the document, not this table.*

| Req ID | Data & API (entity / endpoint) | Plan (ADR / screen #) | Task(s) |
|--------|--------------------------------|-----------------------|---------|
| R1 | `Title.id`, `Title.created_at`; `GET /v1/titles` (newest first), `GET /v1/titles/{id}`, `POST /v1/titles`. No User entity or `owner_id`; browser storage holds one list per device. | ADR-01, ADR-02; Screens #1, #2, #4 | T1, T3, T6, T7, T15 |
| R2 | `Title.title`, `Title.type`, `Title.origin`, `Title.status`; `POST /v1/titles` accepts `{ title, type, origin, status, ... }`. Enums: `Movie` / `Series`, `U.S.` / `International`, and the five approved statuses. | ADR-03, ADR-04; Screens #1, #3 | T1, T4, T6, T15 |
| R3 | `Title.status`; `PATCH /v1/titles/{id}` updates status. Allowed values: `Plan to Watch`, `Watching`, `Completed`, `Dropped`, `On Hold`. | ADR-02, ADR-04; Screens #1, #4 | T1, T8, T15 |
| R4 | `GET /v1/titles` accepts optional status, type, and origin filters. Status values match R3; type and origin use the enums in R2. | ADR-05; Screens #2, #5 | T9, T15 |
| R5 | `Title.title`; `GET /v1/titles` accepts optional search text and returns matching titles. | ADR-05; Screen #5 | T10, T15 |
| R6 | `Title.title` is required and non-blank; `POST /v1/titles` returns `400` with `Type a title to save it.` when blank. | Screen #3 | T4, T5, T6, T15 |
| R7 | `GET /v1/titles` returns `200 { items: [] }` when no titles match. The screen displays `No titles match. Clear filters.` and provides a clear action. | ADR-05; Screen #5 | T11, T15 |
| R8 | `GET /v1/demo/titles` returns `{ is_demo: true, label: "Sample titles. Not your personal list.", items: [...] }`. Sample titles are synthetic and separate from the device list. No User or `User.is_demo` entity. | ADR-06; Screens #1, #2, #6 | T2, T3, T14, T15 |
| R9 | Hosting and access requirement; no login endpoint or authentication entity. Browser storage is device-only; the public demo loads without a login wall on free GitHub Pages. | ADR-00, ADR-01, ADR-02, ADR-06; Screens #2, #6 | T1, T2, T14, T15 |
| R10 | No data entity or endpoint; responsive layout requirement at 375px with no horizontal scrolling and controls at least 44px high. | Screen #6 | T13, T15 |
| R11 | `Title.id`; `DELETE /v1/titles/{id}` removes the title. | Screen #7 | T16, T20 |
| R12 | No catalog or streaming endpoint is used; titles come from manual entry or synthetic sample JSON only. | ADR-03; Screen #3 | T4, T12, T15 |
| R13 | `Title.note`, `Title.rating` (integer 0–10); `POST /v1/titles` and `PATCH /v1/titles/{id}` save optional values. | ADR-02, ADR-04; Screen #8 | T17, T20 |
| R14 | `Title.episode_current`, `Title.episode_total`; optional fields used only for `Series`; `POST` and `PATCH /v1/titles` save progress. | ADR-02, ADR-04; Screen #9 | T18, T20 |
| R15 | `Title.origin` is limited to `U.S.` or `International`; no free-text country field. | ADR-04; Screen #3 | T4, T19, T20 |

**Cross-check result:** The obsolete Week 5 references to `User`, `User.id`, `Title.owner_id`, `User.is_demo`, login endpoints, the `American` origin value, and the three-status model have been removed.

**Result:** All P1 requirements (R1–R10 and R12) have corresponding tasks and are mapped to the relevant Plan decisions or screens. Every task traces to at least one requirement or architecture decision. However, the cross-check identifies unresolved gaps in Data & API Design: the ownership/authentication approach, newest-first ordering field, origin values, and five-status definition do not fully match the Specification and Plan. The Data & API Design document also does not define the user-facing behavior for R7. These conflicts must be reviewed before implementation; they are not silently resolved by this task list.

---

## 3. Gap Log (Weeks 6–7)

*During the Week 6 AI build, log every place the agent guessed, got stuck, or misread a document. In Week 7, each document's owner fixes their gaps; then mark whether the re-run confirmed the fix.*

| What the agent got wrong or guessed | Which document & section caused it | Fix applied | Fixed in re-run? |
|-------------------------------------|------------------------------------|-------------|------------------|
| Tried to scaffold Vue with a build (`npm create vue` / Vite) instead of the no-build course template. | plan.md ADR-00 says “Vue without a build step” but does not say “copy collection-template, do not run a scaffold.” | Told it to copy `.claude/skills/collection-template` into `validation/` and not run a Vue scaffold. | Yes |
| Asked to run Playwright to read the page title and body. | tasks.md T0 “Done when” does not say the check is manual. build-and-test guide says Part A testing is not required. | Denied Playwright. Checked `http://127.0.0.1:8765/` by hand. | Yes |
| Asked to push `validation/` and turn on GitHub Pages to finish T14. | tasks.md T14 says publish the public demo. build-and-test guide says `validation/` is never committed. Public demo is Week 8, repo root. | Did not publish. Left T14 uncommitted. | Yes |
| Data & API Design v1.0 defined User, login, `owner_id`, origin `American`, and three statuses. Spec and tasks say device-only, `U.S.`, and five statuses. | data-api-design.md Sections 0–1 and 4 vs specification.md R2, R3, R9. | Rewrote data-api-design.md to v1.1: no User, no login, correct enums, `created_at`. | Yes |
| Plan v1.0 allowed a simulated user picker and named PostgreSQL/Supabase as the course database. | plan.md ADR-00 and ADR-01 vs specification.md R9. | Rewrote plan.md to v1.1: no picker, no login, browser storage only. | Yes |

---

## 4. Build Notes (Week 8)

- **Live URL:** https://lilileal-code.github.io/Group4Project/#/
- **Simulated:** R9, no auth check, because v1 has no login. Storage is browser local storage, not PostgreSQL. Sample titles come from data/sample JSON, labeled “Sample titles. Not your personal list.”
- **Not built:** None

---

## SVC Self-Check

- [X] **Simple** — each task is one action starting with a verb, small enough to finish in under a day, with a one-sentence Done when check.
- [X] **Valuable** — every task traces to a requirement or ADR; nothing is built "just because."
- [X] **Complete** — every P1 requirement has at least one task; P1 tasks come first in the Plan's build order; the cross-check has no empty cells; the team approved it before the Week 6 build; every gap has a fix or a reason it wasn't fixed; the Build Notes are filled in by the end of Week 8.
