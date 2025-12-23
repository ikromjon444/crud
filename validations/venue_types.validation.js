const Joi = require('joi');

const venueTypesSchema = Joi.object({
    venueId: Joi.number().integer().required(),
    typesId: Joi.number().integer().required()
});

function ValidationVenueTypes(data) {
    return venueTypesSchema.validate(data);
}

module.exports = { ValidationVenueTypes };
