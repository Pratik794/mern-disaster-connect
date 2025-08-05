const express = require("express");
const router = express.Router();
const missingPersonController = require("../controllers/missingPersonController");
const validateRequest = require("../middlewares/validateRequest");
const { missingPersonSchema } = require("../validation/missingPersonSchema");

router.get("/", missingPersonController.getAllMissingPersons);
router.get("/recent", missingPersonController.getRecentMissingPersons);
router.get("/:id", missingPersonController.getMissingPersonById);
router.post(
  "/",
  validateRequest(missingPersonSchema),
  missingPersonController.createMissingPerson
);
router.patch(
  "/:id",
  validateRequest(missingPersonSchema.partial()),
  missingPersonController.updateMissingPerson
);

module.exports = router;
