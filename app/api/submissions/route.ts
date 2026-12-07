import { getDb } from '../../../db';
import { submissions } from '../../../db/schema';
import { submissionSchema } from '../../../lib/submission';
export async function POST(request:Request) {
 const origin=request.headers.get('origin');
 if(origin && origin!==new URL(request.url).origin) return Response.json({error:'Please submit this form from our website.'},{status:403});
 if(!request.headers.get('content-type')?.includes('application/json')) return Response.json({error:'Unsupported request format.'},{status:415});
 try {
 const body=await request.text();
 if(body.length>10000) return Response.json({error:'Your submission is too long.'},{status:413});
 const parsed=submissionSchema.safeParse(JSON.parse(body));
 if(!parsed.success) return Response.json({error:'Check your name, email, consent and selected details.'},{status:400});
 const {consent,website,...data}=parsed.data;
 const id=crypto.randomUUID();
 await getDb().insert(submissions).values({...data,id,createdAt:Date.now()});
 return Response.json({id,message:data.kind==='pledge'?'Your demo pledge has been saved. No money has been charged.':'Your demo submission has been saved.'},{status:201,headers:{'Cache-Control':'no-store'}});
 }catch(error){
 console.error('Submission failed',error instanceof Error?error.name:'Unknown');
 return Response.json({error:'We could not save your submission. Please try again shortly.'},{status:503});
 }
}
