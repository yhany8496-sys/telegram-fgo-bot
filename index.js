const TelegramBot = require('node-telegram-bot-api');
const schedule = require('node-schedule');
require('dotenv').config();

const token = process.env.TELEGRAM_TOKEN;
const bot = new TelegramBot(token, { polling: true });

// Import handlers
const { handleCommands } = require('./handlers/commands');
const { handleCallbacks } = require('./handlers/callbacks');
const { scheduleDailyPost } = require('./schedulers/daily-post');
const { fetchFGONews } = require('./services/fgo-news');

console.log('🤖 FGO News Bot is starting...');

// Handle text messages and commands
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  if (text.startsWith('/')) {
    handleCommands(bot, msg);
  } else {
    // Handle regular messages
    bot.sendMessage(chatId, 'Please use /help to see available commands.');
  }
});

// Handle callback queries (button clicks)
bot.on('callback_query', (query) => {
  handleCallbacks(bot, query);
});

// Schedule daily posts
const dailyHour = parseInt(process.env.DAILY_POST_HOUR || 9);
const dailyMinute = parseInt(process.env.DAILY_POST_MINUTE || 0);

schedule.scheduleJob(`${dailyMinute} ${dailyHour} * * *`, () => {
  console.log('📅 Sending daily FGO news...');
  scheduleDailyPost(bot);
});

console.log(`⏰ Daily posts scheduled for ${dailyHour}:${String(dailyMinute).padStart(2, '0')}`);
console.log('✅ Bot is running and ready to receive messages!');

// Handle bot errors
bot.on('polling_error', (error) => {
  if (error.code === 'ETIMEOUT') {
    console.log('Timeout error - retrying...');
  } else {
    console.error('Polling error:', error);
  }
});

process.on('SIGINT', () => {
  console.log('\n🛑 Bot stopped.');
  process.exit();
});
