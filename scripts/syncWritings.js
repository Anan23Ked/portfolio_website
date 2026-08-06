const fs = require("fs");
const path = require("path");
const fm = require("front-matter");

const writingsDir = path.join(process.cwd(), "./src/data/blog");
const contentFile = path.join(process.cwd(), "./src/data/content.js");

// Combined keys from both installations and writings
const expectedKeys = [
  // Installation-specific keys
  "id",
  "title",
  "year",
  "location",
  "duration",
  "status",
  "sensors",
  "output",
  "description",
  "longDescription",
  "num",
  // Writing-specific keys
  "subtitle",
  "date",
  "readTime",
  "tags",
  "workId",
  "excerpt",
  'coverImage',
  // Shared keys
  "writingId",
  "hasPhotos",
  "hasSketches",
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

  // Create writing object with all expected keys, blank if not provided
  const writing = {};
  expectedKeys.forEach((key) => {
    if (key === "sensors" || key === "tags") {
      // Handle array fields
      writing[key] = attributes[key] !== undefined ? attributes[key] : [];
    } else if (key === "hasPhotos" || key === "hasSketches") {
      // Handle boolean fields
      writing[key] =
        attributes[key] !== undefined ? attributes[key] : false;
      } else {
      // Handle string fields - use original id as writingId for writings
      if (key === "writingId" && attributes.id) {
        writing[key] = attributes.id;
      } else if (key === "id") {
        // Don't set id for writings, only writingId
        writing[key] = "";
      } else if (key === 'workId') {
        // Accept legacy installationId or new workId
        writing[key] = attributes.installationId !== undefined ? attributes.installationId : (attributes.workId !== undefined ? attributes.workId : "");
      } else {
        writing[key] = attributes[key] !== undefined ? attributes[key] : "";
      }
    }
  });

  return writing;
});

// Read current content.js
let contentFileContents = fs.readFileSync(contentFile, "utf8");

// Check if works export already exists
const hasWorksExport = contentFileContents.includes("export const works");

// Parse existing works to avoid duplicates
let existingWritingIds = new Set();
if (hasWorksExport) {
  const worksMatch = contentFileContents.match(
    /export const works = \[([\s\S]*?)\];/
  );
  if (worksMatch) {
    // Extract all existing writingIds
    const existingWorksStr = worksMatch[1];
    const writingIdMatches = existingWorksStr.match(/writingId:\s*"([^"]+)"/g);
    if (writingIdMatches) {
      writingIdMatches.forEach((match) => {
        const id = match.match(/"([^"]+)"/)[1];
        existingWritingIds.add(id);
      });
    }
  }
}

// Filter out writings that already exist
const newWritings = writings.filter(
  (w) => !existingWritingIds.has(w.writingId)
);

if (newWritings.length === 0) {
  console.log("✓ All writings are already in works");
  process.exit(0);
}

// Helper function to format values for JavaScript
const formatValue = (value) => {
  if (Array.isArray(value)) {
    return JSON.stringify(value);
  } else if (typeof value === "boolean") {
    return value.toString();
  } else if (typeof value === "string") {
    return `"${value.replace(/"/g, '\\"')}"`;
  }
  return value;
};

// Generate JavaScript code for new writings
const writingsCode = newWritings
  .map(
    (writing) => `
  {
    id: ${formatValue(writing.id)},
    title: ${formatValue(writing.title)},
    year: ${formatValue(writing.year)},
    location: ${formatValue(writing.location)},
    duration: ${formatValue(writing.duration)},
    status: ${formatValue(writing.status)},
    sensors: ${formatValue(writing.sensors)},
    output: ${formatValue(writing.output)},
    description: ${formatValue(writing.description)},
    longDescription: ${formatValue(writing.longDescription)},
    subtitle: ${formatValue(writing.subtitle)},
    date: ${formatValue(writing.date)},
    readTime: ${formatValue(writing.readTime)},
    tags: ${formatValue(writing.tags)},
    workId: ${formatValue(writing.workId)},
    excerpt: ${formatValue(writing.excerpt)},
    writingId: ${formatValue(writing.writingId)},
    hasPhotos: ${formatValue(writing.hasPhotos)},
    hasSketches: ${formatValue(writing.hasSketches)},
    num: ${formatValue(writing.num)},
    coverImage: ${formatValue(writing.coverImage)},
  },`
  )
  .join("\n");

if (hasWorksExport) {
  // Append to existing works array (before the closing ];)
  contentFileContents = contentFileContents.replace(
    /export const works = \[([\s\S]*?)\];/,
    `export const works = [$1${writingsCode}\n];`
  );
} else {
  // Create new works export at the end
  contentFileContents += `\n\nexport const works = [${writingsCode}\n];\n`;
}

// Write updated content.js
fs.writeFileSync(contentFile, contentFileContents, "utf8");

console.log(`✓ Synced ${newWritings.length} new writing(s) to works in content.js`);

