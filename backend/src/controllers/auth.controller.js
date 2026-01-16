import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/token.js";
import { sendOTPMail } from "../utils/email.js";


const register = async(req, res) => {
   try {
     const {fullName, email, password,mobile,role} = req.body;
    const user = await User.findOne({email});
    if(user){
        return res.status(400).json({message:'User already exists'});
    }
    if(mobile.length!=10){
        return res.status(400).json({message:'Invalid mobile number'});
    }
    const hashedPassword = await bcrypt.hash(password,10);
    const newUser = new User({
        fullName,
        email,
        password:hashedPassword,
        mobile,
        role
    });

    const token = await generateToken(newUser._id);
    res.cookie('token', token, {
        httpOnly: true,     
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000 
    });
    
    await newUser.save();
    return res.status(200).json({success:true,message:'User registered successfully'});

   } catch (error) {
    console.error("Error in user registration:", error);
    return res.status(500).json({message:'Server error'});
   }
}

const signIn = async(req, res) => {
try {
    const {email, password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        return res.status(400).json({success:false,message:'Invalid credentials'});
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        return res.status(400).json({success:false,message:'Invalid credentials'});
    }
    const token = await generateToken(user._id);
    res.cookie('token', token, {
        httpOnly: true,     
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000 
    });
    
    return res.status(200).json({success:true,message:'User signed in',user:{_id:user._id, fullName:user.fullName, email:user.email, role:user.role}});
} catch (error) {
   console.error("❌ Login Error:", error.message);
    return res.status(500).json({success:false,error:error.message});
}
}

const signOut = async(req, res) => {
    res.clearCookie('token');
    return res.status(200).json({message:'User signed out'});
}


const sendOTP = async (req,res)=>{
  try{
    const {email} = req.body;
    const user = await User.findOne({email});
    if(!user){
      return res.status(400).json({message:'User does not exist'});
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    user.resetOtp = otp;
    user.otpEpires = Date.now() + 5*60 *1000;
    user.isOtpVerified = false;
    await user.save();
    await sendOTPMail(email,otp);
    res.status(200).json({sucesss:true,message:"OTP send Successfully"});
  }
  catch(error){
      return res.status(401).json({
      success: false,
      error: "Invalid OTP",
    });
  }
}

const verifyOTP = async (req,res)=>{
  try {
    const {email,otp} = req.body;
  const user = await User.findOne({email});
   if(!user || user.resetOtp!=otp || user.otpEpires<Date.now()){
      return res.status(400).json({message:'Invalid/expired OTP'});
  }
  user.isOtpVerified = true;
  user.resetOtp = undefined;
  user.otpEpires = undefined;
  await user.save();
  res.status(200).json({sucesss:true,message:"OTP verify Successfully"});
  } catch (error) {
      return res.status(401).json({
      success: false,
      error: "Verification Failed",
    });
  }

}

const resetPassword = async(req,res)=>{
  try {
    const {email,newPassword} = req.body;
    console.log(email,newPassword);
    const user = await User.findOne({email});
    if(!user || !user.isOtpVerified){
       return res.status(400).json({message:'OTP verification required'});
    }
    const hashedPassword = await bcrypt.hash(newPassword,10);
    user.password = hashedPassword;
    user.isOtpVerified = false;
    await user.save();
     res.status(200).json({sucesss:true,message:"Password reset Successfully"});
  } catch (error) {
     return res.status(401).json({
      success: false,
      error: "Reset Password Failed",
    });
  }
}

const googleAuth = async(req,res)=>{
  try {
    const {fullName,email,mobile,role} = req.body;
  let user = await User.findOne({email});
  if(!user){
     user = await User.create({
      fullName,email,mobile,role
     })
    }

    const token = await generateToken(user._id);
    res.cookie('token', token, {
        httpOnly: true,     
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000 
    });
    
    return res.status(200).json({success:true,message:'User registered successfully',user});

  } catch (error) {
     return res.status(401).json({
      success: false,
      error: "Google Authentication Failed",
    });
  }

}

export { register,signIn,signOut,resetPassword,verifyOTP,sendOTP,googleAuth};