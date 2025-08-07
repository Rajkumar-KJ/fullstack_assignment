
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./models');

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());


const authRoutes = require('./routes/userRoutes');
const courseRoutes = require('./routes/courseRoutes');
const moduleRoutes = require('./routes/moduleRoutes');
const lessonRoutes = require('./routes/lessonRoutes');
const quizRoutes = require('./routes/quizRoutes');
const questionRoutes = require('./routes/questionRoutes');
const submissionRoutes = require('./routes/submissionRoutes');
// const certificateRoutes = require('./routes/certificateRoutes');



app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/modules', moduleRoutes);
app.use('/api/lessons', lessonRoutes);

app.use('/api/questions', questionRoutes);
app.use('/api/submissions', submissionRoutes);
app.use('/api', quizRoutes);
// app.use('/api', certificateRoutes);




const PORT = process.env.PORT || 5000;

db.sequelize.sync() 
  .then(() => {
    console.log('Database synced');
    app.listen(PORT, () => {
      console.log(` Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('DB sync failed:', err.message);
  });






