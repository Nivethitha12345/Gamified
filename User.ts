import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  name: String,
  department: String,
  year: String,
  level: { type: Number, default: 1 },
  totalPoints: { type: Number, default: 0 },
  currentStreak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },
  problemsSolved: { type: Number, default: 0 },
  challengesCompleted: { type: Number, default: 0 },
  lastActiveDate: { type: Date, default: Date.now },
  badges: [String],
  languages: {
    type: Map,
    of: {
      level: Number,
      progress: Number,
      problemsSolved: Number
    }
  },
  dailyGoal: { type: Number, default: 3 },
  weeklyGoal: { type: Number, default: 15 },
  monthlyGoal: { type: Number, default: 50 }
});

export const User = mongoose.model('User', userSchema);