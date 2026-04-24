# Task Manager

A simple web-based task manager built with Python, Flask, and SQLite.

## Features

- ✅ **Create** tasks with title and description
- ✅ **Read** all tasks on a dashboard
- ✅ **Update** existing tasks
- ✅ **Delete** tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Persistent storage with SQLite database
- ✅ Beautiful, responsive web interface
- ✅ RESTful API endpoints

## Tech Stack

- **Backend**: Python 3.8+, Flask 2.3
- **Database**: SQLite
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **ORM**: SQLAlchemy

## Installation

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Setup Steps

1. **Clone the repository**:
```bash
git clone https://github.com/fillgrace2-ctrl/task-manager.git
cd task-manager
```

2. **Create a virtual environment**:
```bash
# On Windows
python -m venv venv
venv\Scripts\activate

# On macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

3. **Install dependencies**:
```bash
pip install -r requirements.txt
```

4. **Initialize the database**:
```bash
python init_db.py
```

5. **Run the application**:
```bash
python app.py
```

6. **Open in your browser**:
```
http://localhost:5000
```

## Usage

### Adding a Task
1. Click the "Add New Task" button
2. Enter the task title (required)
3. Add a description (optional)
4. Click "Create Task"

### Managing Tasks
- **Mark Complete**: Click the checkbox next to a task to mark it as complete/incomplete
- **Delete Task**: Click the "Delete" button to remove a task
- Completed tasks appear with reduced opacity and strikethrough text

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | View all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/<id>` | Update a task |
| DELETE | `/api/tasks/<id>` | Delete a task |
| POST | `/api/tasks/<id>/toggle` | Toggle task completion |

### Example API Usage

**Create a task:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "description": "Milk, eggs, bread"}'
```

**Toggle task completion:**
```bash
curl -X POST http://localhost:5000/api/tasks/1/toggle
```

**Delete a task:**
```bash
curl -X DELETE http://localhost:5000/api/tasks/1
```

## Project Structure

```
task-manager/
├── app.py                    # Flask application and routes
├── models.py                 # SQLAlchemy database models
├── init_db.py               # Database initialization script
├── requirements.txt          # Python dependencies
├── README.md                # This file
├── .gitignore               # Git ignore configuration
├── templates/               # HTML templates
│   ├── base.html            # Base template
│   └── index.html           # Main dashboard
└── static/                  # Static files
    ├── css/
    │   └── style.css        # Styling
    └── js/
        └── script.js        # JavaScript functionality
```

## Troubleshooting

### Port 5000 is already in use
```bash
python app.py --port 5001
```

### Database errors
```bash
rm tasks.db
python init_db.py
python app.py
```

### Module not found
```bash
pip install --upgrade -r requirements.txt
```

### Virtual environment issues
```bash
# Remove and recreate
rm -rf venv
python -m venv venv
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

## Future Enhancements

- [ ] User authentication and multi-user support
- [ ] Task due dates and reminders
- [ ] Task categories and tags
- [ ] Search and filter functionality
- [ ] Task priority levels
- [ ] Task notes and attachments
- [ ] Dark mode
- [ ] Mobile app

## License

MIT License - feel free to use this project for any purpose.

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## Support

If you encounter any issues, please open an issue on GitHub or check the Troubleshooting section above.

Happy task managing! 📝