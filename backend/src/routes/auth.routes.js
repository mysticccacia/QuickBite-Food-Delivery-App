import express, { Router } from 'express';
import { googleAuth, register, resetPassword, sendOTP, signIn, signOut, verifyOTP } from '../controllers/auth.controller.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
const router = express.Router();

// Define your authentication routes here
router.post('/register',register);
router.post('/login',signIn);
router.post('/logout',authMiddleware,signOut);
router.post('/send-otp',sendOTP);
router.post('/verify-otp',verifyOTP);
router.post('/reset-password',resetPassword);
router.post('/google',googleAuth);
export default router;