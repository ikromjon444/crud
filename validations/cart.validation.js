const Joi = require('joi');

const createCartSchema = Joi.object({
    customer_id: Joi.number().integer().required(),
    status_id: Joi.number().integer().required(),
    finishedAt: Joi.date().optional()
});

const updateCartSchema = Joi.object({
    customer_id: Joi.number().integer(),
    status_id: Joi.number().integer(),
    finishedAt: Joi.date()
});
module.exports = { createCartSchema, updateCartSchema };
