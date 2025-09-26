const Joi = require("joi");

const validateCustomerAddress = (address) => {
  const schema = Joi.object({
    customer_id: Joi.number().required(),
    name: Joi.string().required(),
    region_id: Joi.number().required(),
    district_id: Joi.number().required(),
    street: Joi.string().required(),
    house: Joi.string().required(),
    flat: Joi.string().required(),
    location: Joi.string().required(),
    post_index: Joi.string().required(),
    info: Joi.string().required(),
  });

  return schema.validate(address);
};
const updateCustomerAddressV = (address) => {
  const schema = Joi.object({
    customer_id: Joi.number(),
    name: Joi.string(),
    region_id: Joi.number(),
    district_id: Joi.number(),
    street: Joi.string(),
    house: Joi.string(),
    flat: Joi.string(),
    location: Joi.string(),
    post_index: Joi.string(),
    info: Joi.string(),
  });

  return schema.validate(address);
};

module.exports = { validateCustomerAddress, updateCustomerAddressV };
