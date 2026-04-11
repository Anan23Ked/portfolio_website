const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const sourceSketchDir = path.join(process.cwd(), "src/data/sketches");
const publicSketchDir = path.join(process.cwd(), "public/sketches");

// Ensure public sketches directory exists
if (!fs.existsSync(publicSketchDir)) {
  fs.mkdirSync(publicSketchDir, { recursive: true });
  console.log(`Created ${publicSketchDir} directory`);
}

// Read all TIFF files from source directory
const files = fs.readdirSync(sourceSketchDir).filter(file => 
  file.toLowerCase().endsWith('.tiff') || file.toLowerCase().endsWith('.tif')
);

if (files.length === 0) {
  console.log("No TIFF files found in", sourceSketchDir);
  process.exit(0);
}

console.log(`Found ${files.length} TIFF file(s). Converting to PNG...`);

// Convert each TIFF file to PNG
const conversionPromises = files.map(file => {
  const inputPath = path.join(sourceSketchDir, file);
  const outputFileName = path.basename(file, path.extname(file)) + ".png";
  const outputPath = path.join(publicSketchDir, outputFileName);

  return sharp(inputPath)
    .png()
    .toFile(outputPath)
    .then(info => {
      console.log(`✓ Converted: ${file} → ${outputFileName}`);
      return info;
    })
    .catch(err => {
      console.error(`✗ Error converting ${file}:`, err.message);
      throw err;
    });
});

// Wait for all conversions to complete
Promise.all(conversionPromises)
  .then(() => {
    console.log("\nAll sketches converted successfully!");
    process.exit(0);
  })
  .catch(err => {
    console.error("\nConversion failed:", err);
    process.exit(1);
  });
