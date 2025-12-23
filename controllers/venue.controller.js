const { Venue, Region, District } = require('../models');
const { ValidationVenue } = require('../validations/venue.validation');

exports.createVenue = async (req, res) => {
    const { error } = (req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    try {
        const venue = await Venue.create(req.body);
        res.status(201).send({ message: "Venue successfully created", data: venue });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

exports.getVenues = async (req, res) => {
    try {
        const venues = await Venue.findAll();
        res.status(200).send({ message: "Venues fetched successfully", data: venues });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

exports.getVenueById = async (req, res) => {
    try {
const venue = await Venue.findByPk(req.params.id, {
  include: [
    {
      model: Region,
      as: "region"
    },
    {
      model: District,
      as: "district"
    }
  ]
});

        
        if (!venue) return res.status(404).send({ message: "Venue not found" });
        res.status(200).send({ message: "Venue fetched successfully", data: venue });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

exports.updateVenue = async (req, res) => {
    const { error } = ValidationVenue(req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    try {
        const venue = await Venue.findByPk(req.params.id);
        if (!venue) return res.status(404).send({ message: "Venue not found" });

        await venue.update(req.body);
        res.status(200).send({ message: "Venue successfully updated", data: venue });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};

exports.deleteVenue = async (req, res) => {
    try {
        const venue = await Venue.findByPk(req.params.id);
        if (!venue) return res.status(404).send({ message: "Venue not found" });

        await venue.destroy();
        res.status(200).send({ message: "Venue successfully deleted", data: venue });
    } catch (err) {
        res.status(500).send({ message: err.message });
    }
};
