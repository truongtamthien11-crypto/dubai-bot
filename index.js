const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const VERIFY_TOKEN = process.env.VERIFY_TOKEN;
const PAGE_ACCESS_TOKEN = process.env.PAGE_ACCESS_TOKEN;
const GRAPH_API_VERSION = process.env.GRAPH_API_VERSION;

app.get("/", (_req, res) => {
  res.status(200).send("DUBAI BOT ONLINE");
});

// Meta webhook verification
app.get("/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }
  return res.sendStatus(403);
});

// Receive Messenger events
app.post("/webhook", async (req, res) => {
  // Acknowledge Meta quickly; process events after validation.
  res.sendStatus(200);

  const body = req.body;
  if (body.object !== "page") return;

  for (const entry of body.entry || []) {
    for (const event of entry.messaging || []) {
      if (!event.message || event.message.is_echo) continue;

      const senderId = event.sender && event.sender.id;
      const text = event.message.text || "";
      if (!senderId) continue;

      console.log("Incoming message:", { senderId, text });

      if (text.trim().toLowerCase() === "/help") {
        await sendMessage(senderId,
          "DUBAI BOT\\nLệnh hiện có: /help\\n\\nĐây là bot thử nghiệm cho Messenger Page."
        );
      }
    }
  }
});

async function sendMessage(recipientId, messageText) {
  if (!PAGE_ACCESS_TOKEN || !GRAPH_API_VERSION) {
    console.error("Missing PAGE_ACCESS_TOKEN or GRAPH_API_VERSION");
    return;
  }

  try {
    const response = await fetch(
      `https://graph.facebook.com/${GRAPH_API_VERSION}/me/messages?access_token=${encodeURIComponent(PAGE_ACCESS_TOKEN)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipient: { id: recipientId },
          message: { text: messageText }
        })
      }
    );

    const result = await response.json();
    if (!response.ok) console.error("Send API error:", result);
    else console.log("Message sent:", result);
  } catch (error) {
    console.error("Send failed:", error.message);
  }
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`DUBAI BOT started on port ${PORT}`);
});
