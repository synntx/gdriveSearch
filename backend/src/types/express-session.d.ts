import "express-session";
import { UserProfile } from "./user.types";

declare module "express-session" {
  interface SessionData {
    tokens?: any;
    userInfo?: UserProfile;
  }
}
