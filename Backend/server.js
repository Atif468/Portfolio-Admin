import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import userAuthRoute from "./routes/userAuth.js";
import projectRoute from "./routes/project.js";
import skillsRoute from "./routes/skills.js";
import cors from "cors";
import multer from "multer";
import configureCloudinary from "./config/cloudinary.js";

const upload = multer({ dest: "uploads/" });

dotenv.config();
connectDB();
configureCloudinary();

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "*",
  })
);

app.get("/", (req, res) => {
  return res.status(200).json({ message: "hello world" });
});

app.use("/user/data/project", upload.single("projectImage"), projectRoute);

app.use("/user/data/skill", upload.single("icon"), skillsRoute);

app.use("/user/auth/admin/", userAuthRoute);

app.use((req, res, next) => {
  return res.status(404).json({
    success: false,
    message: "Endpoint not found",
    path: req.originalUrl,
  });
});

app.listen(process.env.PORT, () => {
  console.log(`server is running on PORT: ${process.env.PORT}`);
});
