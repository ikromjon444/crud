module.exports = (sequelize, DataTypes) => {
    const TicketStatus = sequelize.define("TicketStatus", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: "ticket_statuses",
        timestamps: false
    });
    TicketStatus.associate = (models) => {
        TicketStatus.hasMany(models.Cart, {
            foreignKey: "status_id",
            as: "carts"
        });
        TicketStatus.hasMany(models.Ticket, {
            foreignKey: "status_id",
            as: "tickets"
        });
        TicketStatus.hasMany(models.Booking, {
            foreignKey: "status_id",
            as: "bookings"
        });
    };

    return TicketStatus;
};
