const mongoose = require("mongoose");
const Session = require("../models/Session");
const Attendance = require("../models/Attendance");
const User = require("../models/User");

// MARK ATTENDANCE
const markAttendance = async (req, res) => {
  try {
    const { studentId, status } = req.body;
    const { sessionId } = req.params;

    if (!studentId || !status) {
      return res.status(400).json({
        message: "Student ID and status are required",
      });
    }

    if (!["Present", "Absent"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Present or Absent",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(sessionId)) {
      return res.status(400).json({
        message: "Invalid session ID",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return res.status(400).json({
        message: "Invalid student ID",
      });
    }

    // Check whether this session belongs to the logged-in faculty
    const session = await Session.findOne({
      _id: sessionId,
      faculty: req.user.id,
    });

    if (!session) {
      return res.status(403).json({
        message: "You are not authorized to mark attendance for this session",
      });
    }

    // Check whether the student exists
    const student = await User.findOne({
      _id: studentId,
      role: "student",
    });

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    const attendance = await Attendance.create({
      student: studentId,
      session: sessionId,
      status,
    });

    res.status(201).json({
      message: "Attendance marked successfully",
      attendance,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Attendance already marked for this student and session",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ATTENDANCE FOR A SESSION
const getSessionAttendance = async (req, res) => {
  try {
    const { sessionId } = req.params;

    // Validate session ID
    if (!mongoose.Types.ObjectId.isValid(sessionId)) {
      return res.status(400).json({
        message: "Invalid session ID",
      });
    }

    const session = await Session.findOne({
      _id: sessionId,
      faculty: req.user.id,
    });

    if (!session) {
      return res.status(403).json({
        message: "You are not authorized to view this session's attendance",
      });
    }

    const attendance = await Attendance.find({
      session: sessionId,
    }).populate("student", "name registerNumber");

    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE ATTENDANCE

const updateAttendance = async (req, res) => {
  try {
    const { status } = req.body;
    const { attendanceId } = req.params;

    // 1. Validate attendance ID
    if (!mongoose.Types.ObjectId.isValid(attendanceId)) {
      return res.status(400).json({
        message: "Invalid attendance ID",
      });
    }

    // 2. Validate status
    if (!["Present", "Absent"].includes(status)) {
      return res.status(400).json({
        message: "Status must be Present or Absent",
      });
    }

    // 3. Find attendance record
    const attendance = await Attendance.findById(attendanceId);

    if (!attendance) {
      return res.status(404).json({
        message: "Attendance record not found",
      });
    }

    // 4. Check whether this faculty owns the session
    const session = await Session.findOne({
      _id: attendance.session,
      faculty: req.user.id,
    });

    if (!session) {
      return res.status(403).json({
        message: "You are not authorized to update this attendance",
      });
    }

    // 5. Check 24-hour editing limit
    const timePassed = Date.now() - attendance.markedAt.getTime();
    const twentyFourHours = 24 * 60 * 60 * 1000;

    if (timePassed > twentyFourHours) {
      return res.status(403).json({
        message: "Attendance can only be edited within 24 hours of marking",
      });
    }

    // 6. Update attendance
    attendance.status = status;
    await attendance.save();

    return res.status(200).json({
      message: "Attendance updated successfully",
      attendance,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// STUDENT: VIEW OWN ATTENDANCE
const getMyAttendance = async (req, res) => {
  try {
    const attendance = await Attendance.find({ student: req.user.id })
      .populate("session", "subject sessionDate")
      .sort({ markedAt: -1 });

    res.status(200).json(attendance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  markAttendance,
  getSessionAttendance,
  updateAttendance,
  getMyAttendance,
};
