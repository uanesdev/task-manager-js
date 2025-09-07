import { isCancel, log, select, text } from "@clack/prompts";
import { taskManager } from "../manager/tasks.js";
import { viewTasksMenu } from "./view.js";

export async function updateTaskMenu(taskName) {
    const task = taskManager.tasks.get(taskName);

    if (!task) {
        log.error(`Task "${taskName}" not found.`);
        return;
    }

    const formattedDate = new Date(task.createdAt).toLocaleString();
    const statusColored = taskManager.colorStatus(task.status);

    log.info([
        `Task: ${task.name}`,
        `Status: ${statusColored}`,
        `Created At: ${formattedDate}`,
    ].join("\n"));

    const selected = await select({
        message: "What would you like to do?",
        options: [
            { label: "Change name", value: "name" },
            { label: "Change status", value: "status" },
            { label: "Delete task", value: "delete" },
            { label: "Main Menu", value: "main" }
        ],
    });

    if (isCancel(selected) || selected === 'main') {
        viewTasksMenu();
        return;
    }

    switch (selected) {
        case 'name': {
            const oldName = task.name;

            const newName = await text({
                message: "Enter new task name:",
                placeholder: "New task name",   
                validate(value) {
                    if (taskManager.tasks.has(value)) {
                        return "Task name already exists.";
                    }
                }
            });

            if (isCancel(newName)) {
                updateTaskMenu(oldName);
                return;
            }

            taskManager.tasks.delete(oldName);
            const updatedTask = { ...task, name: newName };
            taskManager.tasks.set(newName, updatedTask);
            taskManager.save();
            updateTaskMenu(newName);
            return;
        }

        case 'status': {
            const taskStatus = ["pending", "in-progress", "completed", "canceled" ];

            const options = taskStatus
            .filter(status => status !== task.status)
            .map(status => ({ label: taskManager.colorStatus(status), value: status }));

            const newStatus = await select({
                message: "Select new status:",
                options
            });

            if (isCancel(newStatus)) {
                updateTaskMenu(taskName);
                return;
            }   

            taskManager.tasks.set(task.name, { ...task, status: newStatus });
            taskManager.save();
            updateTaskMenu(taskName);
            return;
        }

        case "delete": {
            taskManager.tasks.delete(task.name);
            taskManager.save();
        }

        case 'main': {
            viewTasksMenu();
            return; 
        }
    }
} 