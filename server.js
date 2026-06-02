const http = require("http");
const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;
  const timestamp = new Date().toISOString();

  if (url === "/" && method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        status: "ok",
        message: "Simple Web Server is running",
        timestamp,
        uptime: process.uptime().toFixed(2) + "s",
        memory: {
          rss: (process.memoryUsage().rss / 1024 / 1024).toFixed(2) + " MB",
          heap: (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2) + " MB",
        },
      })
    );
  } else if (url === "/health" && method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "healthy", pid: process.pid }));
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "error", message: "Not found" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
