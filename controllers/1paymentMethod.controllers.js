const { PaymentMethod, Booking } = require("../models");
const {
  validatePaymentMethod,
  updatePaymentMethod,
} = require("../validations/1paymentMethod.validation");
const { Op } = require("sequelize");

exports.createPaymentMethod = async (req, res) => {
  const { error } = validatePaymentMethod(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const paymentMethod = await PaymentMethod.create(req.body);
    res.status(201).json(paymentMethod);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPaymentMethods = async (req, res) => {
  try {
    const methods = await PaymentMethod.findAll();
    res.status(200).json(methods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPaymentMethodById = async (req, res) => {
  try {
    const method = await PaymentMethod.findByPk(req.params.id, {
      include: [
        {
          model: Booking,
          as: "Booking",
        },
      ],
    });
    if (!method) return res.status(404).send("Payment method not found");
    res.status(200).json(method);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updatePaymentMethod = async (req, res) => {
  const { error } = updatePaymentMethod(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const method = await PaymentMethod.findByPk(req.params.id);
    if (!method) return res.status(404).send("Payment method not found");

    await method.update(req.body);
    res.status(200).json(method);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deletePaymentMethod = async (req, res) => {
  try {
    const method = await PaymentMethod.findByPk(req.params.id);
    if (!method) return res.status(404).send("Payment method not found");

    const methodData = method.toJSON();
    await method.destroy();
    res.status(204).json(methodData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchPaymentMethods = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const methods = await PaymentMethod.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(methods);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
