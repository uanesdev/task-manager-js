import { isCancel, outro, select } from "@clack/prompts";
import { createTaskMenu } from "./create.js";
import { viewTasksMenu } from "./view.js";

export async function mainMenu() {

    const option = await select({
        message: 'Select an option',
        options: [
            { label: 'Create Task', value: 'create' },
            { label: 'View Tasks', value: 'view' },
            { label: 'Exit', value: 'exit' },
        ],
    });

    if (isCancel(option)) return;

    switch (option) {
        case 'create': {
            createTaskMenu();
            return;
        }

        case 'view': {
            viewTasksMenu();
            return
        }

        default: {
            outro('Goodbye!');
        }
    }
}