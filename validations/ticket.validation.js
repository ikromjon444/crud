const Joi = require('joi');

const createTicketSchema = Joi.object({
    name: Joi.string().required()
});

const updateTicketSchema = Joi.object({
    name: Joi.string()
});

module.exports = { createTicketSchema, updateTicketSchema };
