const Posting = require("./models/posting");
const ExpressError = require("./utils/ExpressError.js");
const Review = require("./models/review.js");
const {reviewSchema, postingSchema} = require("./schema.js");

module.exports.isLoggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    req.session.redirectUrl = req.originalUrl;
    req.flash("error", "You must be logged in!");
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

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let posting = await Posting.findById(id);
  if (
    !res.locals.currUser ||
    !posting.owner._id.equals(res.locals.currUser._id)
  ) {
    req.flash("error", "You are not owner of this post");
    return res.redirect(`/postings/${id}`);
  }
  next();
};

module.exports.isAuthor = async (req, res, next) => {
  const { id, reviewId } = req.params;
  const review = await Review.findById(reviewId);

  if (!review) {
    req.flash("error", "Review not found!");
    return res.redirect(`/postings/${id}`);
  }

  // ✅ Check if user is logged in (defensive)
  if (!res.locals.currUser) {
    req.flash("error", "You must be logged in to perform this action.");
    return res.redirect("/login");
  }

  // ✅ Check if author field exists and matches
  if (!review.author || !review.author.equals(res.locals.currUser._id)) {
    req.flash("error", "You don't have permission to modify this review.");
    return res.redirect(`/postings/${id}`);
  }

  next();
};



module.exports.validatSchema = (req, res, next) => {
  let { error } = postingSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

module.exports.validatReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body);
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(",");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};