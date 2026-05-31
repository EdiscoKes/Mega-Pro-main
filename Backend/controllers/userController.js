
import pool from "../config/db.js";
import { hashPassword, comparePassword, generateToken } from "../utils/auth.js";

// REGISTER USER
export const registerUser = async (req, res) => {
  const { first_name, last_name, email, password_hash, role, profile_picture_url, phone } = req.body;

  try {
    // 1. Check whitelist
    const whitelistCheck = await pool.query(
      "SELECT * FROM whitelist WHERE LOWER(email) = LOWER($1)",
      [email]
    );

    if (whitelistCheck.rows.length === 0) {
      return res.status(403).json({ message: "Your email is not authorized. Contact the admin." });
    }

    const whitelistEntry = whitelistCheck.rows[0];

    if (whitelistEntry.used) {
      return res.status(400).json({ message: "This email has already been used to register." });
    }

    if (whitelistEntry.role !== role) {
      return res.status(400).json({ message: "Role mismatch. Contact the admin." });
    }

    // 2. Check if user already exists
    const checkEmail = await pool.query(
      "SELECT * FROM users WHERE LOWER(email) = LOWER($1)",
      [email]
    );

    if (checkEmail.rows.length > 0) {
      return res.status(400).json({ message: "Email already registered." });
    }

    // 3. Hash password
    const hashed = await hashPassword(password_hash);

    // 4. Insert user
    const result = await pool.query(
      `INSERT INTO users (first_name, last_name, email, password_hash, role, profile_picture_url, phone)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id, first_name, last_name, email, status, role, profile_picture_url, phone`,
      [first_name, last_name, email, hashed, role, profile_picture_url, phone]
    );

    const newUser = result.rows[0];

    // 5. Mark whitelist as used
    await pool.query("UPDATE whitelist SET used = TRUE WHERE LOWER(email) = LOWER($1)", [email]);

    // 6. Generate JWT token
    const token = generateToken(newUser);

    // 7. Set Http-Only cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: newUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Registration failed" });
  }
};

// LOGIN USER
export const loginUser = async (req, res) => {
  const { email, password_hash } = req.body;

  try {
    const result = await pool.query(
      "SELECT * FROM users WHERE LOWER(email) = LOWER($1)",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const user = result.rows[0];

    const isMatch = await comparePassword(password_hash, user.password_hash);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = generateToken(user);

    delete user.password_hash;

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      message: "Login successful",
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Login failed" });
  }
};

// LOGOUT USER
// export const logoutUser = async (req, res) => {
//   res.clearCookie("token");
//   res.json({ message: "Logged out successfully" });
// };
// userController.js - logoutUser
export const logoutUser = async (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: true,
    sameSite: "none",    // ✅ must match how it was set
    path: "/",
  });
  res.json({ message: "Logged out successfully" });
};

// GET ALL USERS
export const getAllUsers = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, first_name, last_name, email, role, profile_picture_url, phone, status FROM users ORDER BY id ASC"
    );
    res.json({ users: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

// GET USERS BY ROLE
export const getUsersByRole = async (req, res) => {
  const { role } = req.params;

  try {
    const result = await pool.query(
      "SELECT id, first_name, last_name, email, role, profile_picture_url, phone, status FROM users WHERE role = $1 ORDER BY id ASC",
      [role]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: `No users found with role: ${role}` });
    }

    res.json({ users: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch users by role" });
  }
};

// GET ALL PARENTS
export const getAllParents = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, email FROM users WHERE role = 'parent' ORDER BY email ASC"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
