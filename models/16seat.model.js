module.exports = (sequelize, DataType) => {
  const Seat = sequelize.define("Seat", {
    id: {
      type: DataType.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    sector: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    row_number: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    number: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    venue_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    seat_type_id: {
      type: DataType.INTEGER,
      allowNull: false,
    },
    location_schema: {
      type: DataType.INTEGER,
    },
  });

  Seat.associate = (models) => {
    Seat.hasMany(models.Ticket, {
      foreignKey: "seat_id",
      as: "Ticket",
    });
    Seat.belongsTo(models.Venue, {
      foreignKey: "venue_id",
      as: "Venue",
    });
    Seat.belongsTo(models.SeatType, {
      foreignKey: "seat_type_id",
      as: "SeatType",
    });
  };

  return Seat;
};
