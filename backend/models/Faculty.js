// models/Faculty.js (dummy — just for reference)
const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // plain text for simplicity
});

module.exports = mongoose.model('Faculty', facultySchema);