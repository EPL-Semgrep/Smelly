const crypto = require('crypto');
const fs = require('fs');
const { exec } = require('child_process');

class BadSecurity {
  constructor() {
    this.secrets = {
      password: "admin123",
      apiKey: "sk-1234567890abcdef",
      jwtSecret: "mysecretkey"
    };
  }

  // Weak password hashing
  hashPassword(password) {
    return crypto.createHash('md5').update(password).digest('hex');
  }

  // Hardcoded credentials
  authenticate(username, password) {
    if (username === "admin" && password === "admin123") {
      return true;
    }
    return false;
  }

  // Command injection
  executeCommand(command) {
    exec(command, (error, stdout, stderr) => {
      console.log(stdout);
    });
  }

  // Path traversal
  readFile(filename) {
    return fs.readFileSync(`./data/${filename}`, 'utf8');
  }

  // Weak random generation
  generateToken() {
    return Math.random().toString(36);
  }

  // Insecure deserialization
  deserialize(data) {
    return eval(data);
  }
}

module.exports = BadSecurity;
