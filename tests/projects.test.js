import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {previews,projects} from '../src/data/visual.js';
test('each project has unique local labeled visual',()=>{assert.equal(previews.length,projects.length);assert.equal(new Set(previews.map(p=>p.file)).size,6);for(const p of previews){assert.ok(p.alt);assert.ok(p.label);assert.ok(readFileSync(new URL('../public/images/projects/'+p.file,import.meta.url)).length>100);}});
test('finance outputs are labeled notebook charts and are valid WebP',()=>{assert.equal(previews[0].label,'Original notebook output');for(const file of [previews[0].file,previews[0].extra])assert.equal(readFileSync(new URL('../public/images/projects/'+file,import.meta.url)).toString('ascii',8,12),'WEBP');});
test('remaining previews explicitly identify conceptual illustrations',()=>{for(const p of previews.slice(1)){assert.equal(p.label,'Source-based illustration');assert.match(readFileSync(new URL('../public/images/projects/'+p.file,import.meta.url),'utf8'),/NOT AN APPLICATION SCREENSHOT/);}});
