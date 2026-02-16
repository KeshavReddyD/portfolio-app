const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
    },
    skills: [String],
    proficiency: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
