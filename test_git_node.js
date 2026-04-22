
const { execSync } = require('child_process');
try {
    const output = execSync('git --version').toString();
    console.log(output);
} catch (e) {
    console.error('Git not found via Node:', e.message);
}
