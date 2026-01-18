import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import addItem from "../controllers/item.controller.js";

const router = Router();

// add new item
router.post("/add",authMiddleware,addItem)

export default router;