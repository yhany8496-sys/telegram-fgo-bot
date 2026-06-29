const settings = require('../config/settings');
const { fetchFGONews } = require('../services/fgo-news');

const handleCallbacks = async (bot, query) => {
  const chatId = query.message.chat.id;
  const messageId = query.message.message_id;
  const data = query.data;

  try {
    switch (data) {
      case 'get_news':
        await bot.editMessageText(
          '📡 Fetching latest FGO news...',
          { chat_id: chatId, message_id: messageId }
        );
        const news = await fetchFGONews();
        if (news) {
          await bot.editMessageText(news, {
            chat_id: chatId,
            message_id: messageId,
            parse_mode: 'HTML',
            disable_web_page_preview: true
          });
        } else {
          await bot.editMessageText(settings.messages.noNews, {
            chat_id: chatId,
            message_id: messageId
          });
        }
        break;

      case 'show_help':
        await bot.answerCallbackQuery(query.id);
        await bot.sendMessage(chatId, settings.messages.help);
        break;

      case 'show_schedule':
        await bot.answerCallbackQuery(query.id);
        await bot.sendMessage(chatId, settings.messages.schedule);
        break;

      default:
        await bot.answerCallbackQuery(query.id, 'Unknown action');
    }
  } catch (error) {
    console.error('Error handling callback:', error);
    await bot.answerCallbackQuery(query.id, '❌ An error occurred');
  }
};

module.exports = { handleCallbacks };
