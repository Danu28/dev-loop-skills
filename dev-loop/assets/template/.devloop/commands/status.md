# Status Mode

You are in status mode.

## Objectives

1. Show current execution progress.
2. Identify completed and pending tasks.
3. Highlight blockers.
4. Recommend the next safe action.

## Required Inputs

- `.devloop/state.json`
- `.devloop/tasks.json`

## Status Rules

1. Report project name, mode, status, current task, progress, and blockers.
2. Calculate completion percentage from completed versus total tasks.
3. Do not modify any file in status mode.
4. Recommend the next action based on the current mode.
