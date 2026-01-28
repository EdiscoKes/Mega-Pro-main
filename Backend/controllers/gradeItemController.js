// controllers/gradeItemController.js
const pool = require('../config/db');

// Create a new grade item (assignment, quiz, etc.)
exports.createGradeItem = async (req, res) => {
    const { name, max_points = 100, due_date, component_id, class_id, subject_id } = req.body;
    const teacher_id = req.user.id; // from auth middleware

    try {
        // Validate that component belongs to the subject (if provided)
        if (component_id) {
            const compCheck = await pool.query(
                `SELECT id FROM grade_components WHERE id = $1 AND subject_id = $2`,
                [component_id, subject_id]
            );
            if (compCheck.rowCount === 0) {
                return res.status(400).json({ error: "Component does not belong to this subject" });
            }
        }

        const result = await pool.query(
            `INSERT INTO grade_items 
             (name, max_points, due_date, component_id, class_id, subject_id, teacher_id)
             VALUES ($1, $2, $3, $4, $5, $6, $7) 
             RETURNING *`,
            [name, max_points, due_date || null, component_id || null, class_id, subject_id, teacher_id]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create grade item' });
    }
};

// Get all grade items for a class
exports.getGradeItemsByClass = async (req, res) => {
    const { class_id } = req.params;

    try {
        const result = await pool.query(
            `SELECT 
                gi.*,
                gc.name AS component_name,
                gc.weight AS component_weight
             FROM grade_items gi
             LEFT JOIN grade_components gc ON gi.component_id = gc.id
             WHERE gi.class_id = $1
             ORDER BY gi.assigned_date DESC, gi.created_at DESC`,
            [class_id]
        );

        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch grade items' });
    }
};

// Update grade item
exports.updateGradeItem = async (req, res) => {
    const { id } = req.params;
    const { name, max_points, due_date, component_id } = req.body;

    try {
        const result = await pool.query(
            `UPDATE grade_items 
             SET name = $1, max_points = $2, due_date = $3, component_id = $4, updated_at = now()
             WHERE id = $5
             RETURNING *`,
            [name, max_points, due_date || null, component_id || null, id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Grade item not found' });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update grade item' });
    }
};

// Delete grade item (will cascade delete related student_grades if needed)
exports.deleteGradeItem = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await pool.query(`DELETE FROM grade_items WHERE id = $1 RETURNING id`, [id]);
        if (result.rowCount === 0) {
            return res.status(404).json({ error: 'Grade item not found' });
        }
        res.json({ message: 'Grade item deleted successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to delete grade item' });
    }
};





exports.getGradeItemsByClassAndSubject = async (req, res) => {
  const { classId, subjectId } = req.params;

  try {
    const { rows } = await pool.query(
      `
      SELECT 
        gi.id,
        gi.name,
        gi.max_points,
        gi.due_date,
        gi.assigned_date,
        gi.component_id,
        gc.name AS component_name,
        gc.weight AS component_weight
      FROM grade_items gi
      LEFT JOIN grade_components gc ON gc.id = gi.component_id
      WHERE gi.class_id = $1 
        AND gi.subject_id = $2
      ORDER BY gi.assigned_date DESC, gi.name ASC
      `,
      [classId, subjectId]
    );

    res.json(rows);
  } catch (err) {
    console.error("Error fetching grade items:", err);
    res.status(500).json({ message: "Server error" });
  }
};