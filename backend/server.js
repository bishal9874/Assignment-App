require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const assignmentRoutes = require('./routes/apiRoutes'); 

const app = express();

// --- MIDDLEWARE SECTION (ORDER MATTERS!) ---

// 1. Enable CORS
app.use(cors());

// 2. Parse JSON Bodies (Fixes "req.body is undefined")
app.use(express.json());

// 3. Serve Static Files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// 4. Mount Routes (MUST be after express.json)
app.use('/api/assignments', assignmentRoutes);


// --- DATABASE & SERVER SECTION ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    
    const PORT = process.env.PORT || 5001;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1); 
  });