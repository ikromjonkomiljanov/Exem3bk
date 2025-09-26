module.exports = (sequelize, DataType) => {
  const Region = sequelize.define("Region", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataType.STRING,
      allowNull: false,
    },
  });

  Region.associate = (models) => {
    Region.hasMany(models.Venue, {
      foreignKey: "regionId",
      as: "Venue",
    });
    Region.hasMany(models.District, {
      foreignKey: "regionId",
      as: "District",
    });
  };

  return Region;
};
