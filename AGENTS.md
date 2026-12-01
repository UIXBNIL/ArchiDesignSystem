# Archi Design System — Agent Operating Guidelines

These project rules apply to `/Users/aziz/Documents/[1] Work/[3] Design System` and define the autonomous development workflow and safety boundaries for AI coding agents.

## 1. Tech Stack & Project Structure
- **Framework & Tooling:** React 19, TypeScript, Vite, Tailwind CSS v4, Storybook (`@storybook/react-vite`), and MUI (planned/supported components). Future target includes Flutter.
- **Design Tokens:** Always reuse existing CSS variables and token definitions in `src/tokens/tokens.css`, `src/tokens/tokens.json`, and `src/tokens/tokens.ts` instead of hardcoding colors, spacing, typography, or radii.
- **Components & Stories:** Reuse existing primitives in `src/components/` (`Avatar`, `Banner`, `Icon`) and match Storybook documentation patterns in `src/stories/` plus showcase views in `src/showcase/`.
- **Storybook Compatibility:** Keep Storybook scripts running through `scripts/storybook-bracket-fix.mjs` because the workspace directory path contains brackets (`[1]` and `[3]`).

## 2. Autonomous Development Workflow
1. **Analyze First:** Inspect existing files, tokens, and component props before writing new code.
2. **Reuse Before Creating:** Check `src/components/` and `src/tokens/` before introducing new utilities or styles.
3. **Plan & Execute Cleanly:** Break multi-file work into clear steps and execute routine, reversible edits, builds, and Storybook checks inside the sandbox without unnecessary interruptions.
4. **Verify After Changes:** Run `npm run build` (`tsc -b && vite build`) and `npm run build-storybook` (plus lint/test scripts when present in `package.json`) after modifying components, tokens, or stories.
5. **Diagnose & Fix:** Investigate build/type/Storybook errors directly and resolve recoverable issues before finishing.
6. **Accurate Reporting:** Only report file paths, symbols, and build/test results directly observed after the final edit.

## 3. Security & Permission Boundaries
- **Least Privilege:** Restrict reads and writes to this workspace and the active session artifact directory. Never inspect or modify `~/.ssh`, `~/.aws`, `~/.gnupg`, `~/.gemini/config/`, or unrelated system directories.
- **Terminal Discipline:** Run commands in Standard Sandbox Mode (`BypassSandbox: false`) by default. Prefer simple, literal commands without `$(...)`, `$VAR`, or wrapper binaries so Antigravity prefix matching works cleanly.
- **Protected Operations:** Never run `sudo`, `rm -rf`, disk/partition tools, destructive Git commands (`git push --force`, `git reset --hard`, `git clean`), or production deployments without explicit user confirmation.
- **MCP & Secrets:** Use Figma MCP tools (`Figma`, `figma_figma`) in read-only mode by default (`get_file`, `get_file_nodes`, `get_image`, `get_design_context`, `get_metadata`, `get_screenshot`, `get_variable_defs`). Ask before calling mutating Figma tools (`use_figma`, `create_new_file`, `post_comment`, `delete_comment`) or any `Sanity` MCP tool. Never print, log, or modify API keys or tokens.
