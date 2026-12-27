import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gallery,projects} from '../src/data/visual.js';
test('all six approved photos present as WebP',()=>{for(const path of ['hero-portrait.webp','about-portrait.webp',...gallery.map(x=>'lifestyle/'+x.file)]){const b=readFileSync(new URL('../public/images/personal/'+path,import.meta.url));assert.equal(b.toString('ascii',8,12),'WEBP');}});
test('six unique project previews',()=>{assert.equal(projects.length,6);assert.equal(new Set(projects.map(x=>x[0])).size,6);});
