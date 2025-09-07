import { isCancel, log, text } from "@clack/prompts";
import { taskManager } from "../manager/tasks.js";
import { mainMenu } from "./main.js";

export async function createTaskMenu() {
    let name;

    do {
        name = await text({
            message: 'Enter task name:',
            placeholder: 'Task name',   
        });

        if (taskManager.tasks.has(name)) {
            log.error('Task name already exists. Please choose a different name.');
        }
    } while (taskManager.tasks.has(name));

    if (isCancel(name)) {
        mainMenu();
        return;
    }; 

    const task = {
        name,
        status: 'pending',
        createdAt: new Date().toISOString(),
    };

    taskManager.create(task);
    log.success(`Task "${name}" created successfully!`);
    mainMenu();

    setTimeout(() => mainMenu(), 1000);
}