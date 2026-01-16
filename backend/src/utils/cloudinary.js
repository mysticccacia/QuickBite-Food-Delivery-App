const cloudinary = require('cloudinary').v2;
import fs from 'fs';

const uploadOnCloudinary = async (file) => {
  try {
    // Configuration
    cloudinary.config({ 
        cloud_name: process.env.CLOUD_NAME, 
        api_key: process.env.CLOUD_API_KEY, 
        api_secret: process.env.CLOUD_API_SECRET // Click 'View API Keys' above to copy your API secret
    });

    // Upload
    const result = await cloudinary.uploader.upload(file, {
        folder: 'delivery-site',
        use_filename: true,
        unique_filename: false, 
        overwrite: true,
    });

    fs.unlinkSync(file); // Remove file from server after upload

    return {
        url: result.secure_url,
        public_id: result.public_id,
    };
  } catch (error) {
    throw new Error('Cloudinary upload failed');
  } 
};

export default uploadOnCloudinary;
