import {useState} from "react";
import {Link, useLocation} from "react-router-dom";
import {Shield,LayoutDashboard,FileWarning,Users,LogOut,Plus,Hash,ClipboardList,BarChart3,Menu,X,UserRound,ChevronRight,Lock} from "lucide-react";
import {getUser,logout} from "../utils/auth";

export default function Layout({children}){
 const u=getUser(), location=useLocation(), [open,setOpen]=useState(false);
 const navItems=[
  ["/dashboard","Dashboard",LayoutDashboard],
  ["/cases","Case Management",FileWarning],
  ...(u.role==="victim"?[[ "/report","Report Cyber Crime",Plus]]:[]),
  ...(u.role==="officer"?[[ "/cases","Investigation Queue",ClipboardList]]:[]),
  ...(u.role==="forensic"?[[ "/forensics","Forensic Center",Hash]]:[]),
  ...(u.role==="admin"?[[ "/admin","Admin Control",BarChart3],["/staff","Staff Management",Users]]:[])
 ];
 return <div className="app">
  <aside className={"sidebar "+(open?"show":"")}>
   <div className="brand"><div className="logo"><Shield/></div><div>Cyber<span>Shield</span><small>Digital Crime Intelligence</small></div></div>
   <div className="role-chip"><Lock/> {u.role==="officer"?"Cyber Crime Officer":u.role==="forensic"?"Forensic Analyst":u.role==="victim"?"Victim Portal":"System Administrator"}</div>
   <nav>{navItems.map(([to,label,I])=><Link key={label} className={location.pathname===to?"active":""} to={to} onClick={()=>setOpen(false)}><I/>{label}<ChevronRight className="nav-arrow"/></Link>)}</nav>
   <div className="side-user"><UserRound/><div><b>{u.name}</b><small>{u.email}</small></div><button onClick={logout}><LogOut/></button></div>
  </aside>
  <button className="mobile-btn" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
  <main>{children}</main>
 </div>
}
