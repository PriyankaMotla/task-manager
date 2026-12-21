const Tasks = require('../models/taskModels');

const getValidId = (id) => {
    const parsedId = Number(id);

    return Number.isInteger(parsedId) && parsedId > 0
        ? parsedId
        : null;
};

const isValidTask = (data) => {
    return (
        data !== null &&
        typeof data === "object" &&
        typeof data.title === "string" &&
        data.title.trim() !== "" &&
        typeof data.description === "string" &&
        data.description.trim() !== "" &&
        typeof data.completed === "boolean"
    );
};

const getAllTasks = (req, res) => {
    const tasks = Tasks.getAllTasks();
    res.status(200).send(tasks);
}

const getTaskById = (req, res) => {
    const taskID = getValidId(req.params.id);

    if(!taskID)
        return res.status(404).send({ message: "Invalid task ID" })

    const task = Tasks.getTaskById(taskID);

    if (!task)
        return res.status(404).send({ message: "Task not found" })

    res.status(200).send(task);
}

const createTask = (req, res) => {
    const data = req.body || {};

    if (!isValidTask(data)) {
        return res.status(400).send({
            message: "Title, description and completed are required and must be valid"
        });
    }

    const newTask = Tasks.createTask(data);
    res.status(201).send({
        message: "Task created successfully",
        data: newTask
    });
}

const updateTask = (req, res) => {
    const id = getValidId(req.params.id);

    if (!id) {
        return res.status(400).send({
            message: "Invalid task ID"
        });
    }

    const existingTask = Tasks.getTaskById(id);

    if (!existingTask) {
        return res.status(404).send({
            message: "Task not found"
        });
    }

    const data = req.body || {};

    if (!isValidTask(data)) {
        return res.status(400).send({
            message: "Title, description and completed are required and must be valid"
        });
    }

    const updatedTask = Tasks.updateTask(id, data);

    res.status(200).send({
        message: "Task updated successfully",
        data: updatedTask
    });
}

const deleteTask = (req, res) => {
    const id = getValidId(req.params.id);

    if (!id) {
        return res.status(400).send({
            message: "Invalid task ID"
        });
    }

    const deletedTask = Tasks.deleteTask(id);

    if (!deletedTask) {
        return res.status(404).send({
            message: "Task not found"
        });
    }

    res.status(200).send({
        message: "Task deleted successfully",
        data: deletedTask
    });
}

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};