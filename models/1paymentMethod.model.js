module.exports = (sequelize, DataType) => {
  const PaymentMethod = sequelize.define("PaymentMethod", {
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

  PaymentMethod.associate = (models) => {
    PaymentMethod.hasMany(models.Booking, {
      foreignKey: "payment_method_id",
      as: "Booking",
    });
  };

  return PaymentMethod;
};
