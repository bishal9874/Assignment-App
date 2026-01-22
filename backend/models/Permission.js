const mongoose = require('mongoose');

const permissionSchema = new mongoose.Schema({
  program:         String,
  yearofadmission: String,
  semester:        String,
  section:         String,
  course:          String,
  forDate:         String,              // "DD.MM.YYYY"
  isAllowed:       { type: Boolean, default: false },
  allowResubmit:   { type: Boolean, default: false }  // NEW: allow replace
});

module.exports = mongoose.model('Permission', permissionSchema);