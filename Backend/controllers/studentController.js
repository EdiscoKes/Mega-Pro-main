



import pool from '../config/db.js';

/* ======================================================
   CREATE STUDENT
   - Creates student
   - Optionally enrolls student into class_roster
====================================================== */
export const createStudent = async (req, res) => {
  const client = await pool.connect();
  try {
    // const { first_name, last_name, admission_no, dob, gender, class_id, description } = req.body;
    const {
      first_name,
      last_name,
      admission_no,
      dob,
      gender,
      class_id,
      allergies,
      hobbies,
      medical_notes,
      special_needs
    } = req.body;

    await client.query('BEGIN');

    // Check if student with same admission_no exists
    const existing = await client.query(
      'SELECT * FROM students WHERE admission_no = $1',
      [admission_no]
    );

    if (existing.rows.length > 0) {
      const student = existing.rows[0];

      if (class_id) {
        // Check if already enrolled in this class
        const enrollment = await client.query(
          `SELECT * FROM class_roster 
           WHERE student_id = $1 AND class_id = $2 AND left_date IS NULL`,
          [student.id, class_id]
        );

        if (enrollment.rows.length > 0) {
          await client.query('ROLLBACK');
          return res.status(400).json({ message: 'Student already enrolled in this class' });
        }

        // Enroll in new class
        await client.query(
          `INSERT INTO class_roster (student_id, class_id) VALUES ($1, $2)`,
          [student.id, class_id]
        );

        await client.query('COMMIT');
        return res.status(200).json({ message: 'Student assigned to class successfully', student });
      }

      await client.query('ROLLBACK');
      return res.status(400).json({ message: 'Admission number already exists' });
    }

    // Insert new student
    // const studentResult = await client.query(
    //   `INSERT INTO students (first_name, last_name, admission_no, dob, gender,description)
    //    VALUES ($1, $2, $3, $4, $5,$6)
    //    RETURNING *`,
    //   [first_name, last_name, admission_no, dob, gender, description]
    // );
    const studentResult = await client.query(
      `
  INSERT INTO students
  (
    first_name,
    last_name,
    admission_no,
    dob,
    gender,
    allergies,
    hobbies,
    medical_notes,
    special_needs
  )
  VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
  RETURNING *
  `,
      [
        first_name,
        last_name,
        admission_no,
        dob,
        gender,
        allergies,
        hobbies,
        medical_notes,
        special_needs
      ]
    );

    const student = studentResult.rows[0];

    // Optional initial class enrollment
    if (class_id) {
      await client.query(
        `INSERT INTO class_roster (student_id, class_id) VALUES ($1, $2)`,
        [student.id, class_id]
      );
    }

    await client.query('COMMIT');
    res.status(201).json({ message: 'Student created successfully', student });

  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  } finally {
    client.release();
  }
};

/* ======================================================
   GET ALL STUDENTS (WITH CURRENT CLASS)
====================================================== */
export const getAllStudents = async (req, res) => {
  try {
    const { search = '', page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const result = await pool.query(
      `
      SELECT 
        s.*,
        c.name AS class_name
      FROM students s
      LEFT JOIN class_roster cr
        ON cr.student_id = s.id AND cr.left_date IS NULL
      LEFT JOIN classes c
        ON c.id = cr.class_id
      WHERE 
        s.first_name ILIKE $1 OR
        s.last_name ILIKE $1 OR
        s.admission_no ILIKE $1
      ORDER BY s.created_at DESC
      LIMIT $2 OFFSET $3
      `,
      [`%${search}%`, limit, offset]
    );

    const countResult = await pool.query(
      `
      SELECT COUNT(*)
      FROM students
      WHERE first_name ILIKE $1
         OR last_name ILIKE $1
         OR admission_no ILIKE $1
      `,
      [`%${search}%`]
    );

    const total = Number(countResult.rows[0].count);

    res.json({
      students: result.rows,
      total,
      pages: Math.ceil(total / limit),
      currentPage: Number(page),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

/* ======================================================
   GET SINGLE STUDENT (WITH CURRENT CLASS + PARENT)
====================================================== */
export const getStudentById = async (req, res) => {
  try {
    const studentId = req.params.id;

    const result = await pool.query(
      `
      SELECT 
        s.*,
        c.name AS class_name,
        u.first_name || ' ' || u.last_name AS parent_name,
        u.email AS parent_email
      FROM students s
      LEFT JOIN class_roster cr
        ON cr.student_id = s.id AND cr.left_date IS NULL
      LEFT JOIN classes c
        ON c.id = cr.class_id
      LEFT JOIN users u
        ON u.id = s.parent_id
      WHERE s.id = $1
      `,
      [studentId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching student:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

/* ======================================================
   UPDATE STUDENT (BIO ONLY — NO CLASS LOGIC)
====================================================== */
export const updateStudent = async (req, res) => {
  try {
    // const { first_name, last_name, dob, gender } = req.body;

    const {
      first_name,
      last_name,
      dob,
      gender,
      allergies,
      hobbies,
      medical_notes,
      special_needs
    } = req.body;

    const { id } = req.params;

    const result = await pool.query(
      `
     UPDATE students
SET first_name = $1,
    last_name = $2,
    dob = $3,
    gender = $4,
    allergies = $5,
    hobbies = $6,
    medical_notes = $7,
    special_needs = $8,
    updated_at = now()
WHERE id = $9
RETURNING *
      `,
      // [first_name, last_name, dob, gender, id]
      [
        first_name,
        last_name,
        dob,
        gender,
        allergies,
        hobbies,
        medical_notes,
        special_needs,
        id
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Student updated successfully', student: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

/* ======================================================
   DELETE STUDENT
   - class_roster rows auto-delete via CASCADE
====================================================== */
export const deleteStudent = async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM students WHERE id = $1 RETURNING *',
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};






export const assignClass = async (req, res) => {
  const client = await pool.connect();
  try {
    const { class_id } = req.body;
    const studentId = req.params.id;

    await client.query('BEGIN');

    // Check if student exists
    const studentCheck = await client.query(
      'SELECT id FROM students WHERE id = $1',
      [studentId]
    );
    if (studentCheck.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ message: 'Student not found' });
    }

    // Check if class exists
    const classCheck = await client.query(
      'SELECT id FROM classes WHERE id = $1',
      [class_id]
    );
    if (classCheck.rows.length === 0) {
      await client.query('ROLLBACK');
      return res.status(404).json({ message: 'Class not found' });
    }

    // End current class
    await client.query(
      `UPDATE class_roster
       SET left_date = CURRENT_DATE
       WHERE student_id = $1 AND left_date IS NULL`,
      [studentId]
    );

    // Prevent duplicate assignment
    const existing = await client.query(
      `SELECT * FROM class_roster
       WHERE student_id = $1 AND class_id = $2 AND left_date IS NULL`,
      [studentId, class_id]
    );

    if (existing.rows.length > 0) {
      await client.query('ROLLBACK');
      return res.status(400).json({ message: 'Student already assigned to this class' });
    }

    // Insert new class assignment
    await client.query(
      `INSERT INTO class_roster (student_id, class_id) VALUES ($1, $2)`,
      [studentId, class_id]
    );

    await client.query('COMMIT');
    res.json({ message: 'Class assigned successfully' });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Assign class error:', err);
    res.status(500).json({ error: err.message });
  } finally {
    client.release();
  }
};


/* ======================================================
   LINK PARENT TO STUDENT
====================================================== */
export const linkParent = async (req, res) => {
  try {
    const { parent_id } = req.body;
    const studentId = req.params.id;

    const parentCheck = await pool.query(
      "SELECT id FROM users WHERE id = $1 AND role = 'parent'",
      [parent_id]
    );

    if (parentCheck.rows.length === 0) {
      return res.status(404).json({ message: 'Parent not found' });
    }

    const result = await pool.query(
      `
      UPDATE students
      SET parent_id = $1,
          updated_at = now()
      WHERE id = $2
      RETURNING *
      `,
      [parent_id, studentId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Parent linked successfully', student: result.rows[0] });
  } catch (err) {
    console.error('Link parent error:', err);
    res.status(500).json({ error: 'Server error' });
  }
};
