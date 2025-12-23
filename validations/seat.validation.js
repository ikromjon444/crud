const Joi = require('joi');

const createSeatSchema = Joi.object({
    sector: Joi.number().integer().required(),
    row_number: Joi.number().integer().required(),
    number: Joi.number().integer().required(),
    venue_id: Joi.number().integer().required(),
    seat_type_id: Joi.number().integer().required(),
    location_in_schema: Joi.string().required()
});

const updateSeatSchema = Joi.object({
    sector: Joi.number().integer(),
    row_number: Joi.number().integer(),
    number: Joi.number().integer(),
    venue_id: Joi.number().integer(),
    seat_type_id: Joi.number().integer(),
    location_in_schema: Joi.string()
});

module.exports = { createSeatSchema, updateSeatSchema };
