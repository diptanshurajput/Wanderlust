const User = require("../models/user.js");
const passport = require("passport");

// Render Sign Up Form
module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

// Sign Up Route
module.exports.signup = (async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const newUser = new User({ username, email });
        const registeredUser = await User.register(newUser, password);
        req.login(registeredUser, err => {
            if (err) {
                return next(err);
            }
            req.flash("success", "Welcome to Wanderlust!");
            res.redirect("/listings");
        });
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
});

// Render Login Form
module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

// Login Route
module.exports.login = (async (req, res) => {
    req.flash("success", "Welcome back to Wanderlust!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
});

// Logout Route
module.exports.logout =  (req, res, next) => {
    req.logout((err) => {
        if (err) { return next(err); }
        req.flash("success", "You have been logged out!");
        res.redirect("/listings");
    });
};