const Joi = require("joi");

const validateEvent = (event) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    photo: Joi.string().required(),
    start_date: Joi.string().required(),
    start_time: Joi.string().required(),
    finish_date: Joi.string().required(),
    finish_time: Joi.string().required(),
    info: Joi.string().min(3).required(),
    event_type_id: Joi.number().required(),
    human_category_id: Joi.number().required(),
    venue_id: Joi.number().required(),
    lang_id: Joi.number().required(),
    realse_date: Joi.string().required(),
  });

  return schema.validate(event);
};

const updateEventValidate = (event) => {
  const schema = Joi.object({
    name: Joi.string().min(3),
    photo: Joi.string(),
    start_date: Joi.number(),
    start_time: Joi.number(),
    finish_date: Joi.number(),
    finish_time: Joi.number(),
    info: Joi.string().min(3),
    event_type_id: Joi.number(),
    human_category_id: Joi.number(),
    venue_id: Joi.number(),
    lang_id: Joi.number(),
    realse_date: Joi.string(),
  });

  return schema.validate(event);
};

module.exports = { validateEvent, updateEventValidate };
