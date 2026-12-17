# Support Ticket Dashboard

## Project Overview
A stateful Support Ticket Dashboard developed using React JS and Vite. This application allows users to search, filter, sort, and manage support tickets through an interactive dashboard.

## Features
- Search tickets by Ticket ID, Subject, and Assignee.
- Filter tickets by Status.
- Filter tickets by Priority.
- Filter tickets by Assignee.
- Sort tickets by Ticket ID, Subject, Priority, Status, and Assignee.
- Reset all filters using the Reset Filters button.
- Display ticket statistics.
- Show a message when no matching tickets are found.
- Responsive dashboard interface.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- React JS
- Vite

## Project Structure
```text
SWYNEX_TASK_02/
│
├── public/
├── src/
│   ├── main.jsx
│   ├── style.css
│   └── tickets.js
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

1. Open the project folder in VS Code.
2. Open the terminal.
3. Install dependencies:

```bash
npm.cmd install
```

4. Start the development server:

```bash
npm.cmd run dev
```

5. Open the local URL displayed in the terminal.

## Production Build

Run the following command:

```bash
npm.cmd run build
```

The production files will be generated inside the `dist` folder.

## Testing
The following functionality was tested:

1. Search functionality – Passed.
2. Status filtering – Passed.
3. Priority filtering – Passed.
4. Assignee filtering – Passed.
5. Sorting functionality – Passed.
6. Reset filters – Passed.
7. Production build – Passed.

## Project Details
**Internship:** Swynex React JS Development Internship

**Task:** Task 02 – Implement State

**Project:** Stateful Support Ticket Dashboard