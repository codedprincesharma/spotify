import UserModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import _config from "../config/config.js";
import bcrypt from "bcryptjs";


export const registerController = async (req, res) => {
  try {
    const { email, password, fullName: { firstName, lastName }, role } = req.body;

    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await UserModel.create({
      email,
      password: hashedPassword,
      fullName: { firstName, lastName },
      role,
    });

    const token = jwt.sign(
      { id: newUser._id, role: newUser.role },
      _config.JWT_SECRET,
      { expiresIn: "2d" }
    );

    
    res.cookie("token", token, );


    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        email: newUser.email,
        fullName: newUser.fullName,
        role: newUser.role,
      },
  
    });

  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


const googleAuthController = async (req, res) => {
  // Implementation for Google OAuth authentication 
  
}


