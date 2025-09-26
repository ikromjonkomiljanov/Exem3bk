const { Types,VenueTypes,  } = require("../models");
const {
  validateTypes,
  updateTypes,
} = require("../validations/23types.validation");
const { Op } = require("sequelize");

exports.createTypes = async (req, res) => {
  const { error } = validateTypes(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const type = await Types.create(req.body);
    res.status(201).json(type);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTypess = async (req, res) => {
  try {
    const types = await Types.findAll();
    res.status(200).json(types);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTypesById = async (req, res) => {
  try {
    const type = await Types.findByPk(req.params.id, {
      include: [
        {
          model: VenueTypes,
          as: "VenueTypes",
        },
       
      ],
    });
    if (!type) return res.status(404).send("Types not found");
    res.status(200).json(type);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTypes = async (req, res) => {
  const { error } = updateTypes(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const types = await Types.findByPk(req.params.id);
    if (!types) return res.status(404).send(" Types not found");

    await Types.update(req.body);
    res.status(200).json(types);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteTypes = async (req, res) => {
  try {
    const type = await Types.findByPk(req.params.id);
    if (!type) return res.status(404).send(" Types not found");

    const typeData = type.toJSON();
    await Types.destroy();
    res.status(204).json(typeData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchTypess = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const Types = await Types.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(Types);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
