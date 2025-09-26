const Joi = require("joi");

const validateVenueTypes = (types) => {
  const schema = Joi.object({
    venueId: Joi.number().required(),
    typeId: Joi.number().required()
  });

  return schema.validate(types);
};

const updateVenueTypes = (typees) => {
  const schema = Joi.object({
    venueId: Joi.number(),
    typeId: Joi.number()
  });

  return schema.validate(typees);
};

module.exports = { validateVenueTypes, updateVenueTypes };
