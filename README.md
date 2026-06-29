# Telegram FGO News Bot 🤖

A Telegram bot that shares Fate Grand Order (FGO) news and daily posts.

## Features

✨ **Daily Posts** - Automated daily messages at a set time
📰 **FGO News** - Latest news from Fate Grand Order
⏰ **Scheduled Messages** - Posts on your preferred schedule
🎮 **Interactive Commands** - User-friendly commands and buttons
💾 **User Preferences** - Save user subscriptions and preferences

## Setup

### 1. Clone the Repository
```bash
git clone https://github.com/yhany8496-sys/telegram-fgo-bot.git
cd telegram-fgo-bot
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create `.env` File
```bash
cp .env.example .env
```

### 4. Get Your Bot Token
- Open Telegram
- Search for **@BotFather**
- Send `/newbot`
- Follow the prompts
- Copy your token and paste it in `.env`

### 5. Run the Bot
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## Commands

- `/start` - Start the bot and subscribe to daily posts
- `/stop` - Unsubscribe from daily posts
- `/news` - Get latest FGO news
- `/help` - Show available commands
- `/schedule` - View posting schedule

## Project Structure

```
telegram-fgo-bot/
├── index.js                 # Main bot file
├── package.json             # Dependencies
├── .env.example             # Environment variables template
├── config/
│   └── settings.js          # Bot configuration
├── schedulers/
│   └── daily-post.js        # Daily post scheduler
├── handlers/
│   ├── commands.js          # Command handlers
│   └── callbacks.js         # Button callback handlers
├── services/
│   ├── fgo-news.js          # FGO news fetching
│   └── database.js          # Database operations
└── README.md
```

## Configuration

Edit `.env` to customize:
- `TELEGRAM_TOKEN` - Your bot token
- `DAILY_POST_TIME` - Time for daily posts (HH:MM format)
- `DAILY_POST_HOUR` - Hour (0-23)
- `DAILY_POST_MINUTE` - Minute (0-59)

## License

MIT
