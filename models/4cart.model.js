module.exports = (sequelize, DataType) => {
  const Cart = sequelize.define("Cart", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    customer_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    status_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
  });

  Cart.associate = (models) => {
    Cart.hasMany(models.Booking, {
      foreignKey: "cart_id",
      as: "booking",
    });

    Cart.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "Customer",
    });

    Cart.hasMany(models.CartItem,{
      foreignKey: "cart_id",
      as: "cartItem"
    })
  };

  return Cart;
};
