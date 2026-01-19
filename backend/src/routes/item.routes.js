import { Router } from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import {addItem, deleteItem, editItem, getItemsByShop } from "../controllers/item.controller.js";
import upload from "../middlewares/multer.js";


const router = Router();

// add new item
router.post("/add/:shopId",authMiddleware,upload.single("image"),addItem)
// EDIT ITEM
router.put(
  "/edit/:shopId/:itemId",
  authMiddleware,
  upload.single("image"), // image optional
  editItem
);
// GET ITEMS BY SHOP
router.get("/shop/:shopId",authMiddleware,getItemsByShop);

router.delete("/delete/:shopId/:itemId", authMiddleware, deleteItem);

export default router;