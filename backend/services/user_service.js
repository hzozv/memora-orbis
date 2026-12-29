/*
user_service.js was implemented so new user records can be easily created (createDefaultUserRecord) and retrieving / initialising 
them (getOrCreateUser) across db.users. 
DEFAULT_SETTINGS are copied using the spread operator so each new user will receive an independent settings object, 
which avoids shared-reference mutation across users. 
Additionally, a safety check ( db.users || []) is used when searching for existing records to avoid things such as crashes. 
This satisfies the Analysis requirement of automatically initialising users in isolation with customizable study and 
generation limits and connects to the Design module for the Settings wireframe and the user’s table schema from the 
entity relationship diagram. 
*/

const DEFAULT_SETTINGS = {
  maxCardDisplayLimit: 5,
  maxCardGenerateLimit: 5,
  maxQuizDisplayLimit: 5,
  maxQuizGenerateLimit: 5,
  maxExamDisplayLimit: 3,
  maxExamGenerateLimit: 3,
};

function createDefaultUserRecord(userId) {
  return {
    UserID: userId,
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: null,
    currentLvl: 1,
    currentXp: 0,
    currentMaxXp: 20,
    totalXp: 0,
    overflowedXp: 0,
    settings: { ...DEFAULT_SETTINGS },
  };
}

function getOrCreateUser(db, userId) {
  let userRecord = (db.users || []).find((user) => user.UserID === userId);

  if (!userRecord) {
    userRecord = createDefaultUserRecord(userId);
    db.users.push(userRecord);
  }

  return userRecord;
}

module.exports = { DEFAULT_SETTINGS, createDefaultUserRecord, getOrCreateUser };
