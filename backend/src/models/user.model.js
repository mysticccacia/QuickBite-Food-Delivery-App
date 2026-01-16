import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,   
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    mobile: {
        type: String,
        required: true,
    },
    resetOtp:{
        type:String
    },
    isOtpVerified:{
        type:Boolean,
        default:false
    },
    otpEpires:{
        type:Date
    },
    role: {
        type: String,
        enum: ['user', 'owner','delivery'],
        default: 'user',
    },
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);