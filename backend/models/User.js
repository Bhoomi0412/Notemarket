const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, default: "Bhoomi Arora" },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  credits: { type: Number, default: 50 },
  unlockedNotes: { type: Array, default: [] } // Kharidi hui books yahan save hongi
});

module.exports = mongoose.model('User', UserSchema);