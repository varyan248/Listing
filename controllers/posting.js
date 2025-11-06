const Posting = require("../models/posting");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapboxToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapboxToken });
const review = require("../models/review");

module.exports.index = async (req, res) => {
  const allPostings = await Posting.find({});
  res.render("index.ejs", { allPostings });
};

module.exports.newRoute = async (req, res) => {
  res.render("new.ejs");
};

module.exports.showRoute = async (req, res) => {
  let { id } = req.params;
  const posting = await Posting.findById(id)
    .populate({
      path: "reviews",
      populate: { path: "author" },
    })
    .populate("owner");
  if (!posting) {
    req.flash("error", "Posting you requested does not exist");
    return res.redirect("/postings");
  }
  res.render("show.ejs", { posting });
  console.log(posting);
};

module.exports.createRoute = async (req, res, next) => {
  let response = await geocodingClient
    .forwardGeocode({
      query: req.body.posting.location,
      limit: 1,
    })
    .send();

  let url = req.file.path;
  let filename = req.file.filename;

  if (!req.body.posting) {
    throw new ExpressError(400, "send valid data for posting");
  }
  const newPosting = new Posting(req.body.posting);
  newPosting.owner = req.user._id;
  newPosting.image = { url, filename };
  newPosting.geometry = response.body.features[0].geometry;
  await newPosting.save();
  req.flash("success", "New Post created !");
  res.redirect("/postings");
  console.log(newPosting);
};

module.exports.editRoute = async (req, res) => {
  let { id } = req.params;
  const posting = await Posting.findById(id);
  if (!posting) {
    req.flash("error", "Post you updated requested does not exist");
    res.redirect("/postings");
  }

  let originalImageUrl = posting.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_300,w_250");
  res.render("edit.ejs", { posting, originalImageUrl });
};

module.exports.updateRoute = async (req, res) => {
  let { id } = req.params;
  let posting = await Posting.findByIdAndUpdate(id, { ...req.body.posting });

  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    posting.image = { url, filename };
    await posting.save();
  }

  req.flash("success", "Post Updated!");
  res.redirect(`/postings/${id}`);
};

// module.exports.updateRoute = async (req, res) => {
//   let { id } = req.params;
//   const posting = await Posting.findById(id);

//   // Update main fields
//   posting.username = req.body.posting.username;
//   posting.followers = req.body.posting.followers;
//   posting.following = req.body.posting.following;
//   posting.location = req.body.posting.location;
//   posting.country = req.body.posting.country;

//   // If you’re editing the image URL manually:
//   if (req.body.posting.image) {
//     posting.image.url = req.body.posting.image;  // ✅ preserve object structure
//   }

//   await posting.save();
//   req.flash("success", "Post Updated!");
//   res.redirect("/postings");
// };

module.exports.deleteRoute = async (req, res) => {
  let { id } = req.params;
  let deletedPosting = await Posting.findByIdAndDelete(id);
  console.log(deletedPosting);
  req.flash("success", "Post deleted !");
  res.redirect("/postings");
};
