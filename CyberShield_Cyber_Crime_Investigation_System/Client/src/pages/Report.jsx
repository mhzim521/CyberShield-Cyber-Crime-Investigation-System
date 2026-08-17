import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api";
import Layout from "../components/Layout";
import { Top } from "../components/UI";
import { FileWarning, Upload } from "lucide-react";

const crimeTypes = ["Online Fraud", "Identity Theft", "Account Hacking", "Cyber Harassment", "Phishing", "Data Breach", "Blackmail", "Financial Fraud", "Other"];
const priorities = ["Low", "Medium", "High", "Critical"];

function Report() {
  const nav = useNavigate();
  const [f, setF] = useState({ title: "", crime_type: "Online Fraud", description: "", incident_date: "", location: "", priority: "Medium" });
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!file) {
      toast.error("Please attach an evidence file");
      return;
    }
    setBusy(true);
    try {
      const fd = new FormData();
      Object.entries(f).forEach(([key, value]) => fd.append(key, value ?? ""));
      fd.append("evidence", file);

      const { data } = await api.post("/cases", fd);
      toast.success(data.message || "Cyber crime report submitted");
      nav("/cases");
    } catch (err) {
      console.error("REPORT SUBMISSION ERROR:", err);
      const status = err.response?.status;
      const message = err.response?.data?.message;
      if (status === 401) toast.error("Please login again before submitting the report");
      else if (status === 403) toast.error("Your account is not allowed to submit cases");
      else if (status === 413) toast.error("Evidence file is too large. Maximum size is 20 MB");
      else toast.error(message || "Submission failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Layout>
      <Top title="Report Cyber Crime" sub="Provide complete incident details. Your report enters the officer review queue." />
      <div className="form-card">
        <div className="form-intro"><FileWarning /><div><b>Secure incident submission</b><span>Only authorized CyberShield roles can access your case information.</span></div></div>
        <form onSubmit={submit} encType="multipart/form-data">
          <div className="form-grid">
            {[["title", "Case title"], ["incident_date", "Incident date"], ["location", "Location / Platform"]].map(([k, l]) => (
              <label key={k}>{l}<input type={k === "incident_date" ? "date" : "text"} value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} required={k === "title"} /></label>
            ))}
            <label>Crime type<select value={f.crime_type} onChange={e => setF({ ...f, crime_type: e.target.value })}>{crimeTypes.map(x => <option key={x}>{x}</option>)}</select></label>
            <label>Priority<select value={f.priority} onChange={e => setF({ ...f, priority: e.target.value })}>{priorities.map(x => <option key={x}>{x}</option>)}</select></label>
          </div>
          <label>Incident description<textarea rows="7" value={f.description} onChange={e => setF({ ...f, description: e.target.value })} required placeholder="Explain what happened, when, how, account/transaction details and any known suspect information." /></label>
          <label className="upload"><Upload /><div><b>Attach evidence <span style={{ color: "crimson" }}>*</span></b><small>{file ? file.name : "Screenshot, document, image, log or archive"}</small></div><input type="file" name="evidence" accept="image/*,.pdf,.doc,.docx,.txt,.zip,.rar,.log" onChange={e => setFile(e.target.files?.[0] || null)} required /></label>
          <div className="form-actions"><Link className="btn ghost" to="/cases">Cancel</Link><button className="btn primary" disabled={busy}>{busy ? "Submitting..." : "Submit Secure Report"}</button></div>
        </form>
      </div>
    </Layout>
  );
}
export default Report;
