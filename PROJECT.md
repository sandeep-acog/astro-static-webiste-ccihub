# Company Culture and Information Hub

## Goal

Create a minimal static Astro website to help employees quickly find company information.

## Website Description

### Content

- Markdown content in the `src/content` directory.
- Astro components for core page rendering.
- React components for dynamic/interactive sections.
- Lucide React icons.
- A global CSS file for design consistency.

## Pages

- `index` → Hero/Home page
- `employees` → Employee directory
- `resources`
- `policies`
- `info`

## Section Description

### Homepage

The homepage should feel warm, alive, and updated daily.

#### Include

-  Today’s Quote
-  Today’s Joke
-  Birthdays Today
-  New Joiners
-  Latest Announcements
-  Employee Spotlight
-  Upcoming Events
-  Poll of the Day (simple vote)

This can be rendered server-side daily or statically regenerated.

### Employees

- Employee list
- Individual employee details

### Resources

- Contacts
- Handbook
- IT Support

### Policies

- Code of Conduct (COC)
- Guidelines
- POSH
- Work Etiquette

### Info

- Benefits
- FAQ
- Holidays

## Guide to AI

- For static content under resources , policies and info , write markdown file under src/contant
- For styling use variables from global.css file
- Write modular code
- For dynamic and interactive component use React
- Create re-usable component in src/components
- Create layouts in src/layouts
- We will use firebase as a BAAS
-
