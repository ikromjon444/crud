module.exports = (sequelize, DataTypes) => {
    const VenuePhoto = sequelize.define("VenuePhoto", {
        venueId: {
            type: DataTypes.BIGINT,
            allowNull: false,
            field: "venue_id"
        },
        url: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: "venue_photos",
        timestamps: false
    });
VenuePhoto.associate = (models) => {
  VenuePhoto.belongsTo(models.Venue, {
    foreignKey: "venue_id",
    as: "venues"
  });
};
    return VenuePhoto;
};
