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

function Login(){const nav=useNavigate(),[f,setF]=useState({email:"",password:""}),[busy,setBusy]=useState(false);const submit=async e=>{e.preventDefault();setBusy(true);try{const {data}=await api.post("/auth/login",f);saveAuth(data);toast.success("Login successful");nav("/dashboard")}catch(e){toast.error(e.response?.data?.message||"Login failed")}finally{setBusy(false)}};return <AuthShell title="Welcome back" sub="Sign in to your CyberShield workspace"><form onSubmit={submit}>{["email","password"].map(k=><label key={k}>{k==="email"?"Email address":"Password"}<input type={k==="password"?"password":"email"} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} required/></label>)}<button className="btn primary full" disabled={busy}>{busy?"Signing in...":"Sign in securely"}</button><div className="hint">Demo Admin: admin@cybershield.local / Admin@123</div></form><p>New victim? <Link to="/register">Create account</Link></p></AuthShell>}
export default Login;
