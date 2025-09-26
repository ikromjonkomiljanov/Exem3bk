module.exports = (sequelize, DataType) => {
  const DeliveryMethod = sequelize.define("DeliveryMethod", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    name: {
      type: DataType.STRING,
      allowNull: false
    }
  });

  DeliveryMethod.associate = (models) => {
    DeliveryMethod.hasMany(models.Booking, {
      foreignKey: 'delivery_method_id',
      as: "Booking"
    })
  }

  return DeliveryMethod;
};
