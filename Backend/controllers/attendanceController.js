


import pool from '../config/db.js';
// const sendNotification = require('../utils/sendNotification');
import { sendNotification } from '../utils/sendNotification.js';
// const sendNotification = require('../utils/sendNotification');
// ------------------------------
// Add / Move Student to a Class
// ------------------------------
export const addStudentToClass = async (req, res) => {
  try {
    const { classId, studentId } = req.body;

    if (!classId || !studentId) {
      return res.status(400).json({ message: 'classId and studentId are required' });
    }

    // 1️⃣ Check if the student already has an active class
    const existingClass = await pool.query(
      'SELECT * FROM class_roster WHERE student_id = $1 AND left_date IS NULL',
      [studentId]
    );

    // 2️⃣ If student has an active class, mark it as left
    if (existingClass.rows.length > 0) {
      await pool.query(
        'UPDATE class_roster SET left_date = NOW() WHERE student_id = $1 AND left_date IS NULL',
        [studentId]
      );
    }

    // 3️⃣ Add student to the new class
    const result = await pool.query(
      'INSERT INTO class_roster (class_id, student_id) VALUES ($1, $2) RETURNING *',
      [classId, studentId]
    );

    res.status(201).json({
      message: 'Student assigned to class successfully',
      roster: result.rows[0],
    });
  } catch (err) {
    console.error('❌ Error adding student to class:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

// ------------------------------
// Get all students in a class
// ------------------------------
export const getClassRoster = async (req, res) => {
  try {
    const { classId } = req.params;

    const result = await pool.query(
      `SELECT s.id, s.first_name, s.last_name, s.admission_no
       FROM class_roster cr
       JOIN students s ON cr.student_id = s.id
       WHERE cr.class_id = $1 AND cr.left_date IS NULL`,
      [classId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error('❌ Error fetching class roster:', err);
    res.status(500).json({ error: 'Server error' });
  }
};




export const recordAttendance = async (req, res) => {
  try {
    const { classId } = req.params;
    const { records, date } = req.body;
    const teacherId = req.user.id;

    const attendanceDate = date || new Date().toISOString().split('T')[0];

    if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ message: "Invalid date format. Use YYYY-MM-DD." });
    }

    const results = [];

    // ✅ NORMALIZE STATUS
    const normalizeStatus = (status) => {
      if (!status) return "Present";
      return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
    };

    for (const rec of records) {
      const result = await pool.query(
        `INSERT INTO attendance (class_id, student_id, date, status, recorded_by, notes)
         VALUES ($1, $2, $3, $4, $5, $6)
         ON CONFLICT (class_id, student_id, date)
         DO UPDATE SET
           status = EXCLUDED.status,
           notes = EXCLUDED.notes,
           recorded_at = NOW()
         RETURNING *`,
        [
          classId,
          rec.studentId,
          attendanceDate,
          normalizeStatus(rec.status),
          teacherId,
          rec.notes || null
        ]
      );

      // ✅ PUSH RESULT
      results.push(result.rows[0]);
    }

    res.json({
      message: 'Attendance recorded successfully',
      attendance: results,
      date: attendanceDate,
    });
  } catch (err) {
    console.error('❌ Error recording attendance:', err);
    res.status(500).json({ error: 'Server error' });
  }




  for (const rec of records) {
  const status = normalizeStatus(rec.status);

  // Only notify on important changes
  if (status === 'Absent' || status === 'Late') {
    // Get student's parent_id
    const student = await pool.query(
      'SELECT parent_id, first_name, last_name FROM students WHERE id = $1',
      [rec.studentId]
    );

    const parentId = student.rows[0]?.parent_id;
    const childName = `${student.rows[0]?.first_name || 'Your child'} ${student.rows[0]?.last_name || ''}`.trim();

    if (parentId) {
      await sendNotification({
        title: `Attendance Alert: ${childName}`,
        message: `${status} on ${attendanceDate}. Please check details in the app.`,
        type: 'attendance',
        target_user_id: parentId,
        created_by: teacherId,
        priority: status === 'Absent' ? 'high' : 'normal',
        metadata: { studentId: rec.studentId, date: attendanceDate, status }
      });
    }
  }
}
};



// ---
// ---------------------------
// Get attendance by class and date
// ------------------------------
export const getAttendanceByClassAndDate = async (req, res) => {
  try {
    const { classId } = req.params;
    const { date } = req.query;

    const result = await pool.query(
      `SELECT a.*, s.first_name, s.last_name
       FROM attendance a
       JOIN students s ON a.student_id = s.id
       WHERE a.class_id = $1 AND a.date = $2
       ORDER BY s.first_name`,
      [classId, date]
    );

    res.json(result.rows);
  } catch (err) {
    console.error('❌ Error fetching attendance by date:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

// ------------------------------
// Get attendance history for a student
// ------------------------------
// export const getStudentAttendanceHistory = async (req, res) => {
//   try {
//     const { studentId } = req.params;

//     const result = await pool.query(
//       `SELECT a.date, a.status, a.notes, c.name AS class_name
//        FROM attendance a
//        JOIN classes c ON a.class_id = c.id
//        WHERE a.student_id = $1
//        ORDER BY a.date DESC`,
//       [studentId]
//     );

//     if (result.rows.length === 0) {
//       return res.status(404).json({ message: 'No attendance records found for this student' });
//     }

//     res.json({
//       message: 'Attendance history fetched successfully',
//       attendance: result.rows,
//     });
//   } catch (err) {
//     console.error('❌ Error fetching student attendance history:', err);
//     res.status(500).json({ error: 'Server error' });
//   }
// };



// Example in your controller
export const getStudentAttendanceHistory = async (req, res) => {
  const { studentId } = req.params;

  try {
    // Fetch student basic info (one query)
    const student = await pool.query(
      'SELECT first_name, last_name FROM students WHERE id = $1',
      [studentId]
    );

    // Fetch attendance history
    const history = await pool.query(`
      SELECT 
        a.date, 
        a.status, 
        a.notes,
        c.name AS class_name
      FROM attendance a
      JOIN classes c ON a.class_id = c.id
      WHERE a.student_id = $1
      ORDER BY a.date DESC
    `, [studentId]);

    res.json({
      student_name: student.rows[0] 
        ? `${student.rows[0].first_name} ${student.rows[0].last_name}`.trim()
        : 'Unknown Student',
      attendance: history.rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch history' });
  }
};



