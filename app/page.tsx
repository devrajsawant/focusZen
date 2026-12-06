"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, Check, CheckSquare, CreditCard, Leaf, Sparkles } from "lucide-react";

const features = [
  { href: "/task", icon: CheckSquare, title: "Tasks that stay clear", text: "Keep the important work close. Add a title, set a priority, and get moving." },
  { href: "/habits", icon: Leaf, title: "Habits that stick", text: "Check in each day and see your rhythm grow across the week and month." },
  { href: "/expense", icon: CreditCard, title: "Spending you can see", text: "Record what goes out, keep credits separate, and understand your month at a glance." },
  { href: "/dashboard", icon: BarChart3, title: "One calm overview", text: "See today’s spending, habits, and top tasks together in one focused dashboard." },
];

export default function Home() {
  return <main className="landing-page"><nav className="landing-nav"><div className="landing-wordmark">Focus<span>Zen</span></div><Link href="/dashboard" className="landing-nav-link">Open app <ArrowRight size={16} /></Link></nav>
    <section className="landing-hero"><div className="landing-eyebrow"><Sparkles size={15} /> A quieter way to get things done</div><h1>Make room for<br /><em>what matters.</em></h1><p>FocusZen brings tasks, habits, spending, and your daily view into one simple place.</p><div className="landing-actions"><Link href="/dashboard" className="landing-primary">Get started <ArrowRight size={17} /></Link><Link href="/task" className="landing-secondary">View tasks</Link></div><div className="landing-preview"><div className="preview-top"><span className="preview-brand">Focus<span>Zen</span></span><span className="preview-date">Today</span></div><div className="preview-greeting"><small>YOUR DAY</small><strong>Make today count.</strong></div><div className="preview-cards"><div><span>Today’s spending</span><b>₹480</b></div><div><span>Open tasks</span><b>3</b></div></div><div className="preview-list"><div><i className="preview-check"><Check size={11} /></i><span>Finish the important thing</span><small>High</small></div><div><i className="preview-empty"></i><span>Take a proper break</span><small>Medium</small></div></div></div></section>
    <section className="landing-intro"><div><span className="landing-kicker">Everything in its place</span><h2>A little structure<br />for everyday life.</h2></div><p>Not another complicated system. Just a gentle space to know what needs doing, what you’re building, and where your money is going.</p></section>
    <section className="landing-features">{features.map(({ href, icon: Icon, title, text }) => <Link href={href} key={href} className="landing-feature"><div className="landing-feature-icon"><Icon size={20} /></div><h3>{title}</h3><p>{text}</p><span>Explore <ArrowRight size={14} /></span></Link>)}</section>
    <section className="landing-cta"><div className="landing-eyebrow">Start small <Sparkles size={15} /></div><h2>Your next clear day<br />can start here.</h2><Link href="/dashboard" className="landing-primary">Open FocusZen <ArrowRight size={17} /></Link></section>
    <footer className="landing-footer"><span>Focus<span>Zen</span></span><small>Made for calmer, clearer days.</small></footer>
  </main>;
}
