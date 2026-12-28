import test from 'node:test';
import assert from 'node:assert/strict';
import {validateMessage,sendMessage} from '../src/services/contact.js';
const valid={name:'Recruiter',email:'recruiter@example.com',subject:'Job opportunity',message:'Please contact me about the role.',website:''};
const config={configured:true,serviceId:'s',templateId:'t',publicKey:'p'};
test('valid contact maps primary and auto-reply parameters',()=>{const r=validateMessage({...valid,recipient:'bad@example.com'});assert.deepEqual(r.errors,{});assert.deepEqual(Object.keys(r.params),['from_name','reply_to','subject','message','name','email','title']);});
test('invalid and oversized input rejected',()=>{const r=validateMessage({name:'a',email:'bad',subject:'x',message:'x'.repeat(2001)});assert.equal(Object.keys(r.errors).length,4);});
test('honeypot blocks submission',()=>assert.ok(validateMessage({...valid,website:'spam'}).errors.website));
test('header newline blocked',()=>assert.ok(validateMessage({...valid,subject:'hello\r\nworld'}).errors.subject));
test('unconfigured send blocked',async()=>{await assert.rejects(sendMessage({},valid,()=>assert.fail()),/not configured/);});
test('invalid send blocked',async()=>{await assert.rejects(sendMessage(config,{},()=>assert.fail()),/Invalid/);});
test('successful mocked send uses rate limiting',async()=>{await sendMessage(config,valid,async(s,t,p,o)=>{assert.equal(s,'s');assert.equal(t,'t');assert.equal(p.reply_to,valid.email);assert.equal(o.limitRate.throttle,60000);assert.equal(o.publicKey,'p');return {status:200};});});
test('provider rejection propagated',async()=>{await assert.rejects(sendMessage(config,valid,async()=>{throw Error('offline');}),/offline/);});
test('non-success response rejected',async()=>{await assert.rejects(sendMessage(config,valid,async()=>({status:429})),/did not accept/);});

test('linked auto-reply receives sender address, name, and subject safely',()=>{const r=validateMessage(valid);assert.equal(r.params.email,valid.email);assert.equal(r.params.name,valid.name);assert.equal(r.params.title,valid.subject);assert.equal(r.params.reply_to,valid.email);});
