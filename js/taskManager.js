/**
 * Task Manager Module
 * Handles task creation, manipulation, and storage
 */

class TaskManager {
    constructor() {
        this.tasks = this.loadTasksFromStorage();
        this.currentCategoryFilter = 'all';
        this.currentStatusFilter = 'all';
        this.searchQuery = '';
    }

    generateTaskId() {
        return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    createTask(title, category) {
        if (!title.trim() || !category) {
            throw new Error('Task title and category are required');
        }

        const task = {
            id: this.generateTaskId(),
            title: title.trim(),
            category: category,
            status: 'pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.tasks.push(task);
        this.saveTasksToStorage();
        return task;
    }

    getTasks() {
        let filteredTasks = [...this.tasks];

        // Apply category filter
        if (this.currentCategoryFilter !== 'all') {
            filteredTasks = filteredTasks.filter(task => 
                task.category === this.currentCategoryFilter
            );
        }

        // Apply status filter
        if (this.currentStatusFilter !== 'all') {
            filteredTasks = filteredTasks.filter(task => 
                task.status === this.currentStatusFilter
            );
        }

        // Apply search filter
        if (this.searchQuery) {
            filteredTasks = filteredTasks.filter(task => 
                task.title.toLowerCase().includes(this.searchQuery.toLowerCase())
            );
        }

        return filteredTasks;
    }

    getTaskById(taskId) {
        return this.tasks.find(task => task.id === taskId);
    }

    updateTask(taskId, updatedData) {
        const taskIndex = this.tasks.findIndex(task => task.id === taskId);
        if (taskIndex === -1) {
            throw new Error(`Task with ID ${taskId} not found`);
        }

        this.tasks[taskIndex] = {
            ...this.tasks[taskIndex],
            ...updatedData,
            updatedAt: new Date().toISOString()
        };

        this.saveTasksToStorage();
        return this.tasks[taskIndex];
    }

    toggleTaskStatus(taskId) {
        const task = this.getTaskById(taskId);
        if (!task) {
            throw new Error(`Task with ID ${taskId} not found`);
        }

        const newStatus = task.status === 'pending' ? 'completed' : 'pending';
        return this.updateTask(taskId, { status: newStatus });
    }

    deleteTask(taskId) {
        const taskIndex = this.tasks.findIndex(task => task.id === taskId);
        if (taskIndex === -1) {
            throw new Error(`Task with ID ${taskId} not found`);
        }

        this.tasks.splice(taskIndex, 1);
        this.saveTasksToStorage();
    }

    deleteAllTasks() {
        this.tasks = [];
        this.saveTasksToStorage();
    }

    setCategoryFilter(filter) {
        this.currentCategoryFilter = filter;
    }

    setStatusFilter(filter) {
        this.currentStatusFilter = filter;
    }

    setSearchQuery(query) {
        this.searchQuery = query;
    }

    getStats() {
        const totalTasks = this.tasks.length;
        const completedTasks = this.tasks.filter(task => task.status === 'completed').length;
        const pendingTasks = totalTasks - completedTasks;

        return {
            totalTasks,
            completedTasks,
            pendingTasks
        };
    }

    saveTasksToStorage() {
        try {
            localStorage.setItem('tasks', JSON.stringify(this.tasks));
        } catch (error) {
            console.error('Failed to save tasks to localStorage:', error);
        }
    }

    loadTasksFromStorage() {
        try {
            const storedTasks = localStorage.getItem('tasks');
            return storedTasks ? JSON.parse(storedTasks) : [];
        } catch (error) {
            console.error('Failed to load tasks from localStorage:', error);
            return [];
        }
    }
}

const taskManager = new TaskManager();