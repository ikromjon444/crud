const Joi = require('joi');

const typesSchema = Joi.object({
    name: Joi.string().min(2).max(100).required()
});

function ValidationTypes(data) {
    return typesSchema.validate(data);
}

module.exports = { ValidationTypes };
