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

## How To Use

Use `dev-loop` when you want Codex to handle a project in a controlled cycle instead of jumping straight into large code changes.

Typical flow:

1. Start with a repository or create a new one.
2. Ask Codex to use `$dev-loop`.
3. Provide the product requirement in plain language.
4. Let Codex create the plan and task breakdown.
5. Review the plan.
6. Continue task by task through execution and debugging.

## Real Example

Example project built with this approach:

- GitHub project: [Snap-Canvas](https://github.com/Danu28/Snap-Canvas)

Example prompt:

```text
/Dev Loop:
I want you to develop a chrome extension. Which will take full page screenshot of that current page.

Screenshot Capture
Capture:
Full page
Visible area
Selected area

Allow annotation:
Draw (rectangle, arrow, text)
Highlight areas
```

## What Happens After This Prompt

With `dev-loop`, Codex should generally follow this sequence:

1. Read the requirement and write project context into `.devloop/context.md`.
2. Create a task plan in `.devloop/tasks.json`.
3. Wait for confirmation before implementation.
4. Execute one task at a time.
5. Update progress in `.devloop/state.json`.
6. Switch into debug flow if a task fails.
7. Report status clearly whenever asked.

## Recommended Prompt Style

The skill works best when the prompt includes:

- What you want to build
- The platform or framework
- Core features
- Constraints or design preferences
- Any must-have edge cases

Template:

```text
Use $dev-loop for this project.

Build: <what you want>
Platform: <web app / chrome extension / api / mobile app>
Core features:
- Feature 1
- Feature 2
- Feature 3

Constraints:
- Constraint 1
- Constraint 2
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
