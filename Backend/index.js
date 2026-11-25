// server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const pool = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const classRoutes = require('./routes/classRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
// import attendanceRoutes from './routes/attendanceRoutes.js';
const studentRoutes = require('./routes/studentRoutes.js');
const parentRoutes = require('./routes/parentRoute.js');

const gradePageRoutes = require("./routes/gradePageRoutes");

const classRosterRoutes = require("./routes/classRosterRoutes.js");
const subjectRoutes = require("./routes/subjectRoutes.js");
// const subjectRoutes = require("./routes/subjectRoutes.js").default;
const lessonNoteRoutes = require("./routes/lessonNoteRoutes.js");
const verifyToken = require('./middleware/verifyToken.js');


const gradeRoutes = require('./routes/gradeRoutes');
const todoRoutes = require('./routes/todoRoutes');

const lessonNotesRoutes = require('./routes/lessonNotes.route.js')


// const lessonNotesRoutes = require('./routes/lessonNotes.routes');


const feeRoutes = require('./routes/feeRoutes');
const announcementRoutes = require('./routes/announcementRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const authRoutes = require('./routes/auth');
const auths = require('./routes/Auths');
const teacherRoutes = require('./routes/teacherRoutes');
const dashboardRoute = require("./routes/dashboardRoutes");
const gradeComponentRoutes = require('./routes/gradeComponentRoutes');
const gradeItemRoutes = require('./routes/gradeItemRoutes.js')
const upcomingEvents = require('./routes/upcomingEvents.js')
const resetPassword = require('./routes/resetRoutes.js')

const adminStudentRoutes = require('./routes/parentRoute.js');

const help = require('./routes/help.js')
const cookieParser = require('cookie-parser');








dotenv.config();
const app = express();

app.set("trust proxy", 1);


app.use(cors({
  // origin: "https://mega-pro-main.vercel.app", // real domain
  // origin: process.env.FRONTEND_URL,
  origin: "http://localhost:5173",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// app.use(cors());
app.use(express.json());
app.use(cookieParser());






// app.use(cors({
//   origin: "https://mega-pro-main-4qie3bab0-edwardkoranteng2002-7023s-projects.vercel.app", // React Vite frontend URL
//   credentials: true, // Allow cookies to be sent
// }));




app.use('/api/users', userRoutes);

app.use('/api', resetPassword)

app.use('/api/admin', adminRoutes);

app.use('/api/admin', adminStudentRoutes);

app.use('/api/classes', classRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/students', studentRoutes);
app.use("/api/class-roster", classRosterRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/lesson-notes", lessonNoteRoutes);
app.use('/api/grades', gradeRoutes);
app.use('/api/fees', feeRoutes);
app.use('/api/parents', parentRoutes);
app.use('/api/todos', todoRoutes);
app.use('/api/upcomingEvents', upcomingEvents);
app.use('/api/help', help)

app.use('/api/announcements', announcementRoutes);
app.use('/api/teachers', teacherRoutes);


app.use('/api/grade-components', gradeComponentRoutes);

app.use('/api/auth', authRoutes);

app.use('/api/grade-items', gradeItemRoutes);

app.use('/api/lesson-notes', lessonNotesRoutes);

const dashboardRoutes = require("./routes/dashboardRoutes");
app.use("/api/dashboard", dashboardRoute);
// app.use('/api/auth', require('./routes/auth'));


app.use("/grade-page", gradePageRoutes);
///user routes checking

app.use("/auths", require("./routes/Auths"));

app.use("/api/notifications", notificationRoutes);



// app.use("/auth", require("./routes/authRoutes"));




app.get('/', (req, res) => {
  res.send('✅ School Management Backend is Running with PostgreSQL...');
});

// test db connections
app.get('/test-db', async (req, res) => {
  try {

    const result = await pool.query('SELECT NOW()');
    res.json({ time: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})







const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
