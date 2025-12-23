const { CustomerAddress, Customer, Lang, Region, District } = require('../models');

exports.createCustomerAddress = async (req, res) => {
    try {
        const { customer_id, name, region_id, district_id, street, house, flat, location, post_index, info } = req.body;

        if (!customer_id || !name) {
            return res.status(400).send({ message: "customer_id and name are required" });
        }

        const address = await CustomerAddress.create({
            customer_id, name, region_id, district_id, street, house, flat, location, post_index, info
        });

        res.status(201).send({
            message: "CustomerAddress successfully created",
            data: address
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCustomerAddresses = async (req, res) => {
    try {
        const addresses = await CustomerAddress.findAll();
        res.status(200).send({
            message: "CustomerAddresses fetched successfully",
            data: addresses
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCustomerAddressById = async (req, res) => {
    try {
        const address = await CustomerAddress.findByPk(req.params.id, {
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
                    model: Region,
                    as: "region"
                },
                {
                    model: District,
                    as: "district"
                }
            ]
        });
        if (!address) return res.status(404).send({ message: "CustomerAddress not found" });

        res.status(200).send({
            message: "CustomerAddress fetched successfully",
            data: address
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateCustomerAddress = async (req, res) => {
    try {
        const address = await CustomerAddress.findByPk(req.params.id);
        if (!address) return res.status(404).send({ message: "CustomerAddress not found" });

        await address.update(req.body);

        res.status(200).send({
            message: "CustomerAddress successfully updated",
            data: address
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteCustomerAddress = async (req, res) => {
    try {
        const address = await CustomerAddress.findByPk(req.params.id);
        if (!address) return res.status(404).send({ message: "CustomerAddress not found" });

        await address.destroy();

        res.status(200).send({
            message: "CustomerAddress successfully deleted",
            data: address
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
