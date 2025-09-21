import express from "express";
import { userLogin, userSignup, getUserInfo } from "../controllers/user.js";
import verifyToken from "../middlewares/verifyToken.js";

const router = express.Router();

router.post("/login", userLogin);

// router.post("/signup", userSignup);

router.post("/logout", verifyToken, (req, res) => {
  return res.status(200).json({ message: "Token is valid...👍" });
});

router.get("/info/:id", verifyToken, getUserInfo);

export default router;
