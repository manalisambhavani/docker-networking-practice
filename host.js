const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });

  res.end(JSON.stringify({
    message: "Hello from the Mac host computer!"
  }));
});

server.listen(4000, "0.0.0.0", () => {
  console.log("Mac host server running on port 4000");
});