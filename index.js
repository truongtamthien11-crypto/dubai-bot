const http = require("http");

const server = http.createServer((req, res) => {
  if (req.method === "GET") {
    res.writeHead(200, {"Content-Type": "text/plain"});
    return res.end("DUBAI BOT ONLINE");
  }

  if (req.method === "POST") {
    let body = "";

    req.on("data", chunk => body += chunk);

    req.on("end", () => {
      let reply = "DUBAI BOT: Không hiểu lệnh.";

      if (body.includes("/help")) {
        reply = [
          "DUBAI BOT - MENU",
          "/help - Xem lệnh",
          "/warn - Cảnh cáo",
          "/rules - Nội quy",
          "/game - Trò chơi",
          "/ping - Kiểm tra bot"
        ].join("\n");
      }

      res.writeHead(200, {
        "Content-Type": "text/plain"
      });
      res.end(reply);
      console.log(reply);
    });

    return;
  }

  res.writeHead(404);
  res.end("Not Found");
});

server.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("DUBAI BOT started!");
});
