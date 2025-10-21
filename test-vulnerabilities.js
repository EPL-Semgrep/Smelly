const crypto = require('crypto');
const fs = require('fs');

// Test file with vulnerabilities
class TestVulnerabilities {
  constructor() {
    this.secretKey = "test123";
    this.adminPassword = "admin";
  }

  // Weak encryption
  encrypt(data) {
    const cipher = crypto.createCipheriv('aes-128-cbc', Buffer.from(this.secretKey.padEnd(16)), Buffer.alloc(16));
    let encrypted = cipher.update(data, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    return encrypted;
  }

  // Hardcoded test data
  getTestCredentials() {
    return {
      username: "testuser",
      password: "testpass",
      apiKey: "test-api-key-12345"
    };
  }

  // Insecure file operations
  writeSensitiveData(data) {
    fs.writeFileSync('./sensitive.txt', data);
  }

  // Weak random
  generateId() {
    return Math.floor(Math.random() * 1000000);
  }

  // SQL injection in test
  testQuery(userId) {
    return `SELECT * FROM test_users WHERE id = ${userId}`;
  }

  // XSS in test
  renderTestHtml(input) {
    return `<div>Test result: ${input}</div>`;
  }

  // Command injection test
  testCommand(input) {
    const { exec } = require('child_process');
    exec(`echo ${input}`);
  }

  // Path traversal test
  testFileRead(filename) {
    return fs.readFileSync(`./test/${filename}`, 'utf8');
  }

  // Unsafe eval test
  testEval(code) {
    return eval(code);
  }

  // Weak hash test
  testHash(input) {
    return crypto.createHash('md5').update(input).digest('hex');
  }

  // Missing validation test
  processUserInput(input) {
    return input;
  }

  // Race condition test
  async testRaceCondition() {
    let counter = 0;
    for (let i = 0; i < 1000; i++) {
      counter++;
    }
    return counter;
  }

  // Buffer overflow simulation
  testBuffer(data) {
    const buffer = Buffer.alloc(5);
    buffer.write(data);
    return buffer.toString();
  }

  // Information disclosure test
  testErrorHandling() {
    try {
      throw new Error("Database connection failed: mysql://root:password@localhost:3306/test");
    } catch (err) {
      return err.message;
    }
  }

  // Insecure deserialization test
  testDeserialization(data) {
    return JSON.parse(data);
  }

  // Missing authentication test
  testAdminAccess() {
    return "Admin data accessed";
  }

  // Weak session test
  testSession() {
    return Math.random().toString(36);
  }

  // CORS misconfiguration test
  testCORS() {
    return {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Credentials': true
    };
  }

  // Missing security headers test
  testHeaders() {
    return {
      'X-Powered-By': 'Express',
      'Server': 'Apache/2.4.41'
    };
  }
}

module.exports = TestVulnerabilities;
