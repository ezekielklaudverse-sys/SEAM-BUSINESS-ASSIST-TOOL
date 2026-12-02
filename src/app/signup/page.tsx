"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";

function GoogleMark() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.35 12.23c0-.74-.07-1.45-.19-2.13H12v4.03h5.24a4.48 4.48 0 0 1-1.94 2.94v2.5h3.14c1.84-1.69 2.91-4.19 2.91-7.34Z"/><path fill="#34A853" d="M12 21.75c2.62 0 4.82-.87 6.43-2.35l-3.14-2.5c-.87.59-1.99.93-3.29.93-2.54 0-4.69-1.71-5.46-4.02H3.3v2.58A9.75 9.75 0 0 0 12 21.75Z"/><path fill="#FBBC05" d="M6.54 13.81A5.86 5.86 0 0 1 6.23 12c0-.63.11-1.24.31-1.81V7.61H3.3A9.75 9.75 0 0 0 2.25 12c0 1.58.38 3.07 1.05 4.39l3.24-2.58Z"/><path fill="#EA4335" d="M12 6.17c1.43 0 2.71.49 3.72 1.45l2.79-2.79A9.36 9.36 0 0 0 12 2.25a9.75 9.75 0 0 0-8.7 5.36l3.24 2.58A5.8 5.8 0 0 1 12 6.17Z"/></svg>; }

export default function SignupPage() {
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitted(true); };
  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <Link href="/" className="landing-brand auth-back"><span className="landing-brand-mark"><Sparkles size={17} /></span><span>seam</span></Link>
        <div className="auth-panel-copy"><div className="auth-kicker">WELCOME TO SEAM</div><h1>Make every answer feel personal.</h1><p>Give customers the confidence to choose you—with one assistant that knows your business.</p><div className="auth-benefits"><span><Check size={14} />Add your business knowledge</span><span><Check size={14} />Preview your assistant</span><span><Check size={14} />Invite your team later</span></div></div>
        <div className="auth-panel-art"><div className="auth-orb"/><div className="auth-mini-card"><b>Setup progress</b><span><i /></span><small>2 of 3 steps complete</small></div></div>
      </section>
      <section className="auth-form-panel">
        <Link href="/" className="auth-back-link"><ArrowLeft size={14}/>Back to home</Link>
        <div className="auth-form-wrap">
          {submitted ? <div className="auth-success"><div className="auth-success-icon"><Check size={22}/></div><h2>You&apos;re on the list.</h2><p>Your Seam workspace is ready for the next setup step. Authentication will connect when Cognito is configured.</p><Link href="/dashboard" className="auth-submit">Open demo <ArrowRight size={16}/></Link></div> : <>
            <div className="auth-heading"><span>NEW WORKSPACE</span><h2>Create your account</h2><p>Start building a better customer experience.</p></div>
            <button className="auth-provider" type="button" onClick={() => setSubmitted(true)}><GoogleMark />Continue with Google</button>
            <div className="auth-divider"><span>or continue with email</span></div>
            <form onSubmit={submit}>
              <label>Full name<input required name="name" type="text" placeholder="Jordan Miller" /></label>
              <label>Work email<input required name="email" type="email" placeholder="you@business.com" /></label>
              <label>Password<div className="auth-password"><input required name="password" type="password" placeholder="At least 8 characters" /></div></label>
              <button className="auth-submit" type="submit">Create workspace <ArrowRight size={16}/></button>
            </form>
            <p className="auth-switch">Already have an account? <Link href="/login">Log in</Link></p>
            <p className="auth-terms">By continuing, you agree to Seam&apos;s Terms and Privacy Policy.</p>
          </>}
        </div>
      </section>
    </main>
  );
}
