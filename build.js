const fs = require('fs');
const path = require('path');

function copyFolderRecursiveSync(source, target) {
  var files = [];

  // Check if folder needs to be created or integrated
  var targetFolder = path.join(target, path.basename(source));
  if (!fs.existsSync(targetFolder)) {
    fs.mkdirSync(targetFolder, { recursive: true });
  }

  // Copy
  if (fs.lstatSync(source).isDirectory()) {
    files = fs.readdirSync(source);
    files.forEach(function (file) {
      var curSource = path.join(source, file);
      if (fs.lstatSync(curSource).isDirectory()) {
        copyFolderRecursiveSync(curSource, targetFolder);
      } else {
        fs.copyFileSync(curSource, path.join(targetFolder, file));
      }
    });
  }
}

// Ensure dist folder exists and is empty
if (fs.existsSync('dist')) {
  fs.rmSync('dist', { recursive: true, force: true });
}
fs.mkdirSync('dist', { recursive: true });

// Copy index.html to dist/
fs.copyFileSync('kitconsultorioludico.vercel.app/index.html', 'dist/index.html');

// Copy imagens contents to dist/imagens
if (fs.existsSync('kitconsultorioludico.vercel.app/imagens')) {
  fs.mkdirSync('dist/imagens', { recursive: true });
  const images = fs.readdirSync('kitconsultorioludico.vercel.app/imagens');
  images.forEach(img => {
    fs.copyFileSync(path.join('kitconsultorioludico.vercel.app/imagens', img), path.join('dist/imagens', img));
  });
}

// Copy f8tpBLq68Osl.br recursively to dist/f8tpBLq68Osl.br
copyFolderRecursiveSync('f8tpBLq68Osl.br', 'dist');

console.log('Build completed successfully!');
