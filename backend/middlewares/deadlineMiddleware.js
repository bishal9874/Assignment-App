const checkDeadline = (req, res, next) => {
  const now = new Date();
  const hour = now.getHours();

  // Hard 20:00 cutoff (8 PM)
  if (hour >= 20) {
    return res.status(403).json({
      success: false,
      message: "Submissions are closed for today (deadline 8:00 PM)"
    });
  }

  next();
};

module.exports = checkDeadline;