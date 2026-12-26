"use client";
import { createClient } from "@/lib/supabase-browser";
export default function Login() {
  async function google() {
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }
  return <main className="wrap">
    <h1 className="h">FLASH<b style={{color:"#ff5a1f"}}>DROP</b></h1><p className="muted">Hi Sunny 👋 Cook. Eat. Better! 😋</p>
    <p className="muted">Delicious Asian recipes and ingredient kits, delivered to your home.</p>
    <button className="btn" onClick={google}>Continue with Google</button>
    <a className="btn" href="/" style={{marginTop:12,background:"#26262e"}}>Continue as Guest</a>
  </main>;
}
