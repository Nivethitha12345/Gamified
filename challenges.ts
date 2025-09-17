import express from 'express';
import { Challenge } from '../models/Challenge';
import { auth } from '../middleware/auth';

const router = express.Router();

router.get('/daily', auth, async (req, res) => {
  try {
    const challenges = await Challenge.find({
      deadline: { $gte: new Date() }
    }).limit(3);
    res.json(challenges);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch challenges' });
  }
});

router.post('/:challengeId/complete', auth, async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.challengeId);
    if (!challenge) {
      return res.status(404).json({ error: 'Challenge not found' });
    }

    const participant = challenge.participants.find(
      p => p.userId.toString() === req.user.id
    );

    if (participant) {
      participant.completed = true;
      participant.submissionTime = new Date();
    } else {
      challenge.participants.push({
        userId: req.user.id,
        completed: true,
        submissionTime: new Date()
      });
    }

    await challenge.save();
    res.json({ message: 'Challenge completed successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to complete challenge' });
  }
});

export default router;