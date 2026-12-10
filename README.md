# Student Task Manager

A simple web application that helps students keep track of their coursework. Students can add tasks, see what is still pending, and mark tasks as completed. The project is built with plain HTML, CSS, and JavaScript, so it needs no database, server, or installation.

![Student Task Manager screenshot](screenshots/app-screenshot.png)

## Features

- **Add tasks:** type a task and click **Add Task** (or press Enter) to put it on the list.
- **Input validation:** empty entries are rejected and a warning message is shown.
- **Mark as completed:** tick a task's checkbox to mark it as completed; untick it to move it back to pending.
- **Status badges and counter:** each task shows Pending or Completed, and the header shows the number of tasks and how many are done.
- **Responsive design:** the layout adapts to desktop, tablet, and mobile screens using Flexbox and media queries.

## Project Structure

```
student-task-manager/
├── index.html      # page structure
├── style.css       # colors, layout, and responsive rules
├── script.js       # add, validate, and complete task logic
├── README.md       # project documentation
└── screenshots/
    └── app-screenshot.png
```

## How to Run

1. Download or clone the repository:
   ```
   git clone https://github.com/<your-username>/student-task-manager.git
   ```
2. Open the project folder.
3. Double-click `index.html` to open it in any modern web browser (Chrome, Edge, Firefox).

No build step or internet connection is required.

## Technologies Used

- HTML5
- CSS3 (Flexbox, media queries)
- JavaScript (DOM manipulation, event listeners)

## Limitations

Tasks are kept in the browser's memory only, so they disappear when the page is refreshed. Saving tasks is planned as a future improvement.

## Contributors

- **Sumiya Reza Suchana** - Student ID: 0242220005101295 (design, development, documentation)
