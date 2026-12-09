import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return <footer className="footer"><div><h2 style={{display:"flex",alignItems:"center",gap:8}}><Image src="/arenax-mark.svg" alt="" width={28} height={28}/> ARENA<span>X</span></h2><p>PLAY · COMPETE · WIN</p></div><nav className="footer-links" aria-label="Footer navigation"><Link href="/tournaments">Tournaments</Link><Link href="/teams">Teams</Link><Link href="/dashboard">Dashboard</Link><Link href="/wallet">Wallet</Link><Link href="/profile">Profile</Link></nav><p>© 2026 ArenaX. All rights reserved.</p></footer>;
}
