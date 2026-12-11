const mongoose = require("mongoose");
const Session = require("../models/Session");
const Attendance = require("../models/Attendance");

// CREATE SESSION
const createSession = async (req, res) => {
  try {
    const { subject, sessionDate } = req.body;

    if (!subject || !sessionDate) {
      return res.status(400).json({
        message: "Subject and session date are required",
      });
    }

    if (isNaN(Date.parse(sessionDate))) {
      return res.status(400).json({
        message: "Invalid session date",
      });
    }

    const session = await Session.create({
      subject,
      sessionDate,
      faculty: req.user.id,
    });

    res.status(201).json({
      message: "Session created successfully",
      session,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET SESSIONS
const getSessions = async (req, res) => {
  try {
    let sessions;

    if (req.user.role === "faculty") {
      sessions = await Session.find({
        faculty: req.user.id,
      });
    } else {
      sessions = await Session.find();
    }

    res.status(200).json(sessions);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE SESSION
const updateSession = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid session ID",
      });
    }
    const { subject, sessionDate } = req.body;

    const session = await Session.findOne({
      _id: req.params.id,
      faculty: req.user.id,
    });

    if (!session) {
      return res.status(404).json({
        message: "Session not found or access denied",
      });
    }

    if (subject) {
      session.subject = subject;
    }

    if (sessionDate) {
      session.sessionDate = sessionDate;
    }

    await session.save();

    res.status(200).json({
      message: "Session updated successfully",
      session,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE SESSION

const deleteSession = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Invalid session ID",
      });
    }
    // 1. Find the session belonging to this faculty
    const session = await Session.findOne({
      _id: req.params.id,
      faculty: req.user.id,
    });

    if (!session) {
      return res.status(404).json({
        message: "Session not found or access denied",
      });
    }

    // 2. Check whether attendance records exist
    const attendanceExists = await Attendance.findOne({
      session: req.params.id,
    });

    if (attendanceExists) {
      return res.status(400).json({
        message: "Cannot delete session because attendance records exist",
      });
    }

    // 3. Delete the session
    await Session.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      message: "Session deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createSession,
  getSessions,
  updateSession,
  deleteSession,
};
