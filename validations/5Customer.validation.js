const Joi = require("joi");

const validateCustomer = (customer) => {
  const schema = Joi.object({
    first_name: Joi.string().min(3).max(15).required(),
    last_name: Joi.string().min(3).max(15).required(),
    // phone: Joi.string().min(9).max(9).required(),
    phone: Joi.string().required(),
    hashed_password: Joi.string().min(5).max(20).required(),
    // email: Joi.string().email().required(),
    email: Joi.string().required(),
    birth_date: Joi.string().required(),
    // gender: Joi.string().valid("male", "female").required(),
    gender: Joi.string().required(),
    lang_id: Joi.number().required(),
    hashed_refresh_token: Joi.string().required(),
  });

  return schema.validate(customer);
};

const updateCustomerValidate = (customer) => {
  const schema = Joi.object({
    first_name: Joi.string().min(3).max(15),
    last_name: Joi.string().min(3).max(15),
    phone: Joi.string().min(9).max(9),
    hashed_password: Joi.string().min(5).max(20),
    email: Joi.email(),
    birth_date: Joi.string(),
    gender: Joi.string().valid("male", "female"),
    lang_id: Joi.number(),
    hashed_refresh_token: Joi.string(),
  });

  return schema.validate(customer);
};

module.exports = { validateCustomer, updateCustomerValidate };
