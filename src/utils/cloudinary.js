import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinar = async (localFilePath) => {
  try {
    if (!filePath) return null;
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });
    //File has been uploaded successfully
    console.log("File has been uploaded successfully", response.url);
    return response;
  } catch (error) {
    fs.ulinkeSync(localFilePath); //remove locally stored temporary file as the upload operation got failed
    return null;
  }
};

export { uploadOnCloudinar };
