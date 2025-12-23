const { Booking, Cart, PaymentMethod, DeliveryMethod, TicketStatus, Customer, Lang } = require('../models');

exports.createBooking = async (req, res) => {
    try {
        const { cart_id, finished, payment_method_id, delivery_method_id, discount_coupon_id, status_id } = req.body;

        if (!cart_id || !payment_method_id || !delivery_method_id || !status_id) {
            return res.status(400).send({ message: "Required fields missing" });
        }

        const booking = await Booking.create({
            cart_id,
            finished: finished ?? false,
            payment_method_id,
            delivery_method_id,
            discount_coupon_id,
            status_id
        });

        res.status(201).send({
            message: "Booking successfully created",
            data: booking
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getBookings = async (req, res) => {
    try {
        const bookings = await Booking.findAll();
        res.status(200).send({
            message: "Bookings fetched successfully",
            data: bookings
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id, {
            include: [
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
                },

                {
                    model: PaymentMethod,
                    as: "payment_method"
                },
                {
                    model: DeliveryMethod,
                    as: "delivery_method"
                },
                {
                    model: TicketStatus,
                    as: "status"
                }
            ]
        });
        if (!booking) return res.status(404).send({ message: "Booking not found" });

        res.status(200).send({
            message: "Booking fetched successfully",
            data: booking
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateBooking = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id);
        if (!booking) return res.status(404).send({ message: "Booking not found" });

        await booking.update(req.body);

        res.status(200).send({
            message: "Booking successfully updated",
            data: booking
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findByPk(req.params.id);
        if (!booking) return res.status(404).send({ message: "Booking not found" });

        await booking.destroy();

        res.status(200).send({
            message: "Booking successfully deleted",
            data: booking
        });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};
