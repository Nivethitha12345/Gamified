import mongoose from 'mongoose';

const challengeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  difficulty: String,
  points: Number,
  language: String,
  timeEstimate: String,
  deadline: Date,
  participants: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    completed: Boolean,
    submissionTime: Date
  }]
});

export const Challenge = mongoose.model('Challenge', challengeSchema);