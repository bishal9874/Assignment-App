const multer = require('multer');
const fs = require('fs-extra');
const path = require('path');

const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    try {
      const dateStr = new Date().toLocaleDateString('en-GB').replace(/\//g, '.');
      const program = req.body.program || 'COMMON';

      const dest = path.join(__dirname, '..', 'uploads', dateStr, program);
      await fs.ensureDir(dest);

      cb(null, dest);
    } catch (err) {
      cb(err);
    }
  },
  filename: (req, file, cb) => {
    const safeName = `${req.body.rollNumber}_${req.body.course}_${file.originalname}`;
    cb(null, safeName);
  }
});

const upload = multer({ storage });

module.exports = upload;