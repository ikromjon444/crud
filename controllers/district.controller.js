const { District } = require('../models');

exports.createDistrict = async (req, res) => {
    try {
        const { name, region_id } = req.body;
        if (!name || !region_id) {
            return res.status(400).send({ message: "name and region_id are required" });
        }

        const district = await District.create({ name, region_id });

        res.status(201).send({
            message: "District successfully created",
            data: district
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getDistricts = async (req, res) => {
    try {
        const districts = await District.findAll();
        res.status(200).send({
            message: "Districts fetched successfully",
            data: districts
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getDistrictById = async (req, res) => {
    try {
        const district = await District.findByPk(req.params.id);
        if (!district) return res.status(404).send({ message: "District not found" });

        res.status(200).send({
            message: "District fetched successfully",
            data: district
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateDistrict = async (req, res) => {
    try {
        const district = await District.findByPk(req.params.id);
        if (!district) return res.status(404).send({ message: "District not found" });

        await district.update(req.body);

        res.status(200).send({
            message: "District successfully updated",
            data: district
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteDistrict = async (req, res) => {
    try {
        const district = await District.findByPk(req.params.id);
        if (!district) return res.status(404).send({ message: "District not found" });

        await district.destroy();

        res.status(200).send({
            message: "District successfully deleted",
            data: district
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
    