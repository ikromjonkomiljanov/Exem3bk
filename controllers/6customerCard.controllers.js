const { Customer, CustomerCard } = require("../models");
const {
  validateCustomerCard,
  updateCustomerCardV,
} = require("../validations/6customerCard.validation");
const { Op } = require("sequelize");

exports.createCustomerCard = async (req, res) => {
  const { error } = validateCustomerCard(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const customerCard = await CustomerCard.create(req.body);
    res.status(201).json(customerCard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCustomerCards = async (req, res) => {
  try {
    const customerCards = await CustomerCard.findAll();
    res.status(200).json(customerCards);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCustomerCardById = async (req, res) => {
  try {
    const customerCard = await CustomerCard.findByPk(req.params.id, {
      include: [
        {
          model: Customer,
          as: "Customer",
        },
      ],
    });
    if (!customerCard) return res.status(404).send("CustomerCard not found");
    res.status(200).json(customerCard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCustomerCard = async (req, res) => {
  const { error } = updateCustomerCardV(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const customerCard = await CustomerCard.findByPk(req.params.id);
    if (!customerCard) return res.status(404).send("CustomerCard not found");

    await customerCard.update(req.body);
    res.status(200).json(customerCard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCustomerCard = async (req, res) => {
  try {
    const customerCard = await CustomerCard.findByPk(req.params.id);
    if (!customerCard) return res.status(404).send("CustomerCard not found");

    const customerCardData = CustomerCard.toJSON();
    await customerCard.destroy();
    res.status(204).json(customerCardData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchCustomerCards = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const customerCards = await CustomerCard.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(customerCards);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
