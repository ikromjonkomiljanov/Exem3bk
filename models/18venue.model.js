module.exports = (sequelize, DataType) => {
  const Venue = sequelize.define("Venue", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataType.STRING,
      allowNull: false,
    },
    address: {
      type: DataType.STRING,
      allowNull: false,
    },
    location: {
      type: DataType.STRING,
      allowNull: false,
    },
    site: {
      type: DataType.STRING,
      allowNull: false,
    },
    phone: {
      type: DataType.STRING,
      allowNull: false,
    },
    schema: {
      type: DataType.STRING,
      allowNull: false,
    },
    regionId: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    districtId: {
      type: DataType.INTEGER,
      allowNull: false,
    },
  });

  Venue.associate = (models) => {
    Venue.hasMany(models.Event, {
      foreignKey: "venue_id",
      as: "Event",
    });
    Venue.hasMany(models.Seat, {
      foreignKey: "venue_id",
      as: "Seat",
    });
    Venue.hasMany(models.VenuePhoto, {
      foreignKey: "venue_id",
      as: "VenuePhoto",
    });
    Venue.hasMany(models.VenueTypes, {
      foreignKey: "venue_id",
      as: "VenueTypes",
    });
    Venue.belongsTo(models.Region, {
      foreignKey: "regionId",
      as: "Region",
    });
    Venue.belongsTo(models.District, {
      foreignKey: "districtId",
      as: "District",
    });
  };

  return Venue;
};
