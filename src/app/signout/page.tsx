import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";

export default function SignoutPage() {
  return (
    <main className="signout-page">
      <Link href="/" className="landing-brand"><span className="landing-brand-mark"><Sparkles size={17} /></span><span>seam</span></Link>
      <section className="signout-card">
        <div className="signout-icon"><Check size={24}/></div>
        <h1>You’re signed out.</h1>
        <p>Thanks for using Seam. Your workspace will be right here when you need it.</p>
        <Link href="/login" className="auth-submit">Log back in <ArrowRight size={16}/></Link>
        <Link href="/" className="signout-home">Return to homepage</Link>
      </section>
    </main>
  );
}
