const http = require("http");

const VERIFY_TOKEN = process.env.VERIFY_TOKEN || "dubai_bot_2026";

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === "GET" && url.pathname === "/webhook") {
    const mode = url.searchParams.get("hub.mode");
    const token = url.searchParams.get("hub.verify_token");
    const challenge = url.searchParams.get("hub.challenge");

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      res.writeHead(200);
      return res.end(challenge);
    }

    res.writeHead(403);
    return res.end("Verification failed");
  }

  if (req.method === "POST" && url.pathname === "/webhook") {
    let body = "";

    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      console.log("Messenger event:", body);
      res.writeHead(200);
      res.end("EVENT_RECEIVED");
    });

    return;
  }

  res.writeHead(200);
  res.end("DUBAI BOT is running");
});

server.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("DUBAI BOT started");
});
