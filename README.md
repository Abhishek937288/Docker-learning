# Express MongoDB Backend with Docker

This project is a modular Node.js and Express backend connected to MongoDB with Mongoose. The main focus of this setup is learning Docker, Docker Compose, multiple services, service networking, environment variables, ports, and persistent volumes.

## Tech Stack

- Node.js 20 Alpine
- Express.js
- MongoDB 7
- Mongoose
- Docker
- Docker Compose
- Redis 7 Alpine, included as an extra service

## Project Services

The `docker-compose.yml` file defines three services:

| Service | Purpose | Image / Build | Port |
| --- | --- | --- | --- |
| `app` | Express API container | Built from `Dockerfile` | `5000:5000` |
| `mongo` | MongoDB database | `mongo:7` | `27017:27017` |
| `redis` | Redis cache service | `redis:7-alpine` | `6379:6379` |

## Dockerfile Overview

The `Dockerfile` builds the application image:

1. Uses `node:20-alpine` as the base image.
2. Sets `/app` as the working directory.
3. Copies `package*.json` first for better Docker layer caching.
4. Installs production dependencies using `npm ci --omit=dev`.
5. Copies the rest of the source code.
6. Exposes port `5000`.
7. Starts the app with `npm start`.

## Docker Compose Overview

Docker Compose is used to run multiple services together:

- The `app` service is built from the current project directory.
- The `app` service receives `PORT` and `MONGODB_URI` from `.env`.
- The `app` service depends on `mongo`, so MongoDB starts before the API container.
- The `mongo` service stores database files in the `mongo-data` named volume.
- The `redis` service stores Redis data in the `redis-data` named volume.

Inside Docker Compose, services communicate using service names. That is why the MongoDB URI uses `mongo` as the hostname:

```env
MONGODB_URI=mongodb://mongo:27017/express_mongodb_backend
```

For local development without Docker, use `127.0.0.1` instead:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/express_mongodb_backend
```

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=5000
MONGODB_URI=mongodb://mongo:27017/express_mongodb_backend
```

The `.env` file is ignored by Docker build context through `.dockerignore`, so secrets and local configuration are not copied into the image.

## Run with Docker Compose

Build and start all services:

```bash
docker compose up --build
```

Run in detached mode:

```bash
docker compose up -d --build
```

Stop the containers:

```bash
docker compose down
```

Stop containers and remove named volumes:

```bash
docker compose down -v
```

Use `-v` carefully because it removes MongoDB and Redis persisted data.

## Useful Docker Commands

List running containers:

```bash
docker ps
```

View logs for all services:

```bash
docker compose logs
```

View logs for only the app:

```bash
docker compose logs app
```

Open a shell inside the app container:

```bash
docker compose exec app sh
```

Open MongoDB shell:

```bash
docker compose exec mongo mongosh
```

Check created volumes:

```bash
docker volume ls
```

## API Routes

Base URL:

```text
http://localhost:5000
```

Health check:

```http
GET /
```

### Users

- `POST /api/users/register`
- `GET /api/users/:id`

Example user body:

```json
{
  "name": "Aarav Sharma",
  "email": "aarav@example.com",
  "password": "secret123"
}
```

### Products

- `POST /api/products`
- `GET /api/products`

Example product body:

```json
{
  "name": "Keyboard",
  "description": "Mechanical keyboard",
  "price": 2499,
  "stock": 20
}
```

### Orders

- `POST /api/orders`
- `GET /api/orders/:id`

Example order body:

```json
{
  "user": "USER_ID",
  "items": [
    {
      "product": "PRODUCT_ID",
      "quantity": 2
    }
  ]
}
```

## Docker Concepts Practiced

- Building a custom app image with a `Dockerfile`.
- Running multiple containers with Docker Compose.
- Connecting containers through the Compose network.
- Using service names as internal hostnames.
- Passing configuration through environment variables.
- Mapping container ports to host ports.
- Persisting database data with named volumes.
- Keeping unnecessary files out of the image using `.dockerignore`.
- Separating stateless services like the app from stateful services like MongoDB and Redis.

## Notes

The Express app currently uses MongoDB. Redis is included in `docker-compose.yml` as an additional service for learning and future cache/session use. To connect the app to Redis later, add a Redis client package and enable a `REDIS_URL` environment variable such as:

```env
REDIS_URL=redis://redis:6379
```
