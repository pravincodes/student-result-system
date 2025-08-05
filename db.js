const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Pravin@ab4827', // add your password
  database: 'studentdb'
});

connection.connect((err) => {
  if (err) throw err;
  console.log("✅ Connected to MySQL Database!");
});

module.exports = connection;
