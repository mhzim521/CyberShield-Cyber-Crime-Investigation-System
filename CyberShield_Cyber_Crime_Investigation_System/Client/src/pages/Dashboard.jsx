import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api";
import Layout from "../components/Layout";
import {Top,Metric,Badge} from "../components/UI";
import {getUser} from "../utils/auth";
import {
  Shield,LayoutDashboard,FileWarning,Users,Database,LogOut,Plus,Search,
  Upload,CheckCircle,Clock,AlertTriangle,Menu,X,UserRound,BarChart3,
  UserPlus,ClipboardList,Settings,Eye,UserCheck,RefreshCw,FileText,
  Activity,ChevronRight,Lock,Hash,CalendarDays,MapPin,Filter,Download
} from "lucide-react";

function Dashboard(){
 const u=getUser(),[cases,setCases]=useState([]);
 useEffect(()=>{api.get("/cases").then(r=>setCases(r.data.cases)).catch(()=>{})},[]);
 const open=cases.filter(c=>!["Closed","Rejected"].includes(c.status)).length,closed=cases.filter(c=>c.status==="Closed").length;
 const title=u.role==="victim"?"Victim Case Portal":u.role==="officer"?"Officer Investigation Desk":u.role==="forensic"?"Forensic Intelligence Workspace":"Administration Overview";
 return <Layout><Top title="Dashboard" sub={`Welcome back, ${u.name}. Your ${u.role} workspace is ready.`}/><div className="stat-grid"><Metric title="Total Cases" value={cases.length} icon={FileWarning}/><Metric title="Active Cases" value={open} icon={Activity}/><Metric title="Closed Cases" value={closed} icon={CheckCircle}/><Metric title="Current Role" value={u.role} icon={UserCheck}/></div><div className="dash-grid"><div className="welcome"><div className="eyebrow">ROLE WORKSPACE</div><h2>{title}</h2><p>{u.role==="victim"?"Submit incident reports, attach evidence and monitor investigation progress.":u.role==="officer"?"Review incoming cases, assign investigation work, create suspect profiles and maintain an evidence-backed timeline.":u.role==="forensic"?"Analyze digital evidence, inspect hashes and verify submitted files for the assigned investigation.":"Manage personnel, assignments, case workload and system-wide analytics."}</p><Link className="btn primary" to={u.role==="victim"?"/report":u.role==="forensic"?"/forensics":u.role==="admin"?"/admin":"/cases"}>{u.role==="victim"?"Report Cyber Crime":"Open Workspace"}</Link></div><div className="panel"><h3><Clock/> Recent Cases</h3>{cases.slice(0,5).map(c=><Link className="recent" key={c.id} to={"/cases/"+c.id}><div><b>{c.case_no}</b><small>{c.title}</small></div><Badge t={c.status}/></Link>)}{!cases.length&&<p className="muted">No cases available.</p>}</div></div></Layout>
}
export default Dashboard;
