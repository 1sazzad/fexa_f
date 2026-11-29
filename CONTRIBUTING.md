# Frontend conventions

- Keep pages focused on composition; move reusable UI into common components.
- Keep supported destinations in `src/config/routes.js`.
- Use short comments for intent or non-obvious behavior, not JSX narration.
- Use links for navigation and buttons for actions.
- Do not publish placeholder links or imply unavailable flows are functional.
- Set public demo and trial URLs using `.env.example`; never put secrets in Vite variables.
- Run `npm ci`, `npm run build`, and `npm run lint` before merging. Verify routes and mobile interactions in a browser.
