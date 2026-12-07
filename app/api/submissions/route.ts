import { handleSubmission } from '../../../lib/submission-handler';

export const runtime = 'nodejs';
export const maxDuration = 15;

export async function POST(request: Request) {
  return handleSubmission(request, {
    SUPABASE_URL: process.env.SUPABASE_URL,
    SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  });
}
