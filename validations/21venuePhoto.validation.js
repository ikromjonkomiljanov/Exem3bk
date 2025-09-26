const Joi = require("joi");

const validateVenuePhoto = (VenuePhoto) => {
  const schema = Joi.object({
    venueId: Joi.number().required(),
    url: Joi.string().min(3).required()
  });

  return schema.validate(VenuePhoto);
};

const updateVenuePhoto = (VenuePhoto) => {
  const schema = Joi.object({
    venueId: Joi.number(),
    url: Joi.string().min(3).required(),
  });

  return schema.validate(VenuePhoto);
};

module.exports = { validateVenuePhoto, updateVenuePhoto };
