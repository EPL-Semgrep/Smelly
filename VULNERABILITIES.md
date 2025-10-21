# Smelly Project - Vulnerability Summary

This project contains the following intentional vulnerabilities and code smells:

## Security Vulnerabilities

### 1. SQL Injection
- **Files**: `index.js`, `database-manager.js`
- **Examples**: 
  - `SELECT * FROM users WHERE id = ${userId}`
  - `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`
- **Risk**: High - Can lead to data breach, data manipulation

### 2. Cross-Site Scripting (XSS)
- **Files**: `index.js`, `test-vulnerabilities.js`
- **Examples**:
  - `res.send(\`<h1>Search Results for: ${searchTerm}</h1>\`)`
  - `document.write("You searched for: ${searchTerm}")`
- **Risk**: High - Can lead to session hijacking, data theft

### 3. Path Traversal
- **Files**: `index.js`, `bad-security.js`, `test-vulnerabilities.js`
- **Examples**:
  - `fs.readFile(\`./uploads/${filename}\`, 'utf8')`
  - `fs.readFileSync(\`./data/${filename}\`, 'utf8')`
- **Risk**: High - Can lead to unauthorized file access

### 4. Command Injection
- **Files**: `index.js`, `bad-security.js`, `test-vulnerabilities.js`
- **Examples**:
  - `exec(\`ping -c 4 ${host}\`)`
  - `exec(\`echo ${input}\`)`
- **Risk**: Critical - Can lead to system compromise

### 5. Unsafe Deserialization
- **Files**: `index.js`, `bad-security.js`, `more-vulnerabilities.js`
- **Examples**:
  - `eval(serializedData)`
  - `eval(code)`
- **Risk**: Critical - Can lead to remote code execution

### 6. Hardcoded Secrets
- **Files**: All files
- **Examples**:
  - `const DB_PASSWORD = "admin123"`
  - `const API_KEY = "sk-1234567890abcdef"`
  - `const JWT_SECRET = "mysecretkey"`
- **Risk**: High - Can lead to unauthorized access

### 7. Weak Cryptographic Practices
- **Files**: `index.js`, `test-vulnerabilities.js`
- **Examples**:
  - `crypto.createHash('md5')`
  - `crypto.createHash('sha1')`
  - `Math.random()` for security purposes
- **Risk**: Medium - Can lead to password cracking

### 8. Missing Authentication
- **Files**: `index.js`, `more-vulnerabilities.js`
- **Examples**:
  - `/admin` endpoint without authentication
  - Missing CSRF protection
- **Risk**: High - Can lead to unauthorized access

### 9. Information Disclosure
- **Files**: `index.js`, `more-vulnerabilities.js`, `test-vulnerabilities.js`
- **Examples**:
  - Error messages with sensitive data
  - Debug endpoints exposing system info
- **Risk**: Medium - Can aid attackers

### 10. Race Conditions
- **Files**: `index.js`
- **Examples**:
  - Counter increment without synchronization
- **Risk**: Medium - Can lead to data inconsistency

## Code Smells

### 1. Poor Error Handling
- Missing try-catch blocks
- Generic error messages
- No input validation

### 2. Hardcoded Values
- Database credentials
- API keys
- Configuration values

### 3. Missing Security Headers
- No CSP headers
- Missing X-Frame-Options
- No HSTS headers

### 4. Insecure Session Management
- Weak session ID generation
- Missing session timeout
- Insecure cookie settings

### 5. CORS Misconfiguration
- Wildcard CORS policy
- Credentials with wildcard origin

## Semgrep Detection

Run Semgrep to detect these vulnerabilities:
```bash
semgrep --config=auto .
semgrep --config=semgrep.yml .
```

## Files Structure
```
smelly/
├── package.json
├── index.js (main server)
├── bad-security.js (security class)
├── database-manager.js (database operations)
├── more-vulnerabilities.js (additional endpoints)
├── test-vulnerabilities.js (test class)
├── test.js (test runner)
├── setup.js (setup script)
├── run-semgrep.js (semgrep runner)
├── semgrep.yml (custom semgrep config)
├── README.md
└── config.json (sample config with secrets)
```

## Warning
This project is for educational purposes only. Never use this code in production!
