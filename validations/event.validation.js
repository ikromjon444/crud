const Joi = require('joi');

const createEventSchema = Joi.object({
    name: Joi.string().required(),
    photo: Joi.string().uri().optional(),
    start_date: Joi.date().required(),
    start_time: Joi.string().required(),
    finish_date: Joi.date().required(),
    finish_time: Joi.string().required(),
    event_type_id: Joi.number().integer().required(),
    human_category_id: Joi.number().integer().required(),
    venue_id: Joi.number().integer().required(),
    lang_id: Joi.number().integer().required(),
    release_date: Joi.date().optional()
});

const updateEventSchema = Joi.object({
    name: Joi.string(),
    photo: Joi.string().uri(),
    start_date: Joi.date(),
    start_time: Joi.string(),
    finish_date: Joi.date(),
    finish_time: Joi.string(),
    event_type_id: Joi.number().integer(),
    human_category_id: Joi.number().integer(),
    venue_id: Joi.number().integer(),
    lang_id: Joi.number().integer(),
    release_date: Joi.date()
});

module.exports = { createEventSchema, updateEventSchema };
