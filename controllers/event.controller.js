const { Event, EventType, Lang, Venue, Region, District, HumanCategory } = require('../models');

exports.createEvent = async (req, res) => {
    try {
        const {
            name, photo, start_date, start_time, finish_date, finish_time,
            event_type_id, human_category_id, venue_id, lang_id, release_date
        } = req.body;

        if (!name || !start_date || !start_time || !finish_date || !finish_time ||
            !event_type_id || !human_category_id || !venue_id || !lang_id) {
            return res.status(400).send({ message: "Required fields missing" });
        }

        const event = await Event.create({
            name, photo, start_date, start_time, finish_date, finish_time,
            event_type_id, human_category_id, venue_id, lang_id, release_date
        });

        res.status(201).send({ message: "Event successfully created", data: event });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getEvents = async (req, res) => {
    try {
        const events = await Event.findAll();
        res.status(200).send({ message: "Events fetched successfully", data: events });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id, {
            include: [
                {
                    model: EventType,
                    as: "event_types",
                },
                {
                    model: Lang,
                    as: "langs"
                },
                {
                    model: Venue,
                    as: "venues",
                    include: [
                        { model: Region, as: "region" },
                        { model: District, as: "district" }
                    ]
                },
                {
                    model: HumanCategory,
                    as: "human_categories"
                }


            ]
        });
        if (!event) return res.status(404).send({ message: "Event not found" });

        res.status(200).send({ message: "Event fetched successfully", data: event });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.updateEvent = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) return res.status(404).send({ message: "Event not found" });

        await event.update(req.body);
        res.status(200).send({ message: "Event successfully updated", data: event });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

exports.deleteEvent = async (req, res) => {
    try {
        const event = await Event.findByPk(req.params.id);
        if (!event) return res.status(404).send({ message: "Event not found" });

        await event.destroy();
        res.status(200).send({ message: "Event successfully deleted", data: event });
    } catch (error) {
        res.status(500).send({ message: error.message });
    }
};

