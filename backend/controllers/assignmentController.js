const Assignment = require('../models/Assignment');
const Permission = require('../models/Permission');
const fs = require('fs-extra');

// STUDENT: Upload / Resubmit
const uploadAssignment = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const {
      studentName, rollNumber, regNumber,
      program, yearofadmission, semester, section, course
    } = req.body;

    const submissionDate = new Date().toLocaleDateString('en-GB').replace(/\//g, '.');

    // Check time (backend double-check)
    if (new Date().getHours() >= 20) {
      await fs.remove(req.file.path);
      return res.status(403).json({ message: 'Submissions closed (8:00 PM deadline)' });
    }

    // Check permission
    const perm = await Permission.findOne({
      program, yearofadmission, semester, section, course,
      forDate: submissionDate,
      isAllowed: true
    });

    if (!perm) {
      await fs.remove(req.file.path);
      return res.status(403).json({ message: 'Faculty has not opened submissions for this class today' });
    }

    // Check if this is a resubmit
    const existing = await Assignment.findOne({
      rollNumber, course, submissionDate
    });

    let assignment;

    if (existing) {
      if (!perm.allowResubmit) {
        await fs.remove(req.file.path);
        return res.status(403).json({ message: 'Resubmit not allowed by faculty for this course/date' });
      }

      // Replace old file
      await fs.remove(existing.filePath);
      assignment = await Assignment.findByIdAndUpdate(existing._id, {
        studentName, rollNumber, regNumber,
        filePath: req.file.path,
        isResubmit: true
      }, { new: true });
    } else {
      assignment = await Assignment.create({
        studentName, rollNumber, regNumber,
        program, yearofadmission, semester, section, course,
        submissionDate,
        filePath: req.file.path
      });
    }

    res.status(201).json({
      success: true,
      message: existing ? 'Resubmitted successfully' : 'Submitted successfully',
      data: assignment
    });

  } catch (err) {
    if (req.file) await fs.remove(req.file.path);
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Duplicate submission (resubmit not allowed)' });
    }
    res.status(500).json({ message: err.message });
  }
};

// FACULTY: Login
const facultyLogin = (req, res) => {
  const { username, password } = req.body;

  if (username === process.env.FACULTY_USERNAME && password === process.env.FACULTY_PASSWORD) {
    res.json({ success: true, message: 'Faculty logged in' });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
};

// FACULTY: Create/Update Permission
const togglePermission = async (req, res) => {
  try {
    const { program, yearofadmission, semester, section, course, isAllowed, allowResubmit = false } = req.body;
    const forDate = new Date().toLocaleDateString('en-GB').replace(/\//g, '.');

    await Permission.findOneAndUpdate(
      { program, yearofadmission, semester, section, course, forDate },
      { isAllowed, allowResubmit },
      { upsert: true, new: true }
    );

    res.json({
      success: true,
      message: `Submissions ${isAllowed ? 'OPENED' : 'CLOSED'} for ${course} (Resubmit: ${allowResubmit ? 'Allowed' : 'Blocked'})`
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// FACULTY: Browse Assignments
const browse = async (req, res) => {
  try {
    const { program, course, date } = req.query;
    
    // Build dynamic filter
    let filter = {};
    if (program) filter.program = program;
    if (course) filter.course = course;
    if (date) filter.submissionDate = date; 

    const assignments = await Assignment.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: assignments.length,
      data: assignments
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// --- NEW CRUD FUNCTIONS ---

// GET ALL PERMISSIONS
const getAllPermissions = async (req, res) => {
  try {
    const permissions = await Permission.find().sort({ forDate: -1, createdAt: -1 });
    res.json({ success: true, data: permissions });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE PERMISSION
const deletePermission = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Permission.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "Permission not found" });
    res.json({ success: true, message: "Permission deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// IMPORTANT: Export ALL functions here
module.exports = {
  uploadAssignment,
  facultyLogin,
  togglePermission,
  browse,
  getAllPermissions, 
  deletePermission  
};