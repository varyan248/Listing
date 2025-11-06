const Joi = require('joi');

module.exports.postingSchema = Joi.object({
  posting: Joi.object({
    username: Joi.string().required(),
    followers: Joi.number().required(),
    following: Joi.number().required(),
    country: Joi.string().required(),
    location: Joi.string().required(),
    image: Joi.string().allow("", null),
  }).required()
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().min(1).max(5).required(),
    comment: Joi.string().required(),
  }).required()
});
