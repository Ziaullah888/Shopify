const userModel = require('../models/userModel');
const { validationResult } = require('express-validator');
const blackListTokenModel = require('../models/blackListTokenModel');
const User = require("../models/userModel");
const bcrypt = require("bcrypt");

module.exports.registerUser = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password } = req.body; 

  const isUserAlready = await userModel.findOne({ email });

  if (isUserAlready) {
    return res.status(400).json({ message: 'User already exist' });
  }

  const hashedPassword = await userModel.hashPassword(password);

  
  const user = await userModel.create({
    name,  
    email,
    password: hashedPassword
  });

  const token = user.generateAuthToken();

  res.status(201).json({ token, user });
}


module.exports.loginUser = async (req, res,next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    const { email, password } = req.body;

    const user = await userModel.findOne({ email }).select('+password');
    if (!user) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = user.generateAuthToken();


    res.cookie('token', token, {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    });

    res.status(200).json({ token, user });
}


module.exports.getUserProfile = async (req, res,next) => {
     res.status(200).json(req.user);
}


module.exports.logoutUser = async (req, res,next) => {
  res.clearCookie('token');
    const token = req.cookies.token || req.headers.authorization.split(' ')[ 1 ];

    await blackListTokenModel.create({ token });

    res.status(200).json({ message: 'Logged out' });

}


module.exports.adminLogin = async (req, res) => {
    const { email, password } = req.body;

    const admin = await userModel.findOne({ email }).select("+password");

    if (!admin) return res.status(400).json({ message: "Email or password incorrect" });

    if (admin.role !== "admin")
        return res.status(403).json({ message: "Only admins can login here" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Email or password incorrect" });

    const token = admin.generateAuthToken();

    res.cookie("token", token, { httpOnly: true })
        .json({ message: "Admin logged in", token });
};
