const settings = require('../config/settings');
const { fetchFGONews } = require('../services/fgo-news');

const handleCommands = async (bot, msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const text = msg.text.trim();

  try {
    if (text === '/start') {
      await bot.sendMessage(chatId, settings.messages.welcome, {
        reply_markup: {
          inline_keyboard: [
            [{ text: '📰 Get News', callback_data: 'get_news' }],
            [{ text: '⏰ Schedule', callback_data: 'show_schedule' }],
            [{ text: '❓ Help', callback_data: 'show_help' }]
          ]
        }
      });
    } else if (text === '/help') {
      await bot.sendMessage(chatId, settings.messages.help);
    } else if (text === '/news') {
      await bot.sendMessage(chatId, '📡 Fetching latest FGO news...');
      const news = await fetchFGONews();
      if (news) {
        await bot.sendMessage(chatId, news, { parse_mode: 'HTML', disable_web_page_preview: true });
      } else {
        await bot.sendMessage(chatId, settings.messages.noNews);
      }
    } else if (text === '/schedule') {
      await bot.sendMessage(chatId, settings.messages.schedule);
    } else if (text === '/stop') {
      await bot.sendMessage(chatId, settings.messages.unsubscribed);
    } else {
      await bot.sendMessage(chatId, 'Unknown command. Use /help for available commands.');
    }
  } catch (error) {
    console.error('Error handling command:', error);
    await bot.sendMessage(chatId, '❌ An error occurred. Please try again later.');
  }
};

module.exports = { handleCommands };
