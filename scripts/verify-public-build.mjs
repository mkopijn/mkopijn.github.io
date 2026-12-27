import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
function walk(dir) {return readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):[join(dir,e.name)]);}
assert.ok(existsSync('dist/index.html'));
assert.deepEqual(readFileSync('dist/resume.pdf'),readFileSync('public-resume/resume.pdf'));
for(const file of walk('dist')) {
  assert.ok(!/(^|[\\/])(?:\.env(?:\.|$)|private-content|contact\.json)/i.test(file),`Private path found: ${file}`);
  if(/\.(html|js|css|json|svg|txt)$/i.test(file)) {
    const content=readFileSync(file,'utf8');
    // Match contact link patterns rather than embedding private data in public source.
    assert.doesNotMatch(content, /mailto:[^\s"'<>]+@[^\s"'<>]+|tel:\+?[0-9]{7,}/i, `Direct contact link found: ${file}`);
  }
}
console.log('Public build checks passed.');
