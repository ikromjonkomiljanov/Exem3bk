const { HumanCategory, Event } = require("../models");
const {
  validateHumanCategory,
  updateHumanCategoryValidate
} = require("../validations/14humanCategory.validation");
const { Op } = require("sequelize");

exports.createHumanCategory = async (req, res) => {
  const { error } = validateHumanCategory(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const xumanCategory = await HumanCategory.create(req.body);
    res.status(201).json(xumanCategory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getHumanCategorys = async (req, res) => {
  try {
    const xumanCategory = await HumanCategory.findAll();
    res.status(200).json(xumanCategory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getHumanCategoryById = async (req, res) => {
  try {
    const humanCategorys = await HumanCategory.findByPk(req.params.id, {
      include: [
        {
          model: Event,
          as: "Event",
        },
      ],
    });
    if (!humanCategorys) return res.status(404).send("HumanCategory HumanCategorys not found");
    res.status(200).json(humanCategorys);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateHumanCategory = async (req, res) => {
  const { error } = updateHumanCategoryValidate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const HumanCategorys = await HumanCategory.findByPk(req.params.id);
    if (!HumanCategorys) return res.status(404).send("HumanCategory  not found");

    await HumanCategorys.update(req.body);
    res.status(200).json(HumanCategorys);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteHumanCategory = async (req, res) => {
  try {
    const HumanCategorys = await HumanCategory.findByPk(req.params.id);
    if (!HumanCategorys) return res.status(404).send("HumanCategory  not found");

    const HumanCategorysData = HumanCategorys.toJSON();
    await HumanCategorys.destroy();
    res.status(204).json(HumanCategorysData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchHumanCategorys = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const status = await HumanCategory.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(status);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
