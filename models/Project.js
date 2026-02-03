const mongoose = require("mongoose");

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  tech: String,
  github: String,
  live: String
});

module.exports = mongoose.model("Project", ProjectSchema);
