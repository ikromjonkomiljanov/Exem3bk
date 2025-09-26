const Joi = require("joi");

const validateEventType = (event) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    parent_event_type_id: Joi.number().required(),
  });

  return schema.validate(event);
};

const updateEventTypeValidate = (event) => {
  const schema = Joi.object({
    name: Joi.string().min(3),
    parent_event_type_id: Joi.number(),
  });

  return schema.validate(event);
};

module.exports = { validateEventType, updateEventTypeValidate };
