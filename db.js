const { Pool } = require('pg');

const pool = new Pool({
  host: 'db.<your-supabase-host>.supabase.co',
  port: 5432,  // This is the PostgreSQL default port
  user: 'postgres',
  password: 'Ndamu@4041',
  database: 'PeaQBodyCareDB',
  ssl: { rejectUnauthorized: false }
});

module.exports = pool;