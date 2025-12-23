const { Customer, Lang } = require('../models');
const bcrypt = require('bcrypt');

exports.createCustomer = async (req, res) => {
    try {
        const {
            first_name, last_name, phone, email,
            password, birth_date, gender, lang_id
        } = req.body;

        if (!first_name || !last_name || !phone || !email || !password) {
            return res.status(400).send({ message: "Required fields missing" });
        }

        const hashed_password = await bcrypt.hash(password, 10);
        const hashed_refresh_token = await bcrypt.hash(password, 10);


        const customer = await Customer.create({
            first_name,
            last_name,
            phone,
            email,
            hashed_password,
            birth_date,
            gender,
            lang_id,
            hashed_refresh_token
        });

        res.status(201).send({
            message: "Customer successfully created",
            data: customer
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCustomers = async (req, res) => {
    try {
        const customers = await Customer.findAll();
        res.status(200).send({
            message: "Customers fetched successfully",
            data: customers
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getCustomerById = async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id, {
            include: [
                {
                    model: Lang,
                    as: "langs",
                },

            ]
        }); if (!customer) return res.status(404).send({ message: "Customer not found" });

        res.status(200).send({
            message: "Customer fetched successfully",
            data: customer
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id);
        if (!customer) return res.status(404).send({ message: "Customer not found" });

        const { first_name, last_name, phone, email, password, birth_date, gender, lang_id } = req.body;

        if (password) {
            req.body.hashed_password = await bcrypt.hash(password, 10);
            delete req.body.password;
        }

        await customer.update(req.body);

        res.status(200).send({
            message: "Customer successfully updated",
            data: customer
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteCustomer = async (req, res) => {
    try {
        const customer = await Customer.findByPk(req.params.id);
        if (!customer) return res.status(404).send({ message: "Customer not found" });

        await customer.destroy();
        res.status(200).send({
            message: "Customer successfully deleted",
            data: customer
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
