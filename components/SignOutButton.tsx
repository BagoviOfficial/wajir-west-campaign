"use client";
import { authClient } from "@/lib/auth-client";
export default function SignOutButton(){
 return <button className="btn btn-outline-dark rounded-pill px-4" type="button" onClick={async()=>{await authClient.signOut();window.location.assign("/admin/login");}}>Sign out</button>;
}