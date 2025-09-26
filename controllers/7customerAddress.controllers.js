const {CustomerAddress,Customer } = require("../models");
const {
  validateCustomerAddress,
  updateCustomerAddressV,
} = require("../validations/7customerAddress.validation");
const { Op } = require("sequelize");

exports.createCustomerAddress = async (req, res) => {
  const { error } = validateCustomerAddress(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const customerAddress = await CustomerAddress.create(req.body);
    res.status(201).json(customerAddress);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCustomerAddress = async (req, res) => {
  try {
    const customerAddresss = await CustomerAddress.findAll();
    res.status(200).json(customerAddresss);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getCustomerAddressById = async (req, res) => {
  try {
    const customerAddress = await CustomerAddress.findByPk(req.params.id, {
      include: [
        {
          model: Customer,
          as: "customer",
        },
      ],  
    });
    if (!customerAddress) return res.status(404).send("CustomerAddress not found");
    res.status(200).json(customerAddress);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCustomerAddress = async (req, res) => {
  const { error } = updateCustomerAddressV(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const customerAddress = await CustomerAddress.findByPk(req.params.id);
    if (!customerAddress) return res.status(404).send("CustomerAddress not found");

    await customerAddress.update(req.body);
    res.status(200).json(customerAddress);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCustomerAddress = async (req, res) => {
  try {
    const customerAddress = await CustomerAddress.findByPk(req.params.id);
    if (!customerAddress) return res.status(404).send("CustomerAddress not found");

    const customerAddressData = CustomerAddress.toJSON();
    await customerAddress.destroy();
    res.status(204).json(customerAddressData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchCustomerAddresss = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const customerAddresss = await CustomerAddress.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(customerAddresss);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
