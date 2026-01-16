import { User } from "../models/user.model.js";
import jwt from "jsonwebtoken";

export const authMiddleware = async(req, res, next) => {

  const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const user = await User.findById(decoded.id).select('-password');
  
  if (!user) {
    return res.status(401).json({ success: false, message: "User not found" });
  }
    req.user = user; 
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" ,error:error.message});
  }
};