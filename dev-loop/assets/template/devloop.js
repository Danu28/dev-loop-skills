#!/usr/bin/env node

/**
 * DEV-LOOP CLI ENGINE
 * Core execution engine for AI orchestration system
 */

const fs = require("fs");
const path = require("path");

const BASE_PATH = process.cwd();
const STATE_PATH = path.join(BASE_PATH, ".devloop/state.json");
const TASKS_PATH = path.join(BASE_PATH, ".devloop/tasks.json");

function readJSON(filePath) {
  try {
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err.message);
    process.exit(1);
  }
}

function writeJSON(filePath, data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error(`Error writing ${filePath}:`, err.message);
    process.exit(1);
  }
}

function showStatus() {
  const state = readJSON(STATE_PATH);
  const tasksData = readJSON(TASKS_PATH);
  const tasks = tasksData.tasks || [];

  console.log("\nDEV-LOOP STATUS\n");
  console.log("Project:", state.project.name);
  console.log("Mode:", state.execution.mode);
  console.log("Status:", state.execution.status);

  const completed = tasks.filter((task) => task.status === "done").length;
  const total = tasks.length;
  const percent = total === 0 ? 0 : ((completed / total) * 100).toFixed(2);

  console.log("\nProgress:");
  console.log(`Completed: ${completed}/${total} (${percent}%)`);

  const currentTask = tasks.find(
    (task) => task.id === state.execution.current_task_id,
  );

  if (currentTask) {
    console.log("\nCurrent Task:");
    console.log(
      `${currentTask.id} - ${currentTask.title} [${currentTask.status}]`,
    );
  }

  console.log("\nCompleted Tasks:");
  tasks
    .filter((task) => task.status === "done")
    .forEach((task) => console.log(`- ${task.title}`));

  console.log("\nPending Tasks:");
  tasks
    .filter((task) => task.status !== "done")
    .forEach((task) => console.log(`- ${task.title}`));

  if (state.error.has_error) {
    console.log("\nERROR:");
    console.log(state.error.last_error_message);
  }

  console.log("\n");
}

function completeTask(taskId) {
  const state = readJSON(STATE_PATH);
  const tasksData = readJSON(TASKS_PATH);
  const task = tasksData.tasks.find((item) => item.id === taskId);

  if (!task) {
    console.error("Task not found");
    return;
  }

  task.status = "done";
  task.completed_at = new Date().toISOString();

  state.execution.last_completed_task_id = taskId;
  state.execution.current_task_id = taskId + 1;
  state.progress.completed_tasks.push(taskId);
  state.progress.pending_tasks = state.progress.pending_tasks.filter(
    (id) => id !== taskId,
  );
  state.execution.last_updated = new Date().toISOString();

  writeJSON(TASKS_PATH, tasksData);
  writeJSON(STATE_PATH, state);

  console.log(`Task ${taskId} completed`);
}

function setError(message) {
  const state = readJSON(STATE_PATH);

  state.error.has_error = true;
  state.error.last_error_message = message;
  state.error.last_failed_task_id = state.execution.current_task_id;
  state.execution.status = "blocked";

  writeJSON(STATE_PATH, state);

  console.log("Error recorded. Switch to DEBUG mode.");
}

function clearError() {
  const state = readJSON(STATE_PATH);

  state.error.has_error = false;
  state.error.last_error_message = null;
  state.error.last_failed_task_id = null;
  state.execution.status = "idle";

  writeJSON(STATE_PATH, state);

  console.log("Error cleared");
}

const command = process.argv[2];
const arg = process.argv[3];

switch (command) {
  case "status":
    showStatus();
    break;
  case "done":
    if (!arg) {
      console.log("Usage: devloop done <taskId>");
      break;
    }
    completeTask(Number(arg));
    break;
  case "error":
    if (!arg) {
      console.log("Usage: devloop error <message>");
      break;
    }
    setError(arg);
    break;
  case "fix":
    clearError();
    break;
  default:
    console.log(`
DEV-LOOP CLI

Commands:
  devloop status        -> Show progress
  devloop done <id>     -> Mark task complete
  devloop error <msg>   -> Set error
  devloop fix           -> Clear error
    `);
}
