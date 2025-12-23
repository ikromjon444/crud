const { Admin } = require('../models');

exports.createAdmin = async (req, res) => {
    try {
        const { name, login, hashed_password, is_active, is_creator, hashed_refresh_token } = req.body;

        if (!name || !login || !hashed_password) {
            return res.status(400).send({ message: "Required fields missing" });
        }

        const admin = await Admin.create({
            name,
            login,
            hashed_password,
            is_active: is_active ?? true,
            is_creator: is_creator ?? false,
            hashed_refresh_token
        });

        res.status(201).send({
            message: "Admin successfully created",
            data: admin
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getAdmins = async (req, res) => {
    try {
        const admins = await Admin.findAll();
        res.status(200).send({
            message: "Admins fetched successfully",
            data: admins
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getAdminById = async (req, res) => {
    try {
        const admin = await Admin.findByPk(req.params.id);
        if (!admin) return res.status(404).send({ message: "Admin not found" });

        res.status(200).send({
            message: "Admin fetched successfully",
            data: admin
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateAdmin = async (req, res) => {
    try {
        const admin = await Admin.findByPk(req.params.id);
        if (!admin) return res.status(404).send({ message: "Admin not found" });

        await admin.update(req.body);

        res.status(200).send({
            message: "Admin successfully updated",
            data: admin
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteAdmin = async (req, res) => {
    try {
        const admin = await Admin.findByPk(req.params.id);
        if (!admin) return res.status(404).send({ message: "Admin not found" });

        await admin.destroy();

        res.status(200).send({
            message: "Admin successfully deleted",
            data: admin
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
