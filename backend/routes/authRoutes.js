import express from "express";
import passport from "../config/passport.js";
import { signup, login } from "../controllers/authController.js";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

// Google OAuth
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "http://localhost:5173/login" }),
  async (req, res) => {
    try {
      const user = req.user; // passport attaches user

      if (!user) {
        return res.redirect("http://localhost:5173/login?error=NoUser");
      }

      const userId = user.id || user._id; // depending on your table/DB

      const token = jwt.sign(
        { id: userId, email: user.email }, // payload must have `id`
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      // Redirect back to frontend with token and user info
      res.redirect(
        `http://localhost:5173/auth/callback?token=${token}&user=${encodeURIComponent(JSON.stringify({
          id: userId,
          name: user.name,
          email: user.email,
          username: user.username,
        }))}`
      );
    } catch (err) {
      console.error("Google OAuth error:", err);
      res.redirect("http://localhost:5173/login?error=OAuthFailed");
    }
  }
);

router.get("/user", (req, res) => {
  if (req.user) res.json(req.user);
  else res.status(401).json({ message: "Not authenticated" });
});

router.get("/logout", (req, res) => {
  req.logout(err => {
    if (err) return res.status(500).json({ error: err });
    res.clearCookie("connect.sid");
    res.json({ message: "Logged Out" });
  });
});

export default router;
