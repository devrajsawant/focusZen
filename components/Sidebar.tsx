"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, CheckSquare, CreditCard, Home, Menu, Settings, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const navItems = [{ label: "Overview", href: "/dashboard", icon: Home }, { label: "Tasks", href: "/task", icon: CheckSquare }, { label: "Habits", href: "/habits", icon: BarChart3 }, { label: "Expenses", href: "/expense", icon: CreditCard }, { label: "Settings", href: "/settings", icon: Settings }];
export default function Sidebar() {
  const pathname = usePathname(); const [open, setOpen] = useState(false); if (pathname === "/") return null;
  return <><aside className={`app-sidebar ${open ? "open" : ""}`}><div><div className="brand"><Image src="/assets/FocusZenLogo2.png" alt="FocusZen" width={34} height={34} /><span>Focus<span>Zen</span></span><button className="mobile-close" onClick={() => setOpen(false)}><X size={20} /></button></div><nav>{navItems.map(({ label, href, icon: Icon }) => <Link key={href} href={href} onClick={() => setOpen(false)} className={pathname === href ? "active" : ""}><Icon size={19} /><span>{label}</span></Link>)}</nav></div><div className="sidebar-note"><span className="sparkle-mark">✦</span> Small steps.<br />Clear mind.</div></aside><button className="mobile-menu" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={21} /></button><div className="mobile-wordmark">Focus<span>Zen</span></div>{open && <button className="sidebar-backdrop" onClick={() => setOpen(false)} aria-label="Close navigation" />}</>;
}
