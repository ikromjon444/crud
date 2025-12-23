const { CustomerCard, Customer, Lang } = require('../models');

exports.createCustomerCard = async (req, res) => {
    try {
        const { customer_id, name, phone, number, year, month, is_active, is_main } = req.body;

        if (!customer_id || !name || !number || !year || !month) {
            return res.status(400).send({ message: "Required fields missing" });
        }

        const card = await CustomerCard.create({
            customer_id, name, phone, number, year, month, is_active, is_main
        });

        res.status(201).send({
            message: "CustomerCard successfully created",
            data: card
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCustomerCards = async (req, res) => {
    try {
        const cards = await CustomerCard.findAll();
        res.status(200).send({
            message: "CustomerCards fetched successfully",
            data: cards
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCustomerCardById = async (req, res) => {
    try {
        const card = await CustomerCard.findByPk(req.params.id, {
            include: [
                {
                    model: Customer,
                    as: "customers",
                    include: [
                        {
                            model: Lang,
                            as: "langs",
                        }
                    ]
                }
            ]   
        });
        if (!card) return res.status(404).send({ message: "CustomerCard not found" });

        res.status(200).send({
            message: "CustomerCard fetched successfully",
            data: card
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateCustomerCard = async (req, res) => {
    try {
        const card = await CustomerCard.findByPk(req.params.id);
        if (!card) return res.status(404).send({ message: "CustomerCard not found" });

        await card.update(req.body);

        res.status(200).send({
            message: "CustomerCard successfully updated",
            data: card
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteCustomerCard = async (req, res) => {
    try {
        const card = await CustomerCard.findByPk(req.params.id);
        if (!card) return res.status(404).send({ message: "CustomerCard not found" });

        await card.destroy();

        res.status(200).send({
            message: "CustomerCard successfully deleted",
            data: card
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
