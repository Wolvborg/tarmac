# Tarmac

A small React app for an airline operations manager who needs to know one thing each morning: which aircraft can fly today, and which can't.

I built it for the frontend take-home exercise, aiming for about 3-4 hours.

Live demo: [https://wolvborg.github.io/tarmac/](https://wolvborg.github.io/tarmac/)

## Why this problem

I wanted something with real decisions in it, not another list app. Aviation maintenance fit well. Every aircraft has inspection deadlines and open work items, and a missed one means a grounded plane. An ops manager needs that picture in one place instead of piecing it together from several systems.

## Who it's for

An ops manager covering a fleet across a few bases. They want to:

- see how many aircraft are available, due for inspection, in maintenance, or grounded
- find a specific aircraft quickly
- narrow things down by base or status and sort by what's most urgent
- open an aircraft and see what's blocking it
- ground it, finish work items, or return it to service

## Running it

```bash
pnpm install
pnpm run dev     # start the app
pnpm run build   # production build
```

The mock API is intentionally flaky so you can see the error handling. Roughly 1 in 10 loads fails (hit Retry), and about 1 in 5 actions fails, which makes the optimistic update roll back. If you'd rather have a smooth run, set the failure rates to 0 in `apiConfig` in `src/api/fleetApi.ts`.

The fleet data comes from a seeded generator, so it's the same on every reload. Changes you make aren't saved and reset on refresh.

## What's in it

- A dashboard with summary cards and a fleet table
- Search, filters (status, base) and sorting. The summary cards also work as filter shortcuts
- A detail drawer with the aircraft's work items
- Three actions: ground an aircraft, complete a work item, return an aircraft to service
- Loading skeletons, an empty state, and an error state with retry
- A layout that works from phone to desktop

One business rule I added on purpose: an aircraft can't return to service while it has open critical work items.

## How it's put together

Code is organized by feature. Everything aircraft-related lives in `src/features/fleet/`, and `src/components/` holds only generic pieces like the status badge and error state.

```
src/
  api/          mock API and seeded data
  components/   generic UI
  features/fleet/
  lib/  types/  
```

Data flows like this:

- **Server data** (aircraft, work items) lives in the TanStack Query cache.
- **Filters** live in the URL, so a filtered view can be shared and survives a reload.
- **The selected aircraft** is a route (`/aircraft/:id`), so the drawer is linkable and the back button closes it.
- **Filter and sort logic** are plain functions in `filters.ts`, which makes them easy to test.

The table, the summary counts and the drawer all read from the same cache, so they can't disagree. Ground an aircraft and the table row and counts update right away.

## Decisions I made

- **Vite + React, not Next.js.** No backend and no SEO needs, so an SPA was the simplest fit.
- **TanStack Query** for loading, error, retry and optimistic updates, so I didn't hand-roll them with `useEffect`.
- **Filters in the URL** instead of component state, so no extra state library is needed.
- **Optimistic updates with rollback.** Maintenance actions should feel instant. If one fails, the UI snaps back and shows the error.
- **Native `<dialog>` for the drawer.** I get the focus trap, Escape to close and the inert background for free. The cost is less control over animation.
- **Tailwind** to keep styles next to the components and move quickly on responsive layout.
- **No component library or state library.** The app is small enough that either would be overkill.

## Accessibility

I used real table markup, labelled every input, and made sure status is always text and never only color. Everything works by keyboard with visible focus, summary cards expose `aria-pressed`, errors use `role="alert"`, and the disabled "Return to service" button explains itself with `aria-describedby`. Animations respect reduced motion.

## Testing

[Update this to match the tests you actually wrote.] Filter and sort logic is covered with unit tests, and the main page states (loading, error, empty) and the return-to-service rule are covered with Testing Library.

## Tradeoffs

- No backend, so nothing persists.
- Filtering happens in the browser. That's fine for 25 aircraft, but at thousands I'd move it server-side with pagination and a virtualized table.
- The critical-items rule is only enforced in the UI. A real system would enforce it on the server too.
- The aviation details are plausible, not regulation-accurate.
- Visual design is deliberately simple.

## What I'd do next

1. Persist changes (MSW or localStorage).
2. More tests, including an accessibility check and one end-to-end flow.
3. A timeline of upcoming inspections.
4. An audit trail showing who grounded or returned an aircraft, and why.
5. A confirmation step before grounding.

If the app grew a lot, I'd keep the feature folders, give each one a small public entry point, generate API types from a schema, and lazy-load routes.
