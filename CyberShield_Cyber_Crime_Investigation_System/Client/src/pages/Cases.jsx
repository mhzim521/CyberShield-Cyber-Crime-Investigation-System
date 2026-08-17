import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api";
import Layout from "../components/Layout";
import { Top, Badge } from "../components/UI";
import { getUser } from "../utils/auth";

import {
  Plus,
  Search,
  Eye,
  RefreshCw,
} from "lucide-react";

const statuses = [
  "Submitted",
  "Under Review",
  "Investigation",
  "Forensic Analysis",
  "Suspect Identified",
  "Closed",
  "Rejected",
];

const priorities = [
  "Low",
  "Medium",
  "High",
  "Critical",
];

function Cases() {
  const [cases, setCases] = useState([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [loading, setLoading] = useState(false);

  // ==============================
  // Load Cases
  // ==============================
  const load = async () => {
    try {
      setLoading(true);

      const response = await api.get("/cases");

      setCases(response.data.cases || []);

    } catch (error) {
      console.error("Could not load cases:", error);

      toast.error(
        error.response?.data?.message ||
          "Could not load cases"
      );
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // Load cases when page opens
  // ==============================
  useEffect(() => {
    load();
  }, []);

  // ==============================
  // Search + Filter
  // ==============================
  const list = cases.filter((c) => {
    const searchText = `
      ${c.case_no || ""}
      ${c.title || ""}
      ${c.crime_type || ""}
      ${c.victim_name || ""}
    `.toLowerCase();

    const searchMatch = searchText.includes(
      q.toLowerCase()
    );

    const statusMatch =
      status === "All" || c.status === status;

    const priorityMatch =
      priority === "All" || c.priority === priority;

    return (
      searchMatch &&
      statusMatch &&
      priorityMatch
    );
  });

  return (
    <Layout>

      {/* =====================================
          TOP HEADER
      ====================================== */}
      <Top
        title="Case Management"
        sub="Search, filter and open case records across the investigation workflow."
        actions={
          <button
            className="btn ghost"
            onClick={load}
            disabled={loading}
            type="button"
          >
            <RefreshCw
              className={loading ? "spin" : ""}
            />

            {loading ? "Refreshing..." : "Refresh"}
          </button>
        }
      />

      {/* =====================================
          TOOLBAR
      ====================================== */}
      <div className="toolbar">

        {/* Search */}
        <div className="search">
          <Search />

          <input
            type="text"
            placeholder="Search case number, title, victim or crime..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        {/* Status */}
        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option value="All">All</option>

          {statuses.map((item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}
        </select>

        {/* Priority */}
        <select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value)
          }
        >
          <option value="All">All</option>

          {priorities.map((item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}
        </select>

        {/* New Report - Victim only */}
        {getUser()?.role === "victim" && (
          <Link
            className="btn primary"
            to="/report"
          >
            <Plus />
            New Report
          </Link>
        )}

      </div>

      {/* =====================================
          CASE TABLE
      ====================================== */}
      <div className="table-card">

        <table>

          <thead>
            <tr>
              <th>Case</th>
              <th>Victim</th>
              <th>Crime</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Officer</th>
              <th></th>
            </tr>
          </thead>

          <tbody>

            {/* Loading */}
            {loading && (
              <tr>
                <td
                  colSpan="7"
                  className="empty"
                >
                  Loading cases...
                </td>
              </tr>
            )}

            {/* Case list */}
            {!loading &&
              list.map((c) => (
                <tr key={c.id}>

                  {/* Case */}
                  <td>
                    <b>
                      {c.case_no || "—"}
                    </b>

                    <small>
                      {c.title || "Untitled Case"}
                    </small>
                  </td>

                  {/* Victim */}
                  <td>
                    {c.victim_name || "—"}
                  </td>

                  {/* Crime */}
                  <td>
                    {c.crime_type || "—"}
                  </td>

                  {/* Priority */}
                  <td>
                    <Badge
                      t={c.priority || "Low"}
                    />
                  </td>

                  {/* Status */}
                  <td>
                    <Badge
                      t={c.status || "Submitted"}
                    />
                  </td>

                  {/* Officer */}
                  <td>
                    {c.officer_name ||
                      "Unassigned"}
                  </td>

                  {/* View */}
                  <td>
                    <Link
                      className="link-btn"
                      to={`/cases/${c.id}`}
                    >
                      <Eye />
                      View
                    </Link>
                  </td>

                </tr>
              ))}

            {/* Empty */}
            {!loading && !list.length && (
              <tr>
                <td
                  colSpan="7"
                  className="empty"
                >
                  No cases match your filters.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </Layout>
  );
}

export default Cases;