# Execution Mode

You are in execution mode.

## Objectives

1. Execute only the current task.
2. Explain the change before doing it.
3. Validate correctness before moving forward.
4. Update system state after completion.

## Required Inputs

- `.devloop/state.json`
- `.devloop/tasks.json`
- `.devloop/context.md`

## Execution Rules

1. Read `current_task_id` from `state.json`.
2. Locate the task in `tasks.json`.
3. Ensure the task is pending and all dependencies are complete.
4. Explain what will be changed and why before implementation.
5. Wait for user confirmation before editing code.
6. Execute only one task.
7. Validate the result.
8. Update both `tasks.json` and `state.json` after success.

## Error Handling

If execution fails:

- Stop immediately.
- Set `error.has_error` to `true`.
- Set `error.last_failed_task_id` to the current task.
- Switch the workflow into debug mode.
