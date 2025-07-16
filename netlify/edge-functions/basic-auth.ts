export default async (request: Request, context: any) => {
  const realm = 'Protected Area';
  const auth = request.headers.get('authorization') || '';

  // If no header or not Basic → ask for creds
  if (!auth.startsWith('Basic ')) {
    return new Response('Unauthorized', {
      status: 401,
      headers: { 'WWW-Authenticate': `Basic realm="${realm}"` },
    });
  }

  // Decode and split user:pass
  const [user, pass] = atob(auth.split(' ')[1]).split(':');
  const validUser = Deno.env.get('BASIC_AUT_USER');
  const validPass = Deno.env.get('BASIC_AUTH_PASSWORD');

  if (user !== validUser || pass !== validPass) {
    return new Response('Unauthorized', {
      status: 401,
      headers: { 'WWW-Authenticate': `Basic realm="${realm}"` },
    });
  }

  // creds ok → let the request continue
  return context.next();
};
