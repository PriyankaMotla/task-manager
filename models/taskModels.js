
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../task.json");

const readTasks = () => {
    try {
        const data = fs.readFileSync(filePath, "utf8");
        const jsonData = JSON.parse(data);

        if (!jsonData || !Array.isArray(jsonData.tasks)) {
            throw new Error("Invalid task.json format");
        }

        return jsonData.tasks;
    } catch (error) {
        if (error.code === "ENOENT") {
            return [];
        }

        throw error;
    }
};

const writeTasks = (tasks) => {
    const jsonData = {
        tasks: tasks
    };

    fs.writeFileSync(
        filePath,
        JSON.stringify(jsonData, null, 2),
        "utf8"
    );
};

const getAllTasks = () => {
    return readTasks();
}

const getTaskById = (id) => {
    const tasks = readTasks();
    return tasks.find(task => task.id === id);
}

const createTask = (data) => {
    const tasks = readTasks();

    const newTask = {
        id: tasks.reduce(
            (max, task) => Math.max(max, Number.isInteger(task.id) ? task.id : 0),
            0
        ) + 1,
        title: data.title.trim(),
        description: data.description?.trim() || "",
        completed: data.completed ?? false,
    };

    tasks.push(newTask);
    writeTasks(tasks);

    return newTask;
}

const updateTask = (id, data) => {
    const tasks = readTasks();

    const task = tasks.find(task => task.id === id);

    if (!task) return null;

    if (data.title !== undefined) {
        task.title = data.title.trim();
    }

    if (data.description !== undefined) {
        task.description = data.description.trim();
    }

    if (data.completed !== undefined) {
        task.completed = data.completed;
    }

    writeTasks(tasks);

    return task;
};

const deleteTask = (id) => {
    const tasks = readTasks();

    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) return null;

    const deletedTask = tasks.splice(index, 1)[0];

    writeTasks(tasks);

    return deletedTask;
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};