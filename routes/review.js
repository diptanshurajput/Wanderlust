const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../Utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn ,validatereview , isReviewAuthor} = require("../views/middleware.js");

const reviewController = require("../controllers/reviews.js");

// Review Routes

// Post Route
router.post ("/",isLoggedIn ,validatereview , wrapAsync (reviewController.createReview)
);

// Delete Review Route
router.delete("/:reviewId", isLoggedIn ,isReviewAuthor, wrapAsync(reviewController.destroyReview));

module.exports = router;