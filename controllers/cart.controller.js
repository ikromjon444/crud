const { Cart, Customer, TicketStatus, Lang } = require('../models');

exports.createCart = async (req, res) => {
    try {
        const { customer_id, status_id, finishedAt } = req.body;
        if (!customer_id || !status_id) return res.status(400).send({ message: "customer_id and status_id are required" });

        const cart = await Cart.create({ customer_id, status_id, finishedAt });
        res.status(201).send({
            message: "Cart successfully created",
            data: cart
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCarts = async (req, res) => {
    try {
        const carts = await Cart.findAll();
        res.status(200).send({
            message: "Carts fetched successfully",
            data: carts
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCartById = async (req, res) => {
    try {
        const cart = await Cart.findByPk(req.params.id, {
            include: [
                {
                    model: Customer,
                    as: "customer",
                    include: [
                        {
                            model: Lang,
                            as: "langs"
                        }
                    ]
                },
                {
                    model: TicketStatus,
                    as: "ticket_statuses"
                }
            ]
        });
        if (!cart) return res.status(404).send({ message: "Cart not found" });

        res.status(200).send({
            message: "Cart fetched successfully",
            data: cart
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateCart = async (req, res) => {
    try {
        const cart = await Cart.findByPk(req.params.id);
        if (!cart) return res.status(404).send({ message: "Cart not found" });

        await cart.update(req.body);
        res.status(200).send({
            message: "Cart successfully updated",
            data: cart
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteCart = async (req, res) => {
    try {
        const cart = await Cart.findByPk(req.params.id);
        if (!cart) return res.status(404).send({ message: "Cart not found" });

        await cart.destroy();
        res.status(200).send({
            message: "Cart successfully deleted",
            data: cart
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
