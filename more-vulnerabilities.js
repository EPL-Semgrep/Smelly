const express = require('express');
const BadSecurity = require('./bad-security');
const DatabaseManager = require('./database-manager');

const app = express();
const badSecurity = new BadSecurity();
const dbManager = new DatabaseManager();

app.use(express.json());

// More vulnerabilities
app.get('/vulnerable/:id', (req, res) => {
  const id = req.params.id;
  dbManager.getUserById(id).then(user => {
    res.json(user);
  }).catch(err => {
    res.status(500).send(err.message);
  });
});

app.post('/login-bad', (req, res) => {
  const { username, password } = req.body;
  if (badSecurity.authenticate(username, password)) {
    res.json({ token: badSecurity.generateToken() });
  } else {
    res.status(401).send('Unauthorized');
  }
});

app.post('/command', (req, res) => {
  const command = req.body.command;
  badSecurity.executeCommand(command);
  res.json({ message: 'Command executed' });
});

app.get('/file/:filename', (req, res) => {
  const filename = req.params.filename;
  try {
    const content = badSecurity.readFile(filename);
    res.send(content);
  } catch (err) {
    res.status(500).send('File not found');
  }
});

app.post('/eval', (req, res) => {
  const code = req.body.code;
  const result = badSecurity.deserialize(code);
  res.json({ result: result });
});

// Missing CSRF protection
app.post('/transfer', (req, res) => {
  const { from, to, amount } = req.body;
  res.json({ message: `Transferred ${amount} from ${from} to ${to}` });
});

// Insecure redirect
app.get('/redirect', (req, res) => {
  const url = req.query.url;
  res.redirect(url);
});

// Information leakage
app.get('/debug', (req, res) => {
  res.json({
    environment: process.env,
    version: process.version,
    platform: process.platform,
    memory: process.memoryUsage()
  });
});

app.listen(3001, () => {
  console.log('More vulnerable endpoints on port 3001');
});
