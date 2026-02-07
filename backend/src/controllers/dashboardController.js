const Skill = require('../models/Skill');
const QuizAttempt = require('../models/QuizAttempt');

exports.getOverview = async (req, res) => {
  try {
    const { role } = req.query;

    // If MongoDB is not connected, return empty dashboard with defaults
    if (!req.app.locals.dbConnected) {
      console.warn('Dashboard requested but MongoDB not connected - returning default data');
      return res.json({
        skills: [],
        recentQuizAttempts: []
      });
    }

    const filter = role && role !== 'all' ? { role } : {};
    const skills = await Skill.find(filter).sort({ popularityScore: -1 }).limit(12);

    const attempts = await QuizAttempt.find({ user: req.user.id }).sort({ createdAt: -1 }).limit(10);

    res.json({
      skills,
      recentQuizAttempts: attempts
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ message: 'Failed to fetch dashboard data' });
  }
};

