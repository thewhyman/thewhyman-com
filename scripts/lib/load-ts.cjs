// Load a dependency-free TypeScript data module from node scripts/tests (transpile with the repo's own typescript).
// Only for pure modules (no '@/...' or runtime imports). Used by the image-harvest script and the unit tests.
const fs = require('fs');
const path = require('path');
const ts = require('typescript');
const Module = require('module');

module.exports = function loadTs(file, stubs = {}) {
  const src = fs.readFileSync(file, 'utf8');
  const out = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
  const m = { exports: {} };
  const req = (id) => {
    if (id in stubs) return stubs[id];
    const alias = id.match(/^@\/((?:data|lib)\/.+)$/);
    if (alias) return module.exports(path.join(__dirname, '..', '..', 'src', `${alias[1]}.ts`), stubs);
    return Module.createRequire(file)(id);
  };
  new Function('module', 'exports', 'require', out)(m, m.exports, req);
  return m.exports;
};
