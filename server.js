const http = require("http");
const url = require("url");
const fs = require("fs");
const path = require("path");

let tasks = [];
let currentId = 1;

const server = http.createServer((req, res) => {

  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  //serve frontend page
  if (method === "GET" && pathname === "/") {
    const filePath = path.join(__dirname, "public", "index.html");
    fs.readFile(filePath, (err, data) => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
    return;
  }

  //GET ALL TASKS
  if (method === "GET" && pathname === "/tasks") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(tasks));
    return;
  }

  //CREATE TASK
  if (method === "POST" && pathname === "/tasks") {

    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {

      try {

        const data = JSON.parse(body);

        if (!data.title) {
          res.writeHead(400, { "Content-Type": "application/json" });
          return res.end(JSON.stringify({ error: "Title is required" }));
        }

        const newTask = {
          id: currentId++,
          title: data.title,
          completed: data.completed || false
        };

        tasks.push(newTask);

        res.writeHead(201, { "Content-Type": "application/json" });
        res.end(JSON.stringify(newTask));

      } catch {
        res.writeHead(400);
        res.end("Invalid JSON");
      }

    });

    return;
  }

  //UPDATE TASK
  if (method === "PUT" && pathname.startsWith("/tasks/")) {

    const id = parseInt(pathname.split("/")[2]);

    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {

      const data = JSON.parse(body);

      const task = tasks.find(t => t.id === id);

      if (!task) {
        res.writeHead(404);
        return res.end("Task not found");
      }

      if (data.title !== undefined) task.title = data.title;
      if (data.completed !== undefined) task.completed = data.completed;

      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(task));

    });

    return;
  }

  //DELETE TASK
  if (method === "DELETE" && pathname.startsWith("/tasks/")) {

    const id = parseInt(pathname.split("/")[2]);

    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
      res.writeHead(404);
      return res.end("Task not found");
    }

    tasks.splice(index, 1);

    res.writeHead(200);
    res.end("Task deleted");

    return;
  }

  //NOT FOUND
  res.writeHead(404);
  res.end("Route not found");

});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});