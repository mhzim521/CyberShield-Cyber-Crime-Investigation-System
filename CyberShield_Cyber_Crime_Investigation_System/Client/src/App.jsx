import {Routes,Route,Navigate} from "react-router-dom";
import Protected from "./components/Protected.jsx";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Cases from "./pages/Cases";
import Report from "./pages/Report";
import CaseDetail from "./pages/CaseDetail";
import Forensics from "./pages/Forensics";
import Admin from "./pages/Admin";
import Staff from "./pages/Staff";

export default function App(){
 return <Routes>
  <Route path="/" element={<Landing/>}/>
  <Route path="/login" element={<Login/>}/>
  <Route path="/register" element={<Register/>}/>
  <Route path="/dashboard" element={<Protected><Dashboard/></Protected>}/>
  <Route path="/cases" element={<Protected><Cases/></Protected>}/>
  <Route path="/cases/:id" element={<Protected><CaseDetail/></Protected>}/>
  <Route path="/report" element={<Protected roles={["victim"]}><Report/></Protected>}/>
  <Route path="/forensics" element={<Protected roles={["forensic"]}><Forensics/></Protected>}/>
  <Route path="/admin" element={<Protected roles={["admin"]}><Admin/></Protected>}/>
  <Route path="/staff" element={<Protected roles={["admin"]}><Staff/></Protected>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>
}
