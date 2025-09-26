const { Cart, Booking, Customer,CartItem } = require("../models");
const {
  validateCart,
  updateCartValidate,
} = require("../validations/4cart.validation");
const { Op } = require("sequelize");

exports.createCart = async (req, res) => {
  const { error } = validateCart(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const cart = await Cart.create(req.body);
    res.status(201).json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCarts = async (req, res) => {
  try {
    const carts = await Cart.findAll();
    res.status(200).json(carts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCartById = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id, {
      include: [
        {
          model: Booking,
          as: "booking",
        },
        {
          model: Customer,
          as: "Customer",
        },
        {
          model: CartItem,
          as: "cartItem"
        }
      ],
    });
    if (!cart) return res.status(404).send("cart not found");
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCart = async (req, res) => {
  const { error } = updateCartValidate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const cart = await Cart.findByPk(req.params.id);
    if (!cart) return res.status(404).send("cart not found");

    await cart.update(req.body);
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCart = async (req, res) => {
  try {
    const cart = await Cart.findByPk(req.params.id);
    if (!cart) return res.status(404).send("cart not found");

    const cartData = cart.toJSON();
    await cart.destroy();
    res.status(204).json(cartData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchCarts = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const carts = await Cart.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(carts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
