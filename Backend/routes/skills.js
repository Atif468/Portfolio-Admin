import express from "express";
import { addSkill, getSkills } from "../controllers/skills.js";
import verifyToken from "../middlewares/verifyToken.js";


const router = express.Router();

router.get("/getAll", verifyToken, getSkills);

router.post("/add", verifyToken, addSkill);

export default router;