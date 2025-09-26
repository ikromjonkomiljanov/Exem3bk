const Joi = require("joi");

const validatePaymentMethod = (payment) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
  });

  return schema.validate(payment);
};

const updatePaymentMethod = (payment) => {
  const schema = Joi.object({
    name: Joi.string().min(3),
  });

  return schema.validate(payment);
};

module.exports = { validatePaymentMethod, updatePaymentMethod };
