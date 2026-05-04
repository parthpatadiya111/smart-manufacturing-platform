const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      filelist = walkSync(filePath, filelist);
    } else {
      if (filePath.endsWith('.jsx')) {
        filelist.push(filePath);
      }
    }
  });
  return filelist;
};

const pagesDir = path.join(__dirname, 'src', 'pages');
const files = walkSync(pagesDir);

let changedFiles = 0;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let newContent = content;

  // Replace common root wrappers
  newContent = newContent.replace(/bg-industrial-dark/g, (match, offset, string) => {
    // Only replace if it's following min-h-screen or similar layout flex wrappers
    const prevText = string.substring(Math.max(0, offset - 50), offset);
    if (prevText.includes('min-h-screen')) {
      return 'bg-black/40 backdrop-blur-md';
    }
    return match;
  });

  newContent = newContent.replace(/bg-\[#050810\]/g, (match, offset, string) => {
    const prevText = string.substring(Math.max(0, offset - 50), offset);
    if (prevText.includes('min-h-screen') || prevText.includes('fixed inset-0')) {
      return 'bg-black/60 backdrop-blur-md';
    }
    return match;
  });

  if (content !== newContent) {
    fs.writeFileSync(file, newContent, 'utf8');
    changedFiles++;
    console.log(`Updated ${file}`);
  }
});

console.log(`Done. Updated ${changedFiles} files.`);
