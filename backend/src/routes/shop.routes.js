import express from "express";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { createShop, editShop } from "../controllers/shop.controller.js";

const router = express.Router();
// Create a new shop
router.post("/create", authMiddleware, createShop);

// Edit an existing shop
router.put("/create/:shopId", authMiddleware, editShop);
export default router;
 