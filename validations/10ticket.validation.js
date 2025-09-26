const Joi = require("joi");

const validateTicket = (ticket) => {
  const schema = Joi.object({
    event_id: Joi.number().required(),
    seat_id: Joi.number().required(),
    price: Joi.number().required(),
    service_free: Joi.number().required(),
    status_id: Joi.number().required(),
    ticket_type: Joi.number().required(),
  });

  return schema.validate(ticket);
};
const updateTicket = (ticket) => {
  const schema = Joi.object({
    event_id: Joi.number(),
    seat_id: Joi.number(),
    price: Joi.number(),
    service_free: Joi.number(),
    status_id: Joi.number(),
    ticket_type: Joi.number(),
  });

  return schema.validate(ticket);
};

module.exports = { validateTicket, updateTicket };
