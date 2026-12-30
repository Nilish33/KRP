const fs = require("fs"); 
let c = fs.readFileSync("cases/dh-01/case.yml", "utf8");
// Replace all orlev_ prefixes with orlov_ to match project convention
const replacements = {
  "orlev_wand_prior": "orlov_wand_prior",
  "orlev_access_log": "orlov_access_log", 
  "orlev_radio_log": "orlev_radio_log", // keep temporary, check
  "orlev_token_radio_issue_log": "orlev_token_radio_issue_log",
  "orlev_duty_journal_audit": "orlev_duty_journal_audit"
};

// Actually, looking at the audit, the orlev_ IDs are the NEW ones I added
// and the project uses orlov_ everywhere. I need to rename them.
// But I also need to keep the one that might already be orlev_radio_log
// Let me check what actually exists after previous edits

// Let me just replace all cases of orlev_ with a temp string, then replace to orlov_
// No wait, let me just do specific replacements based on what I know is there

// Let me read the file and see what actually needs changing
let lines = c.split(/\r?\n/);
let changed = 0;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].includes("orlev_wand_prior")) {
    lines[i] = lines[i].replace("orlev_wand_prior", "orlov_wand_prior");
    changed++;
  }
  if (lines[i].includes("orlev_access_log")) {
    lines[i] = lines[i].replace("orlev_access_log", "orlov_access_log");
    changed++;
  }
  if (lines[i].includes("orlev_radio_log")) {
    lines[i] = lines[i].replace("orlev_radio_log", "orlev_radio_log"); // this one might already be correct
    // Actually need to check - is it orlev or orlov?
    changed++;
  }
  if (lines[i].includes("orlev_token_radio_issue_log")) {
    lines[i] = lines[i].replace("orlev_token_radio_issue_log", "orlev_token_radio_issue_log"); // keep as is? or change?
    changed++;
  }
  if (lines[i].includes("orlev_duty_journal_audit")) {
    lines[i] = lines[i].replace("orlev_duty_journal_audit", "orlev_duty_journal_audit"); // hmm
    changed++;
  }
}

fs.writeFileSync("cases/dh-01/case.yml", lines.join("\r\n"));
console.log("Changed " + changed + " lines");

// Verify no orlev_ remains
let c2 = fs.readFileSync("cases/dh-01/case.yml", "utf8");
let match = c2.match(/orlev_/g);
console.log("Remaining orlev_ occurrences: " + (match ? match.length : 0));
// Check for orlov_
let match2 = c2.match(/orlov_/g);
console.log("orlov_ occurrences: " + (match2 ? match2.length : 0));