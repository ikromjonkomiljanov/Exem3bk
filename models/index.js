const Sequelize = require("sequelize");
const sequelize = require("../configs/db");

const PaymentMethod = require("./1paymentMethod.model")(sequelize, Sequelize);
const DeliveryMethod = require("./2devliveryMethod.model")(
  sequelize,
  Sequelize
);
const Booking = require("./3booking.model")(sequelize, Sequelize);
const Cart = require("./4cart.model")(sequelize, Sequelize);
const Customer = require("./5customer.model")(sequelize, Sequelize);
const CustomerCard = require("./6customerCard.model")(sequelize, Sequelize);
const CustomerAddress = require("./7customerAddress.model")(
  sequelize,
  Sequelize
);
const Admin = require("./8admin.model")(sequelize, Sequelize);
const CartItem = require("./9cartItem.model")(sequelize, Sequelize);
const Ticket = require("./10ticket.model")(sequelize, Sequelize);
const TicketStatus = require("./11ticketStatus.model")(sequelize, Sequelize);
const Event = require("./12event.model")(sequelize, Sequelize);
const EventType = require("./13EventType.model")(sequelize, Sequelize);
const HumanCategory = require("./14humanCategory.model")(sequelize, Sequelize);
const Lang = require("./15Lang.model")(sequelize, Sequelize);
const Seat = require('./16seat.model')(sequelize,Sequelize)
const SeatType = require('./17seatType.model')(sequelize,Sequelize)
const Venue = require('./18venue.model')(sequelize,Sequelize)
const Region = require('./19region.model')(sequelize,Sequelize)
const District = require('./20district.model')(sequelize,Sequelize)
const VenuePhoto = require('./21venuePhotos.model')(sequelize,Sequelize)
const VenueTypes = require('./22venueTypes.model')(sequelize,Sequelize)
const Types = require('./23types.model')(sequelize,Sequelize)

PaymentMethod.associate(sequelize.models);
DeliveryMethod.associate(sequelize.models);
Booking.associate(sequelize.models);
Cart.associate(sequelize.models);
Customer.associate(sequelize.models);
CustomerCard.associate(sequelize.models);
CustomerAddress.associate(sequelize.models);
CartItem.associate(sequelize.models);
Ticket.associate(sequelize.models);
TicketStatus.associate(sequelize.models);
Event.associate(sequelize.models);
EventType.associate(sequelize.models);
HumanCategory.associate(sequelize.models);
Lang.associate(sequelize.models);
Seat.associate(sequelize.models)
SeatType.associate(sequelize.models)
Venue.associate(sequelize.models)
Region.associate(sequelize.models)
District.associate(sequelize.models)
VenuePhoto.associate(sequelize.models)
VenueTypes.associate(sequelize.models)
Types.associate(sequelize.models)

module.exports = {
  PaymentMethod,
  DeliveryMethod,
  Booking,
  Cart,
  Customer,
  CustomerCard,
  CustomerAddress,
  Admin,
  CartItem,
  Ticket,
  TicketStatus,
  Event,
  EventType,
  HumanCategory,
  Lang,
  Seat,
  SeatType,
  Venue,
  Region,
  District,
  VenuePhoto,
  VenueTypes,
  Types
};
