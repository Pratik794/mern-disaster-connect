const MissingPerson = require("../models/MissingPerson");

exports.getAllMissingPersons = async (req, res, next) => {
  try {
    const missingPersons = await MissingPerson.find();
    res.json(missingPersons);
  } catch (error) {
    next(error);
  }
};

exports.getRecentMissingPersons = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 4;
    const missingPersons = await MissingPerson.find()
      .sort({ createdAt: -1 })
      .limit(limit);
    res.json(missingPersons);
  } catch (error) {
    next(error);
  }
};

exports.getMissingPersonById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const missingPerson = await MissingPerson.findById(id);
    if (!missingPerson) {
      return res.status(404).json({ error: "Missing person not found" });
    }
    res.json(missingPerson);
  } catch (error) {
    next(error);
  }
};

exports.createMissingPerson = async (req, res, next) => {
  try {
    const newPerson = new MissingPerson(req.body);
    const savedPerson = await newPerson.save();
    res.status(201).json(savedPerson);
  } catch (error) {
    next(error);
  }
};

exports.updateMissingPerson = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updatedPerson = await MissingPerson.findByIdAndUpdate(
      id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    if (!updatedPerson) {
      return res.status(404).json({ error: "Missing person not found" });
    }
    res.json(updatedPerson);
  } catch (error) {
    next(error);
  }
};
