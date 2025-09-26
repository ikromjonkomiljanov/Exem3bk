module.exports = (sequelize, DataType) => {
  const Admin = sequelize.define("Admin", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataType.STRING,
      allowNull: false,
    },
    login: {
      type: DataType.STRING,
      allowNull: false,
    },
    hashed_password: {
      type: DataType.STRING,
      allowNull: false,
    },
    is_active: {
      type: DataType.BOOLEAN,
      allowNull: false,
    },
    is_creator: {
      type: DataType.BOOLEAN,
      allowNull: false,
    },
    hashed_refresh_token: {
      type: DataType.STRING,
      allowNull: false,
    },
  });
  return Admin;
};
