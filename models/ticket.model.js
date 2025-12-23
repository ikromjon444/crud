module.exports = (sequelize, DataTypes) => {
    const Ticket = sequelize.define("Ticket", {
        event_id: {
            type: DataTypes.SMALLINT,
            allowNull: false
        },
        seat_id: {
            type: DataTypes.SMALLINT,
            allowNull: false
        },
        price: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        service_fee: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        status_id: {
            type: DataTypes.SMALLINT,
            allowNull: false
        },
        ticket_type: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: "tickets",
        timestamps: false
    });
    Ticket.associate = (models) => {
        Ticket.hasMany(models.CartItem, {
            foreignKey: "ticket_id",
            as: "cart_items"
        });
        Ticket.belongsTo(models.Event, {
            foreignKey: "event_id",
            as: "events"
        });
        Ticket.belongsTo(models.TicketStatus, {
            foreignKey: "status_id",
            as: "ticket_statuses"
        });
        Ticket.belongsTo(models.Seat, {
            foreignKey: "seat_id",
            as: "seats"
        });
    }
    return Ticket;
};
