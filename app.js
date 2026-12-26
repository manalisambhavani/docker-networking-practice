const http = require("http");

const name = process.env.CONTAINER_NAME || "Unknown";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });

  res.end(JSON.stringify({
    message: `Hello from ${name}`,
    container: name
  }));
});

server.listen(3000, "0.0.0.0", () => {
  console.log(`${name} is running on port 3000`);
});