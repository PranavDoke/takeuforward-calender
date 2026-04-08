# Interactive Wall Calendar (Next.js)

A polished, responsive wall-calendar inspired component built for a frontend engineering challenge.

## What this includes

- Wall calendar aesthetic with a prominent hero visual and month ribbon.
- Day range selection:
  - pick start date
  - pick end date
  - clear visual states for start, end, and in-between days
- Integrated notes section:
  - monthly memo notes
  - selected-range notes
- Responsive experience:
  - desktop split layout (notes + calendar)
  - mobile stacked layout with touch-friendly day cells
- Extra UX touches:
  - month navigation
  - holiday markers
  - subtle entry animation
- Client-side persistence via localStorage (no backend required)

## Tech stack

- Next.js (App Router)
- React + TypeScript
- CSS (custom, no UI framework)

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

3. Open in browser:

```text
http://localhost:3000
```

## Build for production

```bash
npm run build
npm run start
```

## Implementation notes

- Page composition: `src/app/page.tsx`
- Reusable components: `src/components/*`
- Date/calendar utilities: `src/lib/*`
- Calendar state + persistence: `src/hooks/useCalendarState.ts`
- Styling: `src/app/globals.css` + CSS modules in `src/components/*.module.css`
- Hero illustration asset: `public/wall-hero.svg`
- State persistence key: `wall-calendar-state-v2` (with v1 fallback read support)

## Project structure

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    CalendarGrid.tsx
    HeroPanel.tsx
    NotesPanel.tsx
    *.module.css
  config/
    holidays.ts
  hooks/
    useCalendarState.ts
  lib/
    calendar.ts
    dateUtils.ts
  types/
    calendar.ts
```

## Accessibility

- Keyboard support in date grid:
  - Arrow keys move day focus
  - Enter/Space selects a day
  - Escape jumps back to current month
- Focus-visible styles are added for date cells, notes controls, and month actions.
- Day buttons include descriptive `aria-label` values including range state context.
- Notes textareas include explicit labels and character limits.

## Submission checklist

- Source code: push this repository to GitHub/GitLab.
- Video demo (required): record a short walkthrough showing:
  - date range selection
  - notes usage
  - desktop and mobile responsiveness
- Live demo (optional): deploy to Vercel/Netlify.

## Suggested demo script (for your video)

1. Show desktop wall-calendar aesthetic (hero + notes + grid composition).
2. Select a start date and end date with mouse; show start/end/in-between states.
3. Use keyboard-only navigation (Arrow keys + Enter) to select another range.
4. Add monthly note and range note, and show character counters.
5. Click clear selection and show confirmation behavior.
6. Use month navigation and the Today shortcut.
7. Refresh page to demonstrate localStorage persistence.
8. Switch to mobile viewport and show that notes and date selection remain usable.
