const { Region } = require('../models');

exports.createRegion = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).send({ message: "name is required" });

        const region = await Region.create({ name });

        res.status(201).send({
            message: "Region successfully created",
            data: region
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getRegions = async (req, res) => {
    try {
        const regions = await Region.findAll();
        res.status(200).send({
            message: "Regions fetched successfully",
            data: regions
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getRegionById = async (req, res) => {
    try {
        const region = await Region.findByPk(req.params.id);
        if (!region) return res.status(404).send({ message: "Region not found" });

        res.status(200).send({
            message: "Region fetched successfully",
            data: region
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateRegion = async (req, res) => {
    try {
        const region = await Region.findByPk(req.params.id);
        if (!region) return res.status(404).send({ message: "Region not found" });

        await region.update(req.body);

        res.status(200).send({
            message: "Region successfully updated",
            data: region
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteRegion = async (req, res) => {
    try {
        const region = await Region.findByPk(req.params.id);
        if (!region) return res.status(404).send({ message: "Region not found" });

        await region.destroy();

        res.status(200).send({
            message: "Region successfully deleted",
            data: region
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
