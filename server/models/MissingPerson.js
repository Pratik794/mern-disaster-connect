const mongoose = require("mongoose");

const missingPersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number },
  gender: { type: String },
  lastLocation: { type: String, required: true },
  lastSeen: { type: Date, required: true },
  photo: { type: String },
  description: { type: String },
  contactPhone: { type: String },
  contactEmail: { type: String },
  disasterType: { type: String, required: true },
  status: { type: String, default: "active", required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("MissingPerson", missingPersonSchema);
