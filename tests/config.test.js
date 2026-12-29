import test from 'node:test';
import assert from 'node:assert/strict';
import {site, sections} from '../src/data/site.js';
import {getEmailConfig, getPublicationFlags} from '../src/services/contact-config.js';
test('approved decisions preserved', () => {
  assert.equal(site.hosting, 'github-pages'); assert.equal(site.hero, 'personal-photograph');
  assert.equal(site.theme, 'graphite-champagne-gold'); assert.equal(site.contactProvider, 'emailjs');
  assert.equal(site.originalAssetsOnly, true); assert.equal(site.resumeAccess, 'preview-and-download');
  assert.equal(site.projectPreviews, 'actual-screenshots'); assert.equal(new Set(sections).size, 8);
});
test('EmailJS disabled without configuration', () => assert.equal(getEmailConfig().configured, false));
test('EmailJS requires all identifiers', () => {
  assert.equal(getEmailConfig({VITE_EMAILJS_SERVICE_ID:'s',VITE_EMAILJS_TEMPLATE_ID:'t'}).configured,false);
  assert.equal(getEmailConfig({VITE_EMAILJS_SERVICE_ID:'s',VITE_EMAILJS_TEMPLATE_ID:'t',VITE_EMAILJS_PUBLIC_KEY:'p'}).configured,true);
});
test('publication defaults private', () => assert.deepEqual(getPublicationFlags(),{contact:false,resume:false}));
test('publication requires explicit true', () => assert.deepEqual(getPublicationFlags({VITE_PUBLISH_CONTACT:'true',VITE_PUBLISH_RESUME:'false'}),{contact:true,resume:false}));
