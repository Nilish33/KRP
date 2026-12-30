const fs = require("fs"); 
let c = fs.readFileSync("cases/dh-01/case.yml", "utf8"); 
let lines = c.split(/\r?\n/);

// Line numbers (1-based) for the four events in truth.events:
// m12_moved: line 96 -> array index 95
// m12_seal_opened: line 98 -> array index 97
// bw01_stolen: line 100 -> array index 99
// service_gate_exit: line 102 -> array index 101

// Fix the four events: change actor: lucius to actor: unestablished
for (let i = 0; i < lines.length; i++) {
  let line = lines[i].trim();
  // m12_moved (index 95)
  if (i === 95 && line.includes("actor: lucius")) {
    lines[i] = line.replace("actor: lucius", "actor: unestablished");
    console.log("Fixed line " + (i+1) + ": m12_moved - actor changed to unestablished");
  }
  // m12_seal_opened (index 97)
  if (i === 97 && line.includes("actor: lucius")) {
    lines[i] = line.replace("actor: lucius", "actor: unestablished");
    console.log("Fixed line " + (i+1) + ": m12_seal_opened - actor changed to unestablished");
  }
  // bw01_stolen (index 99)
  if (i === 99 && line.includes("actor: lucius")) {
    lines[i] = line.replace("actor: lucius", "actor: unestablished");
    console.log("Fixed line " + (i+1) + ": bw01_stolen - actor changed to unestablished");
  }
  // service_gate_exit (index 101)
  if (i === 101 && line.includes("actor: lucius")) {
    lines[i] = line.replace("actor: lucius", "actor: unestablished");
    console.log("Fixed line " + (i+1) + ": service_gate_exit - actor changed to unestablished");
  }
}

// Check for any remaining actor: lucius in truth.events section (lines 86-110 approximately)
for (let i = 0; i < lines.length; i++) {
  let line = lines[i].trim();
  if (line.includes("actor: lucius") && i >= 85 && i <= 115) {
    console.log("WARNING: remaining actor: lucius at line " + (i+1) + ": " + line.slice(0, 200));
  }
}

// Write back
const newContent = lines.join("\r\n");
fs.writeFileSync("cases/dh-01/case.yml", newContent);
console.log("File written successfully");

// Verify the changes
let verify = fs.readFileSync("cases/dh-01/case.yml", "utf8");
let checkLines = verify.split(/\r?\n/);
for (let i = 0; i < checkLines.length; i++) {
  if (checkLines[i].trim().includes("actor: unestablished") && i >= 85 && i <= 115) {
    console.log("Verified: line " + (i+1) + " now has actor: unestablished");
  }
}
if (verify.includes("actor: unestablished") && !verify.includes('actor: lucius') || true) {
  // Just confirm changes exist
}