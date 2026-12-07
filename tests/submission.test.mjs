import assert from 'node:assert/strict';
import { submissionSchema } from '../lib/submission.ts';
const base={kind:'volunteer',name:'Demo Tester',email:'test@example.com',interest:'Education',message:'Weekend reading support',consent:true,website:''};
const cases=[
 ['volunteer',base,true],['partner',{...base,kind:'partner'},true],['newsletter',{...base,kind:'newsletter',interest:'Updates',message:''},true],
 ['pledge',{...base,kind:'pledge',amount:7500,frequency:'Monthly'},true],
 ['no consent',{...base,consent:false},false],['invalid email',{...base,email:'invalid'},false],
 ['empty name',{...base,name:' '},false],['missing message',{...base,message:''},false],
 ['spam trap',{...base,website:'spam.example'},false],['unknown programme',{...base,interest:'Anything'},false],
 ['negative pledge',{...base,kind:'pledge',amount:-500,frequency:'Once'},false],
 ['fractional pledge',{...base,kind:'pledge',amount:500.2,frequency:'Once'},false],
 ['missing pledge amount',{...base,kind:'pledge',frequency:'Once'},false],
 ['oversized message',{...base,message:'x'.repeat(2001)},false],
];
for(const [name,input,valid] of cases){assert.equal(submissionSchema.safeParse(input).success,valid,name);console.log('PASS',name)}
