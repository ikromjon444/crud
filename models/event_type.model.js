module.exports = (sequelize, DataTypes) => {
    const EventType = sequelize.define("EventType", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        parent_event_type_id: {
            type: DataTypes.BIGINT,
            allowNull: true,
        }
    }, {
        tableName: "event_types",
        timestamps: false
    });
    EventType.associate = (models) => {
        EventType.hasMany(models.Event, {
            foreignKey: "event_type_id",
            as: "events"
        });

    };

    return EventType;
};
