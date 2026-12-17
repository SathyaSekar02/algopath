import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, Code2, Flame, Target, TrendingUp } from "lucide-react";
import StatCard from "../components/common/StatCard";
import ProgressBar from "../components/common/ProgressBar";
import DifficultyBadge from "../components/common/DifficultyBadge";
import { roadmap } from "../data/roadmap";
import { problems } from "../data/problems";
import { loadProgress } from "../utils/storage";

export default function Dashboard() {
  const progress = loadProgress();
  const solved = progress.solvedProblemIds.length;
  const percent = Math.round((solved / problems.length) * 100);
  const recent = problems.slice(0, 5);
  return (
    <div className="page-stack">
      <section className="welcome-banner">
        <div><span className="eyebrow">YOUR LEARNING SPACE</span><h2>Build your DSA foundation,<br/><em>one problem at a time.</em></h2><p>Learn concepts, understand patterns and practise with purpose.</p><Link className="primary-button" to="/roadmap">Explore roadmap <ArrowRight size={16}/></Link></div>
        <div className="banner-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="code-tile"><Code2 size={42}/><span>{"{ }"}</span></div><div className="floating-chip chip-a">Arrays</div><div className="floating-chip chip-b">Logic</div><div className="floating-chip chip-c">DSA</div></div>
      </section>

      <div className="section-title-row"><div><h2>Overview</h2><p>A quick look at your learning activity.</p></div><span className="subtle-tag">Local progress</span></div>
      <div className="stats-grid">
        <StatCard label="Problems solved" value={`${solved}/${problems.length}`} detail="Keep building your streak" icon={CheckCircle2} tone="green"/>
        <StatCard label="Topics to explore" value={roadmap.length} detail="From basics to advanced" icon={BookOpen} tone="purple"/>
        <StatCard label="Bookmarked" value={progress.bookmarkedProblemIds.length} detail="Saved for later practice" icon={Target} tone="orange"/>
        <StatCard label="Completion" value={`${percent}%`} detail="Across the problem library" icon={TrendingUp} tone="blue"/>
      </div>

      <div className="dashboard-grid">
        <section className="panel">
          <div className="panel-heading"><div><h3>Your roadmap</h3><p>Progress across DSA topics</p></div><Link to="/roadmap" className="text-link">View all <ArrowRight size={15}/></Link></div>
          <div className="topic-progress-list">
            {roadmap.slice(0, 5).map((topic) => {
              const topicProblems = problems.filter(p => p.topic === topic.title);
              const count = topicProblems.filter(p => progress.solvedProblemIds.includes(p.id)).length;
              const value = topicProblems.length ? count / topicProblems.length * 100 : 0;
              return <div className="topic-progress" key={topic.id}><div className="topic-line"><span>{topic.title}</span><small>{count}/{topicProblems.length} solved</small></div><ProgressBar value={value}/></div>;
            })}
          </div>
        </section>
        <section className="panel focus-panel">
          <div className="panel-heading"><div><h3>Today's focus</h3><p>A simple next step</p></div><span className="focus-icon"><Flame size={18}/></span></div>
          <div className="focus-number">01 <span>problem</span></div>
          <h4>Start with array fundamentals</h4>
          <p>Practise traversal and comparisons before moving to more complex patterns.</p>
          <Link to="/problems/largest-element" className="secondary-button">Start practising <ArrowRight size={15}/></Link>
        </section>
      </div>

      <section className="panel">
        <div className="panel-heading"><div><h3>Start practising</h3><p>Selected problems from your library</p></div><Link to="/problems" className="text-link">All problems <ArrowRight size={15}/></Link></div>
        <div className="problem-table-wrap"><table className="problem-table"><thead><tr><th>Problem</th><th>Topic</th><th>Difficulty</th><th>Status</th><th></th></tr></thead><tbody>{recent.map(p => <tr key={p.id}><td className="problem-name">{p.title}</td><td>{p.topic}</td><td><DifficultyBadge level={p.difficulty}/></td><td>{progress.solvedProblemIds.includes(p.id) ? <span className="status-solved">Accepted</span> : progress.attempts.some(a => a.problemId === p.id) ? <span className="status-attempted">Attempted</span> : <span className="status-pending">Not started</span>}</td><td><Link className="row-arrow" to={`/problems/${p.slug}`}><ArrowRight size={16}/></Link></td></tr>)}</tbody></table></div>
      </section>
    </div>
  );
}
