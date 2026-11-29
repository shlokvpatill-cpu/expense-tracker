// Prepares the iPhone app and opens it in Xcode (run on a Mac): npm run ios
// Then in Xcode pick your iPhone at the top and press ▶ – see IOS-SETUP.md.
const { execSync } = require('child_process');
const fs = require('fs'), path = require('path');

const root = path.join(__dirname, '..');
const pkg = require(path.join(root, 'package.json'));
const run = cmd => execSync(cmd, { cwd: root, stdio: 'inherit' });

if (process.platform !== 'darwin') {
  console.error('The iPhone app can only be built on a Mac (Apple\'s rule). Run this on the Mac.');
  process.exit(1);
}

// version shown in Settings → General → About on the iPhone, in step with the other versions
const pbxFile = path.join(root, 'ios', 'App', 'App.xcodeproj', 'project.pbxproj');
const [maj, min, pat] = pkg.version.split('.').map(Number);
const pbx = fs.readFileSync(pbxFile, 'utf8')
  .replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${pkg.version};`)
  .replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${maj * 10000 + min * 100 + pat};`);
fs.writeFileSync(pbxFile, pbx);

run('node scripts/copy-web.js');
run('npx cap sync ios');
run('npx cap open ios');
console.log(`\nXcode is opening the iPhone app (version ${pkg.version}). Pick your iPhone at the top and press ▶.`);
