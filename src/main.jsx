import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

function parseCSV(text) {
  const lines = text.trim().split(/\r?\n/);
  const headers = lines[0].replace(/^\uFEFF/, "").split(",").map(h => h.trim());

  return lines.slice(1).filter(line => line.trim() !== "").map(line => {
    const values = line.split(",");
    const ticket = {};

    headers.forEach((header, index) => {
      ticket[header] = (values[index] || "").trim();
    });

    return ticket;
  });
}

function App() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [priority, setPriority] = useState("All");
  const [assignee, setAssignee] = useState("All");
  const [sortBy, setSortBy] = useState("ticket_id");
  const [sortOrder, setSortOrder] = useState("asc");

  useEffect(() => {
    fetch("/practice-data.csv")
      .then(response => {
        if (!response.ok) {
          throw new Error("CSV file not found");
        }
        return response.text();
      })
      .then(data => {
        const parsedData = parseCSV(data);
        setTickets(parsedData);
        setLoading(false);
      })
      .catch(() => {
        setError("Unable to load CSV file. Check public folder.");
        setLoading(false);
      });
  }, []);

  const statuses = [...new Set(tickets.map(t => t.status))];
  const priorities = [...new Set(tickets.map(t => t.priority))];
  const assignees = [...new Set(tickets.map(t => t.assignee))];

  const filteredTickets = useMemo(() => {
    let result = [...tickets];

    if (search.trim()) {
      const term = search.toLowerCase();

      result = result.filter(ticket =>
        ticket.ticket_id.toLowerCase().includes(term) ||
        ticket.subject.toLowerCase().includes(term) ||
        ticket.assignee.toLowerCase().includes(term)
      );
    }

    if (status !== "All") {
      result = result.filter(ticket => ticket.status === status);
    }

    if (priority !== "All") {
      result = result.filter(ticket => ticket.priority === priority);
    }

    if (assignee !== "All") {
      result = result.filter(ticket => ticket.assignee === assignee);
    }

    result.sort((a, b) => {
      const comparison = a[sortBy].localeCompare(
        b[sortBy],
        undefined,
        { numeric: true }
      );

      return sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [tickets, search, status, priority, assignee, sortBy, sortOrder]);

  const openCount = tickets.filter(t => t.status === "open").length;
  const pendingCount = tickets.filter(t => t.status === "pending").length;
  const closedCount = tickets.filter(t => t.status === "closed").length;
  const criticalCount = tickets.filter(t => t.priority === "critical").length;

  function resetFilters() {
    setSearch("");
    setStatus("All");
    setPriority("All");
    setAssignee("All");
    setSortBy("ticket_id");
    setSortOrder("asc");
  }

  function changeSort(field) {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("asc");
    }
  }

  if (loading) {
    return <div className="page">Loading tickets...</div>;
  }

  if (error) {
    return <div className="page">{error}</div>;
  }

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <p className="eyebrow">SUPPORT MANAGEMENT</p>
          <h1>Ticket Dashboard</h1>
          <p className="subtitle">
            Manage, filter and track your support tickets.
          </p>
        </div>

        <div className="live-badge">
          <span className="live-dot"></span>
          Dashboard Active
        </div>
      </header>

      <main className="dashboard">
        <section className="stats">
          <div className="stat-card">
            <span className="stat-label">Total Tickets</span>
            <h2>{tickets.length}</h2>
            <p>All support requests</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">Open Tickets</span>
            <h2>{openCount}</h2>
            <p>Waiting for attention</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">Pending</span>
            <h2>{pendingCount}</h2>
            <p>Awaiting action</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">Closed</span>
            <h2>{closedCount}</h2>
            <p>Completed tickets</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">Critical Priority</span>
            <h2>{criticalCount}</h2>
            <p>Needs urgent attention</p>
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Filter Tickets</h2>
              <p>Find tickets using the filters below.</p>
            </div>

            <button className="reset-btn" onClick={resetFilters}>
              ↺ Reset Filters
            </button>
          </div>

          <div className="controls">
            <div className="control-group search-control">
              <label>Search</label>
              <input
                type="text"
                placeholder="Search ID, subject or assignee..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>

            <div className="control-group">
              <label>Status</label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value)}
              >
                <option value="All">All Status</option>
                {statuses.map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="control-group">
              <label>Priority</label>
              <select
                value={priority}
                onChange={e => setPriority(e.target.value)}
              >
                <option value="All">All Priorities</option>
                {priorities.map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>

            <div className="control-group">
              <label>Assignee</label>
              <select
                value={assignee}
                onChange={e => setAssignee(e.target.value)}
              >
                <option value="All">All Assignees</option>
                {assignees.map(item => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div>
              <h2>Support Tickets</h2>
              <p>View and organize all support requests.</p>
            </div>

            <span className="result-count">
              {filteredTickets.length} Results
            </span>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th onClick={() => changeSort("ticket_id")}>Ticket ID ↕</th>
                  <th onClick={() => changeSort("subject")}>Subject ↕</th>
                  <th onClick={() => changeSort("priority")}>Priority ↕</th>
                  <th onClick={() => changeSort("status")}>Status ↕</th>
                  <th onClick={() => changeSort("assignee")}>Assignee ↕</th>
                </tr>
              </thead>

              <tbody>
                {filteredTickets.length > 0 ? (
                  filteredTickets.map(ticket => (
                    <tr key={ticket.ticket_id}>
                      <td className="ticket-id">{ticket.ticket_id}</td>
                      <td>{ticket.subject}</td>
                      <td>
                        <span className={`pill priority-${ticket.priority}`}>
                          {ticket.priority}
                        </span>
                      </td>
                      <td>
                        <span className={`pill status-${ticket.status}`}>
                          {ticket.status}
                        </span>
                      </td>
                      <td>{ticket.assignee}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="empty-message">
                      No tickets found. Try changing your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="resultline">
            Showing {filteredTickets.length} of {tickets.length} tickets
          </div>
        </section>

        <footer className="footer">
          <span>Support Ticket Dashboard</span>
          <span>Built with React State & Hooks</span>
        </footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);