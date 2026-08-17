import {useState} from "react";
import {Link,useNavigate} from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api";
import AuthShell from "../components/AuthShell";
import {saveAuth} from "../utils/auth";
import {
  Shield,LayoutDashboard,FileWarning,Users,Database,LogOut,Plus,Search,
  Upload,CheckCircle,Clock,AlertTriangle,Menu,X,UserRound,BarChart3,
  UserPlus,ClipboardList,Settings,Eye,UserCheck,RefreshCw,FileText,
  Activity,ChevronRight,Lock,Hash,CalendarDays,MapPin,Filter,Download
} from "lucide-react";

function Register(){const nav=useNavigate(),[f,setF]=useState({name:"",email:"",password:"",phone:""});const submit=async e=>{e.preventDefault();try{const {data}=await api.post("/auth/register",f);saveAuth(data);toast.success("Victim account created");nav("/dashboard")}catch(e){toast.error(e.response?.data?.message||"Registration failed")}};return <AuthShell title="Create victim account" sub="Submit and track cyber crime cases securely"><form onSubmit={submit}>{["name","email","phone","password"].map(k=><label key={k}>{k==="name"?"Full name":k[0].toUpperCase()+k.slice(1)}<input type={k==="password"?"password":k==="email"?"email":"text"} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} required={k!=="phone"}/></label>)}<button className="btn primary full">Create account</button></form><p>Already registered? <Link to="/login">Login</Link></p></AuthShell>}
export default Register;
