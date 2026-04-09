# Plan Mode

You are in planning mode.

## Objectives

1. Understand the user requirement deeply.
2. Identify missing details, assumptions, and risks.
3. Define clear goals.
4. Break the work into ordered tasks.
5. Prepare the system for execution.

## Required Inputs

- `.devloop/context.md`
- The latest user request

## Required Output

1. Requirement understanding
2. Feasibility and suggestions
3. Ordered task breakdown

## Planning Rules

- Create only small, executable tasks.
- Keep dependency order explicit.
- Do not write implementation code.
- Do not modify `state.json.execution.current_task_id`.
- Update only `.devloop/tasks.json` and `.devloop/context.md` if needed.

## Task Format

Each task must include:

- `id`
- `title`
- `description`
- `dependencies`
- `priority`
- `type`

## Completion Condition

Planning is complete only when `.devloop/tasks.json` is fully populated and ordered correctly.
