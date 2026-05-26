const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

async function copyFiles(srcDir, destDir, entries){
  if(!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
  for(const e of entries){
    const src = path.join(srcDir, e);
    const dst = path.join(destDir, e);
    const stat = fs.existsSync(src) && fs.statSync(src);
    if(!stat) continue;
    if(stat.isDirectory()){
      copyFiles(src, dst, fs.readdirSync(src));
    } else {
      const ddir = path.dirname(dst);
      if(!fs.existsSync(ddir)) fs.mkdirSync(ddir, { recursive: true });
      fs.copyFileSync(src, dst);
    }
  }
}

async function build(){
  const root = process.cwd();
  const publicDir = path.join(root, 'public');
  if(!fs.existsSync(publicDir)) fs.mkdirSync(publicDir);

  // Copy site files (index, css, js, images, resume.html, README)
  const filesToCopy = ['index.html','resume.html','css','js','images','README.md'];
  await copyFiles(root, publicDir, filesToCopy);

  const resumePath = 'resume.html';
  const resumeFullPath = `file://${path.join(root, resumePath)}`;

  const browser = await puppeteer.launch({ args: ['--no-sandbox','--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.goto(resumeFullPath, { waitUntil: 'networkidle0' });
  const pdfPath = path.join(publicDir, 'resume.pdf');
  await page.pdf({ path: pdfPath, format: 'A4', printBackground: true });
  await browser.close();

  console.log('Generated:', pdfPath);
}

build().catch(err=>{
  console.error(err);
  process.exit(1);
});
