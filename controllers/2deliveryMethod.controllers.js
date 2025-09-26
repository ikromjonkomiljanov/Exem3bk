const { DeliveryMethod, Booking } = require("../models");
const {
  validateDelivery,
  updateDelivery,
} = require("../validations/2deliveryMethod.validation");
const { Op } = require("sequelize");

exports.createDeliveryMethod = async (req, res) => {
  const { error } = validateDelivery(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const deliveryMethod = await DeliveryMethod.create(req.body);
    res.status(201).json(deliveryMethod);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDeliveryMethods = async (req, res) => {
  try {
    const methods = await DeliveryMethod.findAll();
    res.status(200).json(methods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDeliveryMethodById = async (req, res) => {
  try {
    const method = await DeliveryMethod.findByPk(req.params.id, {
      include: [
        {
          model: Booking,
          as: "Booking",
        },
      ],
    });
    if (!method) return res.status(404).send("Delivery method not found");
    res.status(200).json(method);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateDeliveryMethod = async (req, res) => {
  const { error } = updateDelivery(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const method = await DeliveryMethod.findByPk(req.params.id);
    if (!method) return res.status(404).send("Delivery method not found");

    await method.update(req.body);
    res.status(200).json(method);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteDeliveryMethod = async (req, res) => {
  try {
    const method = await DeliveryMethod.findByPk(req.params.id);
    if (!method) return res.status(404).send("Delivery method not found");

    const methodData = method.toJSON();
    await method.destroy();
    res.status(204).json(methodData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchDeliveryMethods = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const methods = await DeliveryMethod.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(methods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
