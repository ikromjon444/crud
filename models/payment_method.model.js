module.exports = (sequelize, DataTypes) => {
    const PaymentMethod = sequelize.define("PaymentMethod", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: "payment_methods",
        timestamps: false
    });
    PaymentMethod.associate = (models) => {    
        PaymentMethod.hasMany(models.Booking, {
            foreignKey: "payment_method_id",
            as: "bookings"
        });
    }
    return PaymentMethod;
};
