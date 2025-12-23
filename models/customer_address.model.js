module.exports = (sequelize, DataTypes) => {
    const CustomerAddress = sequelize.define("CustomerAddress", {
        customer_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
            references: {
                model: 'customers',
                key: 'id'
            },
            onDelete: 'CASCADE'
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        region_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        district_id: {
            type: DataTypes.INTEGER,
            allowNull: true
        },
        street: {
            type: DataTypes.STRING,
            allowNull: true
        },
        house: {
            type: DataTypes.STRING,
            allowNull: true
        },
        flat: {
            type: DataTypes.STRING,
            allowNull: true
        },
        location: {
            type: DataTypes.STRING,
            allowNull: true
        },
        post_index: {
            type: DataTypes.STRING,
            allowNull: true
        },
        info: {
            type: DataTypes.STRING,
            allowNull: true
        }
    }, {
        tableName: "customer_addresses",
        timestamps: false
    });
CustomerAddress.associate = (models) => {
    CustomerAddress.belongsTo(models.Customer, {
    foreignKey: "customer_id",
    as: "customer"
  });
  CustomerAddress.belongsTo(models.Region, {
    foreignKey: "region_id",
    as: "region"    
  });
  CustomerAddress.belongsTo(models.District, {
    foreignKey: "district_id",
    as: "district"    
  });
};
    return CustomerAddress;
};
