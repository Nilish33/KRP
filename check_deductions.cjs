const fs = require("fs"); 
const c = fs.readFileSync("cases/dh-01/case.yml", "utf8"); 
const lines = c.split(/\r?\n/);

// Find the deductions section
let inDeductions = false;
let dedLine = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].trim() === "deductions:") {
    inDeductions = true;
    dedLine = i;
    break;
  }
}
if (inDeductions) {
  console.log("Deductions start at line " + (dedLine+1));
  // Print first 60 lines of deductions
  let end = Math.min(dedLine + 65, lines.length);
  for (let i = dedLine; i < end; i++) {
    console.log((i+1) + ": " + lines[i].slice(0, 200));
  }
} else {
  console.log("No deductions section found");
}