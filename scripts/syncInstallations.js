const fs = require("fs");
const path = require("path");
const fm = require("front-matter");

const installationsDir = path.join(process.cwd(), "src/data/installations");
const contentFile = path.join(process.cwd(), "src/data/content.js");

// Expected keys in installation frontmatter (matches existing installations structure)
const expectedKeys = [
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
  "tags",
  "writingId",
  "hasPhotos",
  "hasSketches",
  "num",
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
      installation[key] = attributes[key] !== undefined ? attributes[key] : "";
    }
  });

  return installation;
});

// Read current content.js
let contentFileContents = fs.readFileSync(contentFile, "utf8");

// Check if installations export already exists
const hasInstallationsExport = contentFileContents.includes(
  "export const installations"
);

// Parse existing installations to avoid duplicates
let existingIds = new Set();
if (hasInstallationsExport) {
  const installationsMatch = contentFileContents.match(
    /export const installations = \[([\s\S]*?)\];/
  );
  if (installationsMatch) {
    // Extract all existing IDs
    const existingInstallationsStr = installationsMatch[1];
    const idMatches = existingInstallationsStr.match(/id:\s*"([^"]+)"/g);
    if (idMatches) {
      idMatches.forEach((match) => {
        const id = match.match(/"([^"]+)"/)[1];
        existingIds.add(id);
      });
    }
  }
}

// Filter out installations that already exist
const newInstallations = installations.filter((i) => !existingIds.has(i.id));

if (newInstallations.length === 0) {
  console.log("✓ All installations are already in content.js");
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
    tags: ${formatValue(installation.tags)},
    writingId: ${formatValue(installation.writingId)},
    hasPhotos: ${formatValue(installation.hasPhotos)},
    hasSketches: ${formatValue(installation.hasSketches)},
    num: ${formatValue(installation.num)},
  },`
  )
  .join("\n");

if (hasInstallationsExport) {
  // Append to existing installations array (before the closing ];)
  contentFileContents = contentFileContents.replace(
    /export const installations = \[([\s\S]*?)\];/,
    `export const installations = [$1${installationsCode}\n];`
  );
} else {
  // Create new installations export at the end
  contentFileContents += `\n\nexport const installations = [${installationsCode}\n];\n`;
}

// Write updated content.js
fs.writeFileSync(contentFile, contentFileContents, "utf8");

console.log(
  `✓ Synced ${newInstallations.length} new installation(s) to content.js`
);
