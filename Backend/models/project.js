import mongoose from "mongoose";

const projectSchema = mongoose.Schema({
    projectName: {
        required: true,
        type: String,
    },
    projectDescription: {
        required: true,
        type: String,
    },
    gitHubLink: {
        required: false,
        type: String,
    },
    liveLink: {
        required: false,
        type: String,
    },
    projectImage: {
        required: false,
        type: String,
    },
})

const project = mongoose.model("project", projectSchema);

export default project;