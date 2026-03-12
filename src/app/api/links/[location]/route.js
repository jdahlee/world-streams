export async function GET(request, { params }) {
  const { location } = await params;
  // retrieve youtube live stream link for given location
  return Response.json({ location });
}
