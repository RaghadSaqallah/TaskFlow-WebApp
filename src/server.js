const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "..", "data");
const DATA_FILE = path.join(DATA_DIR, "tasks.json");

fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(DATA_FILE)) fs.writeFileSync(DATA_FILE, "[]");

const load = () => JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
const save = (tasks) => fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.get("/api/tasks", (req, res) => res.json(load()));

app.post("/api/tasks", (req, res) => {
  const title = (req.body.title || "").trim();
  if (!title) return res.status(400).json({ error: "Title is required" });
  const tasks = load();
  const task = { id: Date.now(), title, done: false, createdAt: new Date().toISOString() };
  tasks.push(task);
  save(tasks);
  res.status(201).json(task);
});

app.put("/api/tasks/:id", (req, res) => {
  const tasks = load();
  const task = tasks.find((t) => t.id === Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });
  if (typeof req.body.title === "string" && req.body.title.trim()) task.title = req.body.title.trim();
  if (typeof req.body.done === "boolean") task.done = req.body.done;
  save(tasks);
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const tasks = load();
  const next = tasks.filter((t) => t.id !== Number(req.params.id));
  if (next.length === tasks.length) return res.status(404).json({ error: "Task not found" });
  save(next);
  res.status(204).end();
});

app.listen(PORT, () => console.log(`TaskFlow running on http://localhost:${PORT}`));
