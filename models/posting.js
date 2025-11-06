const mongoose = require("mongoose");
const Review = require("./review.js");

const postSchema = new mongoose.Schema({
  username: String,
  followers: Number,
  following: Number,
  image:{
      url : String,
      filename : String,
  },
  location: String,
  country: String,
  reviews : [
    {
      type: mongoose.Schema.Types.ObjectId, // ✅ fixed
      ref: "Review",
    }
  ],
  owner : {
    type : mongoose.Schema.Types.ObjectId,
    ref : "User",
  },
geometry: {
  type: {
    type: String,
    enum: ["Point"],
    required: true,
  },
  coordinates: {
    type: [Number],
    required: true,
  },
},
})

postSchema.post("findOneAndDelete", async(posting) => {
  if(posting) {
    Review.deleteMany({ _id : {$in: posting.reviews }})
    } 
});

const Posting = mongoose.model("Posting", postSchema);
module.exports = Posting;
