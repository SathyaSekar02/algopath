import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Bookmark, ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { problems } from "../data/problems";
import { roadmap } from "../data/roadmap";
import { loadProgress, toggleBookmark } from "../utils/storage";
import DifficultyBadge from "../components/common/DifficultyBadge";

export default function ProblemList() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get("search") || "");
  useEffect(() => { setSearch(params.get("search") || ""); }, [params]);
  const [topic, setTopic] = useState(params.get("topic") || "All topics");
  const [difficulty, setDifficulty] = useState("All levels");
  const [status, setStatus] = useState("All problems");
  const [refresh, setRefresh] = useState(0);
  const progress = useMemo(() => loadProgress(), [refresh]);
  const filtered = problems.filter(p => {
    const query = search.toLowerCase().trim();
    const matchesSearch = !query || `${p.title} ${p.topic} ${p.difficulty}`.toLowerCase().includes(query);
    const matchesTopic = topic === "All topics" || p.topic === topic;
    const matchesDifficulty = difficulty === "All levels" || p.difficulty === difficulty;
    const isSolved = progress.solvedProblemIds.includes(p.id);
    const matchesStatus = status === "All problems" || (status === "Solved" ? isSolved : !isSolved);
    return matchesSearch && matchesTopic && matchesDifficulty && matchesStatus;
  });
  function bookmark(id) { toggleBookmark(id); setRefresh(x => x + 1); }
  return <div className="page-stack">
    <div className="library-summary"><div><span className="eyebrow">PRACTICE LIBRARY</span><h2>Choose a problem.<br/><em>Strengthen your logic.</em></h2><p>Filter by topic or difficulty and work through the collection.</p></div><div className="library-count"><strong>{filtered.length.toString().padStart(2,"0")}</strong><span>problems shown</span></div></div>
    <section className="panel">
      <div className="filter-toolbar"><div className="search-box"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search problems..."/></div><div className="filter-select"><SlidersHorizontal size={15}/><select value={topic} onChange={e=>setTopic(e.target.value)}><option>All topics</option>{roadmap.map(t=><option key={t.id}>{t.title}</option>)}</select></div><select className="plain-select" value={difficulty} onChange={e=>setDifficulty(e.target.value)}><option>All levels</option><option>Easy</option><option>Medium</option><option>Hard</option></select><select className="plain-select" value={status} onChange={e=>setStatus(e.target.value)}><option>All problems</option><option>Solved</option><option>Unsolved</option></select></div>
      <div className="problem-table-wrap"><table className="problem-table"><thead><tr><th>#</th><th>Problem</th><th>Topic</th><th>Difficulty</th><th>Status</th><th>Save</th><th></th></tr></thead><tbody>{filtered.map(p=><tr key={p.id}><td className="muted-cell">{String(p.id).padStart(2,"0")}</td><td className="problem-name">{p.title}</td><td>{p.topic}</td><td><DifficultyBadge level={p.difficulty}/></td><td>{progress.solvedProblemIds.includes(p.id)?<span className="status-solved">Accepted</span>:progress.attempts.some(a=>a.problemId===p.id)?<span className="status-attempted">Attempted</span>:<span className="status-pending">Not started</span>}</td><td><button className={`bookmark-button ${progress.bookmarkedProblemIds.includes(p.id)?"saved":""}`} onClick={()=>bookmark(p.id)} aria-label="Toggle bookmark"><Bookmark size={16} fill={progress.bookmarkedProblemIds.includes(p.id)?"currentColor":"none"}/></button></td><td><Link className="row-arrow" to={`/problems/${p.slug}`}><ArrowUpRight size={16}/></Link></td></tr>)}</tbody></table>{filtered.length===0&&<div className="empty-state"><Search size={24}/><strong>No matching problems</strong><span>Try changing your search or filters.</span></div>}</div>
    </section>
  </div>;
}
