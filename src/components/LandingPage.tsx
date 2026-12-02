"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, BookOpen, Check, MessageSquareText, ShieldCheck, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="landing-page">
      <nav className="landing-nav" aria-label="Main navigation">
        <Link href="/" className="landing-brand" aria-label="Seam home">
          <span className="landing-brand-mark"><Sparkles size={17} /></span>
          <span>seam</span>
        </Link>
        <div className="landing-nav-links">
          <a href="#product">Product</a>
          <a href="#how-it-works">How it works</a>
          <a href="#security">Security</a>
        </div>
        <div className="landing-nav-actions">
          <Link href="/login" className="landing-login">Log in</Link>
          <Link href="/signup" className="landing-start">Start for free <ArrowRight size={15} /></Link>
        </div>
      </nav>

      <section className="landing-hero">
        <div className="landing-hero-copy">
          <div className="landing-eyebrow"><span />The support layer for growing businesses</div>
          <h1>Your business knows.<br /><em>Now your customers do too.</em></h1>
          <p>Seam turns your documents, policies and expertise into a helpful AI assistant—available whenever your customers need answers.</p>
          <div className="landing-hero-actions">
            <Link href="/signup" className="landing-primary">Create your assistant <ArrowRight size={16} /></Link>
            <Link href="/dashboard" className="landing-secondary">View demo</Link>
          </div>
          <div className="landing-proof"><span><Check size={12} />No credit card</span><span><Check size={12} />Setup in minutes</span></div>
        </div>

        <div className="landing-visual" aria-label="Seam assistant preview">
          <div className="landing-orbit landing-orbit-one" /><div className="landing-orbit landing-orbit-two" />
          <div className="landing-chat-card">
            <div className="landing-chat-head"><div className="landing-chat-avatar"><Sparkles size={14} /></div><div><b>Cedar & Stone</b><small><span />Online now</small></div><span className="landing-chat-more">•••</span></div>
            <div className="landing-chat-body">
              <div className="landing-bubble landing-bubble-customer">Hi! Do you offer cuts for curly hair?</div>
              <div className="landing-bubble landing-bubble-agent">Absolutely. We offer curl-friendly cuts with tailored styling and care advice.</div>
              <div className="landing-bubble landing-bubble-agent">Appointments start at $65. Would you like to know the next available time?</div>
            </div>
            <div className="landing-chat-input"><span>Ask a question...</span><button aria-label="Send"><ArrowRight size={13} /></button></div>
          </div>
          <div className="landing-source-card"><div><BookOpen size={14} /></div><span><small>KNOWLEDGE SOURCE</small><b>Salon services.pdf</b></span><ShieldCheck size={14} /></div>
        </div>
      </section>

      <section className="landing-trust" id="product">
        <p>Built for the businesses people come back to</p>
        <div><span>RETAIL</span><span>SALONS</span><span>HOSPITALITY</span><span>PRO SERVICES</span><span>LOCAL TRADE</span></div>
      </section>

      <section className="landing-features" id="how-it-works">
        <div className="landing-feature"><div className="landing-feature-icon"><BookOpen size={20} /></div><h3>Teach Seam once</h3><p>Add menus, policies and documents. Seam learns the details that make your business yours.</p></div>
        <div className="landing-feature"><div className="landing-feature-icon"><MessageSquareText size={20} /></div><h3>Answer every question</h3><p>Give customers clear, consistent answers across your website and support channels.</p></div>
        <div className="landing-feature"><div className="landing-feature-icon"><BarChart3 size={20} /></div><h3>Know what matters</h3><p>See the questions customers ask and find the knowledge gaps worth filling.</p></div>
      </section>
    </main>
  );
}
