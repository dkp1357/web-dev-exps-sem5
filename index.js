const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello world");

  console.log("Request:", {
    method: req.method,
    url: req.url,
  });

  console.log("Response:", {
    statusCode: res.statusCode,
    statusMessage: res.statusMessage,
    headersSent: res.headersSent,
  });
});

server.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});
