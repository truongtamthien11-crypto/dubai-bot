const http = require("http");

const warnings = {};

const server = http.createServer((req, res) => {
  if (req.method === "GET") {
    res.writeHead(200);
    return res.end("DUBAI BOT ONLINE");
  }

  if (req.method === "POST") {
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        console.log("DUBAI BOT received:", data);

        res.writeHead(200);
        res.end("OK");
      } catch {
        res.writeHead(400);
        res.end("Invalid JSON");
      }
    });

    return;
  }

  res.writeHead(404);
  res.end("Not Found");
});

server.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("DUBAI BOT started!");
});
