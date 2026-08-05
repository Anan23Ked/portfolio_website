const fs = require("fs");
const path = require("path");
const fm = require("front-matter");
const { marked } = require("marked");

const contentDir = path.join(process.cwd(), "./src/data/blog");
const contentImgDir = path.join(process.cwd(), "./src/data/images");
const publicDir = path.join(process.cwd(), "public");
const publicImgDir = path.join(publicDir, "img");
const blogPublicDir = path.join(publicDir, "blog");

// Ensure directories exist
if (!fs.existsSync(blogPublicDir)) {
  fs.mkdirSync(blogPublicDir, { recursive: true });
}
if (!fs.existsSync(publicImgDir)) {
  fs.mkdirSync(publicImgDir, { recursive: true });
}

// Create writings directory if it doesn't exist
if (!fs.existsSync(contentDir)) {
  fs.mkdirSync(contentDir, { recursive: true });
  console.log(`Created ${contentDir} directory`);
}

const files = fs.readdirSync(contentDir).filter(file => file.endsWith('.md'));

if (files.length === 0) {
  console.log("No markdown files found in", contentDir);
}

const posts = files.map((file) => {
  const filePath = path.join(contentDir, file);
  const fileContents = fs.readFileSync(filePath, "utf8");
  const { attributes, body } = fm(fileContents);

  // copy markdown to public/blog
  fs.copyFileSync(
    filePath,
    path.join(blogPublicDir, file)
  );

  // Ensure coverImage path is correct
  if (attributes.coverImage && attributes.coverImage.startsWith("data/img/")) {
    const imgName = path.basename(attributes.coverImage);
    const srcImgPath = path.join(contentImgDir, imgName);
    const destImgPath = path.join(publicImgDir, imgName);
    if (fs.existsSync(srcImgPath)) {
      fs.copyFileSync(srcImgPath, destImgPath);
    }
    attributes.coverImage = `/img/${imgName}`;
  }

  return {
    slug: file.replace(".md", ""),
    ...attributes,
    body: marked(body.trim()),
  };
});

// sort newest first
posts.sort((a, b) => new Date(b.date) - new Date(a.date));

// write posts.json
fs.writeFileSync(
  path.join(publicDir, "posts.json"),
  JSON.stringify(posts, null, 2)
);

console.log(`✓ posts.json generated with ${posts.length} posts`);
