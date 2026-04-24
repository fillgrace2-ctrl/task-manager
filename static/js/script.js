document.addEventListener('DOMContentLoaded', function() {
    const addTaskBtn = document.getElementById('add-task-btn');
    const formContainer = document.getElementById('task-form-container');
    const taskForm = document.getElementById('task-form');
    const cancelFormBtn = document.getElementById('cancel-form');

    // Show form
    addTaskBtn.addEventListener('click', function() {
        formContainer.classList.remove('hidden');
        document.getElementById('task-title').focus();
    });

    // Hide form
    cancelFormBtn.addEventListener('click', function() {
        formContainer.classList.add('hidden');
        taskForm.reset();
    });

    // Submit form
    taskForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        const title = document.getElementById('task-title').value.trim();
        const description = document.getElementById('task-description').value.trim();

        if (!title) {
            alert('Please enter a task title');
            return;
        }

        try {
            const response = await fetch('/api/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title: title,
                    description: description
                })
            });

            if (response.ok) {
                taskForm.reset();
                formContainer.classList.add('hidden');
                location.reload();
            } else {
                alert('Error creating task');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error creating task');
        }
    });

    // Toggle task completion
    document.addEventListener('change', async function(e) {
        if (e.target.classList.contains('task-checkbox')) {
            const taskItem = e.target.closest('.task-item');
            const taskId = taskItem.dataset.taskId;

            try {
                const response = await fetch(`/api/tasks/${taskId}/toggle`, {
                    method: 'POST'
                });

                if (response.ok) {
                    taskItem.classList.toggle('completed');
                }
            } catch (error) {
                console.error('Error:', error);
            }
        }
    });

    // Delete task
    document.addEventListener('click', async function(e) {
        if (e.target.classList.contains('btn-delete')) {
            const taskItem = e.target.closest('.task-item');
            const taskId = taskItem.dataset.taskId;

            if (confirm('Are you sure you want to delete this task?')) {
                try {
                    const response = await fetch(`/api/tasks/${taskId}`, {
                        method: 'DELETE'
                    });

                    if (response.ok) {
                        taskItem.remove();
                        location.reload();
                    } else {
                        alert('Error deleting task');
                    }
                } catch (error) {
                    console.error('Error:', error);
                    alert('Error deleting task');
                }
            }
        }
    });
});