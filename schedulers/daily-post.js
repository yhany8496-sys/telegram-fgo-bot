const { fetchFGONews } = require('../services/fgo-news');

// Store of subscribed users (in production, use a database)
const subscribedUsers = new Set();

const scheduleDailyPost = async (bot) => {
  try {
    const news = await fetchFGONews();
    
    if (news && subscribedUsers.size > 0) {
      const message = `📰 <b>Daily FGO News</b>\n\n${news}`;
      
      for (const userId of subscribedUsers) {
        try {
          await bot.sendMessage(userId, message, {
            parse_mode: 'HTML',
            disable_web_page_preview: true
          });
        } catch (error) {
          console.error(`Error sending message to ${userId}:`, error);
          // Remove user if they've blocked the bot
          if (error.code === 'ETELEGRAM' && error.response?.body?.error_code === 403) {
            subscribedUsers.delete(userId);
          }
        }
      }
      console.log(`✅ Daily post sent to ${subscribedUsers.size} subscribers`);
    } else {
      console.log('⚠️ No subscribers or news available');
    }
  } catch (error) {
    console.error('Error in daily post scheduler:', error);
  }
};

const addSubscriber = (userId) => {
  subscribedUsers.add(userId);
  console.log(`✅ User ${userId} subscribed`);
};

const removeSubscriber = (userId) => {
  subscribedUsers.delete(userId);
  console.log(`❌ User ${userId} unsubscribed`);
};

const getSubscriberCount = () => subscribedUsers.size;

module.exports = {
  scheduleDailyPost,
  addSubscriber,
  removeSubscriber,
  getSubscriberCount
};
