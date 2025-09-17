import express from 'express';
import { User } from '../models/User';
import { auth } from '../middleware/auth';

const router = express.Router();

router.get('/global', auth, async (req, res) => {
  try {
    const users = await User.find()
      .sort({ totalPoints: -1 })
      .limit(10)
      .select('name department year totalPoints currentStreak problemsSolved');
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

router.get('/department', auth, async (req, res) => {
  try {
    const departmentStats = await User.aggregate([
      {
        $group: {
          _id: '$department',
          totalPoints: { $sum: '$totalPoints' },
          members: { $sum: 1 },
          avgPoints: { $avg: '$totalPoints' }
        }
      },
      { $sort: { totalPoints: -1 } }
    ]);
    res.json(departmentStats);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch department rankings' });
  }
});

export default router;