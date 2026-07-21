import { useState } from "react";
import AdminPanel from "./components/AdminPanel";
import Brand from "./components/Brand";
import { adminApi } from "./services/api";

export default function App() {
  const protectedMode = import.meta.env.VITE_REQUIRE_ADMIN_AUTH === "true";
  const [token,setToken]=useState(()=>window.localStorage.getItem("bazario-admin-token"));
  const [form,setForm]=useState({email:"",password:""});
  const [error,setError]=useState("");
  const openStorefront = () => {
    window.location.href = import.meta.env.VITE_STOREFRONT_URL || "http://localhost:5173";
  };
  const login=async(event)=>{event.preventDefault();setError("");try{const result=await adminApi.login(form.email,form.password);window.localStorage.setItem("bazario-admin-token",result.token);setToken(result.token)}catch(loginError){setError(loginError.message)}};
  if(protectedMode&&!token)return <main className="admin-login"><form onSubmit={login}><Brand/><h1>Welcome back</h1><p>Sign in to manage the Bazario store.</p>{error&&<div className="login-error">{error}</div>}<label>Email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input required type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label><button type="submit">Sign In</button><button type="button" className="store-link" onClick={openStorefront}>Return to storefront</button></form></main>;
  return <AdminPanel setPage={openStorefront} />;
}
