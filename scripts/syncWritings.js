const fs = require("fs");
const path = require("path");
const fm = require("front-matter");

const writingsDir = path.join(process.cwd(), "src/data/writings");
const contentFile = path.join(process.cwd(), "src/data/content.js");

// Expected keys in writing frontmatter (to ensure all are present)
const expectedKeys = [
  "id",
  "title",
  "subtitle",
  "date",
  "readTime",
  "tags",
  "installationId",
  "excerpt",
];

// Ensure writings directory exists
if (!fs.existsSync(writingsDir)) {
  fs.mkdirSync(writingsDir, { recursive: true });
  console.log(`Created ${writingsDir} directory`);
}

const files = fs
  .readdirSync(writingsDir)
  .filter((file) => file.endsWith(".md"));

if (files.length === 0) {
  console.log("No markdown files found in", writingsDir);
  process.exit(0);
}

const writings = files.map((file) => {
  const filePath = path.join(writingsDir, file);
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { attributes } = fm(fileContents);

  // Create writing object with all expected keys
  const writing = {};
  expectedKeys.forEach((key) => {
    writing[key] = attributes[key] !== undefined ? attributes[key] : "";
  });

  return writing;
});

// Read current content.js
let contentFileContents = fs.readFileSync(contentFile, "utf8");

// Check if writings export already exists
const hasWritingsExport = contentFileContents.includes("export const writings");

// Parse existing writings to avoid duplicates
let existingIds = new Set();
if (hasWritingsExport) {
  const writingsMatch = contentFileContents.match(
    /export const writings = \[([\s\S]*?)\];/
  );
  if (writingsMatch) {
    // Extract all existing IDs
    const existingWritingsStr = writingsMatch[1];
    const idMatches = existingWritingsStr.match(/id:\s*"([^"]+)"/g);
    if (idMatches) {
      idMatches.forEach((match) => {
        const id = match.match(/"([^"]+)"/)[1];
        existingIds.add(id);
      });
    }
  }
}

// Filter out writings that already exist
const newWritings = writings.filter((w) => !existingIds.has(w.id));

if (newWritings.length === 0) {
  console.log("✓ All writings are already in content.js");
  process.exit(0);
}

// Generate JavaScript code for new writings
const writingsCode = newWritings
  .map(
    (writing) => `
  {
    id: "${writing.id}",
    title: "${writing.title}",
    subtitle: "${writing.subtitle}",
    date: "${writing.date}",
    readTime: "${writing.readTime}",
    tags: ${JSON.stringify(writing.tags || [])},
    installationId: "${writing.installationId}",
    excerpt: "${writing.excerpt.replace(/"/g, '\\"') || ""}",
  },`
  )
  .join("\n");

if (hasWritingsExport) {
  // Append to existing writings array (before the closing ];)
  contentFileContents = contentFileContents.replace(
    /export const writings = \[([\s\S]*?)\];/,
    `export const writings = [$1${writingsCode}\n];`
  );
} else {
  // Create new writings export at the end
  contentFileContents += `\n\nexport const writings = [${writingsCode}\n];\n`;
}

// Write updated content.js
fs.writeFileSync(contentFile, contentFileContents, "utf8");

console.log(`✓ Synced ${newWritings.length} new writing(s) to content.js`);
