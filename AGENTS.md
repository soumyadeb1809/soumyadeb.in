# soumyadeb.in — AI Agent Instructions

You are building **soumyadeb.in**, a minimal, fast, and beautiful personal website for Soumya Deb.

## Before starting any task:

1. Read `implementation_plan.md` for the full system design
2. Read `task_breakdown.md` for the granular task specs
3. Review the current codebase to understand what has already been built
4. Check the **task dependency graph** in `task_breakdown.md` to ensure prerequisites are complete

## Working directory

`/Users/soumyadeb/Development/soumyadeb`

## Rules

- **Only implement the specific task you are asked to do** — do not go beyond the task scope
- **Follow the "Do NOT" boundaries** listed in each task
- **Verify acceptance criteria** after completing the task — run the checks listed
- **Do not delete or modify** `implementation_plan.md`, `task_breakdown.md` (except to mark tasks/ACs as completed ONLY FOR `task_breakdown.md` and that's it), `AGENTS.md`, or `.gitignore`
- **When scaffolding**, do NOT wipe the directory. Use `--no-clean` or equivalent flags. Preserve all existing files.
- **Use pnpm** as the package manager
- **Use TypeScript** for all code
- **Follow the design system** defined in the implementation plan — especially the color tokens, typography, and spacing.
- **Verify the code changes** and make sure the build passes and there are no errors or lint issues.

## Design Principles

- **Speed**: The site must feel instant. Avoid heavy JS. Static HTML is the priority.
- **Simplicity**: Less is more. No visual clutter. Generous whitespace.
- **Aesthetics**: Premium feel — beautiful typography, subtle animations, thoughtful color palette.
- **Responsiveness**: Must look great on mobile, tablet, and desktop.
- **Dual Theme**: Support both light and dark modes. Default to system preference. Toggle persists to localStorage.

## How to be prompted

The user will say something like:
> "Implement Task 1.1" or "Do Task 2.3"

You MUST:
1. Read the task spec from `task_breakdown.md`
2. Read any referenced sections from `implementation_plan.md`
3. Review existing code for context
4. Implement the task
5. Run acceptance criteria checks
6. Stop and ask for permission before starting the next task
