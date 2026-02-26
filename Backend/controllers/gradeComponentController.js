


const pool = require('../config/db');


// controllers/gradeComponentController.js

exports.createGradeComponent = async (req, res) => {
  try {
    // ❌ Wrong: using frontend variable directly
    // const name = newComponentName;

    // ✅ Correct: read from request body
    const { name, weight, subject_id } = req.body;

    if (!name || !subject_id) {
      return res.status(400).json({ message: "Name and subject_id are required" });
    }

    const result = await pool.query(
      `INSERT INTO grade_components (name, weight, subject_id)
       VALUES ($1, $2, $3) RETURNING *`,
      [name, weight || 0, subject_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error creating grade component:", err);
    res.status(500).json({ message: "Failed to create grade component" });
  }
};


/**
 * 📚 Get components by subject
 */
exports.getGradeComponentsBySubject = async (req, res) => {
  const { subjectId } = req.params;

  const { rows } = await pool.query(
    `
    SELECT id, name, weight
    FROM grade_components
    WHERE subject_id = $1
    ORDER BY name
    `,
    [subjectId]
  );

  res.json(rows);
};



// GET /api/grades/components/:subjectId
exports.getComponentsBySubject = async (req, res) => {
  const { subjectId } = req.params;
  try {
    const { rows } = await pool.query(
      "SELECT id, name, weight FROM grade_components WHERE subject_id = $1",
      [subjectId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch grade components" });
  }
};
