const Tasks = require('../models/taskModels');

const getValidId = (id) => {
    const parsedId = Number(id);

    return Number.isInteger(parsedId) && parsedId > 0
        ? parsedId
        : null;
};

const getAllTasks = (req, res) => {
    const tasks = Tasks.getAllTasks();
    res.status(200).send(tasks);
}

const getTaskById = (req, res) => {
    const taskID = getValidId(req.params.id);

    if(!taskID)
        return res.status(400).send({ message: "Invalid task ID" })

    const task = Tasks.getTaskById(taskID);

    if (!task)
        return res.status(404).send({ message: "Task not found" })

    res.status(200).send(task);
}

const createTask = (req, res) => {
    const { title, description, completed } = req.body;

    if(typeof title !== "string" && !title.trim()) {
        return res.status(400).send({ message: "Title is required and must be a non-empty string" })
    }

    if (description !== undefined && typeof description !== "string")
        return res.status(400).send({ message: "Description must be a string" });

    if (completed !== undefined && typeof completed !== "boolean")
        return res.status(400).send({ message: "Completed must be a boolean" });

    const newTask = Tasks.createTask({ title, description, completed });
    res.status(201).send({
        message: "Task created successfully",
        data: newTask
    });
}

const updateTask = (req, res) => {
    const taskID = getValidId(req.params.id);
    const { title, description, completed } = req.body;

    if(!taskID)
        return res.status(400).send({ message: "Invalid task ID" })

    if(typeof title !== "string" && !title.trim()) {
        return res.status(400).send({ message: "Title is required and must be a non-empty string" })
    }

    if (description !== undefined && typeof description !== "string")
        return res.status(400).send({ message: "Description must be a string" });

    if (completed !== undefined && typeof completed !== "boolean")
        return res.status(400).send({ message: "Completed must be a boolean" });

    const updatedTask = Tasks.updateTask(taskID, { title, description, completed });

    if (!updatedTask)
        return res.status(404).send({ message: "Task not found" });

    res.status(200).send({
        message: "Task updated successfully",
        data: updatedTask
    });
}

const deleteTask = (req, res) => {
    const taskID = getValidId(req.params.id);

    if(!taskID)
        return res.status(400).send({ message: "Invalid task ID" })

    const deletedTask = Tasks.deleteTask(taskID);

    if (!deletedTask)
        return res.status(404).send({ message: "Task not found" });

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