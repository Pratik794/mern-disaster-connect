const express = require("express");
const router = express.Router();
const successStoryController = require("../controllers/successStoryController");
const validateRequest = require("../middlewares/validateRequest");
//const { successStorySchema } = require("../models/SuccessStory");
const { successStorySchema } = require("../validation/successStorySchema");

router.get("/", successStoryController.getAllSuccessStories);
router.get("/recent", successStoryController.getRecentSuccessStories);
router.get("/:id", successStoryController.getSuccessStoryById);
router.post(
  "/",
  validateRequest(successStorySchema),
  successStoryController.createSuccessStory
);
router.patch(
  "/:id",
  validateRequest(successStorySchema.partial()),
  successStoryController.updateSuccessStory
);

module.exports = router;
