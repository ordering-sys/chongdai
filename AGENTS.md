<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Chongdai template rules

Before adding or changing an invitation template or category, read [the design guide](modules/designs/README.md). Always:

- Give a new template its own folder in `modules/designs/<name>/`. Never make a folder per category, edit an old design to make a new one, or import one design from another.
- Never rename or delete a design or template that is in the database.
- Never import `registry.ts`, `layouts.tsx` or a design directly from a guest or public page.
- Never edit an applied migration. Leave new SQL unapplied and tell the user to run it after the deploy.
- Run `npm run check:designs` before calling template work done, and report what it finds.

## Chongdai invitation template prompts

For invitation template requests, including a name alone or a name plus “Basic” or “Premium”, read [the template workflow](docs/template-prompt-workflow.md) and the matching entry in `note-template-name.md`. A short name request normally means write the master prompt. Follow explicit requests to implement, review or recommend instead.
