


module.exports = (sequelize, DataTypes) => {
  const Submission = sequelize.define('Submission', {
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    quizId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    score: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    passed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  });

  Submission.associate = (models) => {
    Submission.belongsTo(models.User, { foreignKey: 'userId' });
    Submission.belongsTo(models.Quiz, { foreignKey: 'quizId' });
  };

  return Submission;
};
