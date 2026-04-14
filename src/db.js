const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "taskdb",
  password: "Cis2butene",
  port: 5432,
});

module.exports = pool;
