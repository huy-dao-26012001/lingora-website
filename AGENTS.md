# Lingora Website — Project Rules

## Project scope

- Work only within the existing Lingora website project.
- Follow the current architecture and installed dependencies.
- Do not introduce a new framework, styling system, state
  management library, or UI library without explicit approval.
- Do not assume this project has a backend or API unless
  the codebase confirms it.

## Tech stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- pnpm
- Storybook and Vitest

## Architecture

- App routes and layouts belong in app/.
- Shared UI components belong in components/.
- Shared constants belong in constants/.
- Design tokens belong in styles/.
- Reuse existing components and tokens before creating new ones.
- Keep components focused and avoid unnecessary abstraction.

## Styling

- Use the existing Tailwind CSS 4 setup.
- Use existing semantic color and typography tokens.
- Do not hardcode brand colors when a design token exists.
- Do not add another CSS framework or design system.

## Components

- Follow the existing component conventions.
- Keep shared components reusable and typed.
- Add or update Storybook stories when appropriate.
- Add or update tests for meaningful component behavior.

## Next.js

- Use the App Router conventions already present.
- Prefer Server Components unless client-side interaction is needed.
- Add "use client" only when required.
- Before using unfamiliar Next.js APIs, follow the existing
  AGENTS.md instructions and inspect the installed Next.js docs.

## Workflow

1. Inspect relevant files before editing.
2. Explain the intended change briefly.
3. Make the smallest complete change.
4. Do not refactor unrelated code.
5. Run relevant checks:
   - pnpm lint
   - pnpm type-check
   - pnpm format:check
6. Report changed files and checks honestly.

## Restrictions

- Do not silently change dependencies or package versions.
- Do not modify environment files or secrets.
- Do not delete existing configuration or tests without reason.
- Do not claim tests passed unless they were actually run.
- If requirements conflict with the current architecture,
  explain the conflict and ask before making a major change.

## Design-to-Code Rules (Figma)

When implementing or modifying UI components:

1. Check whether the user provided a Figma link or a relevant Figma component reference.
2. If a Figma reference is provided and Figma tools are available, inspect the actual design before coding.
3. Inspect the component's:
   - Variants and states
   - Dimensions, spacing, and padding
   - Typography
   - Colors, borders, and radius
   - Icons and assets
   - Interaction and accessibility requirements
4. Use existing Lingora components, design tokens, CSS variables, and conventions whenever possible.
5. Do not invent design values if the Figma source can be inspected.
6. Do not introduce a new UI library, styling framework, or design system without approval.
7. Adapt the Figma reference to the existing Lingora codebase. Do not blindly copy generated code.
8. If the Figma component or its states cannot be accessed, ask for the exact Figma link or explain what is missing before guessing.

## Figma Implementation Workflow

For a request such as "implement button component":

1. Find the Button component in the Figma Design System.
2. Inspect its design context and relevant variants.
3. Check existing Button implementation and related tokens in the repository.
4. Implement or update the component using the project's existing architecture.
5. Add or update Storybook stories and tests where appropriate.
6. Run relevant lint, typecheck, and test commands.
7. Report which Figma component was referenced and any design details that could not be verified.
