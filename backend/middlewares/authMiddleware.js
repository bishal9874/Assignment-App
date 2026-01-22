const authMiddleware = (req, res, next) => {
  // Defensive check: Ensure req.body exists
  const body = req.body || {};
  
  const { username, password } = body;

  if (username === process.env.FACULTY_USERNAME && password === process.env.FACULTY_PASSWORD) {
    req.faculty = { username }; 
    next();
  } else {
    return res.status(401).json({ message: 'Invalid faculty credentials' });
  }
};

module.exports = authMiddleware;