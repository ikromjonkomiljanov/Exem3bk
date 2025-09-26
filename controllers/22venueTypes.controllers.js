const { VenueTypes,Venue,Types  } = require("../models");
const {
  validateVenueTypes,
  updateVenueTypes,
} = require("../validations/22venueTypes.validation");
const { Op } = require("sequelize");

exports.createVenueTypes = async (req, res) => {
  const { error } = validateVenueTypes(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venueType = await VenueTypes.create(req.body);
    res.status(201).json(venueType);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getVenueTypess = async (req, res) => {
  try {
    const venueTypes = await VenueTypes.findAll();
    res.status(200).json(venueTypes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getVenueTypesById = async (req, res) => {
  try {
    const venueType = await VenueTypes.findByPk(req.params.id, {
      include: [
        {
          model: Venue,
          as: "Venue",
        },
        {
          model: Types,
          as: "Types",
        },
       
      ],
    });
    if (!venueType) return res.status(404).send("VenueTypes not found");
    res.status(200).json(venueType);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateVenueTypes = async (req, res) => {
  const { error } = updateVenueTypes(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venueTypes = await VenueTypes.findByPk(req.params.id);
    if (!venueTypes) return res.status(404).send(" VenueTypes not found");

    await venueTypes.update(req.body);
    res.status(200).json(venueTypes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteVenueTypes = async (req, res) => {
  try {
    const venueType = await VenueTypes.findByPk(req.params.id);
    if (!venueType) return res.status(404).send(" VenueTypes not found");

    const venueTypeData = venueType.toJSON();
    await VenueTypes.destroy();
    res.status(204).json(venueTypeData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchVenueTypess = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const venueTypes = await VenueTypes.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(venueTypes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
