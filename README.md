# Docker Networking Lab

A hands-on Docker project demonstrating communication between
two containers and between Docker containers and the host machine.

## Concepts Covered

- Docker image building
- Container-to-container communication
- Custom bridge networks
- Docker DNS and container name resolution
- Port mapping
- Host-to-container communication
- Container-to-host communication

## Technologies

- Docker
- Node.js
- JavaScript
- macOS

## Project Structure

- app.js: HTTP server running inside each container
- host.js: HTTP server running on the host machine
- Dockerfile: Instructions for building the Docker image

## Build the Image

```bash
docker build -t networking-demo .
```

## Create a Network

```bash
docker network create practice-network
```

## Run Containers

```bash
docker run -d --name app-a --network practice-network -p 3001:3000 -e CONTAINER_NAME=App-A networking-demo
docker run -d --name app-b --network practice-network -p 3002:3000 -e CONTAINER_NAME=App-B networking-demo
```

## Test Communication

| Source | Destination | URL |
|---|---|---|
| Host | App A | http://localhost:3001 |
| Host | App B | http://localhost:3002 |
| App A | App B | http://app-b:3000 |
| App B | App A | http://app-a:3000 |
| Container | Host | http://host.docker.internal:4000 |

Start the host server separately using `node host.js`.

## Inspect the Network

```bash
docker network inspect practice-network
```