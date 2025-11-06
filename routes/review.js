const express = require("express");
const router = express.Router({ mergeParams: true });
const Review = require("../models/review");
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");
const Posting = require("../models/posting");
const { validatReview, isLoggedIn, isAuthor } = require("../middleware");

const reviewControllers = require("../controllers/review");

//Post Route
router.post(
  "/",
  isLoggedIn,
  validatReview,
  wrapAsync(reviewControllers.postReview)
);

// Delete Review Route
router.delete(
  "/:reviewId",
  isAuthor,
  wrapAsync(reviewControllers.deleteReview)
);

module.exports = router;
