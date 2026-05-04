# Task 2: Build a To-Do List App with JavaScript

## Description
A fully functional to-do list application that allows users to add, delete, edit, and mark tasks as complete. All tasks are persisted in the browser's local storage.

## Features Implemented

### 1. **Core Functionality**
- ✅ **Add Tasks**: Create new tasks with a simple input field
- ✅ **Delete Tasks**: Remove tasks with confirmation dialog
- ✅ **Edit Tasks**: Inline editing of task text
- ✅ **Mark Complete**: Toggle task completion status with checkbox
- ✅ **Character Counter**: Shows character count (max 100 characters)

### 2. **Data Persistence**
- ✅ **Local Storage**: All tasks are saved to browser's localStorage
- ✅ **Auto-save**: Tasks automatically persist on every change
- ✅ **Data Recovery**: Tasks are loaded when the app reopens

### 3. **Filtering & Organization**
- ✅ **All Tasks**: View all tasks
- ✅ **Pending**: View only incomplete tasks
- ✅ **Completed**: View only completed tasks
- ✅ **Clear Completed**: Bulk delete all completed tasks

### 4. **Statistics Dashboard**
- ✅ **Total Tasks**: Count of all tasks
- ✅ **Completed Tasks**: Count of finished tasks
- ✅ **Pending Tasks**: Count of remaining tasks
- ✅ **Real-time Updates**: Stats update automatically

### 5. **User Experience**
- ✅ **Toast Notifications**: Success, error, and info messages
- ✅ **Empty State**: Friendly message when no tasks exist
- ✅ **Smooth Animations**: Slide-in effects for tasks
- ✅ **Hover Effects**: Interactive visual feedback
- ✅ **Responsive Design**: Works on all devices

### 6. **Design & Layout**
- ✅ **Modern UI**: Clean, gradient-based design
- ✅ **CSS Styling**: Professional layout with custom styles
- ✅ **Mobile-Friendly**: Fully responsive for all screen sizes
- ✅ **Accessibility**: Semantic HTML and proper contrast

## Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients, animations, and flexbox
- **JavaScript (ES6+)**: Object-oriented programming with classes
- **LocalStorage API**: Browser-based data persistence

## File Structure
```
codveda-level2-task2-todo/
├── index.html          # Main HTML structure
├── css/
│   └── style.css       # All styles and responsive design
├── js/
│   └── script.js       # JavaScript functionality and logic
└── README.md           # This file
```

## Key JavaScript Features

### Class-Based Architecture
```javascript
class TaskManager {
    - loadTasks()      // Load from localStorage
    - saveTasks()      // Save to localStorage
    - addTask()        // Create new task
    - deleteTask()     // Remove task
    - toggleTask()     // Mark complete/incomplete
    - editTask()       // Update task text
    - renderTasks()    // Display tasks
    - updateStats()    // Update statistics
}
```

### LocalStorage Implementation
```javascript
// Save tasks
localStorage.setItem('tasks', JSON.stringify(this.tasks));

// Load tasks
const tasks = localStorage.getItem('tasks');
return tasks ? JSON.parse(tasks) : [];
```

### Task Data Structure
```javascript
{
    id: 1234567890,           // Unique timestamp ID
    text: "Task description", // Task content
    completed: false,         // Completion status
    createdAt: "2026-05-04"  // Creation timestamp
}
```

## How to Use

### Adding Tasks
1. Type your task in the input field
2. Click "Add Task" button or press Enter
3. Task appears at the top of the list

### Managing Tasks
- **Complete**: Click the checkbox to mark as done
- **Edit**: Click "Edit" button, modify text, click "Save"
- **Delete**: Click "Delete" button and confirm

### Filtering
- **All Tasks**: Shows everything
- **Pending**: Shows only incomplete tasks
- **Completed**: Shows only finished tasks
- **Clear Completed**: Removes all completed tasks

### Data Persistence
- Tasks are automatically saved to localStorage
- Data persists across browser sessions
- No server or database required

## Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## Responsive Breakpoints
- **Desktop**: > 768px (full layout)
- **Tablet**: 768px - 480px (adjusted layout)
- **Mobile**: < 480px (stacked layout)

## Learning Objectives Achieved
✅ Used HTML and CSS for layout and design  
✅ Implemented JavaScript for adding, updating, and deleting tasks  
✅ Stored tasks in browser's local storage to persist data  
✅ Created interactive UI with real-time updates  
✅ Implemented filtering and statistics features  
✅ Added toast notifications for user feedback  
✅ Built responsive design for all devices  

## Advanced Features
- Object-oriented JavaScript with ES6 classes
- Event delegation for dynamic elements
- XSS prevention with HTML escaping
- Confirmation dialogs for destructive actions
- Character limit with visual counter
- Smooth CSS animations and transitions
- Custom scrollbar styling
- Toast notification system

## Future Enhancements (Optional)
- Task categories/tags
- Due dates and reminders
- Priority levels
- Search functionality
- Export/import tasks
- Dark mode toggle
- Drag and drop reordering

---

**Note**: This app uses localStorage which is limited to ~5-10MB per domain. Perfect for personal task management!
