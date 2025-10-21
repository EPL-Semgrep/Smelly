const TestVulnerabilities = require('./test-vulnerabilities');

const testVulns = new TestVulnerabilities();

console.log('Testing vulnerabilities...');

// Test weak encryption
const encrypted = testVulns.encrypt('sensitive data');
console.log('Encrypted:', encrypted);

// Test hardcoded credentials
const creds = testVulns.getTestCredentials();
console.log('Credentials:', creds);

// Test SQL injection
const query = testVulns.testQuery("1 OR 1=1");
console.log('Query:', query);

// Test XSS
const html = testVulns.renderTestHtml('<script>alert("xss")</script>');
console.log('HTML:', html);

// Test weak hash
const hash = testVulns.testHash('password');
console.log('Hash:', hash);

// Test missing validation
const processed = testVulns.processUserInput('malicious input');
console.log('Processed:', processed);

// Test error handling
const error = testVulns.testErrorHandling();
console.log('Error:', error);

// Test session
const session = testVulns.testSession();
console.log('Session:', session);

// Test CORS
const cors = testVulns.testCORS();
console.log('CORS:', cors);

// Test headers
const headers = testVulns.testHeaders();
console.log('Headers:', headers);

console.log('All vulnerability tests completed!');
