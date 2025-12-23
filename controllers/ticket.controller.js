const { Ticket, Event, TicketStatus, Seat, Venue, District } = require('../models');
// const { ValidationTicket } = require('../validations/types.validation');

exports.createTicket = async (req, res) => {
    const { error } = (req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    try {
        const ticket = await Ticket.create(req.body);
        res.status(201).send({ 
            message: "Ticket successfully created", 
            data: ticket
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getTicket = async (req, res) => {
    try {
        const tickets = await Ticket.findAll();
        res.status(200).send({ 
            message: "Tickets fetched successfully", 
            data: tickets 
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getTicketById = async (req, res) => {
    try {
        const ticket = await Ticket.findByPk(req.params.id, {
            include: [
                {
                    model: Event,
                    as: "events"
                },
                {
                    model: TicketStatus,
                    as: "ticket_statuses"
                },
                {
                    model: Seat,
                    as: "seats",
                    include: [
                        {
                            model: Venue,
                            as: "venues",
                            include: [
                                {
                                    model: District,
                                    as: "district"
                                }
                            ]
                        }
                    ]
                }
            ]
        });
        if (!ticket) return res.status(404).send({ message: "Ticket not found" });

        res.status(200).send({ 
            message: "Ticket fetched successfully", 
            data: ticket
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateTicket = async (req, res) => {
    const { error } = (req.body);
    if (error) return res.status(400).send({ message: error.details[0].message });

    try {
        const ticket = await Ticket.findByPk(req.params.id);
        if (!ticket) return res.status(404).send({ message: "Ticket not found" });

        await ticket.update(req.body);
        res.status(200).send({ 
            message: "Ticket successfully updated", 
            data: ticket
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteTicket = async (req, res) => {
    try {
        const ticket = await Ticket.findByPk(req.params.id);
        if (!ticket) return res.status(404).send({ message: "Ticket not found" });

        await ticket.destroy();
        res.status(200).send({ 
            message: "Ticket successfully deleted", 
            data: ticket 
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};