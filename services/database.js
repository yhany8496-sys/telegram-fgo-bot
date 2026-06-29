// Database service for storing user preferences and subscriptions
// This is a placeholder - implement with MongoDB, PostgreSQL, or SQLite

const users = {};

const saveUser = (userId, userData) => {
  users[userId] = {
    id: userId,
    subscribed: true,
    createdAt: new Date(),
    ...userData
  };
};

const getUser = (userId) => {
  return users[userId] || null;
};

const updateUser = (userId, updates) => {
  if (users[userId]) {
    users[userId] = { ...users[userId], ...updates };
  }
};

const deleteUser = (userId) => {
  delete users[userId];
};

const getAllSubscribers = () => {
  return Object.values(users).filter(user => user.subscribed);
};

module.exports = {
  saveUser,
  getUser,
  updateUser,
  deleteUser,
  getAllSubscribers
};
