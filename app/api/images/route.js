import { list } from "@vercel/blob";

export async function GET(req) {

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");

  const { blobs } = await list({
    prefix: `${category}/`
  });

  return Response.json({ images: blobs });

}