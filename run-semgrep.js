const { exec } = require('child_process');

console.log('Running Semgrep on Smelly project...');

exec('semgrep --config=auto .', (error, stdout, stderr) => {
  if (error) {
    console.error('Error running Semgrep:', error);
    return;
  }
  
  if (stderr) {
    console.error('Semgrep stderr:', stderr);
  }
  
  console.log('Semgrep output:');
  console.log(stdout);
});

console.log('You can also run: semgrep --config=auto .');
console.log('Or use the custom config: semgrep --config=semgrep.yml .');
