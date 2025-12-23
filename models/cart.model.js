module.exports = (sequelize, DataTypes) => {
    const Cart = sequelize.define("Cart", {
        customer_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
        
        },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        finishedAt: {
            type: DataTypes.DATE,
            allowNull: true
        },
        status_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
      
        }
    }, {
        tableName: "carts",
        timestamps: false
    });
  Cart.associate = (models) => {
    Cart.belongsTo(models.Customer, {
        foreignKey: "customer_id",
        as: "customer"  
    });
    Cart.belongsTo(models.TicketStatus, {
        foreignKey: "status_id",
        as: "ticket_statuses"  
    });
    Cart.hasMany(models.CartItem, {
        foreignKey: "cart_id",
        as: "cart_items"
    });
    Cart.hasMany(models.Booking, {
        foreignKey: "cart_id",
        as: "booking"
    });
    };
    return Cart;
};
