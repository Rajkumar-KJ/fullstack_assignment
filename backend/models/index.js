
// const { Sequelize, DataTypes } = require('sequelize');
// const sequelize = require('../config/db');

// const db = {};

// db.Sequelize = Sequelize;
// db.sequelize = sequelize;

// // Models
// db.User = require('./User')(sequelize, DataTypes);
// db.Course = require('./course')(sequelize, DataTypes);
// db.Module = require('./module')(sequelize, DataTypes);
// db.Lesson = require('./lesson')(sequelize, DataTypes);
// db.Quiz = require('./Quiz')(sequelize, DataTypes);
// db.Question = require('./Question')(sequelize, DataTypes);
// db.Submission = require('./Submission')(sequelize, DataTypes);

// // Associations
// db.Course.hasMany(db.Module);
// db.Module.belongsTo(db.Course);

// db.Module.hasMany(db.Lesson);
// db.Lesson.belongsTo(db.Module);

// db.Course.hasMany(db.Quiz);
// db.Quiz.belongsTo(db.Course);

// db.Quiz.hasMany(db.Question);
// db.Question.belongsTo(db.Quiz);

// db.User.hasMany(db.Submission);
// db.Submission.belongsTo(db.User);

// db.Quiz.hasMany(db.Submission);
// db.Submission.belongsTo(db.Quiz);

// module.exports = db;

const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import all models
db.User = require('./User')(sequelize, DataTypes);
db.Course = require('./course')(sequelize, DataTypes);
db.Module = require('./module')(sequelize, DataTypes);
db.Lesson = require('./lesson')(sequelize, DataTypes);
db.Quiz = require('./Quiz')(sequelize, DataTypes);
db.Question = require('./Question')(sequelize, DataTypes);
db.Submission = require('./Submission')(sequelize, DataTypes);

// Define associations
db.Course.belongsTo(db.User, { foreignKey: 'instructorId', as: 'instructor' });
db.User.hasMany(db.Course, { foreignKey: 'instructorId', as: 'instructedCourses' });

db.Course.hasMany(db.Module, { foreignKey: 'courseId' });
db.Module.belongsTo(db.Course, { foreignKey: 'courseId' });

db.Module.hasMany(db.Lesson, { foreignKey: 'moduleId' });
db.Lesson.belongsTo(db.Module, { foreignKey: 'moduleId' });

db.Lesson.hasOne(db.Quiz, { foreignKey: 'lessonId' });
db.Quiz.belongsTo(db.Lesson, { foreignKey: 'lessonId' });

db.Quiz.hasMany(db.Question, { foreignKey: 'quizId' });
db.Question.belongsTo(db.Quiz, { foreignKey: 'quizId' });

db.User.hasMany(db.Submission, { foreignKey: 'userId' });
db.Submission.belongsTo(db.User, { foreignKey: 'userId' });

db.Quiz.hasMany(db.Submission, { foreignKey: 'quizId' });
db.Submission.belongsTo(db.Quiz, { foreignKey: 'quizId' });

module.exports = db;



