const Joi = require("joi");

const validateDelivery = (payment) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
  });

  return schema.validate(payment);
};

const updateDelivery = (payment) => {
  const schema = Joi.object({
    name: Joi.string().min(3),
  });

  return schema.validate(payment);
};

module.exports = { validateDelivery, updateDelivery };
