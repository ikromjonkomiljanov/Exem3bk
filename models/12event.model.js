module.exports = (sequelize, DataType) => {
  const Event = sequelize.define("Event", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataType.STRING,
      allowNull: false,
    },
    photo: {
      type: DataType.STRING,
      allowNull: false,
    },
    start_date: {
      type: DataType.STRING,
      allowNull: false,
    },
    start_time: {
      type: DataType.STRING,
      allowNull: false,
    },
    finish_date: {
      type: DataType.STRING,
      allowNull: false,
    },
    finish_time: {
      type: DataType.STRING,
      allowNull: false,
    },
    info: {
      type: DataType.STRING,
      allowNull: false,
    },
    event_type_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    human_category_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    venue_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    lang_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    realse_date: {
      type: DataType.STRING,
      allowNull: false,
    },
  });

  Event.associate = (models) => {
    Event.hasMany(models.Ticket, {
      foreignKey: "event_id",
      as: "Ticket",
    });
    Event.belongsTo(models.EventType, {
      foreignKey: "event_type_id",
      as: "EventType",
    });
    Event.belongsTo(models.HumanCategory, {
      foreignKey: "human_category_id",
      as: "HumanCategory",
    });
    Event.belongsTo(models.Venue, {
      foreignKey: "venue_id",
      as: "Venue",
    });
    Event.belongsTo(models.Lang, {
      foreignKey: "lang_id",
      as: "Lang",
    });
  };

  return Event;
};
