import { Request, Response } from "express";

export const getUserProfile = (req: Request, res: Response): void => {
  if (!req.session.userInfo) {
    res.status(401).json({ error: "User not authenticated" });
    return;
  }

  res.json(req.session.userInfo);
};

export const logout = (req: Request, res: Response): void => {
  req.session.destroy((err) => {
    if (err) {
      console.error("Error destroying session:", err);
      res.status(500).json({ error: "Failed to logout" });
      return;
    }

    res.clearCookie("connect.sid");
    res.json({ message: "Logged out successfully" });
  });
};
