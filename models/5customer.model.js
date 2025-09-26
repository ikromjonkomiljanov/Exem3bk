module.exports = (sequelize, DataType) => {
  const Customer = sequelize.define("Customer", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    first_name: {
      type: DataType.STRING,
      allowNull: false,
    },
    last_name: {
      type: DataType.STRING,
      allowNull: false,
    },
    phone: {
      type: DataType.STRING,
      allowNull: false,
    },
    hashed_password: {
      type: DataType.STRING,
      allowNull: false,
    },
    email: {
      type: DataType.STRING,
      allowNull: false,
      valudate: {
        isEmail: true
      }
    },
    birth_date: {
      type: DataType.STRING,
      allowNull: false,
    },
    gender: {
      type: DataType.STRING,
      allowNull: false,
    },
    lang_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    hashed_refresh_token: {
      type: DataType.STRING,
      allowNull: false,
    },
  });

  Customer.associate = (models) => {
    Customer.hasMany(models.Cart, {
      foreignKey: "customer_id",
      as: "Cart",
    });

    Customer.hasMany(models.CustomerCard, {
      foreignKey: "customer_id",
      as: "CustomerCard"
    })

    Customer.hasMany(models.CustomerAddress, {
      foreignKey: "customer_id",
      as: "address"
    })
  };

  return Customer;
};
