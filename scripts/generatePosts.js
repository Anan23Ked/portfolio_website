const fs = require("fs");
const sharp = require('sharp');
const path = require("path");
const fm = require("front-matter");
const { marked } = require("marked");

const contentDir = path.join(process.cwd(), "./src/data/blog");
const contentWorkImgDir = path.join(process.cwd(), "./src/data/images/works_img");
const contentBlogImgDir = path.join(process.cwd(), "./src/data/images/blog_thumb_img");
const contentBlogLocalImgDir = path.join(process.cwd(), "./src/data/images/blog_images");
const contentHomeCoverImgDir = path.join(process.cwd(), "./src/data/images/cover.png");

const publicDir = path.join(process.cwd(), "public");
const publicWorkImgDir = path.join(publicDir, "img/works");
const publicBlogImgDir = path.join(publicDir, "img/blog");
const publicBlogLocalImgDir = path.join(publicDir, "img/blog_images");
const blogPublicDir = path.join(publicDir, "blog");
const coverPublicDir = path.join(publicDir, "img/cover");

// Ensure directories exist
if (!fs.existsSync(blogPublicDir)) {
  fs.mkdirSync(blogPublicDir, { recursive: true });
}
if (!fs.existsSync(publicWorkImgDir)) {
  fs.mkdirSync(publicWorkImgDir, { recursive: true });
}

if (!fs.existsSync(publicBlogImgDir)) {
  fs.mkdirSync(publicBlogImgDir, { recursive: true });
}

if (!fs.existsSync(publicBlogLocalImgDir)) {
  fs.mkdirSync(publicBlogLocalImgDir, { recursive: true });
}

if (!fs.existsSync(coverPublicDir)) {
  fs.mkdirSync(coverPublicDir, { recursive: true });
}
// Image processing task list and processed-work tracker
const imageTasks = [];
const processedWorkIds = new Set();

// Process home page cover image
const coverImageTasks = [];

if (fs.existsSync(contentHomeCoverImgDir)) {
  coverImageTasks.push(
    sharp(contentHomeCoverImgDir)
      .rotate()
      .resize(1200)
      .jpeg({ quality: 90 })
      .toFile(path.join(coverPublicDir, "cover.jpg"))
  );
} else {
  console.warn(`Could not find home cover image: ${contentHomeCoverImgDir}`);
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

  // Ensure coverImage path is correct and schedule processing
  // We'll collect async image tasks and run them after building posts
  if (attributes.coverImage || attributes.coverImageHome) {
    const imgName = path.basename(attributes.coverImage || attributes.coverImageHome);
    const markdownDir = path.dirname(filePath);
    // possible locations for source images
    const candidates = [
      path.join(contentBlogImgDir, imgName),
      path.join(process.cwd(), './src/data/images', imgName),
      path.join(markdownDir, attributes.coverImage || attributes.coverImageHome),
      path.join(process.cwd(), attributes.coverImage || attributes.coverImageHome,''),
    ];
    let srcImgPath = candidates.find(p => p && fs.existsSync(p));
    if (srcImgPath) {
      // schedule processing into public blog images using writingId | id | slug as base
      const imageId = attributes.writingId || attributes.id || file.replace('.md', '');
      imageTasks.push(processImage(srcImgPath, publicBlogImgDir, imageId));
      // set canonical URLs for runtime
      attributes.coverImage = `/img/blog/${imageId}-cover.jpg`;
      attributes.coverImageHome = `/img/blog/${imageId}-coverHome.jpg`;
      attributes.thumb = `/img/blog/${imageId}-thumb.jpg`;
    } else {
      console.warn(`Could not find cover image for ${file}: ${attributes.coverImage}`);
      attributes.coverImage = '/img/blog1.png';
    }
  }

  // If this post links to a work, try to process a work image as well
  if (attributes.workId) {
    const workId = attributes.workId;
    const workCandidates = [
      path.join(contentWorkImgDir, `${workId}.png`),
      path.join(contentWorkImgDir, `${workId}.jpeg`),
      path.join(contentBlogImgDir, `${workId}-thumb.jpeg`),
      path.join(contentBlogImgDir, `${workId}-thumb.jpg`),
      path.join(process.cwd(), './src/data/images', `${workId}.png`),
      path.join(process.cwd(), './src/data/images', `${workId}.jpeg`),
      path.join(process.cwd(), './src/data/images', `${workId}.jpg`),
    ];
    const workSrc = workCandidates.find(p => p && fs.existsSync(p));
    if (workSrc && !processedWorkIds.has(workId)) {
      processedWorkIds.add(workId);
      imageTasks.push(processImage(workSrc, publicWorkImgDir, workId));
    }
  }

  const normalizedBody = rewriteBlogImagePaths(body.trim());

  return {
    slug: file.replace(".md", ""),
    ...attributes,
    body: marked(normalizedBody),
  };
});

copyBlogImageAssets();

// sort newest first
posts.sort((a, b) => new Date(b.date) - new Date(a.date));

// wait for image processing tasks, then write posts.json
Promise.all([...imageTasks, ...coverImageTasks])
  .then(() => {
    fs.writeFileSync(
      path.join(publicDir, "posts.json"),
      JSON.stringify(posts, null, 2)
    );
    console.log(`✓ posts.json generated with ${posts.length} posts`);
  })
  .catch((err) => {
    console.error('Error processing images:', err);
    // still write posts.json even if images failed
    fs.writeFileSync(
      path.join(publicDir, "posts.json"),
      JSON.stringify(posts, null, 2)
    );
    console.log(`✓ posts.json generated with ${posts.length} posts (images errored)`);
  });


async function processImage(srcPath, outDir, id) {
  // ensure output directory exists
  fs.mkdirSync(outDir, { recursive: true });
  await sharp(srcPath).rotate().resize(1200).jpeg({ quality: 90 }).toFile(`${outDir}/${id}-cover.jpg`);
  await sharp(srcPath).resize(800).jpeg({ quality: 90 }).toFile(`${outDir}/${id}-800.jpg`);
  await sharp(srcPath).resize(320).jpeg({ quality: 80 }).toFile(`${outDir}/${id}-thumb.jpg`);
}

function rewriteBlogImagePaths(markdown) {
  return markdown
    .replace(/(<img[^>]*src=(['"]))(\.\.\/images\/blog_images\/)([^'"\s>]+)(['"][^>]*>)/g,
      (match, prefix, _src, srcPath, rest, suffix) => `${prefix}/img/blog_images/${rest}${suffix}`)
    .replace(/(!\[[^\]]*\]\()(\.\.\/images\/blog_images\/)([^\)\s]+)(\))/g,
      (match, prefix, _src, rest, suffix) => `${prefix}/img/blog_images/${rest}${suffix}`);
}

function copyBlogImageAssets() {
  if (!fs.existsSync(contentBlogLocalImgDir)) {
    return;
  }

  const copyRecursive = (srcDir, destDir) => {
    const entries = fs.readdirSync(srcDir, { withFileTypes: true });
    for (const entry of entries) {
      const srcPath = path.join(srcDir, entry.name);
      const destPath = path.join(destDir, entry.name);
      if (entry.isDirectory()) {
        fs.mkdirSync(destPath, { recursive: true });
        copyRecursive(srcPath, destPath);
      } else if (entry.isFile()) {
        fs.copyFileSync(srcPath, destPath);
      }
    }
  };

  copyRecursive(contentBlogLocalImgDir, publicBlogLocalImgDir);
}
