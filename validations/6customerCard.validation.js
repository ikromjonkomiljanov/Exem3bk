const Joi = require('joi')

const validateCustomerCard = (card) => {
  const schema = Joi.object({
    customer_id: Joi.number().required(),
    name: Joi.string().required(),
    phone: Joi.string().required(),
    number: Joi.string().required(),
    year: Joi.string().required(),
    month: Joi.string().required(),
    is_active: Joi.boolean().required(),
    is_main: Joi.boolean().required(),
  })

  return schema.validate(card)
}
const updateCustomerCardV = (card) => {
  const schema = Joi.object({
    customer_id: Joi.number(),
    name: Joi.string(),
    phone: Joi.string(),
    number: Joi.string(),
    year: Joi.string(),
    month: Joi.string(),
    is_active: Joi.boolean(),
    is_main: Joi.boolean(),
  })

  return schema.validate(card)
}

module.exports = {validateCustomerCard,updateCustomerCardV}