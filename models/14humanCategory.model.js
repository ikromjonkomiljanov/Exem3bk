module.exports = (sequelize, DataType) => {
  const HumanCategory = sequelize.define("HumanCategory", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataType.STRING,
      allowNull: false,
    },
    start_age: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    finish_age: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    gender: {
      type: DataType.STRING,
      allowNull: false,
    },
  });

HumanCategory.associate = (models) => {
  HumanCategory.hasMany(models.Event,{
    foreignKey: 'human_category_id',
    as: "Event"
  })
}

  return HumanCategory;
};
