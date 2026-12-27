import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {profile,skills,experience,education,certification} from '../src/data/resume.js';
import {projects} from '../src/data/visual.js';
test('resume content sections populated',()=>{assert.equal(skills.length,9);assert.equal(experience.duties.length,5);assert.equal(education.length,2);assert.equal(certification.status,'Pursuing');assert.deepEqual(profile.languages,['Tamil','English']);});
test('six distinct HTTPS repository links',()=>{assert.equal(new Set(projects.map(p=>p[4])).size,6);for(const p of projects) assert.equal(new URL(p[4]).origin,'https://github.com');});
test('private PDF supplied, not public',()=>{const privatePdf=new URL('../private-content/resume.pdf',import.meta.url);if(existsSync(privatePdf)) assert.equal(readFileSync(privatePdf).subarray(0,5).toString(),'%PDF-');assert.equal(existsSync(new URL('../public/resume.pdf',import.meta.url)),false);});
test('private content excluded from Git',()=>{assert.match(readFileSync(new URL('../.gitignore',import.meta.url),'utf8'),/^private-content\/$/m);});
