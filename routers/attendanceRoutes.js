const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const {
  markAttendance,
  getSessionAttendance,
  updateAttendance,
  getMyAttendance,
} = require("../controllers/attendanceController");

const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

router.post(
  "/sessions/:sessionId",
  protect,
  allowRoles("faculty"),
  markAttendance,
);

router.get(
  "/sessions/:sessionId",
  protect,
  allowRoles("faculty"),
  getSessionAttendance,
);

router.get("/my", protect, allowRoles("student"), getMyAttendance);
router.put("/:attendanceId", protect, allowRoles("faculty"), updateAttendance);

module.exports = router;
