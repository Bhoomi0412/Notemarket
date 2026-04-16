require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(cors()); // Ye frontend se connectivity allow karega

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Cloud DB Connected! 🚀✅"))
  .catch(err => console.log("Mongo Connection Error: ❌", err));

// User Schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  credits: { type: Number, default: 50 },
  unlockedNotes: { type: Array, default: [] }
});

const User = mongoose.model('User', userSchema);

// --- ROUTES ---

// REGISTER
app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: "User already exists" });
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    user = new User({ name, email, password: hashedPassword });
    await user.save();
    res.json({ msg: "Account Created Successfully! 🎉" });
  } catch (err) { res.status(500).json({ msg: "Server Error" }); }
});

// LOGIN
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "User nahi mila!" });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Galat password!" });
    const token = jwt.sign({ id: user._id }, 'secret', { expiresIn: '1d' });
    res.json({ token, user: { name: user.name, email: user.email, credits: user.credits, unlockedNotes: user.unlockedNotes } });
  } catch (err) { res.status(500).json({ msg: "Server Error" }); }
});

// GET USER (Refresh ke liye)
app.get('/api/user/:email', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.params.email });
    res.json(user);
  } catch (err) { res.status(500).json({ msg: "Error" }); }
});

// SYNC (Unlock ke liye)
app.post('/api/sync', async (req, res) => {
  const { email, credits, unlockedNotes } = req.body;
  try {
    await User.findOneAndUpdate({ email }, { credits, unlockedNotes });
    res.json({ msg: "Synced" });
  } catch (err) { res.status(500).json({ msg: "Sync Failed" }); }
});

app.listen(5000, () => console.log("Server running on port 5000 ⚡"));