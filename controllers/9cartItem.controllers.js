const { CartItem,Cart,Ticket } = require("../models");
const {
  validateCartItem,
  updateCartItemV,
} = require("../validations/9cartItem.validation");
const { Op } = require("sequelize");

exports.createCartItem = async (req, res) => {
  const { error } = validateCartItem(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const cartItem = await CartItem.create(req.body);
    res.status(201).json(cartItem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCartItems = async (req, res) => {
  try {
    const items = await CartItem.findAll();
    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCartItemById = async (req, res) => {
  try {
    const item = await CartItem.findByPk(req.params.id, {
      include: [
        {
          model: Cart,
          as: "Cart",
        },
        {
          model: Ticket,
          as: "Ticket",
        },
      ],
    });
    if (!item) return res.status(404).send("CartItem not found");
    res.status(200).json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCartItem = async (req, res) => {
  const { error } = updateCartItemV(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const item = await CartItem.findByPk(req.params.id);
    if (!item) return res.status(404).send("Payment item not found");

    await item.update(req.body);
    res.status(200).json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCartItem = async (req, res) => {
  try {
    const item = await CartItem.findByPk(req.params.id);
    if (!item) return res.status(404).send("Payment item not found");

    const itemData = item.toJSON();
    await item.destroy();
    res.status(204).json(itemData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchCartItems = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const items = await CartItem.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
