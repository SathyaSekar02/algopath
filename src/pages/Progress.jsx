import { useMemo } from "react";
import { CheckCircle2, Bookmark, Target, TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import StatCard from "../components/common/StatCard";
import ProgressBar from "../components/common/ProgressBar";
import { problems } from "../data/problems";
import { roadmap } from "../data/roadmap";
import { loadProgress } from "../utils/storage";

export default function Progress() {
  const progress = loadProgress();
  const solved = progress.solvedProblemIds.length;
  const difficultyData = ["Easy","Medium","Hard"].map(level=>({name:level,solved:problems.filter(p=>p.difficulty===level&&progress.solvedProblemIds.includes(p.id)).length,total:problems.filter(p=>p.difficulty===level).length}));
  const topicData = roadmap.map(topic=>({name:topic.title.length>15?topic.title.slice(0,14)+"…":topic.title,solved:problems.filter(p=>p.topic===topic.title&&progress.solvedProblemIds.includes(p.id)).length}));
  const pct = Math.round(solved/problems.length*100);
  return <div className="page-stack">
    <section className="progress-hero"><div><span className="eyebrow">YOUR CONSISTENCY</span><h2>Progress is built<br/><em>one session at a time.</em></h2><p>Your activity is saved locally in this browser.</p></div><div className="progress-ring" style={{"--progress":`${pct*3.6}deg`}}><div><strong>{pct}%</strong><span>complete</span></div></div></section>
    <div className="stats-grid"><StatCard label="Solved" value={solved} detail={`Out of ${problems.length} problems`} icon={CheckCircle2} tone="green"/><StatCard label="Bookmarks" value={progress.bookmarkedProblemIds.length} detail="Problems saved for review" icon={Bookmark} tone="orange"/><StatCard label="Attempts" value={progress.attempts.length} detail="Recent code executions" icon={Target} tone="purple"/><StatCard label="Overall growth" value={`${pct}%`} detail="Problem completion" icon={TrendingUp} tone="blue"/></div>
    <div className="charts-grid"><section className="panel chart-panel"><div className="panel-heading"><div><h3>Difficulty breakdown</h3><p>Completed problems by level</p></div></div><ResponsiveContainer width="100%" height={250}><BarChart data={difficultyData} margin={{top:10,right:10,left:-20,bottom:0}}><CartesianGrid strokeDasharray="3 3" stroke="#273449"/><XAxis dataKey="name" stroke="#8995a8"/><YAxis allowDecimals={false} stroke="#8995a8"/><Tooltip contentStyle={{background:"#172235",border:"1px solid #34435a",borderRadius:10}}/><Bar dataKey="solved" fill="#63a5f7" radius={[6,6,0,0]}/></BarChart></ResponsiveContainer></section>
    <section className="panel chart-panel"><div className="panel-heading"><div><h3>Completion status</h3><p>Solved versus remaining</p></div></div><ResponsiveContainer width="100%" height={250}><PieChart><Pie data={[{name:"Solved",value:solved},{name:"Remaining",value:Math.max(0,problems.length-solved)}]} dataKey="value" nameKey="name" innerRadius={65} outerRadius={90} paddingAngle={4}><Cell fill="#63c79b"/><Cell fill="#29374b"/></Pie><Tooltip contentStyle={{background:"#172235",border:"1px solid #34435a",borderRadius:10}}/></PieChart></ResponsiveContainer><div className="chart-legend"><span><i className="legend-green"/> Solved</span><span><i className="legend-muted"/> Remaining</span></div></section></div>
    <section className="panel"><div className="panel-heading"><div><h3>Topic-wise progress</h3><p>Identify what to practise next</p></div></div><div className="topic-progress-list">{roadmap.map(topic=>{const list=problems.filter(p=>p.topic===topic.title);const count=list.filter(p=>progress.solvedProblemIds.includes(p.id)).length;return <div className="topic-progress" key={topic.id}><div className="topic-line"><span>{topic.title}</span><small>{count}/{list.length} solved</small></div><ProgressBar value={list.length?count/list.length*100:0}/></div>})}</div></section>
  </div>;
}
