const { Region,Venue, District } = require("../models");
const {
  validateRegion,
  updateRegion,
} = require("../validations/19region.validation");
const { Op } = require("sequelize");

exports.createRegion = async (req, res) => {
  const { error } = validateRegion(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const region = await Region.create(req.body);
    res.status(201).json(region);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRegions = async (req, res) => {
  try {
    const Regions = await Region.findAll();
    res.status(200).json(Regions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRegionById = async (req, res) => {
  try {
    const region = await Region.findByPk(req.params.id, {
      include: [
        {
          model: Venue,
          as: "Venue",
        },
       {
        model: District,
        as: "District"
       }
      ],
    });
    if (!region) return res.status(404).send(" Region not found");
    res.status(200).json(region);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateRegion = async (req, res) => {
  const { error } = updateRegion(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const region = await Region.findByPk(req.params.id);
    if (!region) return res.status(404).send(" Region not found");

    await Region.update(req.body);
    res.status(200).json(region);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteRegion = async (req, res) => {
  try {
    const region = await Region.findByPk(req.params.id);
    if (!region) return res.status(404).send(" Region not found");

    const RegionData = Region.toJSON();
    await Region.destroy();
    res.status(204).json(RegionData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchRegions = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const Regions = await Region.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(Regions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
