import { Router } from "express";
import { getUserProfile, logout } from "../controllers/user.controller";

const userRoutes = Router();

userRoutes.get("/profile", getUserProfile);
userRoutes.post("/logout", logout);

export default userRoutes;
