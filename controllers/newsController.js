const { getUserById } = require('../data/users');

function getNews(req, res) {
  const user = getUserById(req.user.id);

  const prefs = user?.preferences || [];

  const topics = prefs.length ? prefs : ['general'];

  const dummyNews = topics.map((topic, index) => ({
    id: index + 1,
    title: `Sample ${topic} news`,
    topic
  }));

  return res.status(200).json({
    news: dummyNews
  });
}

module.exports = {
  getNews
};
