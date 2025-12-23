const { DeliveryMethod } = require('../models');

exports.createDeliveryMethod = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).send({ message: "name is required" });

        const method = await DeliveryMethod.create({ name });
        res.status(201).send({
            message: "DeliveryMethod successfully created",
            data: method
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getDeliveryMethods = async (req, res) => {
    try {
        const methods = await DeliveryMethod.findAll();
        res.status(200).send({
            message: "DeliveryMethods fetched successfully",
            data: methods
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getDeliveryMethodById = async (req, res) => {
    try {
        const method = await DeliveryMethod.findByPk(req.params.id);
        if (!method) return res.status(404).send({ message: "DeliveryMethod not found" });

        res.status(200).send({
            message: "DeliveryMethod fetched successfully",
            data: method
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateDeliveryMethod = async (req, res) => {
    try {
        const method = await DeliveryMethod.findByPk(req.params.id);
        if (!method) return res.status(404).send({ message: "DeliveryMethod not found" });

        await method.update(req.body);
        res.status(200).send({
            message: "DeliveryMethod successfully updated",
            data: method
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteDeliveryMethod = async (req, res) => {
    try {
        const method = await DeliveryMethod.findByPk(req.params.id);
        if (!method) return res.status(404).send({ message: "DeliveryMethod not found" });

        await method.destroy();
        res.status(200).send({
            message: "DeliveryMethod successfully deleted",
            data: method
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
