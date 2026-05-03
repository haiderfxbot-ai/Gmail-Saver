/**
 * Cloudinary Configuration for Gmail Saver
 * This file handles the image upload setup to Cloudinary.
 */

export const cloudinaryConfig = {
    cloudName: "dyxzzbjje",
    uploadPreset: "gmail_saver_preset",
    apiUrl: "https://api.cloudinary.com/v1_1/dyxzzbjje/image/upload"
};

/**
 * Function to upload an image to Cloudinary
 * @param {File} file - The image file object to upload
 * @returns {Promise<string>} - The URL of the uploaded image
 */
export const uploadToCloudinary = async (file) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", cloudinaryConfig.upload_preset);

    try {
        const response = await fetch(cloudinaryConfig.apiUrl, {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("Upload failed");
        }

        const data = await response.json();
        console.log("Image uploaded to Cloudinary:", data.secure_url);
        return data.secure_url;
    } catch (error) {
        console.error("Cloudinary Upload Error:", error);
        throw error;
    }
};

console.log("Cloudinary Config Loaded");