# Frontend conventions

- Keep pages focused on composition; move reusable UI into common components.
- Keep supported destinations in `src/config/routes.js`.
- Use short comments for intent or non-obvious behavior, not JSX narration.
- Use links for navigation and buttons for actions.
- Do not publish placeholder links or imply unavailable flows are functional.
- Set public demo and trial URLs using `.env.example`; never put secrets in Vite variables.
- Run `npm ci`, `npm run build`, and `npm run lint` before merging. Verify routes and mobile interactions in a browser.

## Design system

- New marketing UI uses `src/components/ui/` and the scoped `fx-` classes in `src/styles/design-system.css`.
- Shared colors, typography, spacing and radius values live in `src/styles/tokens.css`.
- Keep legacy styling until its consumers are migrated; avoid global utility overrides in new CSS.
- Use `Section`, `Container`, `SectionHeading`, `Card`, `Button` and `Accordion` before introducing new primitives.
- Preserve accessible controls, reduced motion and honest unavailable states.

## Responsive requirements

- Use mobile-first layouts and fluid sizes; do not depend on fixed desktop widths.
- Review 320, 375, 390, 768, 1024, 1440 and 1920px viewports, including landscape and touch input.
- Keep interactive targets at least 44px where practical and support keyboard navigation and visible focus.
- Check overflow, readable text, image scaling, and reduced motion before merging.
- Work directly on `main` unless the repository owner explicitly requests a separate branch. Keep commits small and preserve automated deployment.

## Feature preservation

- Preserve existing content, navigation options, sections and capabilities during refactoring. Obtain explicit approval before removing them.
- Keep unavailable actions visible with clear status; never invent destinations or authentication functionality.
- Configure public sign-in, demo and trial destinations using the documented Vite environment variables.

## CSS organization

- `index.css` is the Tailwind entry; `styles/tokens.css` contains shared values.
- `styles/legacy/` contains the original theme, split by responsibility in its original cascade order. Keep the imports in `main.jsx` ordered; the atmosphere overrides intentionally follow the section styles.
- New component-specific CSS lives beside its component, with scoped selectors. Do not remove legacy rules until their consumers and visual behavior are verified.
