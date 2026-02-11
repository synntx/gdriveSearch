import { Request, Response } from "express";
import { getAuthUrl, getTokens, getUserInfo } from "../services/auth.service";

export const googleAuthRedirect = (req: Request, res: Response) => {
  const url = getAuthUrl();
  res.redirect(url);
};

export const googleCallback = async (req: Request, res: Response) => {
  console.log("Oauth Callback called");
  const code = req.query.code as string;
  try {
    const tokens = await getTokens(code);

    const userInfo = await getUserInfo(tokens.access_token!);

    req.session.tokens = tokens;
    req.session.userInfo = {
      id: userInfo.id ?? undefined,
      email: userInfo.email ?? undefined,
      name: userInfo.name ?? undefined,
      picture: userInfo.picture ?? undefined,
    };

    res.redirect(`${process.env.FRONTEND_URL}/ingest`);
  } catch (error) {
    console.error("Error during Google OAuth callback:", error);
    res.status(500).json({ error: "Authentication failed" });
  }
};

export const logout = (req: Request, res: Response) => {
  req.session.destroy((err) => {
    if (err) {
      console.error("Error destroying session:", err);
      return res.status(500).json({ error: "Logout failed" });
    }
    res.clearCookie("connect.sid");
    res.json({ success: true, message: "Logged out successfully" });
  });
};
