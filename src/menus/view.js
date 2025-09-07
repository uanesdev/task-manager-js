import { isCancel, log, select } from "@clack/prompts";
import { taskManager } from "../manager/tasks.js";
import { mainMenu } from "./main.js";
import { updateTaskMenu } from "./update.js";


export async function viewTasksMenu() {
    if (taskManager.tasks.size === 0) {
        log.warn("No tasks available.");
        setTimeout(() => mainMenu(), 1000);
        return;
    }

    const selected = await select({
        message: 'Select a task to view details:',
        options: [
            ...taskManager.toArray().map(task => ({
                label: `${taskManager.colorStatus(task.status)} - ${task.name}`,
                value: task.name
            })),
            { label: 'Main Menu', value: 'main' }
        ],
    });

    if (isCancel(selected) || selected === 'main') {
        mainMenu();
        return;
    }   
    
    updateTaskMenu(selected);
}