/*
const crypto = require('crypto');

const message = "Hello World";
const hash = crypto.createHash('sha256').update(message).digest('hex');

console.log(hash);
// Output: a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b...
*/

const crypto = require('crypto');

const message = "Hello World";
const salt = crypto.randomBytes(16).toString('hex'); // generate 16-byte random salt
const ownsalt = "iwafibadibakuweu2h3iuh123u1iy54b12iu3nb1u2nedi"

// Simple salt
const hash = crypto.createHash('sha256').update(message + ownsalt).digest('hex');

// Using HMAC (salt as key)
const hash2 = crypto.createHmac('sha256', ownsalt).update(message).digest('hex');

console.log("Salt:", salt);
console.log("Hash:", hash);
console.log("Hash2:", hash2);

