import Shop from "../models/shop.model.js";
import uploadOnCloudinary from "../utils/cloudinary.js";

const createShop = async (req, res) => {
  try {
    const { name, city, state, address } = req.body;
    const ownerId = req.user._id;

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    // Upload image to Cloudinary
    const uploadResult = await uploadOnCloudinary(req.file.path);

    const newShop = await Shop.create({
      name,
      city,
      state,
      address,
      image: uploadResult.url,
      owner: ownerId,
    });

    // Populate owner before sending response
    const populatedShop = await Shop.findById(newShop._id)
      .populate("owner", "name email");

    res.status(201).json(populatedShop);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};


//edit shop controller
const editShop = async (req, res) => {
  try {
    const { shopId } = req.params;
    const { name, city, state, address } = req.body;
    const userId = req.user._id;

    // 1️⃣ Find shop
    const shop = await Shop.findById(shopId);
    if (!shop) {
      return res.status(404).json({ message: "Shop not found" });
    }

    // 2️⃣ Authorization: only owner can edit
    if (shop.owner.toString() !== userId.toString()) {
      return res.status(403).json({ message: "Not authorized to edit this shop" });
    }

    // 3️⃣ Update fields if provided
    if (name) shop.name = name;
    if (city) shop.city = city;
    if (state) shop.state = state;
    if (address) shop.address = address;

    // 4️⃣ If new image uploaded → replace old one
    if (req.file) {
      // delete old image from Cloudinary (if public_id stored)
      if (shop.imagePublicId) {
        await cloudinary.uploader.destroy(shop.imagePublicId);
      }

      const uploadResult = await uploadOnCloudinary(req.file.path);
      shop.image = uploadResult.url;
      shop.imagePublicId = uploadResult.public_id;
    }

    // 5️⃣ Save updated shop
    await shop.save();

    // 6️⃣ Populate owner for response
    const populatedShop = await Shop.findById(shop._id)
      .populate("owner", "name email");

    res.status(200).json(populatedShop);

  } catch (error) {
    res.status(500).json({
      message: "Failed to update shop",
      error: error.message,
    });
  }
};

export { createShop, editShop };
