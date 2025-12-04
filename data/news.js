let newsCache = []

function saveNewsForUser(userId, newsArticles){
    newsCache[userId] = news
}

function getCachedNewsForUser(userId){
    return newsCache[userId] || []
}

module.exports = {
    saveNewsForUser,
    getCachedNewsForUser
}