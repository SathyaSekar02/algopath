import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-shell">
        <Header />
        <main className="page-content"><Outlet /></main>
        <footer className="mobile-footer">AlgoPath · Learn DSA with clarity</footer>
      </div>
    </div>
  );
}
