module.exports = (sequelize, DataTypes) => {
    const Event = sequelize.define("Event", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        photo: {
            type: DataTypes.STRING,
            allowNull: true
        },
        start_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        start_time: {
            type: DataTypes.TIME,
            allowNull: false
        },
        finish_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        finish_time: {
            type: DataTypes.TIME,
            allowNull: false
        },
        event_type_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        human_category_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        venue_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        lang_id: {
            type: DataTypes.BIGINT,
            allowNull: false,
        },
        release_date: {
            type: DataTypes.DATEONLY,
            allowNull: true
        }
    }, {
        tableName: "events",
        timestamps: false
    });
    Event.associate = (models) => {
        Event.belongsTo(models.EventType, {
            foreignKey: "event_type_id",
            as: "event_types"
        });
        Event.belongsTo(models.Venue, {
            foreignKey: "venue_id",
            as: "venues"
        });
        Event.belongsTo(models.Lang, {
            foreignKey: "lang_id",
            as: "langs"
        });
        Event.belongsTo(models.HumanCategory, {
            foreignKey: "human_category_id",
            as: "human_categories"
        });
        Event.hasMany(models.Ticket, {
            foreignKey: "event_id",
            as: "tickets"
        });

    };
    return Event;
};
