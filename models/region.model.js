module.exports = (sequelize, DataTypes) => {
    const Region = sequelize.define("Region", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: "regions",
        timestamps: false
    });
  Region.associate = (models) => {
    Region.hasMany(models.Venue, {
        foreignKey: "region_id",
        as: "venues" ,
    }); 
   Region.hasMany(models.CustomerAddress, {
       foreignKey: "region_id",
       as: "customer_addresses"
   });
    };
    return Region;
};
