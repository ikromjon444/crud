module.exports = (sequelize, DataTypes) => {
    const DeliveryMethod = sequelize.define("DeliveryMethod", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: "delivery_methods",
        timestamps: false
    });
    DeliveryMethod.associate = (models) => {    
        DeliveryMethod.hasMany(models.Booking, {
            foreignKey: "delivery_method_id",
            as: "bookings"
        });
    };

    return DeliveryMethod;
};
