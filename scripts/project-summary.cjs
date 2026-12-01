const fs = require('fs');
const path = require('path');

// Read the markdown file
const filePath = path.join(__dirname, '..', 'PROJECT-TRACKER.md');
const content = fs.readFileSync(filePath, 'utf8');

// Parse checklist items ("* [x]", "- [x]", "* [ ]" or "- [ ]")
const checklistLines = content.match(/^\s*[*-] \[[ xX]\]/gm) || [];
let total = 0;
let completed = 0;

checklistLines.forEach(line => {
  const status = /\[[xX]\]/.test(line) ? 'completed' : 'pending';
  if (status === 'completed') completed++;
  total++;
});

// Extract next step from "## 6. Próxima ação" section
// Captures from the "## 6. Próxima ação" heading up to the next "## " heading (or end of file)
const nextStepMatch = content.match(
  /^##\s*6\.\s*Próxima\s*ação[^\n]*\n([\s\S]*?)(?=^##\s|(?![\s\S]))/m
);
let nextStep = 'Não definido';
if (nextStepMatch) {
  const nextSection = nextStepMatch[1].trim();
  if (nextSection) nextStep = nextSection;
}

// Create summary object
const summary = {
  totalCheckpoints: total,
  completedCheckpoints: completed,
  nextStep: nextStep,
  timestamp: new Date().toISOString(),
};

// Write summary to JSON file
const summaryPath = path.join(__dirname, 'project-summary.json');
fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));
console.log('Summary generated:', summary);
