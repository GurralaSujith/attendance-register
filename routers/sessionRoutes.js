const express = require("express");
const router = express.Router();

const {
    createSession,
    getSessions,
    updateSession,
    deleteSession
} = require("../controllers/sessionController");

const { protect } = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

router.post("/", protect, allowRoles("faculty"), createSession);

router.get("/", protect, getSessions);

router.put("/:id", protect, allowRoles("faculty"), updateSession);

router.delete("/:id", protect, allowRoles("faculty"), deleteSession);

module.exports = router;