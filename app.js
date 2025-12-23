const express = require("express");
const dotenv = require("dotenv");
const { sequelize } = require("./models");
const setupSwagger = require("./swagger/swagger");
const cors = require("cors");
const typesRoutes = require('./routes/types.route');
const venuesRoutes = require('./routes/venue.route');
const venueTypesRoutes = require('./routes/venue_types.route');
const TicketsRoutes = require('./routes/ticket.route');
const SeatRoutes = require('./routes/seat.route');
const SeatTypesRoutes = require('./routes/seat_type.route');
const CustomersRoutes = require('./routes/customer.route');
const CustomerAdressesRoutes = require('./routes/customer_address.route');
const DistrictsRoutes = require('./routes/district.route');
const RegionsRoutes = require('./routes/region.route');
const CustomerCardsRoutes = require('./routes/customer_card.route');
const AdminsRoutes = require('./routes/admin.route')
const BookingsRoutes = require('./routes/booking.route')
const PaymentMethodsRoutes = require('./routes/payment_method.routes')
const DeliveryMethodsRoutes = require('./routes/delivery_method.routes')
const LangRoutes = require('./routes/lang.route')
const VenuePhotosRoutes = require('./routes/venue_photos.route')
const HumanCategoriesRoutes = require('./routes/human_category.routes')
const EventTypesRoutes = require('./routes/event_type.route')
const TicketStatusRoutes = require('./routes/ticket_status.routes')
const CartsRoutes = require('./routes/cart.route')
const CartItemsRoutes = require('./routes/cart_item.route')
const EventsRoutes = require('./routes/event.route')


dotenv.config();

const app = express();

app.use(express.json())
app.use(
    cors({
        origin: "*",
    })
);

app.use('/types', typesRoutes);
app.use('/venues', venuesRoutes);
app.use('/venue-types', venueTypesRoutes);
app.use('/tickets', TicketsRoutes);
app.use('/seats', SeatRoutes);
app.use('/seat-types', SeatTypesRoutes);
app.use('/customers', CustomersRoutes);
app.use('/customer-addresses', CustomerAdressesRoutes);
app.use('/districts', DistrictsRoutes);
app.use('/regions', RegionsRoutes);
app.use('/customer-cards', CustomerCardsRoutes);
app.use('/admins', AdminsRoutes);
app.use('/bookings', BookingsRoutes);
app.use('/payment-methods', PaymentMethodsRoutes);
app.use('/delivery-methods', DeliveryMethodsRoutes);
app.use('/langs', LangRoutes);
app.use('/venue-photos', VenuePhotosRoutes);
app.use('/human-categories', HumanCategoriesRoutes);
app.use('/event-types', EventTypesRoutes);
app.use('/ticket-statuses', TicketStatusRoutes);
app.use('/carts', CartsRoutes);
app.use('/ca    rt-items', CartItemsRoutes);
app.use('/events', EventsRoutes);


setupSwagger(app);



const serverStartLog = (port) => {
    const reset = "\x1b[0m";
    const green = "\x1b[32m";
    const yellow = "\x1b[33m";
    const cyan = "\x1b[36m";
    const magenta = "\x1b[35m";

    const prefix = `${magenta}[SERVER]${reset}`;
    const success = `${green}✅ ${reset}`;
    const portStr = `${cyan}PORT ${port}${reset}`;
    const url = `${yellow}http://localhost:${port}${reset}`;
    const text = `${green}Server ishga tushdi!${reset}`;

    console.log(`${prefix} ${success} ${text} ${portStr} ${url}`);
};

const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
    app.listen(PORT, () => {
        serverStartLog(PORT);
    });
});
