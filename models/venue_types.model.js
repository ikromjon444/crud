module.exports = (sequelize, DataTypes) => {
    const VenueTypes = sequelize.define("VenueTypes", {
        venueId: {
            type: DataTypes.INTEGER,
            allowNull: false,
              field: "venue_id"

        },
        typesId: {
            type: DataTypes.INTEGER,
            allowNull: false,
              field: "types_id"
        }

    }, {
        tableName: "venue_types",
        timestamps: false
    });

    VenueTypes.associate = (models) => {
        VenueTypes.belongsTo(models.Venue, {
            foreignKey: "venue_id",
            as: "venue",
        });
        VenueTypes.belongsTo(models.Types, {
            foreignKey: "types_id",
            as: "types",
        });
    };

    return VenueTypes;
};
