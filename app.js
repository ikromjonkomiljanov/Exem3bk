const express = require("express");
const cors = require("cors");
const setupSwagger = require("./swagger/swagger");
const sequelize = require("./configs/db");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "*",
  })
);

setupSwagger(app);

const admin = require("./routes/8admin.route");
app.use("/admin", admin);

const paymentMethod = require("./routes/1paymentMethod.route");
app.use("/paymentmethods", paymentMethod);

const deliveryMethod = require("./routes/2deliveryMethod.route");
app.use("/deliverymethods", deliveryMethod);

const booking = require("./routes/3booking.route");
app.use("/booking", booking);

const carts = require("./routes/4cart.route");
app.use("/carts", carts);

const customers = require("./routes/5customer.route");
app.use("/customers", customers);

const customerCards = require("./routes/6customerCard.route");
app.use("/customerCards", customerCards);

const customerAddress = require("./routes/7customerAddress.route");
app.use("/CustomerAddress", customerAddress);

const cartItem = require("./routes/9cartItem.route");
app.use("/CartItem", cartItem);

const ticket = require("./routes/10ticket.route");
app.use("/Ticket", ticket);

const ticketStatus = require("./routes/11ticketStatus.route");
app.use("/ticketStatus", ticketStatus);

const Event = require("./routes/12event.route");
app.use("/Event", Event);

const eventType = require("./routes/13eventType.route");
app.use("/EventType", eventType);

const HumanCategory = require("./routes/14humanCategory.route");
app.use("/HumanCategory", HumanCategory);

const Lang = require("./routes/15lang.route");
app.use("/Lang", Lang);

const Seat = require('./routes/16Seat.route')
app.use('/Seat',Seat)

const SeatTypes = require('./routes/17SeatTypes.route')
app.use('/SeatTypes',SeatTypes)

const venue = require('./routes/18venue.route')
app.use('/Venue',venue)

const region = require('./routes/19region.route')
app.use('/Region',region)

const district = require('./routes/20district.route')
app.use('/district',district)

const getVenuePhoto = require('./routes/21venuePhotos.route')
app.use('/getVenuePhoto',getVenuePhoto)

const VenueTypes = require('./routes/22venueTypes.route')
app.use('/VenueTypes',VenueTypes)

const types = require('./routes/23types.route')
app.use('/Types',types)

const PORT = process.env.PORT || 4500;

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
  });
});
