import mongoose from "mongoose";

const achievementSchema = mongoose.Schema({
    heading: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true
    }
})


const achievement = mongoose.model("achievement", achievementSchema);

export default achievement;