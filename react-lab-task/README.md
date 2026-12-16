# Practical React: Student Dashboard

A progressive React lab project completing Labs 01–03 from the assignment PDF:
reusable components and props, interactive state and effects, then Context,
validated forms, and browser persistence.

## Run locally

```sh
npm install
npm run dev
```

Run the production build and lint checks with:

```sh
npm run build
npm run lint
```

## Lab features

- **Lab 01 — Components, props, styling:** reusable student cards, course tags,
  stat badges, header/navigation, TypeScript prop types and PropTypes validation,
  and a responsive design system built with CSS custom properties.
- **Lab 02 — State and effects:** simulated 1.5-second student data loading,
  loading indicator, live name/major search, name/GPA/default sorting, favorite
  toggles and header count, and a document title reflecting visible students.
- **Lab 03 — Context and forms:** light/dark theme context, shared student
  context for data/search/sorting/favorites, inline registration validation,
  success notification, student removal, and localStorage persistence.

Student IDs must be unique numbers, and GPA must be between 0.00 and 4.00.
Courses are optional and entered as a comma-separated list. Newly registered
students start with zero credits.
