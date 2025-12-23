module.exports = (sequelize, DataTypes) => {
    const Booking = sequelize.define("Booking", {
        cart_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        finished: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },
        payment_method_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        delivery_method_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        discount_coupon_id: {
            type: DataTypes.BIGINT,
            allowNull: true
        },
        status_id: {
            type: DataTypes.BIGINT,
            allowNull: false
        }
    }, {
        tableName: "bookings",
        timestamps: false
    });
    Booking.associate = (models) => {
        Booking.belongsTo(models.Cart, {
            foreignKey: "cart_id",
            as: "cart"
        });
        Booking.belongsTo(models.PaymentMethod, {
            foreignKey: "payment_method_id",
            as: "payment_method"
        });
        Booking.belongsTo(models.DeliveryMethod, {
            foreignKey: "delivery_method_id",
            as: "delivery_method"
        });
        Booking.belongsTo(models.TicketStatus, {
            foreignKey: "status_id",
            as: "status"
        });
    };

    return Booking;
};
