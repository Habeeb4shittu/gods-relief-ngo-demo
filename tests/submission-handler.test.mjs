import test from 'node:test';
import assert from 'node:assert/strict';
import { handleSubmission } from '../lib/submission-handler.ts';
const base={kind:'volunteer',name:'Test Person',email:'test@example.com',interest:'Education',message:'Weekend reading support',consent:true,website:''};
const settings={SUPABASE_URL:'https://example.supabase.co',SUPABASE_SECRET_KEY:'sb_secret_test-only'};
const req=(body=base,headers={})=>new Request('https://ngo.example/api/submissions',{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://ngo.example',...headers},body:typeof body==='string'?body:JSON.stringify(body)});
const forbiddenFetch=async()=>{throw new Error('Unexpected database request');};
test('missing database config never returns a fake success',async()=>{
 const response=await handleSubmission(req(),{},forbiddenFetch);
 assert.equal(response.status,503);assert.match((await response.json()).error,/not been saved/);
});
for(const [name,body,headers,status] of [
 ['cross-origin request',base,{Origin:'https://attacker.example'},403],
 ['wrong content type',base,{'Content-Type':'text/plain'},415],
 ['invalid JSON','{',{},400],
 ['unbounded body','x'.repeat(10001),{},413],
 ['missing consent',{...base,consent:false},{},400],
 ['honeypot',{...base,website:'spam.example'},{},400],
])test(name,async()=>assert.equal((await handleSubmission(req(body,headers),settings,forbiddenFetch)).status,status));
for(const kind of ['volunteer','partner','newsletter','pledge'])test(`${kind} stores validated values and confirms only after persistence`,async()=>{
 let stored;
 const response=await handleSubmission(req({...base,kind,amount:5000,frequency:'Monthly',unexpected:'ignored'}),settings,async(url,init)=>{
  assert.equal(String(url),'https://example.supabase.co/rest/v1/grf_submissions');
  assert.equal(init.headers.apikey,settings.SUPABASE_SECRET_KEY);
  assert.equal(init.headers.Authorization,undefined);
  stored=JSON.parse(init.body);
  assert.equal(stored.website,undefined);assert.equal(stored.unexpected,undefined);
  assert.equal(stored.consent,true);assert.equal(stored.amount,kind==='pledge'?5000:null);
  return new Response(null,{status:201});
 });
 assert.equal(response.status,201);assert.equal((await response.json()).id,stored.id);
 assert.equal(response.headers.get('Cache-Control'),'no-store');
});
test('legacy service-role JWT authentication is supported',async()=>{
 const response=await handleSubmission(req(),{SUPABASE_URL:settings.SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY:'test.jwt.value'},async(url,init)=>{
  assert.equal(init.headers.Authorization,'Bearer test.jwt.value');return new Response(null,{status:201});
 });assert.equal(response.status,201);
});
test('database rejection does not leak its response or report success',async()=>{
 const response=await handleSubmission(req(),settings,async()=>new Response('sensitive upstream details',{status:403}));
 assert.equal(response.status,503);assert.doesNotMatch(await response.text(),/sensitive upstream details/);
});
test('network timeout produces a retryable error',async()=>{
 const response=await handleSubmission(req(),settings,async()=>{throw new Error('timeout');});
 assert.equal(response.status,503);
});
test('insecure database URL never receives credentials',async()=>{
 const response=await handleSubmission(req(),{...settings,SUPABASE_URL:'http://example.supabase.co'},forbiddenFetch);
 assert.equal(response.status,503);
});

test('Next.js internal localhost URL accepts the actual request Host',async()=>{
 const request=new Request('https://localhost:3000/api/submissions',{method:'POST',headers:{'Content-Type':'application/json',Host:'ngo.example',Origin:'https://ngo.example'},body:JSON.stringify(base)});
 assert.equal((await handleSubmission(request,{},forbiddenFetch)).status,503);
});
test('spoofed forwarded-host does not authorize a foreign origin',async()=>{
 const request=new Request('https://localhost:3000/api/submissions',{method:'POST',headers:{'Content-Type':'application/json',Host:'ngo.example',Origin:'https://attacker.example','X-Forwarded-Host':'attacker.example'},body:JSON.stringify(base)});
 assert.equal((await handleSubmission(request,{},forbiddenFetch)).status,403);
});
