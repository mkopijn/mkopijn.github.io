import {useRef,useState} from 'react';
import {getEmailConfig} from '../services/contact-config.js';
import {emptyMessage,validateMessage,sendMessage} from '../services/contact.js';

export default function ContactForm(){
  const config=getEmailConfig(import.meta.env);
  const [values,setValues]=useState(emptyMessage);
  const [errors,setErrors]=useState({});
  const [status,setStatus]=useState('');
  const [busy,setBusy]=useState(false);
  const pending=useRef(false);
  const lastAttempt=useRef(0);
  async function submit(event){
    event.preventDefault();
    if(pending.current || !config.configured)return;
    const result=validateMessage(values);
    setErrors(result.errors);
    if(Object.keys(result.errors).length){setStatus('Please check your submission.');const field=Object.keys(result.errors).find(k=>k!=='website');if(field)document.getElementById('contact-'+field)?.focus();return;}
    if(Date.now()-lastAttempt.current<60000){setStatus('Please wait one minute before trying again.');return;}
    pending.current=true;lastAttempt.current=Date.now();setBusy(true);setStatus('Sending…');
    try{await sendMessage(config,values,async (...args)=>{const {default:emailjs}=await import('@emailjs/browser');return emailjs.send(...args);});setValues(emptyMessage);setStatus('Message accepted by the email service. Thank you!');}
    catch{setStatus('The email service could not confirm your message. Please try again later or use LinkedIn.');}
    finally{pending.current=false;setBusy(false);}
  }
  if(!config.configured)return <p className="pending">Contact form is not configured yet. You can reach me through LinkedIn.</p>;
  const fields=[['name','Your name','text',80],['email','Email address','email',254],['subject','Subject','text',120],['message','Message','textarea',2000]];
  return <form className="contact-form" onSubmit={submit} noValidate>
    <p className="form-note">Your name, email and message are sent through EmailJS to respond to your enquiry. Please do not include sensitive information.</p>
    {fields.map(([key,label,type,max])=>{const props={id:'contact-'+key,name:key,value:values[key],required:true,maxLength:max,disabled:busy,'aria-invalid':Boolean(errors[key]),'aria-describedby':errors[key]?'error-'+key:undefined,onChange:e=>setValues(old=>({...old,[key]:e.target.value}))};return <div key={key} className={'form-field field-'+key}><label htmlFor={props.id}>{label}</label>{type==='textarea'?<textarea {...props} rows={5}/>:<input {...props} type={type} autoComplete={key==='name'?'name':key==='email'?'email':'off'}/>}{errors[key]&&<small id={'error-'+key}>{errors[key]}</small>}</div>;})}
    <div className="contact-trap" aria-hidden="true"><label htmlFor="contact-website">Leave empty</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={e=>setValues(old=>({...old,website:e.target.value}))}/></div>
    <button type="submit" className="button primary" disabled={busy}>{busy?'Sending…':'Send message ↗'}</button><p role="status" aria-live="polite" className="form-status">{status}</p>
  </form>;
}
