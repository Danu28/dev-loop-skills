# Dev Loop Skill

`dev-loop` is a Codex skill for running a structured software delivery workflow with explicit planning, one-task-at-a-time execution, debug recovery, and live project status tracking.

The skill bundles a reusable `.devloop/` template plus a lightweight `devloop.js` helper so a repository can keep persistent workflow state while building software incrementally.

## What It Does

- Scaffold a DEV-LOOP workspace into a repository
- Keep project context in `.devloop/context.md`
- Track execution state in `.devloop/state.json`
- Track ordered tasks in `.devloop/tasks.json`
- Separate work into planning, execution, debugging, and status modes
- Encourage safe, resumable, dependency-aware implementation

## When To Use It

Use this skill when you want Codex to:

- Plan work before implementation
- Execute only one task at a time
- Preserve progress between steps
- Recover cleanly when a task fails
- Report current progress without modifying files

## Repository Layout

```text
dev-loop/
  SKILL.md
  agents/
    openai.yaml
  assets/
    template/
      devloop.js
      .devloop/
        context.md
        state.json
        tasks.json
        commands/
          plan.md
          execute.md
          debug.md
          status.md
```

## Install

Copy the `dev-loop/` folder into your Codex skills directory:

- Windows: `C:\Users\<you>\.codex\skills\dev-loop`
- Typical fallback: `~/.codex/skills/dev-loop`

After that, Codex can invoke the skill as `$dev-loop`.

## Example Prompt

```text
Use $dev-loop to scaffold this repository for a controlled plan-execute-debug workflow.
```

## Using The Template

The skill ships with a reusable project template under `dev-loop/assets/template/`.

To initialize a repository manually, copy these into the target project root:

- `dev-loop/assets/template/devloop.js`
- `dev-loop/assets/template/.devloop/`

That gives the repository:

- `.devloop/context.md`
- `.devloop/state.json`
- `.devloop/tasks.json`
- `.devloop/commands/*.md`
- `devloop.js`

## Workflow Summary

1. Fill `.devloop/context.md` with the requirement, goals, stack, assumptions, and risks.
2. Use planning mode to produce ordered tasks in `.devloop/tasks.json`.
3. Use execution mode to complete one task at a time.
4. Use debug mode when execution fails.
5. Use status mode to report progress and blockers.

## Publish Notes

This repository contains the public skill package only. It does not include personal Codex home paths or machine-specific setup beyond example install locations.

## License

MIT
