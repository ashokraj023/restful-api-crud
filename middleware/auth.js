const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {

  const token = req.header("x-auth-token");

  console.log("Received Token:", token);

  if (!token) {
    return res.status(401).json({
      message: "No token, access denied"
    });
  }

  try {

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded:", decoded);

    req.user = await User.findById(decoded.id).select("-password");

    next();

  } catch (error) {

    console.log("JWT Error:", error.message);

    res.status(401).json({
      message: "Invalid token"
    });

  }

};

module.exports = { protect };