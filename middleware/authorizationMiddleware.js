const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const token = req.header("Authorization")?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Access denied" });
    }

    const decord = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decord;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Access denied" });
  }
};
