const { VenuePhoto, Venue, Region, District } = require('../models');

exports.createVenuePhoto = async (req, res) => {
    try {
        const { venueId, url } = req.body;
        if (!venueId || !url) return res.status(400).send({ message: "venueId and url are required" });

        const photo = await VenuePhoto.create({ venueId, url });
        res.status(201).send({
            message: "VenuePhoto successfully created",
            data: photo
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getVenuePhotos = async (req, res) => {
    try {
        const photos = await VenuePhoto.findAll();
        res.status(200).send({
            message: "VenuePhotos fetched successfully",
            data: photos
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getVenuePhotoById = async (req, res) => {
    try {
const photo = await VenuePhoto.findByPk(req.params.id, {
  include: [
    {
      model: Venue,
      as: "venues",  
      include: [
        { model: Region, as: "region" },
        { model: District, as: "district" }
      ]
    }
  ]
});


        if (!photo) return res.status(404).send({ message: "VenuePhoto not found" });

        res.status(200).send({
            message: "VenuePhoto fetched successfully",
            data: photo
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateVenuePhoto = async (req, res) => {
    try {
        const photo = await VenuePhoto.findByPk(req.params.id);
        if (!photo) return res.status(404).send({ message: "VenuePhoto not found" });

        await photo.update(req.body);
        res.status(200).send({
            message: "VenuePhoto successfully updated",
            data: photo
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteVenuePhoto = async (req, res) => {
    try {
        const photo = await VenuePhoto.findByPk(req.params.id);
        if (!photo) return res.status(404).send({ message: "VenuePhoto not found" });

        await photo.destroy();
        res.status(200).send({
            message: "VenuePhoto successfully deleted",
            data: photo
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
