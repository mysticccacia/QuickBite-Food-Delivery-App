import Item from "../models/item.model.js";
import Shop from "../models/shop.model.js";
import uploadOnCloudinary from "../utils/cloudinary.js";
import mongoose from "mongoose";

export const addItem = async (req, res) => {
  try {
    const { shopId } = req.params;
    const { name, description, price, category, foodType } = req.body;
    const userId = req.user._id;


    // 1️⃣ Validate shop
    const shop = await Shop.findById(shopId);
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    // 2️⃣ Authorization: only owner can add item
    if (shop.owner.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // 3️⃣ Validate image
    if (!req.file) {
      return res.status(400).json({ message: "Item image is required" });
    }

    // 4️⃣ Upload image
    const uploadResult = await uploadOnCloudinary(req.file.path);

    // 5️⃣ Create item
    const item = await Item.create({
      name,
      description,
      price,
      image: uploadResult.url,
      category,
      foodType,
      shop: shop._id,
    });

    // 6️⃣ Push item into shop
    shop.item.push(item._id);
    await shop.save();

    res.status(201).json({
      message: "Item added successfully",
      item,
    });

  } catch (error) {
    console.error("Error adding item:", error);
    res.status(500).json({
      message: "Failed to add item",
      error: error.message,
    });
  }
};

export const editItem = async (req, res) => {
  try {
    const { shopId, itemId } = req.params;

    if (
      !mongoose.Types.ObjectId.isValid(shopId) ||
      !mongoose.Types.ObjectId.isValid(itemId)
    ) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    // Multer + FormData
    const {
      name,
      description,
      price,
      category,
      foodType,
    } = req.body;

    // Build update object dynamically
    const updateData = {};

    if (name) updateData.name = name;
    if (description !== undefined) updateData.description = description;
    if (price !== undefined) updateData.price = price;
    if (category) updateData.category = category;
    if (foodType) updateData.foodType = foodType;

    // Image optional
    if (req.file) {
      updateData.image = req.file.path; // or req.file.secure_url (Cloudinary)
    }

    const updatedItem = await Item.findOneAndUpdate(
      { _id: itemId, shop: shopId },
      { $set: updateData },
      { new: true }
    );

    if (!updatedItem) {
      return res.status(404).json({
        message: "Item not found or does not belong to this shop",
      });
    }

    return res.status(200).json({
      success: true,
      item: updatedItem,
    });
  } catch (error) {
    console.error("Error editing item:", error);
    res.status(500).json({
      message: "Failed to update item",
    });
  }
};

export const deleteItem = async (req, res) => {
  try {
    const { shopId, itemId } = req.params;
    const userId = req.user._id;
    // 1️⃣ Validate shop
    const shop = await Shop.findById
(shopId);

    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }
    // 2️⃣ Authorization: only owner can delete item
    if (shop.owner.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }
    // 3️⃣ Delete item
    const deletedItem = await Item.findOneAndDelete({
      _id: itemId,
      shop: shopId,
    });
    if (!deletedItem) {
      return res.status(404).json({
        message: "Item not found or does not belong to this shop",
      });
    }
    // 4️⃣ Remove item from shop's item array
    shop.item.pull(deletedItem._id);
    await shop.save();
    res.status(200).json({
      message: "Item deleted successfully",
      item: deletedItem,
    });
  } catch (error) {
    console.error("Error deleting item:", error);
    res.status(500).json({
      message: "Failed to delete item",
      error: error.message,
    });
  }
}
;


export const getItemsByShop = async (req, res) => {
  try {
    const { shopId } = req.params;

    // 1️⃣ Validate shop
    const shop = await Shop.findById(shopId);
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    // 2️⃣ Fetch items
    const items = await Item.find({ shop: shopId }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      count: items.length,
      items,
    });

  } catch (error) {
    console.error("Error fetching items:", error);
    res.status(500).json({
      message: "Failed to fetch items",
      error: error.message,
    });
  }
};


