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
    overflowedXp: 0
  };
}

function getOrCreateUser(db, userId) {
    const userRecord = (db.users || []).find((user) => user.UserID === userId);

    if (!userRecord) {
        userRecord = createDefaultUserRecord(userId);
        db.users.push(userRecord);
  }

  return userRecord;
}

module.exports = { createDefaultUserRecord, getOrCreateUser };