const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const ExpressError = require("../utils/ExpressError");
const Posting = require("../models/posting");
const { isLoggedIn, isOwner, validatSchema } = require("../middleware.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });
//const { reviewSchema } = require("../schema.js");

const postingController = require("../controllers/posting.js");

router
  .route("/")
  .get(wrapAsync(postingController.index))
  .post(
    isLoggedIn,
    upload.single("posting[image]"),
    validatSchema,
    wrapAsync(postingController.createRoute)
  );

//New Route
router.get("/new", isLoggedIn, postingController.newRoute);

router
  .route("/:id")
  .get(wrapAsync(postingController.showRoute))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("posting[image]"),
    validatSchema,
    wrapAsync(postingController.updateRoute)
  )
  .delete(isLoggedIn, isOwner, wrapAsync(postingController.deleteRoute));

//Edit Route
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(postingController.editRoute)
);

module.exports = router;
