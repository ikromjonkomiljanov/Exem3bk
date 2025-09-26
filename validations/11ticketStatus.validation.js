const Joi = require("joi");

const validateTicketStatus = (status) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
  });

  return schema.validate(status);
};

const updateTicketStatus = (status) => {
  const schema = Joi.object({
    name: Joi.string().min(3),
  });

  return schema.validate(status);
};

module.exports = { validateTicketStatus, updateTicketStatus };
