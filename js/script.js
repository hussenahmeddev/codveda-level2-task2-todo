// Task Manager Class
class TaskManager {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = 'all';
        this.init();
    }

    // Initialize the app
    init() {
        this.cacheDOMElements();
        this.attachEventListeners();
        this.renderTasks();
        this.updateStats();
    }

    // Cache DOM elements
    cacheDOMElements() {
        this.taskInput = document.getElementById('taskInput');
        this.addTaskBtn = document.getElementById('addTaskBtn');
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.clearCompletedBtn = document.getElementById('clearCompleted');
        this.totalTasksEl = document.getElementById('totalTasks');
        this.completedTasksEl = document.getElementById('completedTasks');
        this.pendingTasksEl = document.getElementById('pendingTasks');
        this.charCount = document.getElementById('charCount');
        this.toast = document.getElementById('toast');
    }

    // Attach event listeners
    attachEventListeners() {
        // Add task
        this.addTaskBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // Character counter
        this.taskInput.addEventListener('input', (e) => {
            this.charCount.textContent = e.target.value.length;
        });

        // Filter buttons
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.renderTasks();
            });
        });

        // Clear completed
        this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
    }

    // Load tasks from localStorage
    loadTasks() {
        const tasks = localStorage.getItem('tasks');
        return tasks ? JSON.parse(tasks) : [];
    }

    // Save tasks to localStorage
    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    // Add new task
    addTask() {
        const taskText = this.taskInput.value.trim();

        if (taskText === '') {
            this.showToast('Please enter a task!', 'error');
            return;
        }

        const task = {
            id: Date.now(),
            text: taskText,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
        this.taskInput.value = '';
        this.charCount.textContent = '0';
        this.showToast('Task added successfully!', 'success');
    }

    // Delete task
    deleteTask(id) {
        if (confirm('Are you sure you want to delete this task?')) {
            this.tasks = this.tasks.filter(task => task.id !== id);
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
            this.showToast('Task deleted!', 'info');
        }
    }

    // Toggle task completion
    toggleTask(id) {
        const task = this.tasks.find(task => task.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
            
            if (task.completed) {
                this.showToast('Task completed! 🎉', 'success');
            } else {
                this.showToast('Task marked as pending', 'info');
            }
        }
    }

    // Edit task
    editTask(id, newText) {
        const task = this.tasks.find(task => task.id === id);
        if (task && newText.trim() !== '') {
            task.text = newText.trim();
            this.saveTasks();
            this.renderTasks();
            this.showToast('Task updated!', 'success');
        }
    }

    // Clear completed tasks
    clearCompleted() {
        const completedCount = this.tasks.filter(task => task.completed).length;
        
        if (completedCount === 0) {
            this.showToast('No completed tasks to clear!', 'info');
            return;
        }

        if (confirm(`Delete ${completedCount} completed task(s)?`)) {
            this.tasks = this.tasks.filter(task => !task.completed);
            this.saveTasks();
            this.renderTasks();
            this.updateStats();
            this.showToast(`${completedCount} task(s) cleared!`, 'success');
        }
    }

    // Get filtered tasks
    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'completed':
                return this.tasks.filter(task => task.completed);
            case 'pending':
                return this.tasks.filter(task => !task.completed);
            default:
                return this.tasks;
        }
    }

    // Render tasks
    renderTasks() {
        const filteredTasks = this.getFilteredTasks();
        
        if (filteredTasks.length === 0) {
            this.taskList.innerHTML = '';
            this.emptyState.classList.remove('hidden');
            return;
        }

        this.emptyState.classList.add('hidden');
        
        this.taskList.innerHTML = filteredTasks.map(task => `
            <li class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                <input 
                    type="checkbox" 
                    class="task-checkbox" 
                    ${task.completed ? 'checked' : ''}
                    onchange="taskManager.toggleTask(${task.id})"
                >
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                <input 
                    type="text" 
                    class="edit-input" 
                    value="${this.escapeHtml(task.text)}"
                    maxlength="100"
                >
                <div class="task-actions">
                    <button class="btn-edit" onclick="taskManager.handleEdit(${task.id})">
                        Edit
                    </button>
                    <button class="btn-delete" onclick="taskManager.deleteTask(${task.id})">
                        Delete
                    </button>
                </div>
            </li>
        `).join('');
    }

    // Handle edit button click
    handleEdit(id) {
        const taskItem = document.querySelector(`[data-id="${id}"]`);
        const editInput = taskItem.querySelector('.edit-input');
        const editBtn = taskItem.querySelector('.btn-edit');

        if (taskItem.classList.contains('editing')) {
            // Save edit
            const newText = editInput.value.trim();
            if (newText !== '') {
                this.editTask(id, newText);
            } else {
                this.showToast('Task cannot be empty!', 'error');
            }
        } else {
            // Enter edit mode
            taskItem.classList.add('editing');
            editBtn.textContent = 'Save';
            editInput.focus();
            editInput.select();
        }
    }

    // Update statistics
    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        const pending = total - completed;

        this.totalTasksEl.textContent = total;
        this.completedTasksEl.textContent = completed;
        this.pendingTasksEl.textContent = pending;
    }

    // Show toast notification
    showToast(message, type = 'success') {
        this.toast.textContent = message;
        this.toast.className = `toast ${type} show`;

        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }

    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app
const taskManager = new TaskManager();

// Log app initialization
console.log('To-Do List App initialized successfully!');
console.log('Tasks loaded from localStorage:', taskManager.tasks.length);
