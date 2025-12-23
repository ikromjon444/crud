module.exports = (sequelize, DataTypes) => {
    const Seat = sequelize.define("Seat", {
        sector: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        row_number: {
            type: DataTypes.SMALLINT,
            allowNull: false
        },
        number: {
            type: DataTypes.SMALLINT,
            allowNull: false
        },
        venueId: {
            type: DataTypes.BIGINT,
            allowNull: false
        },
        seat_type_id: {
            type: DataTypes.SMALLINT,
            allowNull: false
        },
        location_in_schema: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: "seats",
        timestamps: false
    });
    Seat.associate = (models) => {
        Seat.belongsTo(models.Venue, {
            foreignKey: "venueId",
            as: "venues"
        });
        Seat.belongsTo(models.SeatType, {
            foreignKey: "seat_type_id",
            as: "seat_types"
        });
        Seat.hasMany(models.Ticket, {
            foreignKey: "seat_id",
            as: "tickets"
        });
    };
    return Seat;
};
