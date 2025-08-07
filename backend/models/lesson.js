

module.exports = (sequelize, DataTypes) => {
  const Lesson = sequelize.define('Lesson', {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    videoUrl: {
      type: DataTypes.STRING,
    },
    moduleId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  });

  Lesson.associate = (models) => {
    Lesson.belongsTo(models.Module, { foreignKey: 'moduleId' });
    Lesson.hasOne(models.Quiz, { foreignKey: 'lessonId' });
  };

  return Lesson;
};

