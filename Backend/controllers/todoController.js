// controllers/todoController.js
const pool = require("../config/db");

// Get all todos for the current teacher
exports.getMyTodos = async (req, res) => {
  try {
    const teacherId = req.user.id;

    const result = await pool.query(
      `SELECT id, title, completed, created_at 
       FROM teacher_todos 
       WHERE teacher_id = $1 
       ORDER BY created_at DESC`,
      [teacherId]
    );

    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching todos:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Create new todo
exports.createTodo = async (req, res) => {
  try {
    const { title } = req.body;
    const teacherId = req.user.id;

    if (!title || title.trim().length === 0) {
      return res.status(400).json({ message: "Title is required" });
    }

    const result = await pool.query(
      `INSERT INTO teacher_todos (teacher_id, title) 
       VALUES ($1, $2) 
       RETURNING id, title, completed, created_at`,
      [teacherId, title.trim()]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error("Error creating todo:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Toggle complete status
exports.toggleTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const teacherId = req.user.id;

    const result = await pool.query(
      `UPDATE teacher_todos 
       SET completed = NOT completed, updated_at = CURRENT_TIMESTAMP
       WHERE id = $1 AND teacher_id = $2
       RETURNING id, title, completed`,
      [id, teacherId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error toggling todo:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete todo
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const teacherId = req.user.id;

    const result = await pool.query(
      `DELETE FROM teacher_todos 
       WHERE id = $1 AND teacher_id = $2
       RETURNING id`,
      [id, teacherId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({ message: "Todo deleted" });
  } catch (error) {
    console.error("Error deleting todo:", error);
    res.status(500).json({ message: "Server error" });
  }
};