"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Image from "next/image";

const links = [["Home", "/"], ["Tournaments", "/tournaments"], ["Teams", "/teams"], ["Dashboard", "/dashboard"], ["Wallet", "/wallet"]];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="navbar">
      <Link href="/" className="brand" aria-label="ArenaX home"><Image src="/arenax-mark.svg" alt="" width={32} height={32} priority /> ARENA<span>X</span><small>PLAY · COMPETE · WIN</small></Link>
      <button className="menu-button" type="button" aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "×" : "☰"}</button>
      <nav aria-label="Main navigation" className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>)}
      </nav>
      <div className="nav-actions"><Link href="/login" className="login-link">Log in</Link><Link href="/register" className="signup-link">Join the arena <span aria-hidden="true">↗</span></Link></div>
    </header>
  );
}
