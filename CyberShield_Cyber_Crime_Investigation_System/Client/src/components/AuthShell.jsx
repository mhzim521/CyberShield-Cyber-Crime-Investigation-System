import {Link} from "react-router-dom";
import {Shield} from "lucide-react";
export default function AuthShell({title,sub,children}){return <div className="auth"><Link className="auth-brand" to="/"><Shield/>CyberShield</Link><div className="auth-box"><div className="icon-big"><Shield/></div><h1>{title}</h1><p>{sub}</p>{children}</div></div>}
