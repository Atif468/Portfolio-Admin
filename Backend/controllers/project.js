import project from "../models/project.js";
import cloudinary from "cloudinary";
import fs from "fs";

export const addProject = async (req, res, next) => {
  try {
    const data = req.body;

    if (!data.projectName || !data.projectDescription) {
      return res.status(400).json({ message: "projectName and projectDescription are required" });
    }

    let imageUrl = null;

     if ( req.file ) {
      try {
        const filePath = req.file.path;

        const result = await cloudinary.uploader.upload(filePath, {
          folder: "uploads",
        });

        imageUrl = result.secure_url;

         fs.unlinkSync(filePath);
      }
      catch(err) {
        return res.status(500).json({ message: "Image upload failed", error: err.message });
      }
    }

     const newproject = new project({
      ...data,
      projectImage: imageUrl,
    });

    await newproject.save();

    return res.status(200).json({
      message: "Project added successfully",
      data: newproject,
    });
  } catch (error) {
    console.error("Error in addProject:", error);
    return res
      .status(500)
      .json({ message: `Internal Server Error: ${error.message}` });
  }
};

export const getProject = async (req, res, next) => {
  try {
    const projects = await project.find();

    if( !projects || projects.length === 0 ) {
      return res.status(404).json({ message: "No projects found" });
    }

    return res.status(200).json({ projects: projects });
  }
  catch(error) {
    console.error("Error in getProject:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
