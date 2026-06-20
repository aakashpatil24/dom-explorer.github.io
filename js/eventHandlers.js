/**
 * Event Handlers Module
 * Handles all DOM events and user interactions
 */

class EventHandlers {
    constructor() {
        this.formSection = document.getElementById('formSection');
        this.taskForm = document.getElementById('taskForm');
        this.tasksContainer = document.getElementById('tasksContainer');
        this.categoryFilterButtons = document.querySelectorAll('[data-filter-type="category"]');
        this.statusFilterButtons = document.querySelectorAll('.status-filter-btn');
        this.searchInput = document.getElementById('searchInput');
        this.clearAllBtn = document.getElementById('clearAllBtn');
        this.editModal = document.getElementById('editModal');
        this.editForm = document.getElementById('editForm');
        this.modalClose = document.querySelector('.modal-close');
        this.currentEditingTaskId = null;

        this.attachEventListeners();
    }

    attachEventListeners() {
        // Form submission
        this.taskForm.addEventListener('submit', (e) => this.handleTaskFormSubmit(e));

        // Task delegation
        this.tasksContainer.addEventListener('click', (e) => this.handleTaskContainerClick(e));

        // Category filter buttons
        this.categoryFilterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleCategoryFilterClick(e));
        });

        // Status filter buttons
        this.statusFilterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleStatusFilterClick(e));
        });

        // Search input
        this.searchInput.addEventListener('input', (e) => this.handleSearch(e));

        // Clear all button
        this.clearAllBtn.addEventListener('click', () => this.handleClearAll());

        // Modal controls
        this.modalClose.addEventListener('click', () => this.closeEditModal());
        this.editForm.addEventListener('submit', (e) => this.handleEditFormSubmit(e));
        this.editModal.addEventListener('click', (e) => this.handleModalBackdropClick(e));

        // Attributes vs Properties Demo
        document.getElementById('attributeBtn').addEventListener('click', 
            () => this.demonstrateAttribute());
        document.getElementById('propertyBtn').addEventListener('click', 
            () => this.demonstrateProperty());

        // Event Propagation Demonstrations
        this.setupEventPropagationDemos();

        // Initial render
        this.renderTasks();
        this.updateStats();
    }

    handleTaskFormSubmit(event) {
        event.preventDefault();

        const titleInput = document.getElementById('taskTitle');
        const categorySelect = document.getElementById('taskCategory');

        try {
            taskManager.createTask(titleInput.value, categorySelect.value);
            this.taskForm.reset();
            this.renderTasks();
            this.updateStats();
            this.showNotification('Task added successfully! ✅', 'success');
        } catch (error) {
            this.showNotification(`Error: ${error.message}`, 'error');
        }
    }

    handleTaskContainerClick(event) {
        const taskCard = event.target.closest('.task-card');
        if (!taskCard) return;

        const taskId = taskCard.getAttribute('data-id');

        if (event.target.classList.contains('complete-btn')) {
            this.handleCompleteTask(taskId);
        } else if (event.target.classList.contains('edit-btn')) {
            this.handleEditTask(taskId);
        } else if (event.target.classList.contains('delete-btn')) {
            this.handleDeleteTask(taskId);
        }
    }

    handleCompleteTask(taskId) {
        try {
            taskManager.toggleTaskStatus(taskId);
            this.renderTasks();
            this.updateStats();
            this.showNotification('Task status updated ✅');
        } catch (error) {
            this.showNotification(`Error: ${error.message}`, 'error');
        }
    }

    handleEditTask(taskId) {
        this.currentEditingTaskId = taskId;
        const task = taskManager.getTaskById(taskId);

        if (!task) {
            this.showNotification('Task not found', 'error');
            return;
        }

        document.getElementById('editTaskTitle').value = task.title;
        document.getElementById('editTaskCategory').value = task.category;
        this.openEditModal();
    }

    handleEditFormSubmit(event) {
        event.preventDefault();

        const title = document.getElementById('editTaskTitle').value;
        const category = document.getElementById('editTaskCategory').value;

        try {
            taskManager.updateTask(this.currentEditingTaskId, {
                title: title,
                category: category
            });

            this.closeEditModal();
            this.renderTasks();
            this.updateStats();
            this.showNotification('Task updated successfully ✅');
        } catch (error) {
            this.showNotification(`Error: ${error.message}`, 'error');
        }
    }

    handleDeleteTask(taskId) {
        if (confirm('Are you sure you want to delete this task?')) {
            try {
                taskManager.deleteTask(taskId);
                this.renderTasks();
                this.updateStats();
                this.showNotification('Task deleted ✅');
            } catch (error) {
                this.showNotification(`Error: ${error.message}`, 'error');
            }
        }
    }

    handleCategoryFilterClick(event) {
        const filterValue = event.target.getAttribute('data-filter');

        // Update active button
        this.categoryFilterButtons.forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');

        // Set filter
        taskManager.setCategoryFilter(filterValue);
        this.renderTasks();
    }

    handleStatusFilterClick(event) {
        const filterValue = event.target.getAttribute('data-status-filter');

        // Update active button
        this.statusFilterButtons.forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');

        // Set filter
        taskManager.setStatusFilter(filterValue);
        this.renderTasks();
    }

    handleSearch(event) {
        taskManager.setSearchQuery(event.target.value);
        this.renderTasks();
    }

    handleClearAll() {
        if (confirm('Are you sure you want to delete ALL tasks? This cannot be undone!')) {
            taskManager.deleteAllTasks();
            this.renderTasks();
            this.updateStats();
            document.getElementById('searchInput').value = '';
            this.categoryFilterButtons[0].click();
            this.statusFilterButtons[0].click();
            this.showNotification('All tasks deleted ✅');
        }
    }

    renderTasks() {
        const tasks = taskManager.getTasks();
        const fragment = document.createDocumentFragment();

        if (tasks.length === 0) {
            const emptyState = document.createElement('p');
            emptyState.className = 'empty-state';
            emptyState.textContent = 'No tasks found. Create one to get started! 🚀';
            fragment.appendChild(emptyState);
        } else {
            tasks.forEach(task => {
                const taskCard = this.createTaskElement(task);
                fragment.appendChild(taskCard);
            });
        }

        this.tasksContainer.innerHTML = '';
        this.tasksContainer.appendChild(fragment);
    }

    createTaskElement(task) {
        const taskCard = document.createElement('div');
        taskCard.className = `task-card ${task.status === 'completed' ? 'completed' : ''}`;
        taskCard.setAttribute('data-id', task.id);
        taskCard.setAttribute('data-status', task.status);
        taskCard.setAttribute('data-category', task.category);

        const header = document.createElement('div');
        header.className = 'task-header';

        const title = document.createElement('h3');
        title.className = 'task-title';
        title.appendChild(document.createTextNode(task.title));

        const categoryBadge = document.createElement('span');
        categoryBadge.className = `task-category ${task.category}`;
        
        // Category icons
        const categoryIcons = {
            bug: '🐛',
            feature: '✨',
            story: '📖',
            task: '📋',
            improvement: '🚀',
            epic: '🎯'
        };
        
        const categoryText = task.category.charAt(0).toUpperCase() + task.category.slice(1);
        categoryBadge.appendChild(document.createTextNode(
            `${categoryIcons[task.category] || ''} ${categoryText}`
        ));

        header.appendChild(title);
        header.appendChild(categoryBadge);

        const statusBadge = document.createElement('span');
        statusBadge.className = `task-status ${task.status === 'completed' ? 'completed' : 'pending'}`;
        statusBadge.appendChild(document.createTextNode(
            task.status === 'completed' ? '✅ Completed' : '⏳ Pending'
        ));

        const actions = document.createElement('div');
        actions.className = 'task-actions';

        const completeBtn = document.createElement('button');
        completeBtn.className = 'btn btn-success btn-small complete-btn';
        completeBtn.appendChild(document.createTextNode(
            task.status === 'completed' ? '↩ Undo' : '✓ Complete'
        ));

        const editBtn = document.createElement('button');
        editBtn.className = 'btn btn-warning btn-small edit-btn';
        editBtn.appendChild(document.createTextNode('✎ Edit'));

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-danger btn-small delete-btn';
        deleteBtn.appendChild(document.createTextNode('🗑 Delete'));

        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        taskCard.appendChild(header);
        taskCard.appendChild(statusBadge);
        taskCard.appendChild(actions);

        return taskCard;
    }

    updateStats() {
        const stats = taskManager.getStats();
        document.getElementById('totalTasks').textContent = stats.totalTasks;
        document.getElementById('completedTasks').textContent = stats.completedTasks;
        document.getElementById('pendingTasks').textContent = stats.pendingTasks;
    }

    openEditModal() {
        this.editModal.classList.add('active');
    }

    closeEditModal() {
        this.editModal.classList.remove('active');
        this.currentEditingTaskId = null;
    }

    handleModalBackdropClick(event) {
        if (event.target === this.editModal) {
            this.closeEditModal();
        }
    }

    demonstrateAttribute() {
        const demoInput = document.getElementById('demoInput');
        const outputResult = document.getElementById('outputResult');

        const attributeValue = demoInput.getAttribute('value');
        const currentValue = demoInput.value;

        const output = `
╔════════════════════════════════════════════════════════════╗
║          ATTRIBUTES DEMONSTRATION                          ║
╚════════════════════════════════════════════════════════════╝

📋 HTML Attribute (getAttribute('value')):
   "${attributeValue}"
   
   ↳ Returns the ORIGINAL HTML value attribute
   ↳ Does NOT change when user types in the input
   ↳ Static - reflects what was in the HTML markup

⌨️  Current Input Value (Property .value):
   "${currentValue}"
   
   ↳ Returns the CURRENT value property
   ↳ Updates in real-time as user types
   ↳ Dynamic - reflects actual current state

💡 KEY INSIGHT:
   • getAttribute('value') = "${attributeValue}" (unchanged)
   • .value property = "${currentValue}" (current state)
   
🔍 Try This:
   1. Type something in the input above
   2. Click this button again
   3. Notice getAttribute() stays "${attributeValue}"
   4. But .value reflects what you typed!
        `;

        outputResult.textContent = output;
        console.log('%c=== ATTRIBUTE DEMO ===', 'color: blue; font-weight: bold;');
        console.log(`getAttribute('value'): ${attributeValue}`);
        console.log(`.value property: ${currentValue}`);
    }

    demonstrateProperty() {
        const demoInput = document.getElementById('demoInput');
        const outputResult = document.getElementById('outputResult');

        const attributeValue = demoInput.getAttribute('value');
        const currentValue = demoInput.value;

        const output = `
╔════════════════════════════════════════════════════════════╗
║          PROPERTY DEMONSTRATION                            ║
╚════════════════════════════════════════════════════════════╝

🔧 Current .value Property:
   "${currentValue}"
   
   ↳ This is what the user sees and types
   ↳ Changes in real-time with user interaction
   ↳ This is what you use in form handling

🏷️  Original HTML Attribute:
   value="${attributeValue}"
   
   ↳ This was set in the HTML markup
   ↳ Never changes, even when user types
   ↳ Useful for resetting forms to default

📊 Real-World Usage:

   ✅ Use .value for:
      • Reading form input values
      • Validating user input
      • Getting current state
      
   ✅ Use getAttribute('value') for:
      • Reading initial/default values
      • Working with data-* attributes
      • Checking HTML source attributes

🎯 Example Code:
   const input = document.getElementById('demo');
   
   // Get current value (what user typed)
   const current = input.value;
   
   // Get original HTML value
   const original = input.getAttribute('value');
   
   // Reset to original
   input.value = original;
        `;

        outputResult.textContent = output;
        console.log('%c=== PROPERTY DEMO ===', 'color: green; font-weight: bold;');
        console.log(`.value property: ${currentValue}`);
        console.log(`getAttribute('value'): ${attributeValue}`);
    }

    setupEventPropagationDemos() {
        // Event Bubbling Demo
        const grandparentBubble = document.getElementById('grandparentBubble');
        const parentBubble = document.getElementById('parentBubble');
        const childBubble = document.getElementById('childButtonBubble');
        const bubbleOutput = document.getElementById('bubbleOutput');

        bubbleOutput.innerHTML = '';

        childBubble.addEventListener('click', function(event) {
            event.stopPropagation();
            const log = document.createElement('p');
            log.textContent = '1️⃣  Child Button Clicked';
            log.style.color = '#ef4444';
            bubbleOutput.appendChild(log);
            console.log('%c1. CHILD BUBBLE', 'color: red; font-weight: bold;');
        });

        parentBubble.addEventListener('click', function(event) {
            const log = document.createElement('p');
            log.textContent = '2️⃣  Bubbled to Parent';
            log.style.color = '#f59e0b';
            bubbleOutput.appendChild(log);
            console.log('%c2. PARENT BUBBLE', 'color: orange; font-weight: bold;');
        });

        grandparentBubble.addEventListener('click', function(event) {
            const log = document.createElement('p');
            log.textContent = '3️⃣  Bubbled to Grandparent';
            log.style.color = '#10b981';
            bubbleOutput.appendChild(log);
            console.log('%c3. GRANDPARENT BUBBLE', 'color: green; font-weight: bold;');
        });

        // Event Capturing Demo
        const grandparentCapture = document.getElementById('grandparentCapture');
        const parentCapture = document.getElementById('parentCapture');
        const childCapture = document.getElementById('childButtonCapture');
        const captureOutput = document.getElementById('captureOutput');

        captureOutput.innerHTML = '';

        grandparentCapture.addEventListener('click', function(event) {
            const log = document.createElement('p');
            log.textContent = '1️⃣  Captured at Grandparent';
            log.style.color = '#10b981';
            captureOutput.appendChild(log);
            console.log('%c1. GRANDPARENT CAPTURE', 'color: green; font-weight: bold;');
        }, true);

        parentCapture.addEventListener('click', function(event) {
            const log = document.createElement('p');
            log.textContent = '2️⃣  Captured at Parent';
            log.style.color = '#f59e0b';
            captureOutput.appendChild(log);
            console.log('%c2. PARENT CAPTURE', 'color: orange; font-weight: bold;');
        }, true);

        childCapture.addEventListener('click', function(event) {
            event.stopPropagation();
            const log = document.createElement('p');
            log.textContent = '3️⃣  Target Element (Child)';
            log.style.color = '#ef4444';
            captureOutput.appendChild(log);
            console.log('%c3. CHILD CAPTURE', 'color: red; font-weight: bold;');
        }, true);
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background-color: ${type === 'error' ? '#ef4444' : type === 'success' ? '#10b981' : '#3b82f6'};
            color: white;
            border-radius: 6px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
            z-index: 3000;
            animation: slideIn 0.3s ease;
            max-width: 400px;
            font-weight: 500;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new EventHandlers();
});