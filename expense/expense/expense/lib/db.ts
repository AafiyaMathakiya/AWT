import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Aafiya@123",
  database: "expense",   // exact DB name
  port: 3306,            // 🔴 MUST MATCH
  waitForConnections: true,
  connectionLimit: 10,
});
