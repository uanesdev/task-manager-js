import { existsSync, readFileSync, writeFileSync} from "node:fs"
import path from "node:path";
import chalk from "chalk"; 

const filePath = path.join("./tasks.json");

if (!existsSync(filePath)) {
    writeFileSync(filePath, JSON.stringify([]), "utf-8");
}
const data = readFileSync(filePath, { encoding: "utf-8" });
const  parsed = JSON.parse(data);

const tasks = new Map(parsed.map(task => [task.name, task]));

export const taskManager = {
    tasks,
    save() {
        const data = this.toArray();
        writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
    },

    create(task) {
        tasks.set(task.name, task);
        this.save();
    },

    delete(name) {
        const deleted = tasks.delete(name);
        if (deleted) this.save();
        return deleted;
    },

    toArray() {
        return Array.from(tasks.values());
    },

    colorStatus(status) {
        switch (status) {
            case 'pending':
                return chalk.yellow(status);
            case 'in-progress':
                return chalk.blue(status);
            case 'completed':
                return chalk.green(status);
            default:
                return chalk.white(status);
        }      
    }
};