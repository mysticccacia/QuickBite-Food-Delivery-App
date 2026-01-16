import Item from "../models/item.model.js";
import Shop from "../models/shop.model.js";
import uploadOnCloudinary from "../utils/cloudinary.js";

const addItem = async (req, res) => {
  try {
    const { name, description, price, category, foodType, shopId } = req.body;
    const userId = req.user._id;

    // 1️⃣ Validate required fields
    if (!name || !price || !category || !foodType || !shopId) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    // 2️⃣ Check image
    if (!req.file) {
      return res.status(400).json({ message: "Item image is required" });
    }

    // 3️⃣ Verify shop exists
    const shop = await Shop.findById(shopId);
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    // 4️⃣ Authorization: only shop owner can add items
    if (shop.owner.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Not authorized to add items to this shop" });
    }

    // 5️⃣ Upload image to Cloudinary
    const uploadResult = await uploadOnCloudinary(req.file.path);

    // 6️⃣ Create item
    const item = await Item.create({
      name,
      description,
      price,
      image: uploadResult.url,
      category,
      foodType,
      shop: shopId,
    });

    res.status(201).json({
      message: "Item added successfully",
      item,
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to add item",
      error: error.message,
    });
  }
};

export default addItem;
