module.exports = (sequelize, DataType) => {
  const VenueTypes = sequelize.define("VenueTypes", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    venueId: {
      type: DataType.INTEGER,
      allowNull: false,
    },

    typeId: {
      type: DataType.INTEGER,
      allowNull: false
    }
  });

  VenueTypes.associate = (models) => {
    VenueTypes.belongsTo(models.Venue, {
      foreignKey: "venueId",
      as: "Venue",
    });

    VenueTypes.belongsTo(models.Types,{
      foreignKey: "typeId",
      as: "Types"
    })
  };

  return VenueTypes;
};
