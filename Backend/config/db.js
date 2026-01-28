// config/db.js
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // required for Neon SSL
  },
});

// Test database connection
pool.connect()
  .then(client => {
    console.log('✅ Connected to PostgreSQL (Neon)');
    client.release();
  })
  .catch(err => {
    console.error('❌ Database connection error:', err.message);
  });

module.exports = pool;
module