import { Bell, Search, LogOut, UserRound, X, CheckCircle2, Bookmark, Activity } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import AuthModal from "../auth/AuthModal";
import { useLocation, useNavigate } from "react-router-dom";
import { problems } from "../../data/problems";
import { loadProgress } from "../../utils/storage";

const titles = {
  "/": ["Dashboard", "Your DSA learning overview"],
  "/roadmap": ["DSA Roadmap", "A structured path from fundamentals to advanced topics"],
  "/problems": ["Practice Problems", "Build problem-solving skills one question at a time"],
  "/visualizer": ["Algorithm Visualizer", "Understand how algorithms work, step by step"],
  "/progress": ["My Progress", "Track your consistency and topic-wise growth"],
};

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, loading } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [noticeSeen, setNoticeSeen] = useState(false);
  const [progressVersion, setProgressVersion] = useState(0);
  useEffect(() => { const update = () => setProgressVersion(v => v + 1); window.addEventListener("algopath-progress-updated", update); return () => window.removeEventListener("algopath-progress-updated", update); }, []);
  const path = location.pathname.startsWith("/problems/") ? "/problems" : location.pathname;
  const [title, subtitle] = titles[path] || ["Problem Workspace", "Read, reason, write and test your solution"];
  const progress = useMemo(() => loadProgress(), [location.pathname, user, progressVersion]);
  const matches = search.trim() ? problems.filter(p => `${p.title} ${p.topic} ${p.difficulty}`.toLowerCase().includes(search.trim().toLowerCase())).slice(0, 6) : [];
  const notifications = [
    ...progress.solvedProblemIds.slice(-4).reverse().map(id => ({ id: `solved-${id}`, icon: CheckCircle2, title: "Problem accepted", detail: problems.find(p => p.id === id)?.title || "A problem", time: "Completed" })),
    ...progress.bookmarkedProblemIds.slice(-3).reverse().map(id => ({ id: `saved-${id}`, icon: Bookmark, title: "Problem bookmarked", detail: problems.find(p => p.id === id)?.title || "A problem", time: "Saved" })),
    ...progress.attempts.slice(0, 3).map((a, i) => ({ id: `attempt-${i}-${a.date}`, icon: Activity, title: a.kind === "submit" ? "Submission recorded" : "Code run recorded", detail: problems.find(p => p.id === a.problemId)?.title || "Practice problem", time: a.status || "Attempt" }))
  ].slice(0, 7);

  function submitSearch(event) {
    event?.preventDefault();
    if (!search.trim()) return;
    navigate(`/problems?search=${encodeURIComponent(search.trim())}`);
    setSearchOpen(false);
  }

  return (
    <header className="topbar">
      <div className="page-heading"><h1>{title}</h1><p>{subtitle}</p></div>
      <div className="top-actions">
        <form className="header-search" onSubmit={submitSearch} role="search">
          <Search size={16}/>
          <input aria-label="Search problems" value={search} onFocus={() => setSearchOpen(true)} onChange={e => { setSearch(e.target.value); setSearchOpen(true); }} placeholder="Search problems..." />
          {search && <button type="button" className="search-clear" aria-label="Clear search" onClick={() => { setSearch(""); setSearchOpen(false); }}><X size={14}/></button>}
          {searchOpen && search.trim() && <div className="header-search-results">
            {matches.length ? matches.map(problem => <button type="button" key={problem.id} onClick={() => { navigate(`/problems/${problem.slug}`); setSearchOpen(false); }}><span><strong>{problem.title}</strong><small>{problem.topic} · {problem.difficulty}</small></span></button>) : <div className="search-no-results">No matching problems. Press Enter to view filters.</div>}
            <button type="submit" className="search-all-results">View all results <span>↗</span></button>
          </div>}
        </form>
        <div className="notification-wrap">
          <button className="icon-action" aria-label="Notifications" aria-expanded={notificationsOpen} onClick={() => { setNotificationsOpen(v => !v); setSearchOpen(false); setNoticeSeen(true); }}><Bell size={17}/>{!noticeSeen && notifications.length > 0 && <i/>}</button>
          {notificationsOpen && <div className="notification-popover"><div className="popover-heading"><strong>Activity notifications</strong><button onClick={() => setNotificationsOpen(false)} aria-label="Close notifications"><X size={14}/></button></div>{notifications.length ? notifications.map(item => { const Icon = item.icon; return <div className="notification-item" key={item.id}><span className="notification-icon"><Icon size={15}/></span><span><strong>{item.title}</strong><small>{item.detail}</small></span><em>{item.time}</em></div>; }) : <div className="notification-empty">Your activity will appear here as you practise.</div>}</div>}
        </div>
        {user ? <div className="account-area"><span className="account-name"><span className="avatar">{user.name?.charAt(0)?.toUpperCase() || "U"}</span><span>{user.name}</span></span><button className="auth-trigger" onClick={logout}><LogOut size={14}/> Sign out</button></div> : <button className="auth-trigger" onClick={() => setShowAuth(true)} disabled={loading}><UserRound size={15}/> {loading ? "Loading…" : "Sign in / Create account"}</button>}
      </div>
      {showAuth && <AuthModal onClose={() => setShowAuth(false)}/>}
    </header>
  );
}
