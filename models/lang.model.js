module.exports = (sequelize, DataTypes) => {
    const Lang = sequelize.define("Lang", {
        name: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: "langs",
        timestamps: false
    });
    Lang.associate = (models) => {
        Lang.hasMany(models.Event, {
            foreignKey: "lang_id",
            as: "events"
        });
        Lang.hasMany(models.Customer, {
            foreignKey: "lang_id",
            as: "customers"
        });

    };
    return Lang;
};
