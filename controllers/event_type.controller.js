const { EventType } = require('../models');

exports.createEventType = async (req, res) => {
    try {
        const { name, parent_event_type_id } = req.body;
        if (!name) return res.status(400).send({ message: "name is required" });

        const eventType = await EventType.create({ name, parent_event_type_id: parent_event_type_id || null });
        res.status(201).send({
            message: "EventType successfully created",
            data: eventType
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getEventTypes = async (req, res) => {
    try {
        const eventTypes = await EventType.findAll();
        res.status(200).send({
            message: "EventTypes fetched successfully",
            data: eventTypes
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getEventTypeById = async (req, res) => {
    try {
        const eventType = await EventType.findByPk(req.params.id);
        if (!eventType) return res.status(404).send({ message: "EventType not found" });

        res.status(200).send({
            message: "EventType fetched successfully",
            data: eventType
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateEventType = async (req, res) => {
    try {
        const eventType = await EventType.findByPk(req.params.id);
        if (!eventType) return res.status(404).send({ message: "EventType not found" });

        await eventType.update(req.body);
        res.status(200).send({
            message: "EventType successfully updated",
            data: eventType
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteEventType = async (req, res) => {
    try {
        const eventType = await EventType.findByPk(req.params.id);
        if (!eventType) return res.status(404).send({ message: "EventType not found" });

        await eventType.destroy();
        res.status(200).send({
            message: "EventType successfully deleted",
            data: eventType
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
