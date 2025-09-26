const { Ticket, TicketStatus, Event,CartItem,Seat } = require("../models");
const {
  validateTicket,
  updateTicket,
} = require("../validations/10ticket.validation");
const { Op } = require("sequelize");

exports.createTicket = async (req, res) => {
  const { error } = validateTicket(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const ticket = await Ticket.create(req.body);
    res.status(201).json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTickets = async (req, res) => {
  try {
    const tick = await Ticket.findAll();
    res.status(200).json(tick);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id, {
      include: [
        {
          model: TicketStatus,
          as: "TicketStatus",
        },
        {
          model: Event,
          as: "Event"
        },
        {
          model: CartItem,
          as: "CartItem"
        },
        {
          model: Seat,
          as: "Seat"
        },
      ],
    });
    if (!ticket) return res.status(404).send("ticket not found");
    res.status(200).json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTicket = async (req, res) => {
  const { error } = updateTicket(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) return res.status(404).send("ticket not found");

    await ticket.update(req.body);
    res.status(200).json(ticket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTicket = async (req, res) => {
  try {
    const ticket = await Ticket.findByPk(req.params.id);
    if (!ticket) return res.status(404).send(" ticket not found");

    const ticketData = ticket.toJSON();
    await ticket.destroy();
    res.status(204).json(ticketData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchTickets = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const tick = await Ticket.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(tick);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
