const { Admin } = require("../models");
const {
  validateAdmin,
  updateAdminV,
} = require("../validations/8admin.validation");
const { Op } = require("sequelize");

exports.createAdmin = async (req, res) => {
  const { error } = validateAdmin(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const create = await Admin.create(req.body);
    res.status(201).json(create);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAdmins = async (req, res) => {
  try {
    const admins = await Admin.findAll();
    res.status(200).json(admins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAdminById = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).send("Admin admin not found");
    res.status(200).json(admin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateAdmin = async (req, res) => {
  const { error } = updateAdminV(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).send("Admin admin not found");

    await admin.update(req.body);
    res.status(200).json(admin);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).send("Admin admin not found");

    const adminData = admin.toJSON();
    await Admin.destroy();
    res.status(204).json(adminData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchAdmins = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const admins = await Admin.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(admins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
