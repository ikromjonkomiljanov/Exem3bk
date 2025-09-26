const Joi = require("joi");

const validateSeat = (Seat) => {
  const schema = Joi.object({
    sector: Joi.number().required(),
    row_number: Joi.number().required(),
    number: Joi.number().required(),
    venue_id: Joi.number().required(),
    seat_type_id: Joi.number().required(),
    location_in_schema: Joi.number().required(),
  });

  return schema.validate(Seat);
};

const updateSeat = (Seat) => {
  const schema = Joi.object({
    sector: Joi.number(),
    row_number: Joi.number(),
    number: Joi.number(),
    venue_id: Joi.number(),
    seat_type_id: Joi.number(),
    location_in_schema: Joi.number(),
  });

  return schema.validate(Seat);
};

module.exports = { validateSeat, updateSeat };
