module.exports = (sequelize, DataType) => {
  const CustomerCard = sequelize.define("CustomerCard", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    customer_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    name: {
      type: DataType.STRING,
      allowNull: false,
    },
    phone: {
      type: DataType.STRING,
      allowNull: false,
    },
    number: {
      type: DataType.STRING,
      allowNull: false,
    },
    year: {
      type: DataType.STRING,
      allowNull: false,
    },
    month: {
      type: DataType.STRING,
      allowNull: false,
    },
    is_active: {
      type: DataType.BOOLEAN,
      allowNull: false,
    },
    is_main: {
      type: DataType.BOOLEAN,
      allowNull: false,
    },
  });

  CustomerCard.associate = (models) => {
    CustomerCard.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "Customer",
    });
  };

  return CustomerCard;
};
