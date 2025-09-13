import session from 'express-session';
import connectMongo from 'connect-mongo';

const { create } = connectMongo;

export function sessionMiddleware({ mongoUrl, secret, isProd }) {
  if (!mongoUrl) throw new Error("MONGO_URI missing for session store");
  if (!secret) throw new Error("SESSION_SECRET missing");

  return session({
    name: "sid",
    secret,
    resave: false,
    saveUninitialized: false,
    store: create({ mongoUrl }),
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: !!isProd,
      maxAge: 1000 * 60 * 60 * 24 * 7, // 7 days
    },
  });
}
