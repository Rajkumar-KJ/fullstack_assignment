


module.exports = (sequelize, DataTypes) => {
  const Course = sequelize.define('Course', {
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
    },
    instructorId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    category:{
  type: DataTypes.STRING

    },
    imageUrl:{
  type: DataTypes.STRING

    },
    videoUrl: {
  type: DataTypes.STRING
},
referenceLink: {
  type: DataTypes.STRING
}
  });

  Course.associate = (models) => {
    Course.belongsTo(models.User, { foreignKey: 'instructorId', as: 'instructor' });
    Course.hasMany(models.Module, { foreignKey: 'courseId' });
    Course.hasMany(models.Quiz, { foreignKey: 'courseId' });
  };

  return Course;
};
