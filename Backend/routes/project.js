import express from "express";
import { addProject, getProject } from "../controllers/project.js";
import verifyToken from "../middlewares/verifyToken.js";


const router = express.Router();

router.get("/getAll", verifyToken, getProject);

router.post("/add", verifyToken, addProject);

export default router;
