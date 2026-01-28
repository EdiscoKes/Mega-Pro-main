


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



// dashboardController.getAdminDashboardSummary = async (req, res) => {
//   try {
//     const results = await Promise.allSettled([
//       // Students
//       pool.query("SELECT COUNT(*) AS count FROM students"),

//       // Teachers
//       pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'teacher'"),

//       // Parents
//       pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'parent'"),

//       // Today's attendance rate
//       pool.query(`
//         SELECT COALESCE(ROUND(AVG(CASE WHEN status = 'present' THEN 1 ELSE 0 END) * 100, 1), 0) AS rate
//         FROM attendance
//         WHERE date = CURRENT_DATE
//       `),

//       // Fees summary
//       pool.query(`
//         SELECT 
//           COALESCE(SUM(total_due - amount_paid), 0) AS pending,
//           COUNT(*) FILTER (
//             WHERE (total_due - amount_paid) > 0 
//             AND last_updated < CURRENT_DATE - INTERVAL '30 days'
//           ) AS overdue
//         FROM fees
//         WHERE status != 'paid'
//       `),

     
// pool.query(`
//   SELECT COALESCE(ROUND(AVG(CASE WHEN status = 'present' THEN 1 ELSE 0 END) * 100, 1), 0) AS rate
//   FROM attendance
//   WHERE date = (SELECT MAX(date) FROM attendance WHERE date <= CURRENT_DATE)
// `),
//     ]);

//     const [
//       studentsRes,
//       teachersRes,
//       parentsRes,
//       attendanceRes,
//       feesRes,
//       weeklyAttendanceRes,
//     ] = results.map(r => r.status === 'fulfilled' ? r.value : { rows: [{ count: 0 }] });

//     res.json({
//       stats: {
//         students: Number(studentsRes.rows[0]?.count || 0),
//         teachers: Number(teachersRes.rows[0]?.count || 0),
//         parents: Number(parentsRes.rows[0]?.count || 0),
//         attendanceRate: Number(attendanceRes.rows[0]?.rate || 0),
//         pendingFees: Number(feesRes.rows[0]?.pending || 0),
//         overdueFees: Number(feesRes.rows[0]?.overdue || 0),
//       },
//       charts: {
//         weeklyAttendance: weeklyAttendanceRes.rows || [],
//       },
//     });
//   } catch (err) {
//     console.error("Admin summary error:", err);
//     res.status(500).json({ error: "Failed to load dashboard summary" });
//   }
// };


// dashboardController.getAdminDashboardSummary = async (req, res) => {
//   try {
//     const results = await Promise.allSettled([
//       // Students
//       pool.query("SELECT COUNT(*) AS count FROM students"),

//       // Teachers
//       pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'teacher'"),

//       // Parents
//       pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'parent'"),

//       // Fees summary
//       pool.query(`
//         SELECT 
//           COALESCE(SUM(total_due - amount_paid), 0) AS pending,
//           COUNT(*) FILTER (
//             WHERE (total_due - amount_paid) > 0 
//             AND last_updated < CURRENT_DATE - INTERVAL '30 days'
//           ) AS overdue
//         FROM fees
//         WHERE status != 'paid'
//       `),

//       // Latest attendance rate (most recent day with data)
//       pool.query(`
//         WITH latest_date AS (
//           SELECT MAX(date) AS max_date 
//           FROM attendance 
//           WHERE date <= CURRENT_DATE
//         )
//         SELECT COALESCE(ROUND(AVG(CASE WHEN status = 'present' THEN 1 ELSE 0 END) * 100, 1), 0) AS rate
//         FROM attendance
//         WHERE date = (SELECT max_date FROM latest_date)
//       `),

//       // Weekly attendance trend (last 7 days, even if some days have no data)
//       pool.query(`
//         SELECT 
//           TO_CHAR(date, 'Dy') AS day,
//           COALESCE(COUNT(*) FILTER (WHERE status = 'present'), 0) AS present,
//           COALESCE(COUNT(*) FILTER (WHERE status = 'absent'), 0) AS absent
//         FROM attendance
//         WHERE date >= CURRENT_DATE - INTERVAL '7 days'
//         GROUP BY date
//         ORDER BY date DESC
//         LIMIT 7
//       `),
//     ]);

//     const [
//       studentsRes,
//       teachersRes,
//       parentsRes,
//       feesRes,
//       latestAttendanceRes,
//       weeklyAttendanceRes,
//     ] = results.map(r => r.status === 'fulfilled' ? r.value : { rows: [{ count: 0 }] });

//     res.json({
//       stats: {
//         students: Number(studentsRes.rows[0]?.count || 0),
//         teachers: Number(teachersRes.rows[0]?.count || 0),
//         parents: Number(parentsRes.rows[0]?.count || 0),
//         attendanceRate: Number(latestAttendanceRes.rows[0]?.rate || 0),
//         pendingFees: Number(feesRes.rows[0]?.pending || 0),
//         overdueFees: Number(feesRes.rows[0]?.overdue || 0),
//       },
//       charts: {
//         weeklyAttendance: weeklyAttendanceRes.rows || [],
//       },
//       meta: {
//         // Optional: for debugging / future use
//         latestAttendanceDate: latestAttendanceRes.rows[0]?.date || null,
//       },
//     });
//   } catch (err) {
//     console.error("Admin summary error:", err);
//     res.status(500).json({ error: "Failed to load dashboard summary" });
//   }
// };

// dashboardController.getAdminDashboardSummary = async (req, res) => {
//   try {
//     const results = await Promise.allSettled([
//       // Students
//       pool.query("SELECT COUNT(*) AS count FROM students"),

//       // Teachers
//       pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'teacher'"),

//       // Parents
//       pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'parent'"),

//       // Fees summary
//       pool.query(`
//         SELECT 
//           COALESCE(SUM(total_due - amount_paid), 0) AS pending,
//           COUNT(*) FILTER (
//             WHERE (total_due - amount_paid) > 0 
//             AND last_updated < CURRENT_DATE - INTERVAL '30 days'
//           ) AS overdue
//         FROM fees
//         WHERE status != 'paid'
//       `),

//       // Latest attendance rate (most recent day with data)
//     //   pool.query(`
//     //     WITH latest_date AS (
//     //       SELECT MAX(date) AS max_date 
//     //       FROM attendance 
//     //       WHERE date <= CURRENT_DATE
//     //     )
//     //     SELECT 
//     //       COALESCE(ROUND(AVG(CASE WHEN status = 'present' THEN 1 ELSE 0 END) * 100, 1), 0) AS rate,
//     //       (SELECT max_date FROM latest_date) AS date
//     //     FROM attendance
//     //     WHERE date = (SELECT max_date FROM latest_date)
//     //   `),
// // Latest attendance rate (most recent recorded day)
// pool.query(`
//   WITH latest_date AS (
//     SELECT MAX(date) AS max_date 
//     FROM attendance
//   )
//   SELECT 
//     COALESCE(ROUND(AVG(CASE WHEN status = 'present' THEN 1 ELSE 0 END) * 100, 1), 0) AS rate,
//     (SELECT max_date FROM latest_date) AS date
//   FROM attendance
//   WHERE date = (SELECT max_date FROM latest_date)
// `),

//       // Weekly attendance trend (last 7 days)
//       pool.query(`
//         SELECT 
//           TO_CHAR(date, 'Dy') AS day,
//           COALESCE(COUNT(*) FILTER (WHERE status = 'present'), 0) AS present,
//           COALESCE(COUNT(*) FILTER (WHERE status = 'absent'), 0) AS absent
//         FROM attendance
//         WHERE date >= CURRENT_DATE - INTERVAL '7 days'
//         GROUP BY date
//         ORDER BY date DESC
//         LIMIT 7
//       `),
//     ]);

//     const [
//       studentsRes,
//       teachersRes,
//       parentsRes,
//       feesRes,
//       latestAttendanceRes,
//       weeklyAttendanceRes,
//     ] = results.map(r => r.status === 'fulfilled' ? r.value : { rows: [{ count: 0 }] });

//     res.json({
//       stats: {
//         students: Number(studentsRes.rows[0]?.count || 0),
//         teachers: Number(teachersRes.rows[0]?.count || 0),
//         parents: Number(parentsRes.rows[0]?.count || 0),
//         attendanceRate: Number(latestAttendanceRes.rows[0]?.rate || 0),
//         pendingFees: Number(feesRes.rows[0]?.pending || 0),
//         overdueFees: Number(feesRes.rows[0]?.overdue || 0),
//       },
//       charts: {
//         weeklyAttendance: weeklyAttendanceRes.rows || [],
//       },
//       meta: {
//         latestAttendanceDate: latestAttendanceRes.rows[0]?.date || null,
//       },
//     });
//   } catch (err) {
//     console.error("Admin summary error:", err);
//     res.status(500).json({ error: "Failed to load dashboard summary" });
//   }
// };

// dashboardController.getAdminDashboardSummary = async (req, res) => {
//   try {
//     const results = await Promise.allSettled([
//       // Students
//       pool.query("SELECT COUNT(*) AS count FROM students"),

//       // Teachers
//       pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'teacher'"),

//       // Parents
//       pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'parent'"),

//       // Fees summary
//       pool.query(`
//         SELECT 
//           COALESCE(SUM(total_due - amount_paid), 0) AS pending,
//           COUNT(*) FILTER (
//             WHERE (total_due - amount_paid) > 0 
//             AND last_updated < CURRENT_DATE - INTERVAL '30 days'
//           ) AS overdue
//         FROM fees
//         WHERE status != 'paid'
//       `),

//       // Latest attendance rate (most recent day with data)
//       pool.query(`
//         WITH latest_date AS (
//           SELECT MAX(date) AS max_date 
//           FROM attendance 
//           WHERE date <= CURRENT_DATE
//         )
//         SELECT 
//           COALESCE(ROUND(AVG(CASE WHEN status = 'present' THEN 1 ELSE 0 END) * 100, 1), 0) AS rate,
//           (SELECT max_date FROM latest_date) AS latest_date
//         FROM attendance
//         WHERE date = (SELECT max_date FROM latest_date)
//       `),

//       // Weekly attendance trend (last 7 days)
//       pool.query(`
//         SELECT 
//           TO_CHAR(date, 'Dy') AS day,
//           COALESCE(COUNT(*) FILTER (WHERE status = 'present'), 0) AS present,
//           COALESCE(COUNT(*) FILTER (WHERE status = 'absent'), 0) AS absent
//         FROM attendance
//         WHERE date >= CURRENT_DATE - INTERVAL '7 days'
//         GROUP BY date
//         ORDER BY date DESC
//         LIMIT 7
//       `),
//     ]);

//     const [
//       studentsRes,
//       teachersRes,
//       parentsRes,
//       feesRes,
//       latestAttendanceRes,   // This is now the correct one (latest date)
//       weeklyAttendanceRes,
//     ] = results.map(r => r.status === 'fulfilled' ? r.value : { rows: [{ count: 0 }] });

//     res.json({
//       stats: {
//         students: Number(studentsRes.rows[0]?.count || 0),
//         teachers: Number(teachersRes.rows[0]?.count || 0),
//         parents: Number(parentsRes.rows[0]?.count || 0),
//         attendanceRate: Number(latestAttendanceRes.rows[0]?.rate || 0),
//         pendingFees: Number(feesRes.rows[0]?.pending || 0),
//         overdueFees: Number(feesRes.rows[0]?.overdue || 0),
//       },
//       charts: {
//         weeklyAttendance: weeklyAttendanceRes.rows || [],
//       },
//       meta: {
//         latestAttendanceDate: latestAttendanceRes.rows[0]?.latest_date || null,
//       },
//     });
//   } catch (err) {
//     console.error("Admin summary error:", err);
//     res.status(500).json({ error: "Failed to load dashboard summary" });
//   }
// };


// dashboardController.getAdminDashboardSummary = async (req, res) => {
//   try {
//     const results = await Promise.allSettled([
//       // Students
//       pool.query("SELECT COUNT(*) AS count FROM students"),

//       // Teachers
//       pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'teacher'"),

//       // Parents
//       pool.query("SELECT COUNT(*) AS count FROM users WHERE role = 'parent'"),

//       // Fees summary
//       pool.query(`
//         SELECT 
//           COALESCE(SUM(total_due - amount_paid), 0) AS pending,
//           COUNT(*) FILTER (
//             WHERE (total_due - amount_paid) > 0 
//             AND last_updated < CURRENT_DATE - INTERVAL '30 days'
//           ) AS overdue
//         FROM fees
//         WHERE status != 'paid'
//       `),

//       // Monthly attendance rate trend (last 12 months)
//       // Add this query to Promise.allSettled
// // pool.query(`
// //   SELECT 
// //     TO_CHAR(date, 'Dy') AS day,
// //     ROUND(AVG(CASE WHEN status = 'present' THEN 1 ELSE 0 END) * 100, 1) AS rate
// //   FROM attendance
// //   WHERE date >= CURRENT_DATE - INTERVAL '7 days'
// //   GROUP BY date
// //   ORDER BY date DESC
// //   LIMIT 7
// // `),

// // Latest attendance rate (most recent day)
// pool.query(`
//   WITH latest_date AS (
//     SELECT MAX(date) AS max_date
//     FROM attendance
//     WHERE date <= CURRENT_DATE
//   )
//   SELECT
//     COALESCE(
//       ROUND(
//         CAST(
//           AVG(CASE WHEN LOWER(status) IN ('present', 'late') THEN 1 ELSE 0 END) * 100 AS NUMERIC),
//         1
//       ),
//       0
//     ) AS rate,
//     (SELECT max_date FROM latest_date) AS latest_date
//   FROM attendance
//   WHERE date = (SELECT max_date FROM latest_date)
// `),

// // // Then in response:
// // charts: {
// //   monthlyAttendanceTrend: monthlyAttendanceRes.rows || [],
// //   weeklyAttendanceTrend: weeklyAttendanceRes.rows || [],
// // },
//     ]);

//     const [
//       studentsRes,
//       teachersRes,
//       parentsRes,
//       feesRes,
//       monthlyAttendanceRes,
//     ] = results.map(r => r.status === 'fulfilled' ? r.value : { rows: [] });

//     res.json({
//       stats: {
//         students: Number(studentsRes.rows[0]?.count || 0),
//         teachers: Number(teachersRes.rows[0]?.count || 0),
//         parents: Number(parentsRes.rows[0]?.count || 0),
//         pendingFees: Number(feesRes.rows[0]?.pending || 0),
//         overdueFees: Number(feesRes.rows[0]?.overdue || 0),
//       },
//       charts: {
//         monthlyAttendanceTrend: monthlyAttendanceRes.rows || [],
//       },
//     });
//   } catch (err) {
//     console.error("Admin summary error:", err);
//     res.status(500).json({ error: "Failed to load dashboard summary" });
//   }
// };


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
    console.log("Monthly trend data:", monthlyTrendRes.rows);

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
