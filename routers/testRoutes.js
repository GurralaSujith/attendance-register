const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Authentication successful",
    user: req.user,
  });
});

router.get("/faculty", protect, allowRoles("faculty"), (req, res) => {
  res.json({
    message: "Welcome Faculty",
  });
});

module.exports = router;
