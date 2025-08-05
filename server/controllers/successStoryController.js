const SuccessStory = require("../models/SuccessStory");

exports.getAllSuccessStories = async (req, res, next) => {
  try {
    const successStories = await SuccessStory.find();
    res.json(successStories);
  } catch (error) {
    next(error);
  }
};

exports.getRecentSuccessStories = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 2;
    const successStories = await SuccessStory.find()
      .sort({ date: -1 })
      .limit(limit);
    res.json(successStories);
  } catch (error) {
    next(error);
  }
};

exports.getSuccessStoryById = async (req, res, next) => {
  try {
    const id = req.params.id;
    const successStory = await SuccessStory.findById(id);
    if (!successStory) {
      return res.status(404).json({ error: "Success story not found" });
    }
    res.json(successStory);
  } catch (error) {
    next(error);
  }
};

exports.createSuccessStory = async (req, res, next) => {
  try {
    const newStory = new SuccessStory(req.body);
    const savedStory = await newStory.save();
    res.status(201).json(savedStory);
  } catch (error) {
    next(error);
  }
};

exports.updateSuccessStory = async (req, res, next) => {
  try {
    const id = req.params.id;
    const updatedStory = await SuccessStory.findByIdAndUpdate(
      id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    if (!updatedStory) {
      return res.status(404).json({ error: "Success story not found" });
    }
    res.json(updatedStory);
  } catch (error) {
    next(error);
  }
};
