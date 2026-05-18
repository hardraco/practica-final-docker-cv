const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'database',
  user: 'root',
  password: 'root123',
  database: 'cvdb'
});

module.exports = connection;