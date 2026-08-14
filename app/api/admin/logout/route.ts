import { clearAdminSession, isSameOrigin } from "../../../admin-auth";
export async function POST(request:Request){if(!await isSameOrigin(request))return new Response("Forbidden",{status:403});await clearAdminSession();return Response.redirect(new URL("/",request.url),303)}
