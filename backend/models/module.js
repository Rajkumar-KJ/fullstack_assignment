

module.exports = (sequelize, DataTypes) => {
  const Module = sequelize.define('Module', {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    courseId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  });

  Module.associate = (models) => {
    Module.belongsTo(models.Course, { foreignKey: 'courseId' });
    Module.hasMany(models.Lesson, { foreignKey: 'moduleId' });
  };

  return Module;
};
