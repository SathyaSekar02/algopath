import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, LockKeyhole } from "lucide-react";
import { roadmap } from "../data/roadmap";
import { problems } from "../data/problems";
import { loadProgress } from "../utils/storage";
import ProgressBar from "../components/common/ProgressBar";

export default function Roadmap() {
  const progress = loadProgress();
  const totalSolved = progress.solvedProblemIds.length;
  return <div className="page-stack">
    <section className="roadmap-intro panel"><div><span className="eyebrow">YOUR DSA JOURNEY</span><h2>A clear path to stronger<br/><em>problem-solving skills.</em></h2><p>Move topic by topic. Understand the idea, practise the pattern and revisit what you find difficult.</p></div><div className="roadmap-total"><strong>{totalSolved}<small> / {problems.length}</small></strong><span>problems completed</span><ProgressBar value={totalSolved / problems.length * 100}/></div></section>
    <div className="section-title-row"><div><h2>Learning path</h2><p>Start with the fundamentals and progress at your own pace.</p></div><span className="subtle-tag">{roadmap.length} topics</span></div>
    <div className="roadmap-grid">{roadmap.map((topic, index) => {
      const items = problems.filter(p => p.topic === topic.title);
      const solved = items.filter(p => progress.solvedProblemIds.includes(p.id)).length;
      const pct = items.length ? solved / items.length * 100 : 0;
      const first = items[0];
      return <article className="roadmap-card" key={topic.id}><div className="roadmap-card-top"><span className="topic-symbol">{topic.icon}</span><span className={`level-pill ${topic.level.toLowerCase()}`}>{topic.level}</span></div><div className="roadmap-index">MODULE {String(index + 1).padStart(2, "0")}</div><h3>{topic.title}</h3><p>{topic.description}</p><div className="roadmap-card-meta"><span>{items.length} problems</span><span>{solved} completed</span></div><ProgressBar value={pct}/><div className="roadmap-card-bottom"><span>{pct === 100 ? <><CheckCircle2 size={14}/> Completed</> : "Continue learning"}</span>{first ? <Link to={`/problems?topic=${encodeURIComponent(topic.title)}`} aria-label={`Open ${topic.title}`}><ArrowRight size={17}/></Link> : <LockKeyhole size={16}/>}</div></article>;
    })}</div>
  </div>;
}
