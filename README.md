# DUBAI BOT — Messenger Page webhook starter

This project is a starter for a **Facebook Page Messenger bot** using Meta Webhooks.
It is not a bot that joins or moderates ordinary personal Messenger group chats.

## Requirements
- Node.js 18 or newer
- A Facebook Page and a Meta app configured for Messenger
- A valid Page access token and the permissions/review required by Meta

## Run locally
1. Install Node.js.
2. Run `npm install`.
3. Set `VERIFY_TOKEN`, `PAGE_ACCESS_TOKEN`, and `GRAPH_API_VERSION`.
4. Run `npm start`.
5. Configure the Meta webhook callback URL as `https://YOUR-DOMAIN/webhook`.
6. Subscribe the Page to the webhook fields required for your use case (for example, messages).

## Deploy on Render
- Create a Web Service connected to this repository.
- Runtime: Node.
- Build command: `npm install`
- Start command: `npm start`
- Add the three environment variables in Render → Environment.
- Use `https://YOUR-RENDER-SERVICE.onrender.com/webhook` as the Meta callback URL.

## Important
- Keep access tokens private. Never commit `.env` or paste tokens into public chats.
- `GRAPH_API_VERSION` must be a currently supported Graph API version for your Meta app.
- Meta permissions, app mode, Page subscription, and messaging policy requirements still apply.
- The sample only replies to `/help`. It does not implement kick/ban/warn for Messenger group chats.
