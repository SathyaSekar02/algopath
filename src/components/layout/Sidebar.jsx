import { NavLink } from "react-router-dom";
import { BookOpen, Code2, LayoutDashboard, Route, ChartNoAxesColumnIncreasing, Boxes, Github, PanelLeftClose } from "lucide-react";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/roadmap", label: "DSA Roadmap", icon: Route },
  { to: "/problems", label: "Practice Problems", icon: Code2 },
  { to: "/visualizer", label: "Algorithm Visualizer", icon: Boxes },
  { to: "/progress", label: "My Progress", icon: ChartNoAxesColumnIncreasing },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <NavLink to="/" className="brand">
        <span className="brand-mark"><BookOpen size={21} /></span>
        <span>algo<span className="brand-accent">path</span><small>DSA learning space</small></span>
      </NavLink>
      <div className="nav-caption">LEARN & PRACTISE</div>
      <nav className="side-nav">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            <Icon size={18} strokeWidth={1.9} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-tip">
          <div className="tip-icon"><Code2 size={17} /></div>
          <strong>Small steps. Strong logic.</strong>
          <p>Consistency beats last-minute practice. Solve one problem today.</p>
        </div>
        <a className="github-link" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
        <div className="sidebar-footer">AlgoPath · Learning edition</div>
      </div>
    </aside>
  );
}
