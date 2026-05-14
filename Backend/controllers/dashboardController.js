


const pool = require("../config/db");

const dashboardController = {};

/* 1. Total Students Count */
dashboardController.getStudentsCount = async (req, res) => {
  try {
    const result = await pool.query("SELECT COUNT(*) AS count FROM students");
    res.json({ count: Number(result.rows[0].count) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

/* 2. Total Teachers Count */
dashboardController.getTeachersCount = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT COUNT(*) AS count FROM users WHERE role = 'teacher'"
    );
    res.json({ count: Number(result.rows[0].count) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

/* 3. Attendance Summary */
dashboardController.getAttendanceSummary = async (req, res) => {
  try {
    const rateResult = await pool.query(`
      SELECT ROUND(
        AVG(CASE WHEN status = 'present' THEN 1 ELSE 0 END) * 100, 1
      ) AS rate
      FROM attendance
      WHERE date >= CURRENT_DATE - INTERVAL '6 months'
    `);

    const monthlyResult = await pool.query(`
      SELECT 
        TO_CHAR(date, 'Mon YYYY') AS month,
        COUNT(*) FILTER (WHERE status = 'present') AS present,
        COUNT(*) FILTER (WHERE status = 'absent') AS absent
      FROM attendance
      WHERE date >= CURRENT_DATE - INTERVAL '6 months'
      GROUP BY month
      ORDER BY MIN(date)
    `);

    res.json({
      rate: Number(rateResult.rows[0]?.rate || 0),
      monthly: monthlyResult.rows,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

/* 4. Fees Summary */
dashboardController.getFeesSummary = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        COALESCE(SUM(total_due - amount_paid), 0) AS pending,
        COUNT(*) FILTER (
          WHERE (total_due - amount_paid) > 0 
          AND last_updated < CURRENT_DATE - INTERVAL '30 days'
        ) AS overdue
      FROM fees
      WHERE status != 'paid'
    `);

    res.json({
      pending: Number(result.rows[0].pending),
      overdue: Number(result.rows[0].overdue),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};




dashboardController.getAdminDashboardSummary = async (req, res) => {
  try {
    const results = await Promise.allSettled([
      // Students
      pool.query("SELECT COUNT(*) AS count FROM students"),
      // Teachers
      pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'teacher'"),
      // Parents
      pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'parent'"),
      // Fees
      pool.query(`
        SELECT 
          COALESCE(SUM(total_due - amount_paid), 0) AS pending,
          COUNT(*) FILTER (WHERE (total_due - amount_paid) > 0 AND last_updated < CURRENT_DATE - INTERVAL '30 days') AS overdue
        FROM fees WHERE status != 'paid'
      `),
      // Monthly attendance trend
    //   pool.query(`
    //     SELECT 
    //       TO_CHAR(date, 'Mon YYYY') AS month,
    //       ROUND(
    //         CAST(AVG(CASE WHEN LOWER(status) IN ('present', 'late') THEN 1 ELSE 0 END) * 100 AS NUMERIC),
    //         1
    //       ) AS rate,
    //       COUNT(*) AS total_records
    //     FROM attendance
    //     WHERE date IS NOT NULL
    //     GROUP BY TO_CHAR(date, 'Mon YYYY')
    //     ORDER BY MIN(date) DESC
    //     LIMIT 12
    //   `),
    // Monthly attendance trend
pool.query(`
  SELECT 
    TO_CHAR(date, 'Mon YYYY') AS month,
    ROUND(
      CAST(AVG(CASE WHEN LOWER(status) IN ('present', 'late') THEN 1 ELSE 0 END) * 100 AS NUMERIC),
      1
    ) AS rate,
    ROUND(
      CAST(AVG(CASE WHEN LOWER(status) = 'absent' THEN 1 ELSE 0 END) * 100 AS NUMERIC),
      1
    ) AS absent_rate
  FROM attendance
  WHERE date IS NOT NULL
  GROUP BY TO_CHAR(date, 'Mon YYYY')
  ORDER BY MIN(date) DESC
  LIMIT 12
`),
    ]);

    const [
      studentsRes,
      teachersRes,
      parentsRes,
      feesRes,
      monthlyTrendRes,
    ] = results.map(r => r.status === 'fulfilled' ? r.value : { rows: [] });

    // Log for debugging
    // console.log("Monthly trend data:", monthlyTrendRes.rows);

    res.json({
      stats: {
        students: Number(studentsRes.rows[0]?.count || 0),
        teachers: Number(teachersRes.rows[0]?.count || 0),
        parents: Number(parentsRes.rows[0]?.count || 0),
        pendingFees: Number(feesRes.rows[0]?.pending || 0),
        overdueFees: Number(feesRes.rows[0]?.overdue || 0),
      },
      charts: {
        monthlyAttendanceTrend: monthlyTrendRes.rows || [],
      },
    });
  } catch (err) {
    console.error("Admin summary error:", err);
    res.status(500).json({ error: "Failed to load dashboard summary" });
  }
};

 module.exports = dashboardController;
