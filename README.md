# Simple Web Server

Simple HTTP web server built with Node.js (no dependencies).

## Endpoints

| Method | Path      | Description                          |
|--------|-----------|--------------------------------------|
| GET    | `/`       | Server status, uptime, memory usage  |
| GET    | `/health` | Health check with PID                |
| *      | `*`       | 404 Not Found                        |

## Usage

```bash
node server.js
```

Server runs on `http://localhost:3000` by default. Set `PORT` env variable to change.

```bash
PORT=8080 node server.js
```

## License

MIT
