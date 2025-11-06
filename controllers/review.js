const Posting = require("../models/posting.js");
const Review = require("../models/review.js");


module.exports.postReview = async (req, res) => {
  let posting = await Posting.findById(req.params.id);
  let newReview = new Review(req.body.review);
  newReview.author = req.user._id;
  posting.reviews.push(newReview);
  await newReview.save();
  await posting.save();
  console.log("New Review Added");
  req.flash("success", "New Review Created!");
  res.redirect(`/postings/${posting._id}`);
};

module.exports.deleteReview = async (req, res) => {
  let { id, reviewId } = req.params;

  await Posting.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
  req.flash("success", "Review Deleted!");
  res.redirect(`/postings/${id}`);
};
