const fs = require("fs");
const path = require("path");

const dirs = [
  "c:\\Users\\devin\\Documents\\DEV\\fakemessage\\client\\src\\types",
  "c:\\Users\\devin\\Documents\\DEV\\fakemessage\\client\\src\\components\\simulator",
];

dirs.forEach((dir) => {
  try {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created: ${dir}`);
  } catch (e) {
    console.error(`Error creating ${dir}: ${e.message}`);
  }
});

console.log("All directories processed");
