export function getVisibleTickets(tickets, filters, sortBy = "ticket_id", direction = "asc") {
  if (!Array.isArray(tickets)) return [];
  const filtered = tickets.filter((ticket) => {
    const matchesSearch = !filters.search ||
      [ticket.ticket_id, ticket.subject, ticket.priority, ticket.status, ticket.assignee]
        .some((value) => String(value ?? "").toLowerCase().includes(filters.search.toLowerCase()));
    const matchesStatus = filters.status === "all" || ticket.status === filters.status;
    const matchesPriority = filters.priority === "all" || ticket.priority === filters.priority;
    const matchesAssignee = filters.assignee === "all" || ticket.assignee === filters.assignee;
    return matchesSearch && matchesStatus && matchesPriority && matchesAssignee;
  });
  const priorityRank = { high: 1, medium: 2, low: 3 };
  return [...filtered].sort((a, b) => {
    let result;
    if (sortBy === "priority") result = (priorityRank[a.priority] ?? 99) - (priorityRank[b.priority] ?? 99);
    else result = String(a[sortBy] ?? "").localeCompare(String(b[sortBy] ?? ""));
    return direction === "desc" ? -result : result;
  });
}
