const { SeatType } = require('../models');

exports.createSeatType = async (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).send({ message: "Name is required" });

    try {
        const seatType = await SeatType.create({ name });
        res.status(201).send({ 
            message: "SeatType successfully created", 
            data: seatType
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getSeatTypes = async (req, res) => {
    try {
        const seatTypes = await SeatType.findAll();
        res.status(200).send({ 
            message: "SeatTypes fetched successfully", 
            data: seatTypes 
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getSeatTypeById = async (req, res) => {
    try {
        const seatType = await SeatType.findByPk(req.params.id);
        if (!seatType) return res.status(404).send({ message: "SeatType not found" });

        res.status(200).send({ 
            message: "SeatType fetched successfully", 
            data: seatType
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateSeatType = async (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).send({ message: "Name is required" });

    try {
        const seatType = await SeatType.findByPk(req.params.id);
        if (!seatType) return res.status(404).send({ message: "SeatType not found" });

        await seatType.update({ name });
        res.status(200).send({ 
            message: "SeatType successfully updated", 
            data: seatType
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteSeatType = async (req, res) => {
    try {
        const seatType = await SeatType.findByPk(req.params.id);
        if (!seatType) return res.status(404).send({ message: "SeatType not found" });

        await seatType.destroy();
        res.status(200).send({ 
            message: "SeatType successfully deleted", 
            data: seatType 
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
