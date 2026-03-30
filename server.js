require("dotenv").config();
const express = require("express");
const passport = require("./passport");
const jwt = require("jsonwebtoken");

const app = express();

app.use(passport.initialize());

// Step 1 → login
app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);

// Step 2 → callback
app.get(
  "/auth/google/callback",
  passport.authenticate("google", { session: false }),
  (req, res) => {
    const token = jwt.sign(req.user, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({
      message: "Login successful",
      user: req.user,
      token,
    });
  }
);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});