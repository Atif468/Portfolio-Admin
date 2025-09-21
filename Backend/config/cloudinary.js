import cloudinary from "cloudinary";

const configureCloudinary = async () => {
    try {
        const result = await cloudinary.config({
            cloud_name: process.env.CLOUD_NAME,
            api_key: process.env.API_KEY,
            api_secret: process.env.API_SECRET
        });
        console.log("cloudinary confoguration: ", result);
    }
    catch(error) {
        return res.status(400).json({message: error});
    }
}

export default configureCloudinary;