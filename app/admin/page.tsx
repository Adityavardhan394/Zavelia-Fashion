import { redirect } from "next/navigation";
import { isAdmin } from "../admin-auth";
import AdminClient from "./admin-client";
export const dynamic="force-dynamic";
export default async function AdminPage(){if(!await isAdmin())redirect("/admin/login");return <AdminClient user={process.env.ADMIN_EMAIL??"Administrator"}/>;}
