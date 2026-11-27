// Copies PeerJS into www/ so the app works from bundled local files.
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '..', 'node_modules', 'peerjs', 'dist', 'peerjs.min.js');
const dst = path.join(__dirname, '..', 'www', 'peerjs.min.js');
if (!fs.existsSync(src)) {
  console.error('peerjs not installed. Run: npm install');
  process.exit(1);
}
fs.copyFileSync(src, dst);
console.log('Copied peerjs.min.js to www/');
