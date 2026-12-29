# Telegram Drive – Setup
website link:- 
"telegram-drive.atulyaraj4358.workers.dev"



## 1. Computer pe (ek baar)
Node.js install karo, phir terminal me:

    npm install -g wrangler
    wrangler login
    wrangler d1 create drive-db

Output me `database_id` aayega. Usse `wrangler.toml` me `PASTE_YOUR_D1_ID_HERE` ki jagah daalo.

    wrangler d1 execute drive-db --remote --file=schema.sql

## 2. Deploy

    wrangler deploy

Tumhe link milega: `https://telegram-drive.<naam>.workers.dev`

## 3. Secrets (BOT TOKEN yahin daalna hai, kahin aur nahi)

    wrangler secret put BOT_TOKEN        (BotFather wala token)
    wrangler secret put CHANNEL_ID       (private channel ki id, -100... wali)
    wrangler secret put WEBHOOK_SECRET   (koi bhi lamba random text, jaise abc123xyz789)

## 4. Bot ko jodo
Browser me kholo (apna link aur WEBHOOK_SECRET daalo):

    https://telegram-drive.<naam>.workers.dev/setup?key=<WEBHOOK_SECRET>

`"ok":true` aaye to bot ready.

## 5. Mini App (optional, behtar)
BotFather → `/newapp` → URL me apna workers.dev link do → short name do (jaise `app`).
Phir `wrangler.toml` me ye add karo aur dobara `wrangler deploy`:

    [vars]
    MINIAPP_LINK = "https://t.me/YourBot/app"

## 6. Test
- Bot ko channel me admin banao.
- Group me bot add karo, `/photo` likho.
- Button dabao → Register → files upload karo.

## Limits
- Upload: 50MB per file.
- Website pe wapas dikhana/download: 20MB tak (Telegram bot limit).
