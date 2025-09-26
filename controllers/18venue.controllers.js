const { Venue,Event,VenuePhoto,VenueTypes,Seat,Region,District } = require("../models");
const {
  validateVenue,
  updateVenue,
} = require("../validations/18venue.validation");
const { Op } = require("sequelize");

exports.createVenue = async (req, res) => {
  const { error } = validateVenue(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venue = await Venue.create(req.body);
    res.status(201).json(venue);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getVenues = async (req, res) => {
  try {
    const Venues = await Venue.findAll();
    res.status(200).json(Venues);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getVenueById = async (req, res) => {
  try {
    const venue = await Venue.findByPk(req.params.id, {
      include: [
        {
          model: Event,
          as: "Event",
        },
        {
          model: Seat,
          as: "Seat",
        },
        {
          model: VenueTypes,
          as: "VenueTypes",
        },
        {
          model: VenuePhoto,
          as: "VenuePhoto",
        },
        {
          model: Region,
          as: "Region",
        },
        {
          model: District,
          as: "District",
        },
      ],
    });
    if (!venue) return res.status(404).send(" Venue not found");
    res.status(200).json(venue);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateVenue = async (req, res) => {
  const { error } = updateVenue(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  try {
    const venue = await Venue.findByPk(req.params.id);
    if (!venue) return res.status(404).send(" Venue not found");

    await venue.update(req.body);
    res.status(200).json(venue);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteVenue = async (req, res) => {
  try {
    const Venue = await Venue.findByPk(req.params.id);
    if (!Venue) return res.status(404).send(" Venue not found");

    const VenueData = Venue.toJSON();
    await Venue.destroy();
    res.status(204).json(VenueData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.searchVenues = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    const Venues = await Venue.findAll({
      where: {
        [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
      },
    });

    res.status(200).json(Venues);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
