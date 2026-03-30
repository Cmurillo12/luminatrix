const fs = require('fs');
const path = require('path');

const clean = (f) => fs.readFileSync(path.join(__dirname, f)).toString('utf8').replace(/\x00/g, '').replace(/^\uFEFF/, '');
const b1 = clean('b1.js');
const b2 = clean('b2.js'); // Keep pointerdown - it's better for game responsiveness
const b3 = clean('b3.js'); // Keep pointerdown for buttons too

fs.writeFileSync(path.join(__dirname, 'bundle.js'), b1+'\n'+b2+'\n'+b3, 'utf8');
console.log('Rebuilt clean bundle.js successfully!');
