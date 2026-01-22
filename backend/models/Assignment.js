const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  program:         { type: String, required: true, index: true },
  yearofadmission: { type: String, required: true },
  semester:        { type: String, required: true },
  section:         { type: String, required: true, index: true },   // ← NEW
  course:          { type: String, required: true },

  studentName:     { type: String, required: true },
  rollNumber:      { type: String, required: true },
  regNumber:       { type: String, required: true },

  submissionDate:  { type: String, required: true },
  filePath:        { type: String, required: true },

  isResubmit:      { type: Boolean, default: false },  // flag for resubmissions
}, {
  timestamps: true
});

// Prevent duplicate unless resubmit is approved
assignmentSchema.index(
  { rollNumber: 1, course: 1, submissionDate: 1 },
  { unique: true, partialFilterExpression: { isResubmit: false } }
);

module.exports = mongoose.model('Assignment', assignmentSchema);