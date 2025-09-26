const { District,Venue,Region  } = require("../models");
const {
  validateDistrict,
  updateDistrict,
} = require("../validations/20district.validation");
const { Op } = require("sequelize");

exports.createDistrict = async (req, res) => {
  const { error } = validateDistrict(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const district = await District.create(req.body);
    res.status(201).json(district);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDistricts = async (req, res) => {
  try {
    const Districts = await District.findAll();
    res.status(200).json(Districts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDistrictById = async (req, res) => {
  try {
    const district = await District.findByPk(req.params.id, {
      include: [
        {
          model: Venue,
          as: "Venue",
        },

        {
          model: Region,
          as: "Region"
        }
       
      ],
    });
    if (!district) return res.status(404).send("District not found");
    res.status(200).json(district);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateDistrict = async (req, res) => {
  const { error } = updateDistrict(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const district = await District.findByPk(req.params.id);
    if (!district) return res.status(404).send(" District not found");

    await District.update(req.body);
    res.status(200).json(district);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteDistrict = async (req, res) => {
  try {
    const district = await District.findByPk(req.params.id);
    if (!district) return res.status(404).send(" District not found");

    const DistrictData = district.toJSON();
    await District.destroy();
    res.status(204).json(DistrictData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchDistricts = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const districts = await District.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(districts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
