const Joi = require("joi");

const validateTypes = (types) => {
  const schema = Joi.object({
    name: Joi.string().min(4).required()
  });

  return schema.validate(types);
};

const updateTypes = (typees) => {
  const schema = Joi.object({
    name: Joi.string().min(4).required()

  });

  return schema.validate(typees);
};

module.exports = { validateTypes, updateTypes };
