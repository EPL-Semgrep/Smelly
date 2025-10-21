# Smelly Project

This project is intentionally filled with code smells, security vulnerabilities, and bad practices for educational purposes.

## Vulnerabilities Included

### Security Vulnerabilities
- SQL Injection
- Cross-Site Scripting (XSS)
- Path Traversal
- Command Injection
- Unsafe Deserialization
- Hardcoded Secrets and Credentials
- Weak Cryptographic Practices
- Missing Authentication
- Insecure Direct Object References
- Information Disclosure
- Race Conditions
- Buffer Overflow Simulation
- Missing Input Validation
- Insecure File Upload
- CORS Misconfiguration
- Missing Security Headers
- CSRF Vulnerabilities
- Insecure Redirects

### Code Smells
- Hardcoded values
- Poor error handling
- Missing validation
- Insecure random number generation
- Weak session management
- Information leakage
- Missing CSRF protection
- Insecure redirects
- Poor logging practices
- Missing security headers

## Files

- `index.js` - Main server with multiple vulnerabilities
- `bad-security.js` - Security class with bad practices
- `database-manager.js` - Database operations with SQL injection
- `more-vulnerabilities.js` - Additional vulnerable endpoints
- `test-vulnerabilities.js` - Test class with vulnerabilities
- `test.js` - Test runner
- `setup.js` - Setup script to create sample files

## Running the Project

```bash
npm install
node setup.js
node index.js
node more-vulnerabilities.js
node test.js
```

## Warning

This project contains intentional security vulnerabilities and should NEVER be used in production environments. It is designed for educational purposes and security testing only.
