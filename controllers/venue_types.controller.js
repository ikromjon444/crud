const { VenueTypes, Types, Venue, Region, District } = require('../models');
const { ValidationVenueTypes } = require('../validations/venue_types.validation');

exports.createVenueType = async (req, res) => {
    const { error } = ValidationVenueTypes(req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    try {
        const venueType = await VenueTypes.create(req.body);
        res.status(201).send({
            message: "VenueType successfully created",
            data: venueType
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getVenueTypes = async (req, res) => {
    try {
        const venueTypes = await VenueTypes.findAll();
        res.status(200).send({
            message: "VenueTypes fetched successfully",
            data: venueTypes
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getVenueTypeById = async (req, res) => {
    try {
      const venueType = await VenueTypes.findByPk(req.params.id, {
  include: [
    {
      model: Venue,
      as: "venue",
      include: [
        { model: Region, as: "region" },
        { model: District, as: "district" }
      ]
    },
    {
      model: Types,
      as: "types"
    }
  ]
});



        if (!venueType) return res.status(404).send({ message: "VenueType not found" });

        res.status(200).send({
            message: "VenueType fetched successfully",
            data: venueType
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateVenueType = async (req, res) => {
    const { error } = ValidationVenueTypes(req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    try {
        const venueType = await VenueTypes.findByPk(req.params.id);
        if (!venueType) return res.status(404).send({ message: "VenueType not found" });

        await venueType.update(req.body);
        res.status(200).send({
            message: "VenueType successfully updated",
            data: venueType
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteVenueType = async (req, res) => {
    try {
        const venueType = await VenueTypes.findByPk(req.params.id);
        if (!venueType) return res.status(404).send({ message: "VenueType not found" });

        await venueType.destroy();
        res.status(200).send({
            message: "VenueType successfully deleted",
            data: venueType
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};