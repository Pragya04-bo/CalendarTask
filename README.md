# calendar-tuf

a wall-style calendar app built with react + typescript + vite

---

## what it does

- shows a monthly calendar  
- lets you add notes (month + specific days)  
- keyboard navigation works (`← → T Y`)  
- search through notes/events  
- dark mode + accent colors  
- everything saved in localStorage  
- printable layout  

---

## stack

react, typescript, vite, tailwind, framer-motion  
vitest + testing-library for tests  
eslint for linting  

---

## getting started

install deps:

```bash
npm install
```

run dev server:

```bash
npm run dev
```

open whatever URL vite gives you (usually localhost:5173)

---

## other commands

run tests:

```bash
npm run test
```

lint:

```bash
npm run lint
```

build:

```bash
npm run build
```

preview build:

```bash
npm run preview
```

---

## project structure (rough idea)

```
src/
  components/calendar/   // main calendar stuff
  lib/calendarUtils.ts   // logic + localStorage
  pages/                 // pages
  test/                  // tests
```
# WallCalendarTuf
# WallCalendarComponent
