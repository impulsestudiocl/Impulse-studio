// Retired endpoint. Old clients cannot create or capture payments.
Deno.serve(() => new Response(null, { status: 410, headers: { "Cache-Control": "no-store" } }));
