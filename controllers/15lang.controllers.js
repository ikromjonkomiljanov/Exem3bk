  const { Lang, Event } = require("../models");
  const {
    validateLang,
    updateLang,
  } = require("../validations/15Lang.validation");
  const { Op } = require("sequelize");

  exports.createLang = async (req, res) => {
    const { error } = validateLang(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
      const lang = await Lang.create(req.body);
      res.status(201).json(lang);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  exports.getLangs = async (req, res) => {
    try {
      const langs = await Lang.findAll();
      res.status(200).json(langs);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  exports.getLangById = async (req, res) => {
    try {
      const lang = await Lang.findByPk(req.params.id, {
        include: [
          {
            model: Event,
            as: "Event",
          },
        ],
      });
      if (!lang) return res.status(404).send("Payment lang not found");
      res.status(200).json(lang);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  exports.updateLang = async (req, res) => {
    const { error } = updateLang(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
      const lang = await Lang.findByPk(req.params.id);
      if (!lang) return res.status(404).send("Payment lang not found");

      await lang.update(req.body);
      res.status(200).json(lang);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  exports.deleteLang = async (req, res) => {
    try {
      const lang = await Lang.findByPk(req.params.id);
      if (!lang) return res.status(404).send("Payment lang not found");

      const langData = lang.toJSON();
      await lang.destroy();
      res.status(204).json(langData);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  exports.searchLangs = async (req, res) => {
    try {
      const { query } = req.query;
      if (!query) return res.status(400).send("Search query is required");

      const langs = await Lang.findAll({
        where: {
          [Op.or]: [{ name: { [Op.iLike]: `%${query}%` } }],
        },
      });

      res.status(200).json(langs);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };
