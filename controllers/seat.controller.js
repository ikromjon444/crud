const { Seat, Venue, District, Region, SeatType } = require('../models');
// const { ValidationSeat } = require('../validations/types.validation');

exports.createSeat = async (req, res) => {
    const { error } = (req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    try {
        const seat = await Seat.create(req.body);
        res.status(201).send({ 
            message: "Seat successfully created", 
            data: seat
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getSeats = async (req, res) => {
    try {
        const seats = await Seat.findAll();
        res.status(200).send({ 
            message: "Seats fetched successfully", 
            data: seats 
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getSeatById = async (req, res) => {
    try {
      const seat = await Seat.findByPk(req.params.id, {
  include: [
    {
      model: Venue,
      as: "venues",  
      include: [
        { model: Region, as: "region" },
        { model: District, as: "district" }
      ]
    },
     {
      model: SeatType,
      as: "seat_types"
    }
  ]
});
        if (!seat) return res.status(404).send({ message: "Seat not found" });

        res.status(200).send({ 
            message: "Seat fetched successfully", 
            data: seat
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateSeat = async (req, res) => {
    const { error } = (req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    try {
        const seat = await Seat.findByPk(req.params.id);
        if (!seat) return res.status(404).send({ message: "Seat not found" });

        await seat.update(req.body);
        res.status(200).send({ 
            message: "Seat successfully updated", 
            data: seat
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteSeat = async (req, res) => {
    try {
        const seat = await Seat.findByPk(req.params.id);
        if (!seat) return res.status(404).send({ message: "Seat not found" });

        await seat.destroy();
        res.status(200).send({ 
            message: "Seat successfully deleted", 
            data: seat 
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
