# Support Ticket Dashboard – Mock API Integration

## Project Overview
A React-based Support Ticket Dashboard developed using React JS and Vite. This application integrates a Mock REST API using JSON Server to fetch and display support ticket data. It includes loading, error, and empty states for better user experience.

## Features
- Fetch support tickets from a Mock REST API.
- Display ticket details dynamically.
- Search tickets by Ticket ID, Subject, and Assignee.
- Filter tickets by Status.
- Filter tickets by Priority.
- Filter tickets by Assignee.
- Sort tickets by Ticket ID, Subject, Priority, Status, and Assignee.
- Display ticket statistics.
- Show loading state while fetching data.
- Show error message if API fetching fails.
- Show an empty-state message when no matching tickets are found.
- Reset all filters.
- Responsive dashboard interface.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- React JS
- Vite
- JSON Server
- Mock REST API

## Project Structure
```text
SWYNEX-Integrate-mock-API/
│
├── public/
├── src/
│   ├── main.jsx
│   ├── style.css
│   └── tickets.js
│
├── mock-input.json
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── screenshots/
    ├── 01-search-test.png
    ├── 02-status-test.png
    └── 03-empty-state-test.png
```

## Installation and Setup

1. Open the project folder in VS Code.
2. Open the terminal.
3. Install dependencies:

```bash
npm.cmd install
```

4. Start the Mock API server:

```bash
npm.cmd run api
```

5. Open another terminal.
6. Start the React development server:

```bash
npm.cmd run dev
```

7. Open the local URL displayed in the terminal.

## API Details
- API Type: Mock REST API
- API Tool: JSON Server
- Endpoint: `http://localhost:3001/tickets`
- HTTP Method: GET
- Data Source: `mock-input.json`

## Production Build

Run the following command:

```bash
npm.cmd run build
```

The production files will be generated inside the `dist` folder.

## Testing and Validation

The following validation cases were tested:

1. **Search Test** – Searching with a valid Ticket ID displays the matching ticket. – Passed.
2. **Status Filter Test** – Selecting Open displays only open tickets. – Passed.
3. **Empty State Test** – Searching with an invalid Ticket ID displays the "No tickets found" message. – Passed.

## Assumptions and Limitations
- Uses synthetic practice ticket data.
- JSON Server is used as a mock API.
- Ticket data is stored locally in `mock-input.json`.
- The application uses GET requests to retrieve ticket data.
- No production database or authentication is included.

## Project Details
**Internship:** Swynex React JS Development Internship

**Task:** Task 03 – Integrate Mock API

**Project:** Support Ticket Dashboard with Mock API Integration