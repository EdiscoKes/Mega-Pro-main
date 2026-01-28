// // controllers/gradeComponentController.js
// const pool = require('../config/db');

// // Create a grade component with weight validation
// exports.createGradeComponent = async (req, res) => {
//     const { name, weight, subject_id } = req.body;

//     try {
//         // Validate total weight
//         const totalWeightResult = await pool.query(
//             `SELECT COALESCE(SUM(weight), 0) AS total_weight
//              FROM grade_components
//              WHERE subject_id = $1`,
//             [subject_id]
//         );

//         const totalWeight = parseFloat(totalWeightResult.rows[0].total_weight);
//         if (totalWeight + parseFloat(weight) > 100) {
//             return res.status(400).json({ error: "Total weight exceeds 100% for this subject." });
//         }

//         const result = await pool.query(
//             `INSERT INTO grade_components (name, weight, subject_id) 
//              VALUES ($1, $2, $3) RETURNING *`,
//             [name, weight, subject_id]
//         );
//         res.status(201).json(result.rows[0]);

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to create grade component' });
//     }
// };

// // Update grade component
// exports.updateGradeComponent = async (req, res) => {
//     const { id } = req.params;
//     const { name, weight } = req.body;

//     try {
//         // Fetch component for subject
//         const comp = await pool.query(`SELECT subject_id, weight FROM grade_components WHERE id=$1`, [id]);
//         if (comp.rowCount === 0) return res.status(404).json({ error: "Component not found" });

//         const subject_id = comp.rows[0].subject_id;

//         // Validate total weight
//         const totalWeightResult = await pool.query(
//             `SELECT COALESCE(SUM(weight), 0) AS total_weight
//              FROM grade_components
//              WHERE subject_id = $1 AND id <> $2`,
//             [subject_id, id]
//         );
//         const totalWeight = parseFloat(totalWeightResult.rows[0].total_weight);
//         if (totalWeight + parseFloat(weight) > 100) {
//             return res.status(400).json({ error: "Total weight exceeds 100% for this subject." });
//         }

//         const result = await pool.query(
//             `UPDATE grade_components SET name=$1, weight=$2 WHERE id=$3 RETURNING *`,
//             [name, weight, id]
//         );
//         res.json(result.rows[0]);

//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to update grade component' });
//     }
// };

// // Delete grade component
// exports.deleteGradeComponent = async (req, res) => {
//     const { id } = req.params;
//     try {
//         await pool.query(`DELETE FROM grade_components WHERE id=$1`, [id]);
//         res.json({ message: 'Grade component deleted successfully' });
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to delete grade component' });
//     }
// };



// // controllers/gradeComponentController.js
// // Get all grade components for a subject
// exports.getGradeComponentsBySubject = async (req, res) => {
//     const { subject_id } = req.params;
//     try {
//         const result = await pool.query(
//             `SELECT * FROM grade_components WHERE subject_id=$1 ORDER BY name`,
//             [subject_id]
//         );
//         res.json(result.rows);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "Failed to fetch grade components." });
//     }
// };



// // Add this function to your gradeComponentController.js
// exports.getGradeComponent = async (req, res) => {
//     const { id } = req.params;
//     try {
//         const result = await pool.query(
//             `SELECT * FROM grade_components WHERE id = $1`,
//             [id]
//         );
//         if (result.rowCount === 0) {
//             return res.status(404).json({ error: "Grade component not found" });
//         }
//         res.json(result.rows[0]);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: "Failed to fetch grade component" });
//     }
// };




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
