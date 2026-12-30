const fs = require("fs"); 
const content = fs.readFileSync("cases/dh-01/case.yml", "utf8"); 
const lines = content.split(/\r?\n/); 
console.log("=== actor: lucius ===");
for(let i = 0; i < lines.length; i++) {
  const line = lines[i].trim(); 
  if(line.includes("actor: lucius") || line.includes("actor: \"lucius\"")) {
    console.log((i+1) + ": " + lines[i].slice(0, 240));
  }
}
console.log("--- ALL lucius mentions ---");
for(let i = 0; i < lines.length; i++) {
  if(/lucius/i.test(lines[i])) {
    console.log((i+1) + ": " + lines[i].slice(0, 240));
  }
}

// Also look for truth section structure
console.log("--- truth section sample ---");
const truthMatch = content.match(/truth:[\s\S]{0,500}/);
if(truthMatch) console.log(truthMatch[0].slice(0, 500));

// Look for events with actor
console.log("--- events with actor field ---");
const actorPattern = /actor\s*:\s*["']?([^"']+)["']?/g;
let match;
while ((match = actorPattern.exec(content)) !== null) {
  if(match[1].includes("lucius") || match[1].toLowerCase().includes("lucius")) {
    console.log("Found actor at position " + match.index + ": " + match[0].slice(0, 120));
  }
}