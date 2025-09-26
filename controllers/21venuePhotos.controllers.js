const { VenuePhoto,Venue,  } = require("../models");
const {
  validateVenuePhoto,
  updateVenuePhoto,
} = require("../validations/21venuePhoto.validation");
const { Op } = require("sequelize");

exports.createVenuePhoto = async (req, res) => {
  const { error } = validateVenuePhoto(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venuePhoto = await VenuePhoto.create(req.body);
    res.status(201).json(venuePhoto);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getVenuePhotos = async (req, res) => {
  try {
    const venuePhotos = await VenuePhoto.findAll();
    res.status(200).json(venuePhotos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getVenuePhotoById = async (req, res) => {
  try {
    const venuePhoto = await VenuePhoto.findByPk(req.params.id, {
      include: [
        {
          model: Venue,
          as: "Venue",
        },
       
      ],
    });
    if (!venuePhoto) return res.status(404).send("VenuePhoto not found");
    res.status(200).json(venuePhoto);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateVenuePhoto = async (req, res) => {
  const { error } = updateVenuePhoto(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venuePhoto = await VenuePhoto.findByPk(req.params.id);
    if (!venuePhoto) return res.status(404).send(" VenuePhoto not found");

    await venuePhoto.update(req.body);
    res.status(200).json(venuePhoto);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteVenuePhoto = async (req, res) => {
  try {
    const venuePhoto = await VenuePhoto.findByPk(req.params.id);
    if (!venuePhoto) return res.status(404).send(" VenuePhoto not found");

    const venuePhotoData = venuePhoto.toJSON();
    await VenuePhoto.destroy();
    res.status(204).json(venuePhotoData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
  
exports.searchVenuePhotos = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const venuePhotos = await VenuePhoto.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(venuePhotos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
