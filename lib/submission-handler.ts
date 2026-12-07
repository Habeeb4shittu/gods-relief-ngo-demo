import { submissionSchema } from './submission.ts';

type Settings = { SUPABASE_URL?: string; SUPABASE_SECRET_KEY?: string; SUPABASE_SERVICE_ROLE_KEY?: string };
const headers = { 'Cache-Control': 'no-store' };
const failure = (error: string, status: number) => Response.json({ error }, { status, headers });

/** Only called by the server route. Never import this module into client components. */
export async function handleSubmission(request: Request, settings: Settings, send: typeof fetch = fetch) {
  const origin = request.headers.get('origin');
  const url = new URL(request.url);
  // Next.js may normalize request.url to localhost behind its Node server.
  // Host is the destination of the HTTP request; do not trust forwarded-host.
  const destination = `${url.protocol}//${request.headers.get('host') || url.host}`;
  if (origin && origin !== destination) {
    return failure('Please submit this form from our website.', 403);
  }
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return failure('Unsupported request format.', 415);
  }
  let body: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return failure('Please provide your form details.', 400);
    const decoder = new TextDecoder();
    let size = 0;
    let text = '';
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size += chunk.value.byteLength;
      if (size > 10000) {
        await reader.cancel();
        return failure('Your submission is too long.', 413);
      }
      text += decoder.decode(chunk.value, { stream: true });
    }
    text += decoder.decode();
    body = JSON.parse(text);
  } catch {
    return failure('The form could not be read. Please try again.', 400);
  }
  const parsed = submissionSchema.safeParse(body);
  if (!parsed.success) return failure('Check your name, email, consent and selected details.', 400);

  const key = settings.SUPABASE_SECRET_KEY || settings.SUPABASE_SERVICE_ROLE_KEY;
  if (!settings.SUPABASE_URL || !key) {
    return failure('Forms are not connected yet. Your details have not been saved. Please try again later.', 503);
  }
  try {
    const base = new URL(settings.SUPABASE_URL);
    if (base.protocol !== 'https:' || base.username || base.password) throw new Error('Invalid database URL');
    const endpoint = new URL('/rest/v1/grf_submissions', base);
    const data = parsed.data;
    const id = crypto.randomUUID();
    const record = {
      id, kind: data.kind, name: data.name, email: data.email,
      interest: data.interest, message: data.message,
      amount: data.kind === 'pledge' ? data.amount : null,
      frequency: data.kind === 'pledge' ? data.frequency : null,
      consent: true, created_at: new Date().toISOString(),
    };
    const dbHeaders: Record<string, string> = {
      apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal',
    };
    // Legacy service-role JWTs require a Bearer header. New secret keys use apikey.
    if (!key.startsWith('sb_secret_')) dbHeaders.Authorization = `Bearer ${key}`;
    const response = await send(endpoint, {
      method: 'POST', headers: dbHeaders, body: JSON.stringify(record),
      cache: 'no-store', signal: AbortSignal.timeout(8000), redirect: 'error',
    });
    if (!response.ok) throw new Error('Database rejected submission');
    return Response.json({ id, message: data.kind === 'pledge'
      ? 'Your demo pledge has been saved. No money has been charged.'
      : 'Your demo submission has been saved.' }, { status: 201, headers });
  } catch {
    // Do not expose credentials, submitted personal details, or upstream error bodies.
    return failure('We could not confirm that your submission was saved. Please try again shortly.', 503);
  }
}
