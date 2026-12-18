import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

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
    async function fetchTickets() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:3001/tickets");

        if (!response.ok) {
          throw new Error("Failed to fetch tickets from API.");
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid API response format.");
        }

        setTickets(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTickets();
  }, []);

  const filteredTickets = useMemo(() => {
    let result = [...tickets];

    if (search.trim()) {
      const term = search.toLowerCase();

      result = result.filter(
        (ticket) =>
          ticket.ticket_id.toLowerCase().includes(term) ||
          ticket.subject.toLowerCase().includes(term) ||
          ticket.assignee.toLowerCase().includes(term)
      );
    }

    if (status !== "All") {
      result = result.filter((ticket) => ticket.status === status);
    }

    if (priority !== "All") {
      result = result.filter((ticket) => ticket.priority === priority);
    }

    if (assignee !== "All") {
      result = result.filter((ticket) => ticket.assignee === assignee);
    }

    result.sort((a, b) => {
      const first = String(a[sortBy]).toLowerCase();
      const second = String(b[sortBy]).toLowerCase();

      const comparison = first.localeCompare(second, undefined, {
        numeric: true,
      });

      return sortOrder === "asc" ? comparison : -comparison;
    });

    return result;
  }, [tickets, search, status, priority, assignee, sortBy, sortOrder]);

  const openCount = tickets.filter((t) => t.status === "open").length;
  const pendingCount = tickets.filter((t) => t.status === "pending").length;
  const closedCount = tickets.filter((t) => t.status === "closed").length;
  const highCount = tickets.filter((t) => t.priority === "high").length;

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
    return (
      <div className="page">
        <h2>Loading tickets...</h2>
        <p>Please wait while data is fetched from the API.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <h2>Unable to Load Tickets</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  if (tickets.length === 0) {
    return (
      <div className="page">
        <h2>No Tickets Available</h2>
        <p>The API returned an empty ticket list.</p>
      </div>
    );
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
          API Connected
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
            <span className="stat-label">Pending Tickets</span>
            <h2>{pendingCount}</h2>
            <p>Currently pending</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">Closed Tickets</span>
            <h2>{closedCount}</h2>
            <p>Successfully completed</p>
          </div>

          <div className="stat-card">
            <span className="stat-label">High Priority</span>
            <h2>{highCount}</h2>
            <p>Needs attention</p>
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
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="control-group">
              <label>Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="All">All Status</option>
                <option value="open">Open</option>
                <option value="pending">Pending</option>
                <option value="closed">Closed</option>
              </select>
            </div>

            <div className="control-group">
              <label>Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="All">All Priorities</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>

            <div className="control-group">
              <label>Assignee</label>
              <select
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
              >
                <option value="All">All Assignees</option>
                <option value="Agent A">Agent A</option>
                <option value="Agent B">Agent B</option>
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
                  filteredTickets.map((ticket) => (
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
          <span>React + Mock API</span>
        </footer>
      </main>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);