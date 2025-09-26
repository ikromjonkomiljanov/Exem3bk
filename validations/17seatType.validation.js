const Joi = require("joi");

const validateSeatType = (SeatType) => {
  const schema = Joi.object({
    name: Joi.string().required(),
  });

  return schema.validate(SeatType);
};

const updateSeatTypeV = (SeatType) => {
  const schema = Joi.object({
    name: Joi.string(),
  });

  return schema.validate(SeatType);
};

module.exports = { validateSeatType, updateSeatTypeV };
