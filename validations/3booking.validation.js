const Joi = require("joi");

const validateBooking = (booking) => {
  const schema = Joi.object({
    cart_id: Joi.number().required(),
    payment_method_id: Joi.number().required(),
    delivery_method_id: Joi.number().required(),
    discount_coupon_id: Joi.number().required(),
    status_id: Joi.number().required(),
  });

  return schema.validate(booking);
};

const updateBooking = (booking) => {
  const schema = Joi.object({
    cart_id: Joi.number(),
    payment_method_id: Joi.number(),
    delivery_method_id: Joi.number(),
    discount_coupon_id: Joi.number(),
    status_id: Joi.number(),
  });

  return schema.validate(booking);
};

module.exports = { validateBooking,updateBooking };
