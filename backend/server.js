const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/quizopedia', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// User Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  scores: [{
    category: String,
    score: Number,
    accuracy: Number,
    avgTime: Number,
    date: { type: Date, default: Date.now }
  }]
});

const User = mongoose.model('User', userSchema);

// Routes
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, phone } = req.body;
    let user = await User.findOne({ email });
    
    if (!user) {
      user = new User({ name, email, phone, scores: [] });
      await user.save();
    }
    
    res.json({ success: true, userId: user._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/submit-score', async (req, res) => {
  try {
    const { userId, category, score, accuracy, avgTime } = req.body;
    
    await User.findByIdAndUpdate(userId, {
      $push: {
        scores: { category, score, accuracy, avgTime }
      }
    });
    
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/leaderboard', async (req, res) => {
  try {
    const users = await User.find();
    const leaderboard = [];
    
    users.forEach(user => {
      user.scores.forEach(score => {
        leaderboard.push({
          name: user.name,
          category: score.category,
          score: score.score,
          accuracy: score.accuracy,
          avgTime: score.avgTime
        });
      });
    });
    
    leaderboard.sort((a, b) => b.score - a.score);
    res.json(leaderboard.slice(0, 20));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});