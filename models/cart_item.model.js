module.exports = (sequelize, DataTypes) => {
    const CartItem = sequelize.define("CartItem", {
        ticket_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        cart_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
        }
    }, {
        tableName: "cart_items",
        timestamps: false
    });
    CartItem.associate = (models) => {
        CartItem.belongsTo(models.Ticket, {
            foreignKey: "ticket_id",
            as: "ticket"
        });
        CartItem.belongsTo(models.Cart, {
            foreignKey: "cart_id",  
            as: "cart"
        });
    }
    return CartItem;
};
