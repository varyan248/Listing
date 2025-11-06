const { types } = require("joi");
const mongoose = require("mongoose");
const passposrLocalMongoose = require("passport-local-mongoose");

const userSchema = new mongoose.Schema({
    email : {
        type : String,
        required : true,
    },

});

userSchema.plugin(passposrLocalMongoose);

module.exports = mongoose.model("User", userSchema);