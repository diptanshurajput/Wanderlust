const Listing = require("../models/listing");
const Reviews = require("../models/review.js");
const ExpressError = require("../Utils/ExpressError.js");
const { listingSchema ,reviewSchema } = require("../schema.js");

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to access this page!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

// middleware.js mein isOwner ko aise update karein:
module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);

    if (!listing.owner.equals(res.locals.currentUser._id)) {
        let errMsg = "You are not owner of this Listing!";
        req.flash("error", errMsg);
        return res.redirect(`/listings/${id}`);
    }
    next();
};

module.exports. validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);

    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

module.exports.validatereview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if (error) {
        // Error details ko join karke ek string banayein
        let errMsg = error.details.map((el) => el.message).join(",");
        next ( new ExpressError(400, errMsg));
    } else {
        next();
    }
};


module.exports.isReviewAuthor = async (req, res, next) => {
    let { id , reviewId } = req.params;
    let review = await Reviews.findById(reviewId);

    if (!review.author.equals(res.locals.currentUser._id)) {
        let errMsg = "You are not the author of this review!";
        req.flash("error", errMsg);
        return res.redirect(`/listings/${id}`);
    }
    next();
};
