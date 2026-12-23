import type { APIRoute } from "astro";
// The module the page itself runs, served as a download: one copy of the file.
import source from "../../data/sans-spam/sans-spam.js?raw";

export const prerender = true;

export const GET: APIRoute = () =>
  new Response(source, {
    headers: { "Content-Type": "text/javascript; charset=utf-8" },
  });
