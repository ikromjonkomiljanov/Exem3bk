const { EventType, Event } = require("../models");
const {
  validateEventType,
  updateEventTypeValidate
} = require("../validations/13eventType.validation");
const { Op } = require("sequelize");

exports.createEventType = async (req, res) => {
  const { error } = validateEventType(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const eventType = await EventType.create(req.body);
    res.status(201).json(eventType);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEventTypes = async (req, res) => {
  try {
    const eventType = await EventType.findAll();
    res.status(200).json(eventType);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEventTypeById = async (req, res) => {
  try {
    const eventTypes = await EventType.findByPk(req.params.id, {
      include: [
        {
          model: Event,
          as: "Event",
        },
      ],
    });
    if (!eventTypes) return res.status(404).send("eventType eventTypes not found");
    res.status(200).json(eventTypes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateEventType = async (req, res) => {
  const { error } = updateEventTypeValidate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const eventTypes = await EventType.findByPk(req.params.id);
    if (!eventTypes) return res.status(404).send("eventType eventTypes not found");

    await eventTypes.update(req.body);
    res.status(200).json(eventTypes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteEventType = async (req, res) => {
  try {
    const eventTypes = await EventType.findByPk(req.params.id);
    if (!eventTypes) return res.status(404).send("eventType eventTypes not found");

    const eventTypesData = eventTypes.toJSON();
    await eventTypes.destroy();
    res.status(204).json(eventTypesData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchEventTypes = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const status = await EventType.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(status);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
