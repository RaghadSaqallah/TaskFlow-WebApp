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

## Deployment challenges (VPS / Codespaces)

**Challenges before reaching a working server**
- The recommended provider (Claw Cloud) was not working: I could not create a server.
- Azure for Students failed with my university email and showed the error
  "The client does not have access rights to the content." I searched for solutions but none worked.
- The GitHub Student Developer Pack needed verification documents, and its main VPS offer also needs a card or PayPal.
- Other providers (Oracle Cloud, AWS, Google Cloud) require a credit card, which I do not have.

**Solution: GitHub Codespaces.** It needs no card, and Git and Docker were already installed.
I cloned the repository, built the image with `docker build -t taskflow-webapp .`, and ran it with
`docker run -d --name taskflow -p 3000:3000 -v taskflow-data:/app/data taskflow-webapp`,
the same workflow as Assignment #2.

**Port visibility.** The forwarded port 3000 is private by default, so other people saw a login page.
I fixed it by setting the port visibility to Public in the Ports tab.

## Difference between the assignment requirement and a Codespace
The assignment asks for a VPS: a server that runs 24/7 and has a public IP address. A Codespace is a cloud development environment, so:
- It has no permanent public IP. The project is reachable through a temporary forwarded URL on port 3000.
- It stops when it becomes idle, so the project is not available 24/7. After a restart I run `docker start taskflow`; the data is kept in the Docker volume.
- I did not connect through SSH, because the terminal runs in the browser.

All the other steps (checking Git and Docker, cloning, building, running and verifying) were done the same way as on a VPS.