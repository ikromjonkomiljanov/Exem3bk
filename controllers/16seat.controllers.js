const { Seat, Ticket,Venue, SeatType } = require("../models");
const {
  validateSeat,
  updateSeat,
} = require("../validations/16seat.validation");
const { Op } = require("sequelize");

exports.createSeat = async (req, res) => {
  const { error } = validateSeat(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const seats = await Seat.create(req.body);
    res.status(201).json(seats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSeats = async (req, res) => {
  try {
    const Seats = await Seat.findAll();
    res.status(200).json(Seats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSeatById = async (req, res) => {
  try {
    const seat = await Seat.findByPk(req.params.id, {
      include: [
        {
          model: Ticket,
          as: "Ticket",
        },
        {
          model: Venue,
          as: "Venue",
        },
        {
          model: SeatType,
          as: "SeatType",
        },
      ],
    });
    if (!seat) return res.status(404).send(" Seat not found");
    res.status(200).json(seat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateSeat = async (req, res) => {
  const { error } = updateSeat(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const seat = await Seat.findByPk(req.params.id);
    if (!seat) return res.status(404).send(" Seat not found");

    await seat.update(req.body);
    res.status(200).json(seat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteSeat = async (req, res) => {
  try {
    const seat = await Seat.findByPk(req.params.id);
    if (!seat) return res.status(404).send(" Seat not found");

    const SeatData = Seat.toJSON();
    await Seat.destroy();
    res.status(204).json(SeatData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchSeats = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const Seats = await Seat.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(Seats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
