import skill from "../models/skills.js";
import cloudinary from "cloudinary";
import fs from "fs";

export const addSkill = async (req, res, next) => {
  try {
    const data = req.body;

    console.log(data);


    if ( !data.name ) {
      return res.status(400).json({ message: "Skill is required" });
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
        return res.status(500).json({ message: "Icon upload failed", error: err.message });
      }
    }

     const newSkill = new skill({
      ...data,
      icon: imageUrl,
    });

    await newSkill.save();

    return res.status(200).json({
      message: "Skill added successfully",
      data: newSkill,
    });
  } catch (error) {
    console.error("Error in addSkill:", error);
    return res
      .status(500)
      .json({ message: `Internal Server Error: ${error.message}` });
  }
};

export const getSkills = async (req, res, next) => {
  try {
    const skills = await skill.find();

    if( !skills || skills.length === 0 ) {
      return res.status(404).json({ message: "No skill found" });
    }

    return res.status(200).json({ skills: skills });
  }
  catch(error) {
    console.error("Error in getskills:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
