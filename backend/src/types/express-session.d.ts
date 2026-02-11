import "express-session";

export interface UserInfo {
  id?: string;
  email?: string;
  name?: string;
  picture?: string;
}

declare module "express-session" {
  interface SessionData {
    tokens?: any;
    userInfo?: UserInfo;
  }
}
