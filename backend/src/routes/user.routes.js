import express, { Router } from 'express';

import { authMiddleware } from '../middlewares/authMiddleware.js';
import { getUserDetails, verifyUser } from '../controllers/user.controller.js';
const router = express.Router();

// Define your authentication routes here
router.post('/current',authMiddleware,getUserDetails);
router.get('/verify',authMiddleware,verifyUser);


export default router;