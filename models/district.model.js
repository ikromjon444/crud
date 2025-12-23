module.exports = (sequelize, DataTypes) => {
    const District = sequelize.define("District", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        region_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: "districts",
        timestamps: false
    });
  District.associate = (models) => {
    District.hasMany(models.CustomerAddress, {
        foreignKey: "district_id",
        as: "customer_addresses"
    });
    District.hasMany(models.Venue, {
        foreignKey: "district_id",
        as: "venues"
    });
    };
    return District;
};
