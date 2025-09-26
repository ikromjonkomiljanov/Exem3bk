module.exports = (sequelize, DataType) => {
  const CartItem = sequelize.define("CartItem", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    ticket_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    cart_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
  });

  CartItem.associate = (models) => {
    CartItem.belongsTo(models.Ticket, {
      foreignKey: 'ticket_id',
      as: "Ticket"
    })
    CartItem.belongsTo(models.Cart, {
      foreignKey: 'cart_id',
      as: "Cart"
    })
  }

  return CartItem;
};
