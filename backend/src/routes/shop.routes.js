import express from "express";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { createShop, editShop,getShopByOwner } from "../controllers/shop.controller.js";
import upload from "../middlewares/multer.js";

const router = express.Router();
// Create a new shop
router.post("/create", authMiddleware, upload.single("image"), createShop);
// Edit an existing shop
router.put("/create/:shopId", authMiddleware,  upload.single("image"),editShop);

// Get shop by owner
router.get("/myshop", authMiddleware, getShopByOwner)
export default router;
 