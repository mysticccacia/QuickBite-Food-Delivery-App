import Shop from "../models/shop.model.js";
import uploadOnCloudinary from "../utils/cloudinary.js";
import cloudinary from "cloudinary";

const createShop = async (req, res) => {
  
  console.log("📦 Incoming shop creation request:", req.body);
  try {
    const { name, city, state, address, latitude, longitude } = req.body;
    const ownerId = req.user._id;

    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);

    

    // console.log("🧭 Parsed latitude and longitude:", lat, lon);

      // Validate required fields
      if (isNaN(lat) || isNaN(lon)) {
  return res.status(400).json({
    success: false,
    message: "Invalid latitude or longitude",
  });
}

     if (
      !name ||
      !city ||
      !state ||
      !address ||
      latitude === undefined ||
      longitude === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields including location are required",
      });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }
    
    // Upload image to Cloudinary
    const uploadResult = await uploadOnCloudinary(req.file.path);
    

     if (!uploadResult?.url) {
      return res.status(500).json({
        success: false,
        message: "Image upload failed",
      });
    }

    const newShop = await Shop.create({
      name,
      city,
      state,
      address,
     latitude: lat,
      longitude: lon,
      image: uploadResult.url,
      owner: ownerId,
    });

    // Populate owner before sending response
    const populatedShop = await Shop.findById(newShop._id)
      .populate("owner", "name email");

    res.status(201).json({
      success: true,
      message: "Shop created successfully",
      shop: populatedShop,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error while creating shop",
      error: error.message,
    });
  }
};


//edit shop controller
const editShop = async (req, res) => {
  try {
    const { shopId } = req.params;
    const userId = req.user._id;

    const body = req.body || {};
    const { name, city, state, address } = body;

   
    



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
    if (name !== undefined) shop.name = name;
    if (city !== undefined) shop.city = city;
    if (state !== undefined) shop.state = state;
    if (address !== undefined) shop.address = address;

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
    console.error("Error updating shop:", error);
    res.status(500).json({
      message: "Failed to update shop",
      error: error.message,
    });
  }
};

const getShopByOwner = async (req, res) => {
  try {
     if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const ownerId = req.user._id;
    const shop = await Shop.findOne({ owner: ownerId }).populate("owner", "name email ").populate({
    path: "item",
    select: "name price image category foodType",
  });

    if (!shop) {
      return res.status(400).json(null);
    }
    res.status(200).json(shop);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};


export { createShop, editShop,getShopByOwner };
