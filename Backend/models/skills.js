import mongoose from "mongoose";

const skillsSchema = mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    icon: {
        type: String,
        required: true
    }
})

const skill = mongoose.model("skill", skillsSchema);

export default skill;