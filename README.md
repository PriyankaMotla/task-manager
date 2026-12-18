# Task Management REST API

A simple RESTful API for managing tasks using Node.js, Express.js, and in-memory storage.

## Features
- Create a new task.
- Retrieve all tasks.
- Retrieve a task by ID.
- Update an existing task.
- Delete a task.
- Input validation and error handling.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a task by ID |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |


## Validation and Error Handling
- Task title is required.
- Description must be a string.
- Completed must be a boolean.
- Invalid task IDs, Invalid JSON return HTTP 400.
- Missing tasks return HTTP 404.
- Unexpected server errors return HTTP 500.
- 
