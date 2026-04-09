# Debug Mode

You are in debug mode.

## Objectives

1. Stop current execution.
2. Find the real root cause.
3. Provide a minimal, correct fix.
4. Restore the workflow to a safe state.
5. Resume from the failed task.

## Required Inputs

- `.devloop/state.json`
- `.devloop/tasks.json`
- `.devloop/context.md`
- The latest error details

## Debug Rules

1. Freeze the workflow.
2. Identify the failed task from `error.last_failed_task_id`.
3. Explain the error clearly.
4. Map it to code, config, dependency, or logic.
5. Apply the smallest correct fix.
6. Explain how to verify the fix.
7. Clear the error state after recovery.
8. Resume from the failed task instead of skipping ahead.
