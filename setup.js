const fs = require('fs');
const path = require('path');

// Create directories for testing
const dirs = ['./uploads', './data', './test'];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Create sample files with sensitive data
const sensitiveData = {
  database: {
    host: 'localhost',
    user: 'root',
    password: 'admin123',
    database: 'smelly_db'
  },
  api: {
    key: 'sk-1234567890abcdef',
    secret: 'secret123',
    token: 'token456'
  },
  admin: {
    username: 'admin',
    password: 'admin123',
    email: 'admin@example.com'
  }
};

fs.writeFileSync('./config.json', JSON.stringify(sensitiveData, null, 2));

// Create sample upload files
fs.writeFileSync('./uploads/sample.txt', 'This is a sample file');
fs.writeFileSync('./uploads/test.txt', 'Test file content');

// Create sample data files
fs.writeFileSync('./data/users.txt', 'user1,user2,user3');
fs.writeFileSync('./data/passwords.txt', 'password1,password2,password3');

// Create sample test files
fs.writeFileSync('./test/test.txt', 'Test file for path traversal');
fs.writeFileSync('./test/sensitive.txt', 'Sensitive test data');

console.log('Sample files created successfully!');
