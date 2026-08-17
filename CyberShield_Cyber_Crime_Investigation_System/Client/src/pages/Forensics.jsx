import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api";
import Layout from "../components/Layout";
import {Top,PanelTitle,Empty,Badge} from "../components/UI";
import {
  Shield,LayoutDashboard,FileWarning,Users,Database,LogOut,Plus,Search,
  Upload,CheckCircle,Clock,AlertTriangle,Menu,X,UserRound,BarChart3,
  UserPlus,ClipboardList,Settings,Eye,UserCheck,RefreshCw,FileText,
  Activity,ChevronRight,Lock,Hash,CalendarDays,MapPin,Filter,Download
} from "lucide-react";

function Forensics(){
 const [cases,setCases]=useState([]),[selected,setSelected]=useState(null);
 useEffect(()=>{api.get("/cases").then(r=>setCases(r.data.cases)).catch(()=>toast.error("Could not load forensic queue"))},[]);
 return <Layout><Top title="Forensic Center" sub="Evidence-first workspace for file verification, hash inspection and metadata review."/><div className="forensic-grid"><div className="panel"><PanelTitle icon={Hash} text="Assigned Evidence Queue"/>{cases.map(c=><button className={"queue-item "+(selected?.id===c.id?"selected":"")} key={c.id} onClick={()=>setSelected(c)}><div><b>{c.case_no}</b><small>{c.title}</small></div><Badge t={c.status}/></button>)}{!cases.length&&<Empty text="No assigned cases."/ >}</div><div className="panel">{selected?<ForensicCase c={selected}/>:<div className="forensic-empty"><Hash/><h2>Select a case</h2><p>Choose an investigation from the queue to open its complete evidence record.</p></div>}</div></div></Layout>
}
function ForensicCase({c}){const nav=useNavigate();return <div><div className="forensic-header"><div><div className="eyebrow">FORENSIC WORK ITEM</div><h2>{c.case_no}</h2><p>{c.title} • {c.crime_type}</p></div><Link className="btn primary" to={"/cases/"+c.id}>Open Full Case</Link></div><div className="forensic-check"><div><Hash/><b>SHA-256 Integrity</b><span>Every uploaded file is fingerprinted server-side.</span></div><div><Database/><b>Metadata</b><span>Filename, MIME type and file size are recorded.</span></div><div><CheckCircle/><b>Verification</b><span>Mark evidence Verified after forensic review.</span></div></div><p className="muted">Open the full case to upload, inspect and verify evidence.</p></div>}
export default Forensics;
