const { TicketStatus, Ticket } = require("../models");
const {
  validateTicketStatus,
  updateTicketStatus,
} = require("../validations/11ticketStatus.validation");
const { Op } = require("sequelize");

exports.createTicketStatus = async (req, res) => {
  const { error } = validateTicketStatus(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const ticketStatus = await TicketStatus.create(req.body);
    res.status(201).json(ticketStatus);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTicketStatuss = async (req, res) => {
  try {
    const status = await TicketStatus.findAll();
    res.status(200).json(status);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTicketStatusById = async (req, res) => {
  try {
    const tickets = await TicketStatus.findByPk(req.params.id, {
      include: [
        {
          model: Ticket,
          as: "Ticket",
        },
      ],
    });
    if (!tickets) return res.status(404).send("tikectStatus tickets not found");
    res.status(200).json(tickets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTicketStatus = async (req, res) => {
  const { error } = updateTicketStatus(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const tickets = await TicketStatus.findByPk(req.params.id);
    if (!tickets) return res.status(404).send("tikectStatus tickets not found");

    await tickets.update(req.body);
    res.status(200).json(tickets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTicketStatus = async (req, res) => {
  try {
    const tickets = await TicketStatus.findByPk(req.params.id);
    if (!tickets) return res.status(404).send("tikectStatus tickets not found");

    const ticketsData = tickets.toJSON();
    await tickets.destroy();
    res.status(204).json(ticketsData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchTicketStatuss = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const status = await TicketStatus.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(status);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
