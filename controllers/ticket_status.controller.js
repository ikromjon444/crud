const { TicketStatus } = require('../models');

exports.createTicketStatus = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) return res.status(400).send({ message: "name is required" });

        const status = await TicketStatus.create({ name });
        res.status(201).send({
            message: "TicketStatus successfully created",
            data: status
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getTicketStatuses = async (req, res) => {
    try {
        const statuses = await TicketStatus.findAll();
        res.status(200).send({
            message: "TicketStatuses fetched successfully",
            data: statuses
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getTicketStatusById = async (req, res) => {
    try {
        const status = await TicketStatus.findByPk(req.params.id);
        if (!status) return res.status(404).send({ message: "TicketStatus not found" });

        res.status(200).send({
            message: "TicketStatus fetched successfully",
            data: status
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateTicketStatus = async (req, res) => {
    try {
        const status = await TicketStatus.findByPk(req.params.id);
        if (!status) return res.status(404).send({ message: "TicketStatus not found" });

        await status.update(req.body);
        res.status(200).send({
            message: "TicketStatus successfully updated",
            data: status
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteTicketStatus = async (req, res) => {
    try {
        const status = await TicketStatus.findByPk(req.params.id);
        if (!status) return res.status(404).send({ message: "TicketStatus not found" });

        await status.destroy();
        res.status(200).send({
            message: "TicketStatus successfully deleted",
            data: status
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
