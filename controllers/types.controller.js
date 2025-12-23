const { Types } = require('../models');
const { ValidationTypes } = require('../validations/types.validation');

exports.createType = async (req, res) => {
    const { error } = ValidationTypes(req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    try {
        const type = await Types.create(req.body);
        res.status(201).send({ 
            message: "Type successfully created", 
            data: type 
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getTypes = async (req, res) => {
    try {
        const types = await Types.findAll();
        res.status(200).send({ 
            message: "Types fetched successfully", 
            data: types 
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getTypeById = async (req, res) => {
    try {
        const type = await Types.findByPk(req.params.id);
        if (!type) return res.status(404).send({ message: "Type not found" });

        res.status(200).send({ 
            message: "Type fetched successfully", 
            data: type 
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateType = async (req, res) => {
    const { error } = ValidationTypes(req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    try {
        const type = await Types.findByPk(req.params.id);
        if (!type) return res.status(404).send({ message: "Type not found" });

        await type.update(req.body);
        res.status(200).send({ 
            message: "Type successfully updated", 
            data: type 
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteType = async (req, res) => {
    try {
        const type = await Types.findByPk(req.params.id);
        if (!type) return res.status(404).send({ message: "Type not found" });

        await type.destroy();
        res.status(200).send({ 
            message: "Type successfully deleted", 
            data: type 
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};