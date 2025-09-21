import mongoose from "mongoose";

const educationSchema = mongoose.Schema({
    description: {
        required: true,
        type: String,
    },
    educationLevel: {
        required: true,
        type: String,
    },
    passoutYear: {
        required: true,
        type: String,
    },
    percentage: {
        required: true,
        type: String,
    },
    college: {
        required: true,
        type: String,
    },
    board: {
        required: false,
        type: String,
    },
    university: {
        required: false,
        type: String,
    },
})

const education = mongoose.model("education", educationSchema);

export default education;