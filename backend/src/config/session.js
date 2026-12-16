import session from "express-session";
import { env } from "./environment.js";
export const sessionMiddleware = session({
  name: "projecthub.sid",
  secret: env.sessionSecret,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 8 * 60 * 60 * 1000,
  },
});
