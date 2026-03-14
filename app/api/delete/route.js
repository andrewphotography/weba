import { del } from "@vercel/blob";

export async function POST(req) {

  const { pathname } = await req.json();

  await del(pathname);

  return Response.json({ success: true });

}