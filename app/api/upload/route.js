import { put } from "@vercel/blob";

export async function POST(req) {

  const form = await req.formData();

  const file = form.get("file");
  const category = form.get("category");

  const pathname = `${category}/${Date.now()}-${file.name}`;

  const blob = await put(pathname, file, {
    access: "public"
  });

  return Response.json(blob);

}