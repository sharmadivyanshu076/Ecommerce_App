const fs = require('fs');
const path = require('path');

function getFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      getFiles(filePath, fileList);
    } else {
      if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
        fileList.push(filePath);
      }
    }
  }
  return fileList;
}

const filesToProcess = getFiles(path.join(__dirname, 'src', 'screens'));

filesToProcess.forEach(filePath => {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // 1. Move SafeAreaView import from react-native to react-native-safe-area-context
  if (content.includes("from 'react-native';") || content.includes('from "react-native";')) {
    // Check if it really imports SafeAreaView
    const rnImportRegex = /import\s+{([^}]*)}\s+from\s+['"]react-native['"];/;
    const match = content.match(rnImportRegex);
    if (match && match[1].includes('SafeAreaView')) {
      const parts = match[1].split(',').map(s => s.trim());
      const filtered = parts.filter(p => p !== 'SafeAreaView' && p.length > 0);
      
      if (filtered.length > 0) {
        content = content.replace(rnImportRegex, `import { ${filtered.join(', ')} } from 'react-native';`);
      } else {
        content = content.replace(rnImportRegex, '');
      }
      
      // Add safe-area-context import
      if (!content.includes('react-native-safe-area-context')) {
        // Insert it right after the react-native import, or just at the top below React
        content = content.replace(/(import React.*?;\n)/, "$1import { SafeAreaView } from 'react-native-safe-area-context';\n");
      }
      changed = true;
    }
  }

  // 2. Update StatusBar
  // The StatusBar usually looks like <StatusBar barStyle="light-content" backgroundColor={COLORS.HEX_151515} />
  // We want to force it to have translucent backgroundColor="transparent"
  const statusBarRegex = /<StatusBar[^>]*>/g;
  if (content.match(statusBarRegex)) {
    content = content.replace(statusBarRegex, (match) => {
      // keep barStyle if present
      let barStyle = 'light-content';
      const bsMatch = match.match(/barStyle=(['"]\w+-content['"])/);
      if (bsMatch) {
        barStyle = bsMatch[1].replace(/['"]/g, '');
      }
      return `<StatusBar barStyle="${barStyle}" translucent backgroundColor="transparent" />`;
    });
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${path.basename(filePath)}`);
  }
});
