const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

const srcDir = path.join(__dirname, 'src');
const colorsFile = path.join(srcDir, 'constants', 'colors.ts');
const stringsFile = path.join(srcDir, 'constants', 'strings.ts');

const colorsMap = new Map();
const stringsMap = new Map();

function getFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      if (file !== 'constants') {
        getFiles(filePath, fileList);
      }
    } else {
      if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
        fileList.push(filePath);
      }
    }
  }
  return fileList;
}

const filesToProcess = getFiles(srcDir);

// Generate valid identifiers
function toValidId(str) {
  let s = str.replace(/[^a-zA-Z0-9]/g, '_').toUpperCase();
  s = s.replace(/__+/g, '_').replace(/^_|_$/g, '');
  if (/^[0-9]/.test(s)) s = 'N_' + s;
  return s || 'TEXT';
}

function normalizeHex(hex) {
    return hex.toUpperCase();
}

function createNamedColor(hex) {
    const raw = normalizeHex(hex);
    return raw.replace('#', 'HEX_');
}

filesToProcess.forEach(filePath => {
  const code = fs.readFileSync(filePath, 'utf8');
  const ast = parser.parse(code, {
    sourceType: 'module',
    plugins: ['typescript', 'jsx']
  });

  let changed = false;
  let colorsImportNeeded = false;
  let stringsImportNeeded = false;

  traverse(ast, {
    StringLiteral(path) {
      const val = path.node.value;
      if (typeof val === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(val)) {
        const id = createNamedColor(val);
        colorsMap.set(id, normalizeHex(val));
        
        let expression = t.memberExpression(t.identifier('COLORS'), t.identifier(id));
        if (path.parent.type === 'JSXAttribute') {
            expression = t.jsxExpressionContainer(expression);
        }
        
        path.replaceWith(expression);
        changed = true;
        colorsImportNeeded = true;
      }
    },
    JSXText(path) {
      const val = path.node.value;
      if (val.trim()) {
        const cleanStr = val.trim();
        const id = toValidId(cleanStr).substring(0, 30);
        
        // Prevent empty IDs or long text
        if (id && cleanStr.length < 50) {
            stringsMap.set(id, cleanStr);
            path.replaceWith(
              t.jsxExpressionContainer(
                t.memberExpression(t.identifier('STRINGS'), t.identifier(id))
              )
            );
            changed = true;
            stringsImportNeeded = true;
        }
      }
    },
    JSXAttribute(path) {
        if (path.node.name.name === 'placeholder' || path.node.name.name === 'title' || path.node.name.name === 'label') {
            if (t.isStringLiteral(path.node.value)) {
                const val = path.node.value.value;
                if (val.trim() && !/^#[0-9a-fA-F]{3,8}$/.test(val)) {
                    const id = toValidId(val).substring(0, 30);
                    if (id) {
                        stringsMap.set(id, val);
                        path.node.value = t.jsxExpressionContainer(
                            t.memberExpression(t.identifier('STRINGS'), t.identifier(id))
                        );
                        changed = true;
                        stringsImportNeeded = true;
                    }
                }
            }
        }
    }
  });

  if (changed) {
    let relativeDepth = path.relative(path.dirname(filePath), srcDir).split(path.sep).length;
    let upDir = Array(relativeDepth).fill('..').join('/') || '.';
    if (upDir === '.') upDir = './';
    else upDir += '/';

    const lastImportIndex = ast.program.body.findLastIndex(n => t.isImportDeclaration(n));
    
    if (colorsImportNeeded) {
        // Simple check if COLORS is already imported
        const hasColors = ast.program.body.some(n => t.isImportDeclaration(n) && n.source.value.includes('colors'));
        if (!hasColors) {
            const importDec = t.importDeclaration(
                [t.importSpecifier(t.identifier('COLORS'), t.identifier('COLORS'))],
                t.stringLiteral(`${upDir}constants/colors`)
            );
            ast.program.body.splice(lastImportIndex + 1, 0, importDec);
        }
    }

    if (stringsImportNeeded) {
        const hasStrings = ast.program.body.some(n => t.isImportDeclaration(n) && n.source.value.includes('strings'));
        if (!hasStrings) {
            const importDec = t.importDeclaration(
                [t.importSpecifier(t.identifier('STRINGS'), t.identifier('STRINGS'))],
                t.stringLiteral(`${upDir}constants/strings`)
            );
            ast.program.body.splice(lastImportIndex + 1, 0, importDec);
        }
    }

    const newCode = generate(ast, { retainLines: false, retainFunctionParens: true }).code;
    fs.writeFileSync(filePath, newCode, 'utf8');
  }
});

// Write to constants files
let colorsOutput = 'export const COLORS = {\n  primary: "#000000",\n  background: "#151515",\n  cardBackground: "#333333",\n  text: "#FFFFFF",\n  textSecondary: "#999999",\n  border: "#333333",\n  error: "#FF4444",\n  success: "#00C851",\n  loader: "#FFFFFF",\n';
colorsMap.forEach((v, k) => {
    colorsOutput += `  ${k}: "${v}",\n`;
});
colorsOutput += '};\n';
fs.writeFileSync(colorsFile, colorsOutput, 'utf8');

let stringsOutput = 'export const STRINGS = {\n  WELCOME: { GET_STARTED: "Get Started" },\n';
stringsMap.forEach((v, k) => {
    stringsOutput += `  ${k}: ${JSON.stringify(v)},\n`;
});
stringsOutput += '};\n';
fs.writeFileSync(stringsFile, stringsOutput, 'utf8');

console.log("Transformation completed.");
