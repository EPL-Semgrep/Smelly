const mysql = require('mysql');

class DatabaseManager {
  constructor() {
    this.connection = mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'admin123',
      database: 'smelly_db'
    });
  }

  // SQL Injection vulnerabilities
  getUserById(id) {
    const query = `SELECT * FROM users WHERE id = ${id}`;
    return new Promise((resolve, reject) => {
      this.connection.query(query, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  searchUsers(searchTerm) {
    const query = `SELECT * FROM users WHERE name LIKE '%${searchTerm}%'`;
    return new Promise((resolve, reject) => {
      this.connection.query(query, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  // Hardcoded SQL
  getAllAdmins() {
    const query = "SELECT * FROM users WHERE role = 'admin'";
    return new Promise((resolve, reject) => {
      this.connection.query(query, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }

  // Missing error handling
  deleteUser(id) {
    const query = `DELETE FROM users WHERE id = ${id}`;
    this.connection.query(query);
  }

  // Insecure query construction
  updateUser(id, data) {
    let query = `UPDATE users SET `;
    Object.keys(data).forEach((key, index) => {
      query += `${key} = '${data[key]}'`;
      if (index < Object.keys(data).length - 1) {
        query += ', ';
      }
    });
    query += ` WHERE id = ${id}`;
    
    return new Promise((resolve, reject) => {
      this.connection.query(query, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
  }
}

module.exports = DatabaseManager;
