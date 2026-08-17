import {useEffect,useState} from "react";
import toast from "react-hot-toast";
import api from "../api";
import Layout from "../components/Layout";
import {Top,PanelTitle,Badge} from "../components/UI";
import {
  Shield,LayoutDashboard,FileWarning,Users,Database,LogOut,Plus,Search,
  Upload,CheckCircle,Clock,AlertTriangle,Menu,X,UserRound,BarChart3,
  UserPlus,ClipboardList,Settings,Eye,UserCheck,RefreshCw,FileText,
  Activity,ChevronRight,Lock,Hash,CalendarDays,MapPin,Filter,Download
} from "lucide-react";

function Staff(){
 const [users,setUsers]=useState([]),[f,setF]=useState({name:"",email:"",password:"",phone:"",role:"officer",badge_no:"",department:""});
 const load=()=>api.get("/admin/users").then(r=>setUsers(r.data.users)).catch(()=>toast.error("Could not load users"));useEffect(load,[]);
 const create=async e=>{e.preventDefault();try{await api.post("/admin/staff",f);toast.success("Staff account created");setF({name:"",email:"",password:"",phone:"",role:"officer",badge_no:"",department:""});load()}catch(e){toast.error(e.response?.data?.message||"Could not create staff")}};
 return <Layout><Top title="Staff Management" sub="Create authorized Cyber Crime Officer and Forensic Analyst accounts."/><div className="admin-grid"><section className="panel"><PanelTitle icon={UserPlus} text="Create Staff Account"/><form className="compact-form" onSubmit={create}>{["name","email","password","phone","badge_no","department"].map(k=><input key={k} type={k==="password"?"password":"text"} placeholder={k.replaceAll("_"," ")} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} required={["name","email","password"].includes(k)}/>)}<select value={f.role} onChange={e=>setF({...f,role:e.target.value})}><option value="officer">Cyber Crime Officer</option><option value="forensic">Forensic Analyst</option></select><button className="btn primary"><UserPlus/> Create Account</button></form></section><section className="panel"><PanelTitle icon={Users} text="Personnel Directory"/>{users.filter(x=>["admin","officer","forensic"].includes(x.role)).map(x=><div className="person" key={x.id}><UserRound/><div><b>{x.name}</b><small>{x.email} • {x.department||"No department"}</small></div><Badge t={x.role}/></div>)}</section></div></Layout>
}
export default Staff;
