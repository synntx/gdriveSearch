import { Router } from "express";
import {
  googleAuthRedirect,
  googleCallback,
  logout,
} from "../controllers/auth.controller";

const authRoutes = Router();

authRoutes.get("/google", googleAuthRedirect);
authRoutes.get("/google/callback", googleCallback);
authRoutes.post("/logout", logout);

export default authRoutes;
