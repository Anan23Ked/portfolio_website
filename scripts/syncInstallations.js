const fs = require("fs");
const path = require("path");
const fm = require("front-matter");

const installationsDir = path.join(process.cwd(), "src/data/installations");
const contentFile = path.join(process.cwd(), "src/data/content.js");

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
  // Shared keys
  "writingId",
  "hasPhotos",
  "hasSketches",
];

// Ensure installations directory exists
if (!fs.existsSync(installationsDir)) {
  fs.mkdirSync(installationsDir, { recursive: true });
  console.log(`Created ${installationsDir} directory`);
}

const files = fs
  .readdirSync(installationsDir)
  .filter((file) => file.endsWith(".md"));

if (files.length === 0) {
  console.log("No markdown files found in", installationsDir);
  process.exit(0);
}

const installations = files.map((file) => {
  const filePath = path.join(installationsDir, file);
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { attributes } = fm(fileContents);

  // Create installation object with all expected keys
  const installation = {};
  expectedKeys.forEach((key) => {
    if (key === "sensors" || key === "tags") {
      // Handle array fields
      installation[key] = attributes[key] !== undefined ? attributes[key] : [];
    } else if (key === "hasPhotos" || key === "hasSketches") {
      // Handle boolean fields
      installation[key] =
        attributes[key] !== undefined ? attributes[key] : false;
      } else {
      // Handle string fields
      if (key === 'workId') {
        installation[key] = attributes.installationId !== undefined ? attributes.installationId : (attributes.workId !== undefined ? attributes.workId : "");
      } else {
        installation[key] = attributes[key] !== undefined ? attributes[key] : "";
      }
    }
  });

  return installation;
});

// Read current content.js
let contentFileContents = fs.readFileSync(contentFile, "utf8");

// Check if works export already exists
const hasWorksExport = contentFileContents.includes("export const works");

// Parse existing works to avoid duplicates
let existingInstallationIds = new Set();
if (hasWorksExport) {
  const worksMatch = contentFileContents.match(
    /export const works = \[([\s\S]*?)\];/
  );
  if (worksMatch) {
    // Extract all existing IDs from installations (those without writingId)
    const existingWorksStr = worksMatch[1];
    const idMatches = existingWorksStr.match(/id:\s*"([^"]+)"/g);
    if (idMatches) {
      idMatches.forEach((match) => {
        const id = match.match(/"([^"]+)"/)[1];
        if (id) {
          // Only add if there's an actual id (installations have id, writings don't)
          existingInstallationIds.add(id);
        }
      });
    }
  }
}

// Filter out installations that already exist
const newInstallations = installations.filter(
  (i) => !existingInstallationIds.has(i.id)
);

if (newInstallations.length === 0) {
  console.log("✓ All installations are already in works");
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

// Generate JavaScript code for new installations
const installationsCode = newInstallations
  .map(
    (installation) => `
  {
    id: ${formatValue(installation.id)},
    title: ${formatValue(installation.title)},
    year: ${formatValue(installation.year)},
    location: ${formatValue(installation.location)},
    duration: ${formatValue(installation.duration)},
    status: ${formatValue(installation.status)},
    sensors: ${formatValue(installation.sensors)},
    output: ${formatValue(installation.output)},
    description: ${formatValue(installation.description)},
    longDescription: ${formatValue(installation.longDescription)},
    subtitle: ${formatValue(installation.subtitle)},
    date: ${formatValue(installation.date)},
    readTime: ${formatValue(installation.readTime)},
    tags: ${formatValue(installation.tags)},
    workId: ${formatValue(installation.workId)},
    excerpt: ${formatValue(installation.excerpt)},
    writingId: ${formatValue(installation.writingId)},
    hasPhotos: ${formatValue(installation.hasPhotos)},
    hasSketches: ${formatValue(installation.hasSketches)},
    num: ${formatValue(installation.num)},
  },`
  )
  .join("\n");

if (hasWorksExport) {
  // Append to existing works array (before the closing ];)
  contentFileContents = contentFileContents.replace(
    /export const works = \[([\s\S]*?)\];/,
    `export const works = [$1${installationsCode}\n];`
  );
} else {
  // Create new works export at the end
  contentFileContents += `\n\nexport const works = [${installationsCode}\n];\n`;
}

// Write updated content.js
fs.writeFileSync(contentFile, contentFileContents, "utf8");

console.log(
  `✓ Synced ${newInstallations.length} new installation(s) to works in content.js`
);
