# To-Do List Backend API

A simple RESTful To-Do List backend built using **Node.js core modules**.
Tasks are stored **in memory** using an array (no database).

## Features

* Create tasks
* Retrieve tasks
* Update tasks
* Delete tasks

Each task contains:

* `id`
* `title`
* `completed` (default: false)

## API Routes

**GET /tasks**
Return all tasks.

**POST /tasks**
Create a new task.

**PUT /tasks/:id**
Update a task.

**DELETE /tasks/:id**
Delete a task.

## Notes

* Data is stored in memory (`tasks = []`)
* Restarting the server resets all tasks.