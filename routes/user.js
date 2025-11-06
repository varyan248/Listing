const express = require("express");
const router = express.Router({ mergeParams: true });
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { isLoggedIn, saveRedirectUrl } = require("../middleware.js");

const userControllers = require("../controllers/user.js");

// Logout route
router.get("/logout", userControllers.logoutUser);

// Signup routes
router
  .route("/signup")
  .get(userControllers.signUpGet)
  .post(userControllers.signUpPost);

// Login routes
router
  .route("/login")
  .get(userControllers.loginGet)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userControllers.loginPost
  );

module.exports = router;
