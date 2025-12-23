const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const Types = require("./types.model")(sequelize, Sequelize);
const VenueTypes = require("./venue_types.model")(sequelize, Sequelize);
const Venue = require("./venue.model")(sequelize, Sequelize);
const Ticket = require("./ticket.model")(sequelize, Sequelize);
const Seat = require("./seat.model")(sequelize, Sequelize);
const SeatType = require("./seat_type.model")(sequelize, Sequelize);
const Customer = require("./customer.model")(sequelize, Sequelize);
const CustomerAddress = require("./customer_address.model")(sequelize, Sequelize);
const District = require("./district.model")(sequelize, Sequelize);
const Region = require("./region.model")(sequelize, Sequelize);
const CustomerCard = require("./customer_card.model")(sequelize, Sequelize);
const Admin = require("./admin.model")(sequelize, Sequelize);
const Booking = require("./booking.model")(sequelize, Sequelize);
const PaymentMethod = require("./payment_method.model")(sequelize, Sequelize);
const DeliveryMethod = require("./delivery_method.model")(sequelize, Sequelize);
const Lang = require("./lang.model")(sequelize, Sequelize);
const VenuePhoto = require("./venue_photo.model")(sequelize, Sequelize);
const HumanCategory = require("./human_category.model")(sequelize, Sequelize);
const EventType = require("./event_type.model")(sequelize, Sequelize);
const TicketStatus = require("./ticket_status.model")(sequelize, Sequelize);
const CartItem = require("./cart_item.model")(sequelize, Sequelize);
const Cart = require("./cart.model")(sequelize, Sequelize);
const Event = require("./event.model")(sequelize, Sequelize);


const models = { Event, Cart, CartItem, TicketStatus, EventType, HumanCategory, VenuePhoto, Lang, DeliveryMethod, PaymentMethod, Booking, Admin, CustomerCard, Region, District, CustomerAddress, Customer, SeatType, Seat, Types, Ticket, VenueTypes, Venue };

if (Types.associate) Types.associate(models);
if (VenueTypes.associate) VenueTypes.associate(models);
if (Venue.associate) Venue.associate(models);
if (Ticket.associate) Ticket.associate(models);
if (Seat.associate) Seat.associate(models);
if (SeatType.associate) SeatType.associate(models);
if (Customer.associate) Customer.associate(models);
if (CustomerAddress.associate) CustomerAddress.associate(models);
if (District.associate) District.associate(models);
if (Region.associate) Region.associate(models);
if (CustomerCard.associate) CustomerCard.associate(models);
if (Admin.associate) Admin.associate(models);
if (Booking.associate) Booking.associate(models);
if (PaymentMethod.associate) PaymentMethod.associate(models);
if (DeliveryMethod.associate) DeliveryMethod.associate(models);
if (Lang.associate) Lang.associate(models);
if (VenuePhoto.associate) VenuePhoto.associate(models);
if (HumanCategory.associate) HumanCategory.associate(models);
if (EventType.associate) EventType.associate(models);
if (TicketStatus.associate) TicketStatus.associate(models);
if (Cart.associate) Cart.associate(models);
if (CartItem.associate) CartItem.associate(models);
if (Event.associate) Event.associate(models);

module.exports = { Event, Cart, CartItem, TicketStatus, EventType, HumanCategory, VenuePhoto, Lang, DeliveryMethod, PaymentMethod, Booking, Admin, CustomerCard, Region, District, CustomerAddress, Customer, SeatType, Seat, VenueTypes, Ticket, Types, Venue, sequelize };
