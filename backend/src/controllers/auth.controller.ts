import { Request, Response } from "express";
import { getAuthUrl, getTokens, getUserInfo } from "../services/auth.service";
import { UserProfile } from "../types/user.types";

export const googleAuthRedirect = (req: Request, res: Response) => {
  const url = getAuthUrl();
  res.redirect(url);
};

export const googleCallback = async (req: Request, res: Response) => {
  console.log("Oauth Callback called");
  const code = req.query.code as string;
  try {
    const tokens = await getTokens(code);

    const rawUserInfo = await getUserInfo(tokens.access_token!);

    const userInfo: UserProfile = {
      id: rawUserInfo.id ?? "",
      email: rawUserInfo.email ?? "",
      name: rawUserInfo.name ?? "",
      picture: rawUserInfo.picture ?? "",
      locale: rawUserInfo.locale ?? undefined,
    };

    req.session.tokens = tokens;
    req.session.userInfo = userInfo;

    // res.json({ tokens, userInfo });
    // res.redirect(`http://localhost:5173/ingest`);
    res.redirect(`${process.env.FRONTEND_URL}/ingest`);
  } catch (error) {
    console.error("Error during Google OAuth callback:", error);
    res.status(500).json({ error: "Authentication failed" });
  }
};
