const Joi = require('joi');

const createCustomerAddressSchema = Joi.object({
    customer_id: Joi.number().integer().required(),
    name: Joi.string().required(),
    region_id: Joi.number().integer().required(),
    district_id: Joi.number().integer().required(),
    street: Joi.string().required(),
    house: Joi.string().required(),
    flat: Joi.string(),
    location: Joi.string(),
    post_index: Joi.string(),
    info: Joi.string()
});

const updateCustomerAddressSchema = Joi.object({
    name: Joi.string(),
    region_id: Joi.number().integer(),
    district_id: Joi.number().integer(),
    street: Joi.string(),
    house: Joi.string(),
    flat: Joi.string(),
    location: Joi.string(),
    post_index: Joi.string(),
    info: Joi.string()
});

module.exports = { createCustomerAddressSchema, updateCustomerAddressSchema };
