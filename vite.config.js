import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const privateDir = fileURLToPath(new URL('./private-content/', import.meta.url));
export default defineConfig(({mode}) => {
  const env = {...loadEnv(mode, process.cwd(), 'VITE_'), ...process.env};
  const publishResume = env.VITE_PUBLISH_RESUME === 'true';
  const publishContact = env.VITE_PUBLISH_CONTACT === 'true';
  const publicResume = fileURLToPath(new URL('./public-resume/resume.pdf', import.meta.url));
  const pdf = publishResume ? readFileSync(publicResume) : null;
  const contact = publishContact ? JSON.parse(readFileSync(privateDir+'contact.json','utf8')) : null;
  const privateAssets = {
    name: 'approved-private-assets',
    resolveId(id) { if(id==='virtual:private-contact') return '\0'+id; },
    load(id) { if(id==='\0virtual:private-contact') return 'export const contactDetails = '+JSON.stringify(contact)+';'; },
    configureServer(server) {
      if(pdf) server.middlewares.use((req,res,next)=>{
        if(req.url?.split('?')[0] !== '/resume.pdf') return next();
        if(!['GET','HEAD'].includes(req.method)) {res.statusCode=405;return res.end();}
        res.setHeader('Content-Type','application/pdf');res.setHeader('Content-Length',pdf.length);res.setHeader('Cache-Control','no-store');
        res.end(req.method==='HEAD'?undefined:pdf);
      });
    },
    generateBundle() { if(pdf) this.emitFile({type:'asset',fileName:'resume.pdf',source:pdf}); },
  };
  return {plugins:[react(),tailwindcss(),privateAssets],base:'./',server:{host:'127.0.0.1',fs:{deny:['.env','.env.*','*.{crt,pem}','**/.git/**','**/private-content/**','**/docs/**']}}};
});
