import GoogleStrategy from "passport-google-oauth20";
import passport from "passport";
import db from "../db.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "http://localhost:3001/auth/google/callback",
      passReqToCallback: true,
    },
    async (req, accessToken, refreshToken, profile, done) => {
      try {
        const [rows] = await db.query("SELECT * FROM users WHERE google_id = ?", [profile.id]);
        let user;

        if (rows.length === 0) {
          const [result] = await db.query(
            "INSERT INTO users (google_id, name, email) VALUES (?, ?, ?)",
            [profile.id, profile.displayName, profile.emails[0].value]
          );
          user = { id: result.insertId, name: profile.displayName, email: profile.emails[0].value };
        } else {
          user = rows[0];
        }

        return done(null, user);
      } catch (err) {
        return done(err, null);
      }
    }
  )
);

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((obj, done) => done(null, obj));

export default passport;
