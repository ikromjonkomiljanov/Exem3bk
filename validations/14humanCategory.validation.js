const Joi = require("joi");

const validateHumanCategory = (human) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    start_age: Joi.number().required(),
    finish_age: Joi.number().required(),
    gender: Joi.string().valid("male", "female").required(),
  });

  return schema.validate(human);
};

const updateHumanCategoryValidate = (human) => {
  const schema = Joi.object({
    name: Joi.string().min(3).required(),
    start_age: Joi.number().required(),
    finish_age: Joi.number().required(),
    gender: Joi.string().valid("male", "female").required(),
  });

  return schema.validate(human);
};

module.exports = { validateHumanCategory, updateHumanCategoryValidate };
