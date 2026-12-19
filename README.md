# TaskFlow-WebApp

A full-stack to-do list web app. Add, edit, complete, filter and delete tasks. The Express REST API and the frontend are served from a single Node.js container.

## Tech stack
- Node.js 20 + Express (REST API)
- HTML, CSS and vanilla JavaScript (frontend)
- JSON file storage (`data/tasks.json`)
- Docker (multi-stage build, healthcheck) and Docker Compose
- GitHub Actions (CI)

## Project structure
```
TaskFlow-WebApp/
├─ src/              # server.js and public/ (frontend)
├─ docs/             # notes.md and screenshots/
├─ .github/workflows # CI workflow
├─ Dockerfile
├─ docker-compose.yml
└─ README.md
```

## Run with Docker

Requirements: [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

```bash
git clone https://github.com/RaghadSaqallah/TaskFlow-WebApp.git
cd TaskFlow-WebApp
docker build -t taskflow-webapp .
docker run -d --name taskflow -p 3000:3000 -v taskflow-data:/app/data taskflow-webapp
```

Open http://localhost:3000

### Or with Docker Compose
```bash
docker compose up -d --build
```

## Stop and clean up

```bash
# docker run
docker stop taskflow
docker rm taskflow
docker rmi taskflow-webapp

# docker compose
docker compose down          # add -v to also delete saved tasks
```

## Configuration

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Port the app listens on inside the container |
| `DATA_DIR` | `/app/data` | Where `tasks.json` is stored |

To use another host port, change the left side of the mapping, for example `-p 8080:3000`, then open http://localhost:8080.
Tasks are kept in the `taskflow-data` Docker volume, so they stay after the container is removed.

## How to test
1. Open http://localhost:3000, add a task, mark it as done, edit it, then delete it.
2. Health check: http://localhost:3000/health returns `{"status":"ok"}`.
3. API: `curl http://localhost:3000/api/tasks`
4. Container status: `docker ps` shows `(healthy)` after a few seconds.

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | List tasks |
| POST | /api/tasks | Create `{ "title": "..." }` |
| PUT | /api/tasks/:id | Update `{ "title"?, "done"? }` |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /health | Health check |

## Run without Docker
```bash
npm install
npm start
```

## Attribution
This project was written from scratch. It is not based on an existing open-source project.