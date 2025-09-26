const Joi = require("joi");

const validateAdmin = (admin) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    login: Joi.string().required(),
    hashed_password: Joi.string().required(),
    is_active: Joi.boolean().required(),
    is_creator: Joi.boolean().required(),
    hashed_refresh_token: Joi.string().required(),
  });

  return schema.validate(admin);
};
const updateAdminV = (admin) => {
  const schema = Joi.object({
    name: Joi.string(),
    login: Joi.string(),
    hashed_password: Joi.string(),
    is_active: Joi.boolean(),
    is_creator: Joi.boolean(),
    hashed_refresh_token: Joi.string(),
  });

  return schema.validate(admin);
};

module.exports = { validateAdmin, updateAdminV };
