import type { APIRoute } from 'astro';
import { giroCode } from '../lib/girocode';

export const GET: APIRoute = async () =>
  new Response(await giroCode(), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
