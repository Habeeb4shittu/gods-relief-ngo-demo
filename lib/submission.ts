import { z } from 'zod';
export const submissionSchema = z.object({
 kind: z.enum(['volunteer','partner','pledge','newsletter']),
 name: z.string().trim().min(2).max(100), email: z.string().trim().email().max(200),
 interest: z.enum(['Education','Livelihoods','Community','Where most needed','Updates']),
 message: z.string().trim().max(2000).default(''),
 amount: z.number().int().min(100).max(100000000).optional(),
 frequency: z.enum(['Once','Monthly']).optional(), consent: z.literal(true),
 website: z.string().max(0).optional(),
}).superRefine((v,ctx)=>{if(['partner','volunteer'].includes(v.kind) && !v.message) ctx.addIssue({code:'custom',message:'Please describe your interest.'});if(v.kind==='pledge' && (!v.amount || !v.frequency)) ctx.addIssue({code:'custom',message:'Choose a valid pledge amount and frequency.'});});
