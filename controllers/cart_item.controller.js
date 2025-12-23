const { CartItem, Cart, Ticket, Customer, Lang } = require('../models');

exports.createCartItem = async (req, res) => {
    try {
        const { ticket_id, cart_id } = req.body;
        if (!ticket_id || !cart_id) return res.status(400).send({ message: "ticket_id and cart_id are required" });

        const item = await CartItem.create({ ticket_id, cart_id });
        res.status(201).send({
            message: "CartItem successfully created",
            data: item
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCartItems = async (req, res) => {
    try {
        const items = await CartItem.findAll();
        res.status(200).send({
            message: "CartItems fetched successfully",
            data: items
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCartItemById = async (req, res) => {
    try {
        const item = await CartItem.findByPk(req.params.id, {
            include: [
                {
                    model: Ticket,
                    as: "ticket"
                },
                {
                    model: Cart,
                    as: "cart",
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
                        }
                    ]

                }
            ]
        });
        if (!item) return res.status(404).send({ message: "CartItem not found" });

        res.status(200).send({
            message: "CartItem fetched successfully",
            data: item
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateCartItem = async (req, res) => {
    try {
        const item = await CartItem.findByPk(req.params.id);
        if (!item) return res.status(404).send({ message: "CartItem not found" });

        await item.update(req.body);
        res.status(200).send({
            message: "CartItem successfully updated",
            data: item
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteCartItem = async (req, res) => {
    try {
        const item = await CartItem.findByPk(req.params.id);
        if (!item) return res.status(404).send({ message: "CartItem not found" });

        await item.destroy();
        res.status(200).send({
            message: "CartItem successfully deleted",
            data: item
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
