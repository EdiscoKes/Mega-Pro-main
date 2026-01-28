// routes/todoRoutes.js
const express = require("express");
const router = express.Router();
const { protect, restrictTo } = require("../middleware/authMiddleware");
const {
  getMyTodos,
  createTodo,
  toggleTodo,
  deleteTodo,
} = require("../controllers/todoController");

// All routes require authenticated teacher
router.use(protect, restrictTo("teacher"));

router.route("/")
  .get(getMyTodos)
  .post(createTodo);

router.route("/:id")
  .patch(toggleTodo)
  .delete(deleteTodo);

module.exports = router;