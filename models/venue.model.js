module.exports = (sequelize, DataTypes) => {
    const Venue = sequelize.define("Venue", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        address: {
            type: DataTypes.STRING,
            allowNull: false
        },
        location: {
            type: DataTypes.STRING,
            allowNull: false
        },
        site: {
            type: DataTypes.STRING,
            allowNull: false
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false
        },
        schema: {
            type: DataTypes.STRING,
            allowNull: false
        },
        region_id: {
            type: DataTypes.SMALLINT,
            allowNull: false
        },
        district_id: {
            type: DataTypes.SMALLINT,
            allowNull: false
        }

    }, {
        tableName: "venues",
        timestamps: false,
    });
   Venue.associate = (models) => {
        Venue.hasMany(models.VenueTypes, {
            foreignKey: "venue_id",
            as: "types"
        });
        Venue.hasMany(models.VenuePhoto, {
            foreignKey: "venue_id",
            as: "venue_photos"
        });
        Venue.hasMany(models.VenuePhoto, {
            foreignKey: "venue_id",
            as: "seats"
        });


        Venue.belongsTo(models.Region, {
            foreignKey: "region_id",
            as: "region"
        });

        Venue.belongsTo(models.District, {
            foreignKey: "district_id",
            as: "district"
        });
        Venue.hasMany(models.Event, {
            foreignKey: "venue_id",
            as: "events"
        });
    };



    return Venue;
};
