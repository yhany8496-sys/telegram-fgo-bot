module.exports = {
  // Bot settings
  botName: process.env.BOT_NAME || 'FGO News Bot',
  botOwnerId: process.env.BOT_OWNER_ID || null,

  // Daily post settings
  dailyPostHour: parseInt(process.env.DAILY_POST_HOUR || 9),
  dailyPostMinute: parseInt(process.env.DAILY_POST_MINUTE || 0),

  // FGO News Sources
  fgoWikiUrl: process.env.FGO_WIKI_URL || 'https://fategrandorder.fandom.com',
  fgoReddit: process.env.FGO_REDDIT || 'https://www.reddit.com/r/grandorder',

  // Messages
  messages: {
    welcome: `Welcome to FGO News Bot! 🎮\n\nI'll share daily Fate Grand Order news and updates.\n\nUse /help to see all commands.`,
    help: `📚 Available Commands:\n\n/start - Subscribe to daily posts\n/stop - Unsubscribe from daily posts\n/news - Get latest FGO news\n/schedule - View posting schedule\n/help - Show this message`,
    subscribed: `✅ You're now subscribed to daily FGO news!`,
    unsubscribed: `❌ You've been unsubscribed from daily posts.`,
    noNews: `No news available at the moment. Check back later!`,
    schedule: `📅 Daily posts are scheduled at ${process.env.DAILY_POST_TIME || '09:00'}`
  }
};
