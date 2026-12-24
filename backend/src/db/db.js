const mysql = require("mysql2/promise")

// Un pool permite que cada transacción use su propia conexión
module.exports = mysql.createPool({
  host:     process.env.DB_HOST || "localhost",
  port:     Number(process.env.DB_PORT) || 3306,
  user:     process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "tienda_deportiva",
  decimalNumbers: true
})
