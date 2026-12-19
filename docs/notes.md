# Technical Notes

## Biggest Docker problem I faced
**Problem:** When I ran `docker build`, I got an error saying it could not connect to the Docker daemon.

**Cause:** Docker Desktop was installed but not running, so the Docker engine was not available.

**Solution:** I started Docker Desktop, waited until it showed "Engine running", and ran the build again. Now I always check `docker --version` and `docker ps` before building.


**Problem:** The app crashed in the container with a "permission denied" error when writing `tasks.json`.

**Cause:** I run the app as the non-root `node` user for security, but the `data` folder was owned by root.

**Solution:** I created the folder in the Dockerfile and gave ownership to the `node` user with `chown -R node:node /app` before switching to `USER node`.

## Most important Git/GitHub lesson
**Lesson:** A `.gitignore` file must be added before the first commit.

**Why it matters:** It keeps `node_modules` and local data out of the repository. This makes the repo small and clean, and it avoids committing files that should not be shared.
