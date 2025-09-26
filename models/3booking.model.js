module.exports = (sequelize, DataType) => {
  const Booking = sequelize.define("Booking", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    cart_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    payment_method_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    delivery_method_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    discount_coupon_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    status_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
  });

  Booking.associate = (models) => {
    Booking.belongsTo(models.Cart, {
      foreignKey: "cart_id",
      as: "Cart",
    });
    Booking.belongsTo(models.PaymentMethod, {
      foreignKey: "payment_method_id",
      as: "paymentMethod",
    });
    Booking.belongsTo(models.DeliveryMethod, {
      foreignKey: "delivery_method_id",
      as: "deliveryMethod",
    });
  };

  return Booking;
};
