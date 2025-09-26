const { PaymentMethod, DeliveryMethod, Cart, Booking } = require("../models");
const {
  validateBooking,
  updateBooking,
} = require("../validations/3booking.validation");
const { Op } = require("sequelize");

exports.createBooking = async (req, res) => {
  const { error } = validateBooking(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBookings = async (req, res) => {
  try {
    const books = await Booking.findAll();
    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const book = await Booking.findByPk(req.params.id, {
      include: [
        {
          model: PaymentMethod,
          as: "paymentMethod",
        },
        {
          model: Cart,
          as: "Cart",
        },
        {
          model: DeliveryMethod,
          as: "deliveryMethod",
        },
      ],
    });
    if (!book) return res.status(404).send("Book not found");
    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateBooking = async (req, res) => {
  const { error } = updateDelivery(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const book = await Booking.findByPk(req.params.id);
    if (!book) return res.status(404).send("Book not found");

    await book.update(req.body);
    res.status(200).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteBooking = async (req, res) => {
  try {
    const book = await Booking.findByPk(req.params.id);
    if (!book) return res.status(404).send("Book not found");

    const bookData = book.toJSON();
    await book.destroy();
    res.status(204).json(bookData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchBookings = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const books = await Booking.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
