import mongoose from "mongoose";


export const connectDB = async () => {

    try {
        console.log(`${process.env.MONGODB_URI}`)
        const result = await mongoose.connect(process.env.MONGODB_URI);


        console.log("mongodb is connected 👍👍");

    }
    catch (error) {
        console.log("Error in connecting mongodb:", error);
    }
}

