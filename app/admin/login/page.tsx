"use client";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function AdminLoginPage() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  async function submit(event:React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const result=await authClient.signIn.email({email,password,callbackURL:"/admin"});
    setBusy(false);
    if(result.error) setError(result.error.message || "Sign-in failed.");
    else window.location.assign("/admin");
  }
  return <main className="admin-auth-page"><div className="admin-auth-card"><div className="brand-mark mb-3"><i className="bi bi-shield-lock" /></div><div className="section-kicker">SECURE WORKSPACE</div><h1>Administrator sign in</h1><p className="text-secondary">Access is restricted to authorised editorial and administration staff.</p><form onSubmit={submit}><label className="form-label" htmlFor="email">Email address</label><input className="form-control mb-3" id="email" type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)}/><label className="form-label" htmlFor="password">Password</label><input className="form-control mb-3" id="password" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/>{error&&<div className="alert alert-danger">{error}</div>}<button className="btn btn-dark w-100 rounded-pill py-2" disabled={busy}>{busy?"Signing in…":"Sign in securely"}</button></form><a className="small text-link d-inline-block mt-4" href="/admin/setup">First-time administrator setup</a><div className="small text-secondary mt-4">Wajir West CMS · Protected administration</div></div></main>;
}
