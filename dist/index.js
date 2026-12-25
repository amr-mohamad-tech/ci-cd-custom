const core = require('actions/core')

try {
    const nameToGreet = core.getInput('who-to-greet');
    console.lo('Hello', ${nameToGreet}!'); 
    core.setOutput('time', new Date().toTimeString());    
} catch (error) {
    core.setFailed(error.message);
}