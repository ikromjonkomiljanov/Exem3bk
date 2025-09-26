const Joi = require("joi");

const validateCart = (payment) => {
  const schema = Joi.object({
    customer_id: Joi.number().required(),
    status_id: Joi.number().required()
  });

  return schema.validate(payment);
};

const updateCartValidate = (payment) => {
  const schema = Joi.object({
    customer_id: Joi.number(),
    status_id: Joi.number()
  });

  return schema.validate(payment);
};

module.exports = { validateCart, updateCartValidate };
