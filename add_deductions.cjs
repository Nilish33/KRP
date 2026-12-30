const fs = require("fs"); 
let c = fs.readFileSync("cases/dh-01/case.yml", "utf8"); 
let lines = c.split(/\r?\n/);

// Find the line number after "deaths_unresolved" deduction
let targetLine = -1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].trim() === "  deaths_unresolved:") {
    // Check if this is the right one (the one at the end of deductions)
    // Look a few lines below to confirm
    let after = lines.slice(i, i+10).join("\n");
    if (after.includes("flags:") || after.includes("affordances:")) {
      targetLine = i;
      break;
    }
  }
}

// If not found, search for "killer_established"
if (targetLine === -1) {
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes("deaths_unresolved") && lines[i+1]?.includes("conclude:")) {
      targetLine = i;
      break;
    }
  }
}

if (targetLine === -1) {
  console.log("Could not find deaths_unresolved deduction line");
  process.exit(1);
}

console.log("Found deaths_unresolved at line " + (targetLine+1));

// The new deductions to add
const newDeductions = [
  "  orlev_k14_act:",
  "    require: [k14_spell_trace, orlev_wand_prior, edward_died, death_scene_protocol]",
  "    conclude: {actor: orlev, act: avada-kedavra, place: k14, time: \"23:50\", weapon: orlev-wand, theft: unestablished}",
  "    prove:",
  "      any:",
  "        - [k14_spell_trace.signature, orlev_wand_prior.findings.last_two_spells, orlev_wand_prior.findings.signature_match]",
  "        - [edward_died, death_scene_protocol.killer_established]",
  "",
  "  orlev_b17_act:",
  "    require: [b17_spell_trace, orlev_wand_prior, oscar_radio_audio, oscar_died, death_scene_protocol]",
  "    conclude: {actor: orlev, act: avada-kedavra, place: b17-corridor, time: \"23:55\", weapon: orlev-wand, theft: unestablished}",
  "    prove:",
  "      any:",
  "        - [b17_spell_trace.signature, orlev_wand_prior.findings.signature_match]",
  "        - [oscar_radio_audio.findings.contains_spell, oscar_radio_audio.findings.oscar_until]",
  "        - [oscar_died, death_scene_protocol.killer_established]",
  "",
  "  orlev_culprit:",
  "    require: [orlev_k14_act, orlev_b17_act]",
  "    conclude: {actor: orlev, responsible_for: [edward, oscar], deaths_linked_to_bw1: unestablished, theft: unestablished, knowledge_of_thief: unestablished}",
  "",
].join("\n");

// Insert after the deaths_unresolved deduction
// Find the exact insertion point - after the prove section of deaths_unresolved and before flags
let insertPos = targetLine + 1; // start of deaths_unresolved
// Actually, let me find where deaths_unresolved ends (before flags)
// Look for the pattern: conclude + prove, then blank line, then flags
let searchFrom = targetLine;
for (let i = searchFrom; i < lines.length; i++) {
  if (lines[i].includes("flags:")) {
    // Insert before this line
    targetLine = i;
    break;
  }
}

console.log("Insertion point: line " + (targetLine+1));

// Insert the new deductions
lines.splice(targetLine, 0, newDeductions);

fs.writeFileSync("cases/dh-01/case.yml", lines.join("\r\n"));
console.log("New deductions added successfully");

// Verify by checking the file
let verify = fs.readFileSync("cases/dh-01/case.yml", "utf8");
let vLines = verify.split(/\r?\n/);
let inNew = false;
let count = 0;
for (let i = 0; i < vLines.length; i++) {
  if (vLines[i].includes("orlev_k14_act") || vLines[i].includes("orlev_b17_act") || vLines[i].includes("orlev_culprit")) {
    console.log((i+1) + ": " + vLines[i].slice(0, 150));
    count++;
  }
}
console.log("Found " + count + " new deduction lines");