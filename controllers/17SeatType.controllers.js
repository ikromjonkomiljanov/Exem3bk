const { SeatType, Seat } = require("../models");
const {
  validateSeatType,
  updateSeatTypeV,
} = require("../validations/17seatType.validation");
const { Op } = require("sequelize");

exports.createSeatType = async (req, res) => {
  const { error } = validateSeatType(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const seatType = await SeatType.create(req.body);
    res.status(201).json(seatType);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSeatTypes = async (req, res) => {
  try {
    const SeatTypes = await SeatType.findAll();
    res.status(200).json(SeatTypes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getSeatTypeById = async (req, res) => {
  try {
    const seatType = await SeatType.findByPk(req.params.id, {
      include: [
        {
          model: Seat,
          as: "Seat",
        },
      ],
    });
    if (!seatType) return res.status(404).send("SeatType not found");
    res.status(200).json(seatType);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateSeatType = async (req, res) => {
  const { error } = updateSeatTypeV(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const SeatType = await SeatType.findByPk(req.params.id);
    if (!SeatType) return res.status(404).send(" SeatType not found");

    await SeatType.update(req.body);
    res.status(200).json(SeatType);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteSeatType = async (req, res) => {
  try {
    const SeatType = await SeatType.findByPk(req.params.id);
    if (!SeatType) return res.status(404).send(" SeatType not found");

    const SeatTypeData = SeatType.toJSON();
    await SeatType.destroy();
    res.status(204).json(SeatTypeData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchSeatTypes = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const SeatTypes = await SeatType.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(SeatTypes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
