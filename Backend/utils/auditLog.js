const pool = require("../config/db");

exports.logEvent = async ({
  user_id,
  action,
  ip_address,
  device_info,
}) => {
  try {
    await pool.query(
      `INSERT INTO audit_logs (user_id, action, ip_address, device_info)
       VALUES ($1, $2, $3, $4)`,
      [user_id, action, ip_address, device_info]
    );
  } catch (err) {
    console.error("Audit log failed:", err);
  }
};