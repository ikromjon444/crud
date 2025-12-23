module.exports = (sequelize, DataTypes) => {
    const SeatType = sequelize.define("SeatType", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: "seat_types",
        timestamps: false
    });
SeatType.associate = (models) => {
    SeatType.hasMany(models.Seat, {
    foreignKey: "seat_type_id",
    as: "seats"
  });

};

    return SeatType;
};
