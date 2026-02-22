// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('🌸 Lumina Task Manager Initializing...');

    const { createApp, ref, computed, onMounted, watch } = Vue;

    createApp({
        setup() {
            // --- State ---
            const tasks = ref([]);
            const newTask = ref({
                text: '',
                priority: 'Low',
                date: ''
            });
            const currentFilter = ref('All');
            const searchQuery = ref('');
            const editingId = ref(null);
            const editText = ref('');

            // --- Lifecycle Hooks ---
            onMounted(() => {
                console.log('✅ App Mounted');
                const savedTasks = localStorage.getItem('lumina-tasks');
                if (savedTasks) {
                    try {
                        tasks.value = JSON.parse(savedTasks);
                        console.log(`📦 Loaded ${tasks.value.length} tasks from storage`);
                    } catch (e) {
                        console.error('Error parsing tasks:', e);
                        tasks.value = [];
                    }
                }
            });

            // --- Watchers ---
            watch(tasks, (newTasks) => {
                localStorage.setItem('lumina-tasks', JSON.stringify(newTasks));
            }, { deep: true });

            // --- Computed Properties ---
            const filteredTasks = computed(() => {
                return tasks.value
                    .filter(task => {
                        if (currentFilter.value === 'Active') return !task.completed;
                        if (currentFilter.value === 'Completed') return task.completed;
                        return true;
                    })
                    .filter(task => {
                        return task.text.toLowerCase().includes(searchQuery.value.toLowerCase());
                    })
                    .sort((a, b) => {
                        if (a.completed === b.completed) {
                            const priorityWeight = { 'High': 3, 'Medium': 2, 'Low': 1 };
                            return priorityWeight[b.priority] - priorityWeight[a.priority];
                        }
                        return a.completed - b.completed;
                    });
            });

            const stats = computed(() => {
                const total = tasks.value.length;
                const completed = tasks.value.filter(t => t.completed).length;
                const remaining = total - completed;
                return { total, completed, remaining };
            });

            // --- Methods ---
            
            const addTask = () => {
                if (!newTask.value.text.trim()) {
                    console.warn('⚠️ Cannot add empty task');
                    return;
                }

                const task = {
                    id: Date.now(),
                    text: newTask.value.text,
                    priority: newTask.value.priority,
                    date: newTask.value.date || null,
                    completed: false,
                    createdAt: new Date()
                };

                tasks.value.unshift(task);
                console.log(`✨ Task added: ${task.text}`);
                
                newTask.value.text = '';
                newTask.value.priority = 'Low';
                newTask.value.date = '';
            };

            const toggleComplete = (task) => {
                task.completed = !task.completed;
                console.log(`🔄 Task toggled: ${task.text} -> ${task.completed ? 'Complete' : 'Active'}`);
            };

            const deleteTask = (id) => {
                tasks.value = tasks.value.filter(t => t.id !== id);
                console.log(`🗑️ Task deleted: ${id}`);
            };

            const editTask = (task) => {
                editingId.value = task.id;
                editText.value = task.text;
            };

            const saveEdit = (task) => {
                if (!editText.value.trim()) return;
                task.text = editText.value;
                editingId.value = null;
            };

            const cancelEdit = () => {
                editingId.value = null;
            };

            const getPriorityClass = (priority) => {
                switch(priority) {
                    case 'High': return 'priority-high';
                    case 'Medium': return 'priority-medium';
                    default: return 'priority-low';
                }
            };

            const formatDate = (dateString) => {
                if (!dateString) return '';
                const options = { month: 'short', day: 'numeric' };
                return new Date(dateString).toLocaleDateString('en-US', options);
            };

            return {
                tasks,
                newTask,
                currentFilter,
                searchQuery,
                filteredTasks,
                stats,
                addTask,
                toggleComplete,
                deleteTask,
                editingId,
                editText,
                editTask,
                saveEdit,
                cancelEdit,
                getPriorityClass,
                formatDate
            };
        }
    }).mount('#app');
});