const express = require("express");
const router = express.Router();
const wrapAsync = require("../Utils/wrapAsync.js");
const ExpressError = require("../Utils/ExpressError.js");
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../views/middleware.js");
const userController = require("../controllers/users.js");

// Render Sign Up Form and Sign Up Route
router
.route("/signup")
.get(userController.renderSignupForm)
.post(wrapAsync(userController.signup));


// Render Login Form and Login Route
router
.route("/login")
.get(userController.renderLoginForm)
.post(saveRedirectUrl,
     passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }),
    wrapAsync(userController.login)
);

// Logout Route
router.get("/logout",userController.logout);


module.exports = router;