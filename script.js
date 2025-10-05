// Persisted To-Do List: load/save tasks to localStorage
document.addEventListener('DOMContentLoaded', function() {
  // Select DOM elements (matching your HTML)
  const addButton = document.getElementById('add-task-btn');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  // Helper: safely get tasks array from localStorage
  function getStoredTasks() {
    try {
      return JSON.parse(localStorage.getItem('tasks')) || [];
    } catch (err) {
      console.error('Could not parse tasks from localStorage:', err);
      return [];
    }
  }

  // Helper: save tasks array to localStorage
  function saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  /**
   * Create a task DOM element and append it to the list.
   * If save === true, also store the taskText in localStorage.
   * If taskText is null, read from the input field (used for UI add).
   */
  function addTask(taskText = null, save = true) {
    // If no taskText provided, read from input (triggered by button/Enter)
    if (taskText === null) {
      taskText = taskInput.value.trim();
      if (taskText === '') {
        alert('Please enter a task!');
        return;
      }
    }

    // Create list item and remove button
    const listItem = document.createElement('li');

    // Keep text and button separate (safer than setting textContent then appending button)
    const textSpan = document.createElement('span');
    textSpan.textContent = taskText;
    listItem.appendChild(textSpan);

    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';

    // Remove behavior: remove from DOM and from localStorage
    removeButton.addEventListener('click', function() {
      // Remove from DOM
      listItem.remove();

      // Remove from storage (remove first matching occurrence)
      const tasks = getStoredTasks();
      const index = tasks.indexOf(taskText);
      if (index > -1) {
        tasks.splice(index, 1);
        saveTasks(tasks);
      }
    });

    listItem.appendChild(removeButton);
    taskList.appendChild(listItem);

    // Save to storage if requested
    if (save) {
      const tasks = getStoredTasks();
      tasks.push(taskText);
      saveTasks(tasks);
    }

    // Clear and focus input for convenience
    taskInput.value = '';
    taskInput.focus();
  }

  // Load tasks from localStorage and render them (do not resave when rendering)
  function loadTasks() {
    const storedTasks = getStoredTasks();
    storedTasks.forEach(taskText => addTask(taskText, false));
  }

  // Event listeners
  addButton.addEventListener('click', function() {
    addTask();
  });

  taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
      addTask();
    }
  });

  // Initialize: load saved tasks
  loadTasks();
});

       
  