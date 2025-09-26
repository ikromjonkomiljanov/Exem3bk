const Joi = require("joi");

const validateLang = (Lang) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
  });

  return schema.validate(Lang);
};

const updateLang = (Lang) => {
  const schema = Joi.object({
    name: Joi.string().min(3),
  });

  return schema.validate(Lang);
};

module.exports = { validateLang, updateLang };
