const Reviews = require("../models/review.js");
const Listing = require("../models/listing.js");

// Create Review Route
module.exports.createReview = (async (req, res) => {
    let listing = await Listing.findById(req.params.id)
    let newReview = new Reviews (req.body.review);
    newReview.author = req.user._id;
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
    let flashMsg = "Review Added, Successfully!";
    req.flash("success", flashMsg);
    res.redirect(`/listings/${listing._id}`);
});

// Delete Review Route
module.exports.destroyReview = (async (req,res) => {
    let {id, reviewId} = req.params;
    await Listing.findByIdAndUpdate(id,{$pull: {reviews: reviewId}});
    await Reviews.findByIdAndDelete(reviewId);
    let flashMsg = "Review Deleted, Successfully!";
    req.flash("success", flashMsg);
    res.redirect(`/listings/${id}`);
});