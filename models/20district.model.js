module.exports = (sequelize, DataType) => {
  const District = sequelize.define("District", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataType.STRING,
      allowNull: false,
    },
    regionId: {
      type: DataType.INTEGER,
    },
  });

  District.associate = (models) => {
    District.hasMany(models.Venue, {
      foreignKey: "districtId",
      as: "Venue",
    });

    District.belongsTo(models.Region, {
      foreignKey: "regionId",
      as: "Region",
    });
  };

  return District;
};
