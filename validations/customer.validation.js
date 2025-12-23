const Joi = require('joi');

const createCustomerSchema = Joi.object({
    first_name: Joi.string().required(),
    last_name: Joi.string().required(),
    phone: Joi.string().required(),
    hashed_password: Joi.string(),
    email: Joi.string().email().required(),
    birth_date: Joi.date(),
    gender: Joi.string().valid('male','female','other'),
    lang_id: Joi.number().integer(),
    hashed_refresh_token: Joi.string()
});

const updateCustomerSchema = Joi.object({
    first_name: Joi.string(),
    last_name: Joi.string(),
    phone: Joi.string(),
    hashed_password: Joi.string(),
    email: Joi.string().email(),
    birth_date: Joi.date(),
    gender: Joi.string().valid('male','female','other'),
    lang_id: Joi.number().integer(),
    hashed_refresh_token: Joi.string()
});

module.exports = { createCustomerSchema, updateCustomerSchema };
