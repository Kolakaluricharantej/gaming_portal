"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TournamentCard from "../components/TournamentCard";
import Modal from "../components/Modal";

const tournaments = [
  { id: "1", name: "BGMI Squad Showdown", game: "BGMI", mode: "Squad · Erangel", prize: "50000", date: "18 Dec 2026", status: "Live", startAt: "2026-12-18T18:30:00+05:30" },
  { id: "2", name: "Free Fire Clash Series", game: "Free Fire", mode: "Squad · Bermuda", prize: "30000", date: "20 Dec 2026", status: "Upcoming", startAt: "2026-12-20T19:00:00+05:30" },
  { id: "3", name: "Valorant Elite Cup", game: "Valorant", mode: "5v5 · Competitive", prize: "75000", date: "27 Dec 2026", status: "Upcoming", startAt: "2026-12-27T18:00:00+05:30" },
];
const games = [{ name: "BGMI", type: "BATTLE ROYALE", glyph: "B", image: "/games/bgmi.svg" }, { name: "Valorant", type: "TACTICAL FPS", glyph: "V", image: "/games/valorant.svg" }, { name: "Free Fire", type: "BATTLE ROYALE", glyph: "F", image: "/games/free-fire.svg" }, { name: "Call of Duty", type: "FIRST-PERSON SHOOTER", glyph: "C", image: "/games/call-of-duty.svg" }, { name: "eFootball", type: "SPORTS", glyph: "E", image: "/games/efootball.svg" }];
const leaders = [{ name: "LunarEcho", points: "2,840", tag: "BGMI" }, { name: "VexNova", points: "2,610", tag: "VALORANT" }, { name: "MakoRush", points: "2,390", tag: "FREE FIRE" }];

function countdown(target, now) {
  const distance = Math.max(0, new Date(target).getTime() - now);
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance / 3600000) % 24);
  const minutes = Math.floor((distance / 60000) % 60);
  const seconds = Math.floor((distance / 1000) % 60);
  return `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState("All events");
  const [activeGame, setActiveGame] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [now, setNow] = useState(0);
  useEffect(() => { setNow(Date.now()); const timer = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(timer); }, []);
  const visible = useMemo(() => tournaments.filter(item => (activeTab === "All events" || (activeTab === "Live now" ? item.status === "Live" : item.status === "Upcoming")) && (!activeGame || item.game === activeGame) && `${item.name} ${item.game}`.toLowerCase().includes(search.toLowerCase())), [activeTab, activeGame, search]);

  return <main className="main-page">
    <Navbar />
    <section className="hero-section page-container">
      <div className="hero-copy"><p className="eyebrow">India’s competitive gaming arena</p><h1>BUILT FOR<br />THE <span>CLUTCH.</span></h1><p className="hero-lede">Your next match is more than a game. Find your squad, enter the arena, and play for a place on the podium.</p><div className="hero-cta"><Link href="/tournaments" className="primary-button">Explore tournaments <span aria-hidden="true">↗</span></Link><Link href="/teams" className="secondary-button">Build your squad</Link></div><div className="hero-meta"><div><b>12K+</b> Players</div><div><b>₹8.4L</b> Prizes awarded</div><div><b>24/7</b> Competition</div></div></div>
      <div className="hero-art" aria-label="ArenaX competitive gaming"><div className="hero-emblem" aria-hidden="true">X</div><div className="hero-callout">NEXT EVENT<b>BGMI · LIVE ARENA</b></div></div>
    </section>
    <section className="section page-container"><div className="section-head"><div><span className="section-kicker">Choose your battlefield</span><h2 className="section-title">Popular games</h2></div><span className="section-link">Five arenas. One leaderboard.</span></div><div className="game-grid">{games.map((game,index)=><button type="button" className="game-card" key={game.name} style={{"--game-glow":index%2?"#91253a":"#bf3340",backgroundImage:`linear-gradient(0deg,#0b0c10 0%,#0b0c1080 55%,#0b0c1030 100%),url("${game.image}")`}} aria-pressed={activeGame===game.name} onClick={()=>{setActiveGame(activeGame===game.name?"":game.name);document.getElementById("events")?.scrollIntoView({behavior:"smooth"});}}><span className="game-glyph" aria-hidden="true">{game.glyph}</span><small>{game.type}</small><b>{game.name}</b></button>)}</div></section>
    <section className="section page-container" id="events"><div className="section-head"><div><span className="section-kicker">Find your next match</span><h2 className="section-title">The arena is waiting</h2></div><Link className="section-link" href="/tournaments">All tournaments ↗</Link></div><div className="section-head"><div className="home-tabs" role="group" aria-label="Filter tournaments">{["All events","Live now","Upcoming"].map(tab=><button type="button" key={tab} aria-pressed={activeTab===tab} onClick={()=>setActiveTab(tab)}>{tab}</button>)}</div><input className="search-input" aria-label="Search tournaments" placeholder="Search game or tournament" value={search} onChange={event=>setSearch(event.target.value)} /></div>{activeGame&&<button type="button" className="secondary-button" onClick={()=>setActiveGame("")}>Clear game: {activeGame} ×</button>}<div className="tournament-grid">{visible.length?visible.map(item=><TournamentCard key={item.id} tournament={item} onDetails={setSelected}/>):<div className="search-empty">No tournaments match those filters. Try another game or category.</div>}</div></section>
    <section className="section page-container"><div className="section-head"><div><span className="section-kicker">The competition never sleeps</span><h2 className="section-title">Next drop in</h2></div></div><div className="details-box" style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,flexWrap:"wrap"}}><div><b style={{fontSize:18}}>Free Fire Clash Series</b><p style={{color:"#a1a3ab",margin:"5px 0 0"}}>Squad · Bermuda · ₹30,000 prize pool</p></div><span className="countdown" aria-live="off">{now?countdown(tournaments[1].startAt,now):"Loading countdown…"}</span><Link className="secondary-button" href="/tournaments/2">Event details ↗</Link></div></section>
    <section className="section page-container"><div className="section-head"><div><span className="section-kicker">The players to watch</span><h2 className="section-title">Leaderboard preview</h2></div><Link className="section-link" href="/tournaments/1/leaderboard">Full leaderboard ↗</Link></div><div className="leader-preview"><div className="leaderboard"><div className="leaderboard-header"><span>RANK</span><span>PLAYER</span><span>POINTS</span></div>{leaders.map((player,index)=><div className="leaderboard-row" key={player.name}><span className="rank-medal">0{index+1}</span><span>{player.name}<small style={{display:"block",color:"#858892",fontSize:9}}>{player.tag}</small></span><b>{player.points}</b></div>)}</div><div><span className="section-kicker">Rise through the ranks</span><h2 className="section-title">Every match counts.</h2><p style={{color:"#a1a3ab",fontSize:13}}>Earn points, build a reputation, and turn your best plays into a place among ArenaX’s elite.</p><Link className="secondary-button" href="/tournaments">See the competition</Link></div></div></section>
    <section className="section page-container"><div className="section-head"><div><span className="section-kicker">Made for players, by players</span><h2 className="section-title">Why ArenaX</h2></div></div><div className="feature-row"><article className="benefit-card"><span className="benefit-icon">◈</span><h3>Competition you can trust</h3><p>Clear rules, structured brackets, and a fair shot for every registered player.</p></article><article className="benefit-card"><span className="benefit-icon">✦</span><h3>Prizes worth the pressure</h3><p>See the prize pool before you queue up and compete for real rewards.</p></article><article className="benefit-card"><span className="benefit-icon">⌘</span><h3>Your squad, your story</h3><p>Build your roster, bring your friends, and make every round count.</p></article></div></section>
    <section className="squad-banner page-container"><div><span className="section-kicker">Your next win starts here</span><h2>Find your people.<br />Own the arena.</h2><p>Put your squad together and get match-ready.</p></div><Link href="/teams/create" className="primary-button">Create your team ↗</Link></section>
    <Footer />
    {selected&&<Modal title={selected.name} close={()=>setSelected(null)}><p style={{color:"#a1a3ab"}}>{selected.game} · {selected.mode}</p><div className="card-info"><div><small>PRIZE POOL</small><b>₹{Number(selected.prize).toLocaleString("en-IN")}</b></div><div><small>STATUS</small><b>{selected.status}</b></div></div><p style={{color:"#a1a3ab",fontSize:12}}>Get your team ready for the next ArenaX event.</p><Link className="primary-button" href={`/tournaments/${selected.id}`} onClick={()=>setSelected(null)}>Open tournament ↗</Link></Modal>}
  </main>;
}
