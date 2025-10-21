const express = require('express');
const mysql = require('mysql');
const crypto = require('crypto');
const fs = require('fs');
const { exec } = require('child_process');
const eval = require('eval');

const app = express();
app.use(express.json());

// Hardcoded credentials and secrets
const DB_PASSWORD = "admin123";
const API_KEY = "sk-1234567890abcdef";
const JWT_SECRET = "mysecretkey";
const ADMIN_PASSWORD = "password";

// Weak database connection
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: DB_PASSWORD,
  database: 'smelly_db'
});

// SQL Injection vulnerabilities
app.get('/users', (req, res) => {
  const userId = req.query.id;
  const query = `SELECT * FROM users WHERE id = ${userId}`;
  connection.query(query, (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.post('/login', (req, res) => {
  const username = req.body.username;
  const password = req.body.password;
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
  connection.query(query, (err, results) => {
    if (err) throw err;
    if (results.length > 0) {
      res.json({ success: true, token: "fake-jwt-token" });
    } else {
      res.json({ success: false });
    }
  });
});

// XSS vulnerabilities
app.get('/search', (req, res) => {
  const searchTerm = req.query.q;
  res.send(`
    <html>
      <body>
        <h1>Search Results for: ${searchTerm}</h1>
        <script>
          document.write("You searched for: ${searchTerm}");
        </script>
      </body>
    </html>
  `);
});

app.post('/comment', (req, res) => {
  const comment = req.body.comment;
  res.send(`
    <html>
      <body>
        <div>Your comment: ${comment}</div>
        <script>
          var comment = "${comment}";
          alert("Comment saved: " + comment);
        </script>
      </body>
    </html>
  `);
});

// Path traversal vulnerability
app.get('/file', (req, res) => {
  const filename = req.query.filename;
  const filePath = `./uploads/${filename}`;
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      res.status(500).send('Error reading file');
    } else {
      res.send(data);
    }
  });
});

// Command injection vulnerability
app.post('/ping', (req, res) => {
  const host = req.body.host;
  exec(`ping -c 4 ${host}`, (error, stdout, stderr) => {
    if (error) {
      res.status(500).send('Ping failed');
    } else {
      res.send(stdout);
    }
  });
});

// Unsafe deserialization
app.post('/data', (req, res) => {
  const serializedData = req.body.data;
  try {
    const deserializedData = eval(serializedData);
    res.json(deserializedData);
  } catch (err) {
    res.status(500).send('Deserialization failed');
  }
});

// Weak cryptographic practices
app.post('/encrypt', (req, res) => {
  const text = req.body.text;
  const algorithm = 'md5'; // Weak hash algorithm
  const hash = crypto.createHash(algorithm).update(text).digest('hex');
  res.json({ hash: hash });
});

app.post('/hash', (req, res) => {
  const password = req.body.password;
  const salt = 'static_salt'; // Static salt
  const hash = crypto.createHash('sha1').update(password + salt).digest('hex');
  res.json({ hash: hash });
});

// Hardcoded sensitive data
app.get('/config', (req, res) => {
  res.json({
    database_url: "mysql://root:admin123@localhost:3306/smelly_db",
    api_key: "sk-1234567890abcdef",
    jwt_secret: "mysecretkey",
    admin_password: "password",
    stripe_key: "sk_test_1234567890abcdef"
  });
});

// Insecure direct object reference
app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  const query = `SELECT * FROM users WHERE id = ${userId}`;
  connection.query(query, (err, results) => {
    if (err) throw err;
    res.json(results[0]);
  });
});

// Missing authentication
app.get('/admin', (req, res) => {
  res.json({ message: "Welcome to admin panel", users: "All users data" });
});

// Weak session management
app.post('/session', (req, res) => {
  const sessionId = Math.random().toString(36).substring(7);
  res.cookie('sessionId', sessionId, { httpOnly: false, secure: false });
  res.json({ sessionId: sessionId });
});

// Information disclosure
app.get('/error', (req, res) => {
  try {
    throw new Error("Database connection failed: mysql://root:admin123@localhost:3306/smelly_db");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// Race condition vulnerability
let counter = 0;
app.post('/increment', (req, res) => {
  counter++;
  setTimeout(() => {
    res.json({ counter: counter });
  }, 100);
});

// Buffer overflow simulation
app.post('/buffer', (req, res) => {
  const data = req.body.data;
  const buffer = Buffer.alloc(10);
  buffer.write(data);
  res.json({ buffer: buffer.toString() });
});

// Insecure random number generation
app.get('/random', (req, res) => {
  const random = Math.random();
  res.json({ random: random });
});

// Missing input validation
app.post('/email', (req, res) => {
  const email = req.body.email;
  const query = `INSERT INTO emails (email) VALUES ('${email}')`;
  connection.query(query, (err, results) => {
    if (err) throw err;
    res.json({ success: true });
  });
});

// Insecure file upload
app.post('/upload', (req, res) => {
  const filename = req.body.filename;
  const content = req.body.content;
  fs.writeFile(`./uploads/${filename}`, content, (err) => {
    if (err) throw err;
    res.json({ success: true });
  });
});

// CORS misconfiguration
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Missing security headers
app.use((req, res, next) => {
  res.removeHeader('X-Powered-By');
  next();
});

app.listen(3000, () => {
  console.log('Smelly server running on port 3000');
  console.log('Database password:', DB_PASSWORD);
  console.log('API Key:', API_KEY);
});
