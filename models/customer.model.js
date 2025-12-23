module.exports = (sequelize, DataTypes) => {
    const Customer = sequelize.define("Customer", {
        first_name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        last_name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        hashed_password: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },
        birth_date: {
            type: DataTypes.DATEONLY,
            allowNull: true
        },
        gender: {
            type: DataTypes.ENUM('male', 'female', 'other'),
            allowNull: true
        },
        lang_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        hashed_refresh_token: {
            type: DataTypes.STRING,
            allowNull: true
        }
    }, {
        tableName: "customers",
        timestamps: false
    });
    Customer.associate = (models) => {
        Customer.belongsTo(models.Lang, {
            foreignKey: "lang_id",
            as: "langs"
        });
        Customer.hasMany(models.CustomerCard, {
            foreignKey: "customer_id",
            as: "customer_cards"
        });
        Customer.hasMany(models.Cart, {
            foreignKey: "customer_id",
            as: "carts"
        }); 
    };
    return Customer;
};
