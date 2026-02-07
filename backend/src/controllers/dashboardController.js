const Skill = require('../models/Skill');
const QuizAttempt = require('../models/QuizAttempt');

// Mock skills data for development when MongoDB is unavailable
const mockSkills = {
  all: [
    {
      name: 'React',
      role: 'frontend',
      popularityScore: 95,
      salaryRanges: [
        { level: 'entry', min: 400000, max: 600000 },
        { level: 'mid', min: 700000, max: 1000000 },
        { level: 'senior', min: 1200000, max: 1800000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 85 },
        { level: 'intermediate', demandScore: 90 },
        { level: 'advanced', demandScore: 88 }
      ]
    },
    {
      name: 'Node.js',
      role: 'backend',
      popularityScore: 92,
      salaryRanges: [
        { level: 'entry', min: 450000, max: 650000 },
        { level: 'mid', min: 800000, max: 1100000 },
        { level: 'senior', min: 1400000, max: 2000000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 80 },
        { level: 'intermediate', demandScore: 92 },
        { level: 'advanced', demandScore: 90 }
      ]
    },
    {
      name: 'Python',
      role: 'data',
      popularityScore: 90,
      salaryRanges: [
        { level: 'entry', min: 400000, max: 600000 },
        { level: 'mid', min: 750000, max: 1050000 },
        { level: 'senior', min: 1300000, max: 1900000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 88 },
        { level: 'intermediate', demandScore: 91 },
        { level: 'advanced', demandScore: 87 }
      ]
    },
    {
      name: 'SQL',
      role: 'data',
      popularityScore: 88,
      salaryRanges: [
        { level: 'entry', min: 380000, max: 580000 },
        { level: 'mid', min: 700000, max: 1000000 },
        { level: 'senior', min: 1250000, max: 1800000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 82 },
        { level: 'intermediate', demandScore: 89 },
        { level: 'advanced', demandScore: 85 }
      ]
    },
    {
      name: 'TypeScript',
      role: 'frontend',
      popularityScore: 87,
      salaryRanges: [
        { level: 'entry', min: 420000, max: 620000 },
        { level: 'mid', min: 750000, max: 1100000 },
        { level: 'senior', min: 1300000, max: 1900000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 84 },
        { level: 'intermediate', demandScore: 91 },
        { level: 'advanced', demandScore: 89 }
      ]
    },
    {
      name: 'AWS',
      role: 'backend',
      popularityScore: 86,
      salaryRanges: [
        { level: 'entry', min: 500000, max: 700000 },
        { level: 'mid', min: 900000, max: 1300000 },
        { level: 'senior', min: 1600000, max: 2300000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 78 },
        { level: 'intermediate', demandScore: 88 },
        { level: 'advanced', demandScore: 92 }
      ]
    },
    {
      name: 'Cybersecurity',
      role: 'cybersecurity',
      popularityScore: 89,
      salaryRanges: [
        { level: 'entry', min: 550000, max: 750000 },
        { level: 'mid', min: 1000000, max: 1400000 },
        { level: 'senior', min: 1800000, max: 2500000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 81 },
        { level: 'intermediate', demandScore: 90 },
        { level: 'advanced', demandScore: 94 }
      ]
    },
    {
      name: 'MongoDB',
      role: 'backend',
      popularityScore: 84,
      salaryRanges: [
        { level: 'entry', min: 400000, max: 600000 },
        { level: 'mid', min: 700000, max: 1050000 },
        { level: 'senior', min: 1250000, max: 1850000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 80 },
        { level: 'intermediate', demandScore: 87 },
        { level: 'advanced', demandScore: 84 }
      ]
    }
  ],
  frontend: [
    {
      name: 'React',
      role: 'frontend',
      popularityScore: 95,
      salaryRanges: [
        { level: 'entry', min: 400000, max: 600000 },
        { level: 'mid', min: 700000, max: 1000000 },
        { level: 'senior', min: 1200000, max: 1800000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 85 },
        { level: 'intermediate', demandScore: 90 },
        { level: 'advanced', demandScore: 88 }
      ]
    },
    {
      name: 'TypeScript',
      role: 'frontend',
      popularityScore: 87,
      salaryRanges: [
        { level: 'entry', min: 420000, max: 620000 },
        { level: 'mid', min: 750000, max: 1100000 },
        { level: 'senior', min: 1300000, max: 1900000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 84 },
        { level: 'intermediate', demandScore: 91 },
        { level: 'advanced', demandScore: 89 }
      ]
    },
    {
      name: 'Vue.js',
      role: 'frontend',
      popularityScore: 78,
      salaryRanges: [
        { level: 'entry', min: 380000, max: 580000 },
        { level: 'mid', min: 680000, max: 950000 },
        { level: 'senior', min: 1150000, max: 1700000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 75 },
        { level: 'intermediate', demandScore: 82 },
        { level: 'advanced', demandScore: 79 }
      ]
    }
  ],
  backend: [
    {
      name: 'Node.js',
      role: 'backend',
      popularityScore: 92,
      salaryRanges: [
        { level: 'entry', min: 450000, max: 650000 },
        { level: 'mid', min: 800000, max: 1100000 },
        { level: 'senior', min: 1400000, max: 2000000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 80 },
        { level: 'intermediate', demandScore: 92 },
        { level: 'advanced', demandScore: 90 }
      ]
    },
    {
      name: 'AWS',
      role: 'backend',
      popularityScore: 86,
      salaryRanges: [
        { level: 'entry', min: 500000, max: 700000 },
        { level: 'mid', min: 900000, max: 1300000 },
        { level: 'senior', min: 1600000, max: 2300000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 78 },
        { level: 'intermediate', demandScore: 88 },
        { level: 'advanced', demandScore: 92 }
      ]
    },
    {
      name: 'MongoDB',
      role: 'backend',
      popularityScore: 84,
      salaryRanges: [
        { level: 'entry', min: 400000, max: 600000 },
        { level: 'mid', min: 700000, max: 1050000 },
        { level: 'senior', min: 1250000, max: 1850000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 80 },
        { level: 'intermediate', demandScore: 87 },
        { level: 'advanced', demandScore: 84 }
      ]
    }
  ],
  data: [
    {
      name: 'Python',
      role: 'data',
      popularityScore: 90,
      salaryRanges: [
        { level: 'entry', min: 400000, max: 600000 },
        { level: 'mid', min: 750000, max: 1050000 },
        { level: 'senior', min: 1300000, max: 1900000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 88 },
        { level: 'intermediate', demandScore: 91 },
        { level: 'advanced', demandScore: 87 }
      ]
    },
    {
      name: 'SQL',
      role: 'data',
      popularityScore: 88,
      salaryRanges: [
        { level: 'entry', min: 380000, max: 580000 },
        { level: 'mid', min: 700000, max: 1000000 },
        { level: 'senior', min: 1250000, max: 1800000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 82 },
        { level: 'intermediate', demandScore: 89 },
        { level: 'advanced', demandScore: 85 }
      ]
    },
    {
      name: 'TensorFlow',
      role: 'data',
      popularityScore: 80,
      salaryRanges: [
        { level: 'entry', min: 500000, max: 700000 },
        { level: 'mid', min: 850000, max: 1200000 },
        { level: 'senior', min: 1500000, max: 2100000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 76 },
        { level: 'intermediate', demandScore: 85 },
        { level: 'advanced', demandScore: 91 }
      ]
    }
  ],
  cybersecurity: [
    {
      name: 'Cybersecurity',
      role: 'cybersecurity',
      popularityScore: 89,
      salaryRanges: [
        { level: 'entry', min: 550000, max: 750000 },
        { level: 'mid', min: 1000000, max: 1400000 },
        { level: 'senior', min: 1800000, max: 2500000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 81 },
        { level: 'intermediate', demandScore: 90 },
        { level: 'advanced', demandScore: 94 }
      ]
    },
    {
      name: 'Network Security',
      role: 'cybersecurity',
      popularityScore: 85,
      salaryRanges: [
        { level: 'entry', min: 500000, max: 700000 },
        { level: 'mid', min: 900000, max: 1300000 },
        { level: 'senior', min: 1600000, max: 2300000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 80 },
        { level: 'intermediate', demandScore: 88 },
        { level: 'advanced', demandScore: 92 }
      ]
    },
    {
      name: 'AWS Security',
      role: 'cybersecurity',
      popularityScore: 83,
      salaryRanges: [
        { level: 'entry', min: 550000, max: 750000 },
        { level: 'mid', min: 950000, max: 1350000 },
        { level: 'senior', min: 1700000, max: 2400000 }
      ],
      demandRanges: [
        { level: 'beginner', demandScore: 79 },
        { level: 'intermediate', demandScore: 89 },
        { level: 'advanced', demandScore: 93 }
      ]
    }
  ]
};

exports.getOverview = async (req, res) => {
  try {
    const { role } = req.query;

    // If MongoDB is not connected, return mock skills data for development
    if (!req.app.locals.dbConnected) {
      console.log(`Dashboard requested for role: ${role || 'all'} - returning mock data`);
      const skillsToReturn = role && role !== 'all' ? mockSkills[role] || mockSkills.all : mockSkills.all;
      return res.json({
        skills: skillsToReturn,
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

