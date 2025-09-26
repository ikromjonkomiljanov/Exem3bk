const { Event, Ticket, EventType, HumanCategory, Lang ,Venue} = require("../models");
const {
  validateEvent,
  updateEventValidate,
} = require("../validations/12event.validation");
const { Op } = require("sequelize");

exports.createEvent = async (req, res) => {
  const { error } = validateEvent(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const event = await Event.create(req.body);
    res.status(201).json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEvents = async (req, res) => {
  try {
    const event = await Event.findAll();
    res.status(200).json(event);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const events = await Event.findByPk(req.params.id, {
      include: [
        {
          model: Ticket,
          as: "Ticket",
        },
        {
          model: EventType,
          as: "EventType",
        },
        {
          model: HumanCategory,
          as: "HumanCategory",
        },
        {
          model: Lang,
          as: "Lang",
        },
        {
          model: Venue,
          as: "Venue",
        },
      ],
    });
    if (!events) return res.status(404).send("event events not found");
    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateEvent = async (req, res) => {
  const { error } = updateEventValidate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const events = await Event.findByPk(req.params.id);
    if (!events) return res.status(404).send("event events not found");

    await events.update(req.body);
    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteEvent = async (req, res) => {
  try {
    const events = await Event.findByPk(req.params.id);
    if (!events) return res.status(404).send("event events not found");

    const eventsData = events.toJSON();
    await events.destroy();
    res.status(204).json(eventsData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchEvents = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const status = await Event.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(status);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
