export const emptyMessage = {name:'', email:'', subject:'', message:'', website:''};
export function validateMessage(raw = {}) {
  const clean = Object.fromEntries(Object.keys(emptyMessage).map(k=>[k,(typeof raw?.[k]==='string'?raw[k]:'').trim()]));
  const errors = {};
  if(raw?.website && (typeof raw.website!=='string' || clean.website)) errors.website='Submission blocked.';
  if(clean.name.length<2 || clean.name.length>80 || /[\r\n]/.test(clean.name)) errors.name='Enter a name of 2–80 characters.';
  if(clean.email.length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) errors.email='Enter a valid email address.';
  if(clean.subject.length<3 || clean.subject.length>120 || /[\r\n]/.test(clean.subject)) errors.subject='Enter a subject of 3–120 characters.';
  if(clean.message.length<10 || clean.message.length>2000) errors.message='Enter a message of 10–2000 characters.';
  return {errors,params:{from_name:clean.name,reply_to:clean.email,subject:clean.subject,message:clean.message,name:clean.name,email:clean.email,title:clean.subject}};
}
export async function sendMessage(config, raw, send) {
  if(!config.configured) throw new Error('Contact form is not configured.');
  const {errors,params}=validateMessage(raw);
  if(Object.keys(errors).length) throw new Error('Invalid message.');
  const response=await send(config.serviceId,config.templateId,params,{publicKey:config.publicKey,limitRate:{id:'mugesh-portfolio-contact',throttle:60000},blockHeadless:true});
  if(response?.status!==200) throw new Error('Email service did not accept the message.');
  return response;
}
