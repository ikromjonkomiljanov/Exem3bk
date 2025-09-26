const Joi = require("joi");

const validateVenue = (Venue) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    address: Joi.string().required(),
    location: Joi.string().min(3).required(),
    site: Joi.string().required(),
    phone: Joi.string().required(),
    schema: Joi.string().required(),
    regionId: Joi.number().required(),
    districtId: Joi.number().required(),
  });

  return schema.validate(Venue);
};

const updateVenue = (Venue) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    address: Joi.string().required(),
    location: Joi.string().min(3).required(),
    site: Joi.string().required(),
    phone: Joi.string().required(),
    schema: Joi.string().required(),
    regionId: Joi.number().required(),
    districtId: Joi.number().required(),
  });

  return schema.validate(Venue);
};

module.exports = { validateVenue, updateVenue };
