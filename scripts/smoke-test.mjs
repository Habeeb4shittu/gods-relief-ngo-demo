import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
if (['SUPABASE_URL','SUPABASE_SECRET_KEY','SUPABASE_SERVICE_ROLE_KEY'].some(key=>process.env[key]) || ['.env','.env.local','.env.production','.env.production.local'].some(path=>existsSync(path))) {
 throw new Error('Run this no-database smoke test in a clean checkout without environment files or Supabase credentials.');
}
const port=3100;
const server=spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1','--port',String(port)],{stdio:['ignore','pipe','pipe']});
const ready=new Promise((resolve,reject)=>{
 let output='';
 server.stdout.on('data',chunk=>{output+=chunk;if(output.includes('Ready in'))resolve();});
 server.stderr.on('data',chunk=>process.stderr.write(chunk));
 server.on('error',reject);server.on('exit',code=>reject(new Error(`Server exited: ${code}`)));
});
const deadline=setTimeout(()=>server.kill('SIGTERM'),30000);
try {
 await ready;
 const base=`http://127.0.0.1:${port}`;
 const home=await fetch(base);assert.equal(home.status,200);
 const html=await home.text();assert.match(html,/Gods Relief Foundation/);assert.match(html,/hope-scene/);assert.match(html,/Hope grows/);
 for(const path of ['/images/nigeria-classroom.jpg','/images/mentoring.jpg','/fonts/manrope-regular.ttf','/favicon.svg']) assert.equal((await fetch(base+path)).status,200,path);
 const headers={'Content-Type':'application/json',Origin:base};
 const data={kind:'volunteer',name:'Test Person',email:'test@example.com',interest:'Education',message:'Weekend support',consent:true,website:''};
 // Run this check without database credentials: it must not write real data.
 const api=await fetch(base+'/api/submissions',{method:'POST',headers,body:JSON.stringify(data)});
 assert.equal(api.status,503);assert.match((await api.json()).error,/not been saved/);
 const invalid=await fetch(base+'/api/submissions',{method:'POST',headers,body:'{'});assert.equal(invalid.status,400);
 const foreign=await fetch(base+'/api/submissions',{method:'POST',headers:{...headers,Origin:'https://other.example'},body:JSON.stringify(data)});assert.equal(foreign.status,403);
 const chunks=[...html.matchAll(/(?:src|href)="([^" ]+\.(?:js|css)(?:\?[^" ]*)?)"/g)].map(m=>m[1]).filter(path=>path.startsWith('/_next/'));
 assert.ok(chunks.length>0);
 for(const path of new Set(chunks)) assert.equal((await fetch(base+path)).status,200,path);
 console.log(JSON.stringify({homepage:200,heroMarkup:'present',assets:4,jsCssChunks:new Set(chunks).size,unconfiguredForm:503,invalidJson:400,crossOrigin:403}));
} finally { clearTimeout(deadline);server.kill('SIGTERM'); }
