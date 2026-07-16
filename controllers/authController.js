const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Generate Token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );
};

// Register
exports.register = async (req, res) => {

  try {

    const { email, password } = req.body;

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    const user = await User.create({
      email,
      password
    });

    const token =
      generateToken(user._id);

    res.status(201).json({
      token
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};

// Login
exports.login = async (req, res) => {

  try {

    const { email, password } =
      req.body;

    const user =
      await User.findOne({ email });

    if (!user) {

      return res.status(401).json({
        message: "Invalid credentials"
      });

    }

    const isMatch =
      await user.comparePassword(
        password
      );

    if (!isMatch) {

      return res.status(401).json({
        message: "Invalid credentials"
      });

    }

    const token =
      generateToken(user._id);

    res.json({
      token
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};