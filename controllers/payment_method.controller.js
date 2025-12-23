const { PaymentMethod } = require('../models');

exports.createPaymentMethod = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).send({ message: "name is required" });

        const method = await PaymentMethod.create({ name });
        res.status(201).send({
            message: "PaymentMethod successfully created",
            data: method
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getPaymentMethods = async (req, res) => {
    try {
        const methods = await PaymentMethod.findAll();
        res.status(200).send({
            message: "PaymentMethods fetched successfully",
            data: methods
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getPaymentMethodById = async (req, res) => {
    try {
        const method = await PaymentMethod.findByPk(req.params.id);
        if (!method) return res.status(404).send({ message: "PaymentMethod not found" });

        res.status(200).send({
            message: "PaymentMethod fetched successfully",
            data: method
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updatePaymentMethod = async (req, res) => {
    try {
        const method = await PaymentMethod.findByPk(req.params.id);
        if (!method) return res.status(404).send({ message: "PaymentMethod not found" });

        await method.update(req.body);
        res.status(200).send({
            message: "PaymentMethod successfully updated",
            data: method
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deletePaymentMethod = async (req, res) => {
    try {
        const method = await PaymentMethod.findByPk(req.params.id);
        if (!method) return res.status(404).send({ message: "PaymentMethod not found" });

        await method.destroy();
        res.status(200).send({
            message: "PaymentMethod successfully deleted",
            data: method
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
