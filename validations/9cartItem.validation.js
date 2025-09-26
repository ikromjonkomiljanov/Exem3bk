const Joi = require("joi");

const validateCartItem = (item) => {
  const schema = Joi.object({
    ticket_id: Joi.number().required(),
    cart_id: Joi.number().required(),
  });

  return schema.validate(item);
};
const updateCartItemV = (item) => {
  const schema = Joi.object({
   ticket_id: Joi.number(),
    cart_id: Joi.number(),
  });

  return schema.validate(item);
};

module.exports = { validateCartItem, updateCartItemV };
